export type RoomType = "channel" | "dm";

export interface ChatUser {
  robloxId: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  hasVerifiedBadge?: boolean;
}

export interface ChatRoom {
  id: string;
  type: RoomType;
  /** Channel label, e.g. "general-trading" */
  label?: string;
  /** For DM rooms: the remote party */
  peer?: ChatUser;
}

export interface ChatIdentityJwk {
  kty: "EC";
  crv: "P-256";
  x: string;
  y: string;
}

export interface ChatEnvelope {
  v: 1;
  /** Random uuid, used for client-side dedupe (live vs offline delivery) */
  id: string;
  /** base64url 12-byte AES-GCM IV */
  iv: string;
  /** base64url ciphertext + 16-byte GCM tag */
  ct: string;
  /** Sender robloxId (authenticated on server too) */
  sender: string;
  /** epoch ms */
  ts: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderName: string;
  avatarUrl?: string;
  /** epoch ms */
  ts: number;
  text: string;
  /** true when delivered from the offline ciphertext store */
  fromStore?: boolean;
}

export interface VoiceSignalData {
  type: "offer" | "answer" | "ice";
  sdp?: string;
  candidate?: RTCIceCandidateInit | null;
}

export interface VoiceMember {
  robloxId: string;
  username: string;
  avatarUrl?: string;
  muted: boolean;
}

export const CHANNELS: { id: string; label: string; description: string }[] = [
  { id: "general-trading", label: "general-trading", description: "Public trade discussion, prices and news." },
  { id: "looking-for", label: "looking-for", description: "Find people to trade with in public chat." },
];

export const PUBLIC_ROOMS = new Set(CHANNELS.map((c) => c.id));

export function dmRoomId(a: string, b: string): string {
  return a < b ? `dm:${a}:${b}` : `dm:${b}:${a}`;
}

export function isDmRoom(id: string, me: string): boolean {
  const parts = id.split(":");
  return parts.length === 3 && parts[0] === "dm" && (parts[1] === me || parts[2] === me);
}
