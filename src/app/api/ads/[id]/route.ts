import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "You must be signed in to delete a trade ad" }, { status: 401 });
  }

  const { id } = await params;

  const { data: existing, error: fetchError } = await supabase
    .from("trade_ads")
    .select("poster")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return NextResponse.json({ error: "Trade ad not found" }, { status: 404 });
  }

  if (existing.poster.toLowerCase() !== session.username.toLowerCase()) {
    return NextResponse.json({ error: "You can only delete your own trade ads" }, { status: 403 });
  }

  const { error } = await supabase.from("trade_ads").delete().eq("id", id);

  if (error) {
    console.error("ads DELETE error:", error.message);
    return NextResponse.json({ error: "Failed to delete trade ad" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
