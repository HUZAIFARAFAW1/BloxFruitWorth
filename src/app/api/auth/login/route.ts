import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import { generateState, setStateCookie, buildAuthorizeUrl, ROBLOX_CONFIG } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!ROBLOX_CONFIG.clientId || !ROBLOX_CONFIG.clientSecret) {
    return NextResponse.redirect(new URL("/login?error=no_client_id", request.url));
  }
  const state = generateState();
  await setStateCookie(state);
  redirect(buildAuthorizeUrl(state));
}
