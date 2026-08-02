import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { isDmRoom } from "@/lib/chat/types";

/**
 * Offline delivery for encrypted DM messages.
 * Clients always push the ciphertext envelope here (fire-and-forget);
 * the signaling server deletes rows once the RECIPIENT has joined the
 * room and received them. Sender rows are kept so the peer still gets
 * them, so this route never exposes plaintext - only {iv, ct}.
 */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: {
    room: string;
    envelope: { id: string; iv: string; ct: string; sender: string; ts: number };
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { room, envelope } = body ?? {};
  if (!room || !envelope || !isDmRoom(room, session.robloxId)) {
    return NextResponse.json({ error: "Invalid room" }, { status: 400 });
  }

  const { id, iv, ct, sender, ts } = envelope ?? {};
  if (
    typeof id !== "string" ||
    typeof iv !== "string" ||
    iv.length > 64 ||
    typeof ct !== "string" ||
    ct.length > 20_000 ||
    sender !== session.robloxId ||
    typeof ts !== "number"
  ) {
    return NextResponse.json({ error: "Invalid envelope" }, { status: 400 });
  }

  if (!supabase) {
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  }

  const { error } = await supabase.from("chat_ephemeral_messages").insert({
    room,
    message_id: id,
    iv,
    ct,
    sender,
    created_at: new Date(ts).toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: "Storage error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
