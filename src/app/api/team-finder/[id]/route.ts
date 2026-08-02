import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

interface HelpRequestRow {
  id: string;
  event_type: string;
  players_needed: number;
  players_joined: number;
  description: string;
  server_link: string | null;
  stream_link: string | null;
  creator_roblox_id: string;
  creator_username: string;
  creator_avatar_url: string | null;
  members: unknown[];
  created_at: string;
}

function mapRequest(row: HelpRequestRow) {
  return {
    id: row.id,
    eventType: row.event_type,
    playersNeeded: row.players_needed,
    playersJoined: row.players_joined,
    description: row.description,
    serverLink: row.server_link || undefined,
    streamLink: row.stream_link || undefined,
    creator: {
      robloxId: row.creator_roblox_id,
      username: row.creator_username,
      avatarUrl: row.creator_avatar_url,
    },
    members: row.members,
    createdAt: new Date(row.created_at).getTime(),
  };
}

/** Joins a help request. Capacity + duplicate checks are enforced in the DB. */
export async function PATCH(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "You must be signed in with Roblox to join a squad" },
      { status: 401 }
    );
  }

  const { id } = await params;
  const member = {
    robloxId: session.robloxId,
    username: session.username,
    avatarUrl: session.avatarUrl || null,
  };

  const { data, error } = await supabase.rpc("join_help_request", {
    p_id: id,
    p_member: member,
  });

  if (error) {
    console.error("team-finder PATCH error:", error.message);
    return NextResponse.json({ error: "Failed to join request" }, { status: 500 });
  }

  if (!data) {
    const { data: existing } = await supabase
      .from("help_requests")
      .select("*")
      .eq("id", id)
      .single();

    if (!existing) {
      return NextResponse.json({ error: "Help request not found" }, { status: 404 });
    }

    const alreadyJoined = (existing.members as { robloxId: string }[]).some(
      (m) => m.robloxId === session.robloxId
    );
    const isFull = existing.players_joined >= existing.players_needed;

    if (alreadyJoined) {
      return NextResponse.json({ error: "You already joined this squad" }, { status: 409 });
    }
    if (isFull) {
      return NextResponse.json({ error: "This squad is already full" }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not join this request" }, { status: 409 });
  }

  return NextResponse.json({ request: mapRequest(data as HelpRequestRow) });
}

/** Deletes a help request — only the creator can delete their own. */
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "You must be signed in with Roblox to delete a request" },
      { status: 401 }
    );
  }

  const { id } = await params;

  const { data: existing, error: fetchError } = await supabase
    .from("help_requests")
    .select("creator_roblox_id")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return NextResponse.json({ error: "Help request not found" }, { status: 404 });
  }

  if (existing.creator_roblox_id !== session.robloxId) {
    return NextResponse.json({ error: "You can only delete your own requests" }, { status: 403 });
  }

  const { error } = await supabase.from("help_requests").delete().eq("id", id);

  if (error) {
    console.error("team-finder DELETE error:", error.message);
    return NextResponse.json({ error: "Failed to delete help request" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
