import type { ChatIdentityJwk } from "./chat/types";

/**
 * E2EE primitives for the encrypted DM chat.
 *
 * Protocol (client-to-client, server never sees plaintext):
 *   identity keys : ECDH P-256 keypair, generated per browser session,
 *                   private key NEVER leaves the browser (non-extractable).
 *   public key    : exported as JWK, sent over the authenticated socket
 *                   to the conversation peer (signed by the socket JWT).
 *   conversation  : ECDH(priv, peerPub) -> HKDF-SHA256(salt = sha256 of the
 *                   canonical room id) -> 256-bit AES-GCM key.
 *   messages      : { id, iv, ct } envelope; ct = AES-GCM(JSON {text,sender,ts}).
 */

const ECDH_PARAMS: EcKeyGenParams = { name: "ECDH", namedCurve: "P-256" };
const AES_PARAMS: AesKeyGenParams = { name: "AES-GCM", length: 256 };
const IV_BYTES = 12;

function b64url(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return b64url(digest);
}

export class ChatCrypto {
  private keyPair: CryptoKeyPair | null = null;
  private conversationKeys = new Map<string, CryptoKey>();

  constructor(public readonly myId: string) {}

  /** ECDH P-256 keypair, non-extractable. */
  async ensureIdentity(): Promise<void> {
    if (!this.keyPair) {
      this.keyPair = await crypto.subtle.generateKey(ECDH_PARAMS, false, [
        "deriveBits",
      ]);
    }
  }

  async getPublicJwk(): Promise<ChatIdentityJwk> {
    await this.ensureIdentity();
    return (await crypto.subtle.exportKey(
      "jwk",
      this.keyPair!.publicKey
    )) as ChatIdentityJwk;
  }

  async importPeerPublicJwk(jwk: ChatIdentityJwk): Promise<CryptoKey> {
    return crypto.subtle.importKey(
      "jwk",
      { ...jwk, ext: true },
      ECDH_PARAMS,
      true,
      []
    );
  }

  /**
   * Derive (and cache) the AES-GCM conversation key for a DM peer.
   * Room id is the canonical `dm:<a>:<b>` id, used both as the HKDF salt
   * input and as the binding to the specific conversation.
   */
  async conversationKey(peerId: string, roomId: string): Promise<CryptoKey> {
    const cached = this.conversationKeys.get(peerId);
    if (cached) return cached;

    await this.ensureIdentity();
    const peerJwk = await this.fetchPeerJwk(peerId);
    const peerKey = await this.importPeerPublicJwk(peerJwk);

    const sharedBits = await crypto.subtle.deriveBits(
      { name: "ECDH", public: peerKey },
      this.keyPair!.privateKey,
      256
    );

    const salt = new TextEncoder().encode(
      "bloxworth-dm-v1:" + (await sha256Hex(roomId))
    );
    const ikm = new Uint8Array(sharedBits);
    const hkdfKey = await crypto.subtle.importKey("raw", ikm, "HKDF", false, [
      "deriveKey",
    ]);
    const key = await crypto.subtle.deriveKey(
      {
        name: "HKDF",
        hash: "SHA-256",
        salt,
        info: new TextEncoder().encode("bloxworth-chat-key-v1"),
      },
      hkdfKey,
      AES_PARAMS,
      false,
      ["encrypt", "decrypt"]
    );

    this.conversationKeys.set(peerId, key);
    return key;
  }

  private peerJwks = new Map<string, ChatIdentityJwk>();

  /** Peer public keys arrive over the authenticated socket as dm:hello-ack. */
  setPeerPublicJwk(peerId: string, jwk: ChatIdentityJwk): void {
    this.peerJwks.set(peerId, jwk);
    this.conversationKeys.delete(peerId);
  }

  private async fetchPeerJwk(peerId: string): Promise<ChatIdentityJwk> {
    const jwk = this.peerJwks.get(peerId);
    if (!jwk) throw new Error(`No public key exchanged for peer ${peerId}`);
    return jwk;
  }

  async encrypt(
    key: CryptoKey,
    text: string,
    sender: string,
    ts: number
  ): Promise<{ iv: string; ct: string }> {
    const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
    const plaintext = new TextEncoder().encode(
      JSON.stringify({ text, sender, ts })
    );
    const ct = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, tagLength: 128 },
      key,
      plaintext
    );
    return { iv: b64url(iv), ct: b64url(ct) };
  }

  async decrypt(
    key: CryptoKey,
    iv: string,
    ct: string
  ): Promise<{ text: string; sender: string; ts: number }> {
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64urlToBytes(iv), tagLength: 128 },
      key,
      b64urlToBytes(ct)
    );
    return JSON.parse(new TextDecoder().decode(plaintext));
  }
}

export function randomId(): string {
  return crypto.randomUUID();
}
