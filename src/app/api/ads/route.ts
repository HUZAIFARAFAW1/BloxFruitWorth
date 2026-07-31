import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

const AD_EXPIRY_MS = 60 * 60 * 1000;

interface AdRow {
  id: string;
  poster: string;
  offering: string;
  requesting: string;
  server_link: string | null;
  status: "active" | "completed";
  offers_count: number;
  created_at: string;
}

function mapAd(row: AdRow) {
  return {
    id: row.id,
    poster: row.poster,
    offering: row.offering,
    requesting: row.requesting,
    timestamp: new Date(row.created_at).getTime(),
    status: row.status,
    offersCount: row.offers_count,
    serverLink: row.server_link || undefined,
  };
}

export async function GET() {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("trade_ads")
    .select("*")
    .eq("status", "active")
    .gte("created_at", new Date(Date.now() - AD_EXPIRY_MS).toISOString())
    .order("created_at", { ascending: false });

  if (error) {
    console.error("ads GET error:", error.message);
    return NextResponse.json({ error: "Failed to load trade ads" }, { status: 500 });
  }

  return NextResponse.json({ ads: (data as AdRow[]).map(mapAd) });
}

export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "You must be signed in to post a trade ad" }, { status: 401 });
  }

  let body: { offering?: string; requesting?: string; serverLink?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const offering = body.offering?.trim();
  const requesting = body.requesting?.trim();
  if (!offering || !requesting) {
    return NextResponse.json({ error: "Offering and requesting are required" }, { status: 400 });
  }
  if (offering.length > 500 || requesting.length > 500) {
    return NextResponse.json({ error: "Ad contents are too long" }, { status: 400 });
  }

  const link = body.serverLink?.trim() || "";
  const validLink =
    !link ||
    link.startsWith("http://") ||
    link.startsWith("https://") ||
    link.startsWith("roblox://");
  if (!validLink) {
    return NextResponse.json({ error: "Server link must start with http://, https:// or roblox://" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("trade_ads")
    .insert({
      poster: session.username,
      offering,
      requesting,
      server_link: link || null,
      status: "active",
      offers_count: 0,
    })
    .select()
    .single();

  if (error) {
    console.error("ads POST error:", error.message);
    return NextResponse.json({ error: "Failed to post trade ad" }, { status: 500 });
  }

  return NextResponse.json({ ad: mapAd(data as AdRow) }, { status: 201 });
}
