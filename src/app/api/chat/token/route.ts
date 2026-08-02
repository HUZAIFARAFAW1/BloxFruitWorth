import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { getSession } from "@/lib/auth";

/**
 * Issues a 5-minute, single-purpose JWT (scope: "chat") used only to
 * authenticate the Socket.IO connection to the signaling server.
 * Requires an existing Roblox session cookie.
 */
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const chatSecret = process.env.CHAT_JWT_SECRET;
  if (!chatSecret) {
    return NextResponse.json(
      { error: "Chat is not configured (CHAT_JWT_SECRET missing)" },
      { status: 500 }
    );
  }
  const secret = new TextEncoder().encode(chatSecret);

  const token = await new SignJWT({
    scope: "chat",
    username: session.username,
    displayName: session.displayName,
    avatarUrl: session.avatarUrl,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.robloxId)
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(secret);

  return NextResponse.json({ token, expiresIn: 300 });
}
