import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  url.pathname = "/api/auth/callback/roblox";
  return NextResponse.redirect(url);
}
