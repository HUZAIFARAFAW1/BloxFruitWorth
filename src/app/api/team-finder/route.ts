import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { upsertUser } from "@/lib/users";

const EVENT_TYPES = ["leviathan", "raid", "boss", "dough_king", "sea_events"] as const;
const MAX_DESCRIPTION_LENGTH = 200;
const ROBLOX_LINK_RE = /^(https?:\/\/)?(www\.)?roblox\.com(\/|$)/i;
const ROBLOX_DEEP_LINK_RE = /^roblox:\/\//i;
const STREAM_LINK_RE = /^(https?:\/\/)(www\.)?(youtube\.com\/|youtu\.be\/|twitch\.tv\/)/i;

function isRobloxLink(url: string): boolean {
  return ROBLOX_LINK_RE.test(url) || ROBLOX_DEEP_LINK_RE.test(url);
}

function isStreamLink(url: string): boolean {
  return STREAM_LINK_RE.test(url);
}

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

export async function GET() {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("help_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("team-finder GET error:", error.message);
    return NextResponse.json({ error: "Failed to load help requests" }, { status: 500 });
  }

  return NextResponse.json({ requests: (data as HelpRequestRow[]).map(mapRequest) });
}

export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "You must be signed in with Roblox to post a help request" },
      { status: 401 }
    );
  }

  let body: {
    eventType?: string;
    playersNeeded?: number;
    description?: string;
    serverLink?: string;
    streamLink?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const eventType = body.eventType as (typeof EVENT_TYPES)[number] | undefined;
  if (!eventType || !EVENT_TYPES.includes(eventType)) {
    return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
  }

  const playersNeeded = body.playersNeeded;
  if (!Number.isInteger(playersNeeded) || playersNeeded! < 2 || playersNeeded! > 10) {
    return NextResponse.json({ error: "Players needed must be between 2 and 10" }, { status: 400 });
  }

  const description = body.description?.trim() ?? "";
  if (!description) {
    return NextResponse.json({ error: "Description is required" }, { status: 400 });
  }
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    return NextResponse.json({ error: "Description is too long" }, { status: 400 });
  }

  const serverLink = body.serverLink?.trim() || "";
  if (!serverLink) {
    return NextResponse.json({ error: "Server link is required" }, { status: 400 });
  }
  if (!isRobloxLink(serverLink)) {
    return NextResponse.json(
      { error: "Server link must be a Roblox link (roblox.com or roblox://)" },
      { status: 400 }
    );
  }

  const streamLink = body.streamLink?.trim() || "";
  if (streamLink && !isStreamLink(streamLink)) {
    return NextResponse.json(
      { error: "Stream link must be a YouTube or Twitch link" },
      { status: 400 }
    );
  }

  // Make sure the signed-in user exists in Supabase (FK guard) before inserting.
  const { error: userError } = await upsertUser(supabase, session);
  if (userError) {
    console.error("team-finder upsert user error:", userError.message);
    return NextResponse.json({ error: "Failed to post help request" }, { status: 500 });
  }

  const member = {
    robloxId: session.robloxId,
    username: session.username,
    avatarUrl: session.avatarUrl || null,
  };

  const { data, error } = await supabase
    .from("help_requests")
    .insert({
      event_type: eventType,
      players_needed: playersNeeded,
      players_joined: 1,
      description,
      server_link: serverLink,
      stream_link: streamLink || null,
      creator_roblox_id: session.robloxId,
      creator_username: session.username,
      creator_avatar_url: session.avatarUrl || null,
      members: [member],
    })
    .select()
    .single();

  if (error) {
    console.error("team-finder POST error:", error.message);
    return NextResponse.json({ error: "Failed to post help request" }, { status: 500 });
  }

  return NextResponse.json({ request: mapRequest(data as HelpRequestRow) }, { status: 201 });
}
