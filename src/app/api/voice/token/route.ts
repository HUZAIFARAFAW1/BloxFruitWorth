import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { getSession } from "@/lib/auth";

/**
 * Voice room authorization + TURN credentials.
 * Returns a 5-minute JWT (scope: "voice", roomId claim) that the signaling
 * server requires before admitting the socket to a voice room, plus
 * time-limited TURN REST credentials (HMAC-SHA1 of "expiry:username" using
 * TURN_SECRET) matching the coturn `use-auth-secret` / `static-auth-secret`
 * configuration on the relay server.
 */
export async function GET(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const requestedRoom = url.searchParams.get("roomId") || "";

  // Canonicalize: voice rooms are always dm:<a>:<b>, and the caller must be a party.
  const parts = requestedRoom.split(":");
  if (parts.length !== 3 || parts[0] !== "dm" || (parts[1] !== session.robloxId && parts[2] !== session.robloxId)) {
    return NextResponse.json({ error: "Invalid room" }, { status: 400 });
  }
  const roomId = parts[1] < parts[2] ? `dm:${parts[1]}:${parts[2]}` : `dm:${parts[2]}:${parts[1]}`;

  const chatSecret = process.env.CHAT_JWT_SECRET;
  if (!chatSecret) {
    return NextResponse.json(
      { error: "Voice is not configured (CHAT_JWT_SECRET missing)" },
      { status: 500 }
    );
  }
  const voiceSecret = new TextEncoder().encode(chatSecret);

  const voiceToken = await new SignJWT({ scope: "voice", roomId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.robloxId)
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(voiceSecret);

  // --- TURN REST credentials (coturn: use-auth-secret + static-auth-secret) ---
  // Only issued when BOTH vars are set - no placeholders.
  const turnSecret = process.env.TURN_SECRET;
  const turnUrls = process.env.TURN_SERVER_URLS;
  let turn = null;
  if (turnSecret && turnUrls) {
    const expiry = Math.floor(Date.now() / 1000) + 3600;
    const username = `${expiry}:${session.robloxId}`;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(turnSecret),
      { name: "HMAC", hash: "SHA-1" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(username));
    const credential = btoa(String.fromCharCode(...new Uint8Array(sig)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
    const urls = turnUrls.split(",").map((u) => u.trim()).filter(Boolean);
    turn = { urls, username, credential };
  }

  return NextResponse.json({ voiceToken, roomId, turn, expiresIn: 300 });
}

export const runtime = "nodejs";
