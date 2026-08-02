import { NextRequest, NextResponse } from "next/server";
import {
  getAndClearStateCookie,
  exchangeCode,
  fetchUserInfo,
  getRobloxUserDetails,
  setSessionCookie,
} from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { upsertUser } from "@/lib/users";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const error = searchParams.get("error");
  const returnedState = searchParams.get("state");

  if (error === "access_denied") {
    return NextResponse.redirect(new URL("/login?error=denied", request.url));
  }

  if (!code) {
    return NextResponse.redirect(new URL("/login?error=no_code", request.url));
  }

  const storedState = await getAndClearStateCookie();

  if (returnedState && storedState && returnedState !== storedState) {
    return NextResponse.redirect(new URL("/login?error=state_mismatch", request.url));
  }

  try {
    const accessToken = await exchangeCode(code);
    const oauthUser = await fetchUserInfo(accessToken);
    const details = await getRobloxUserDetails(oauthUser.sub);

    const user = {
      robloxId: oauthUser.sub,
      username: oauthUser.preferred_username,
      displayName: details.displayName || oauthUser.name,
      avatarUrl: oauthUser.picture,
      hasVerifiedBadge: oauthUser.hasVerifiedBadge || details.hasVerifiedBadge,
      createdAt: details.createdAt,
    };

    if (supabase) {
      const { error } = await upsertUser(supabase, user);
      if (error) console.error("users upsert error:", error.message);
    }
    await setSessionCookie(user);
    return NextResponse.redirect(new URL("/profile", request.url));
  } catch (err) {
    console.error("OAuth callback error:", err);
    return NextResponse.redirect(new URL("/login?error=callback_failed", request.url));
  }
}
