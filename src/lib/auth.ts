import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export interface RobloxSession {
  robloxId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  hasVerifiedBadge: boolean;
  createdAt: string;
  iat: number;
  exp: number;
}

export interface RobloxUser {
  robloxId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  hasVerifiedBadge: boolean;
  createdAt: string;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error(
      "NEXTAUTH_SECRET is not set - session signing is disabled. Add it to your environment variables."
    );
  }
  return new TextEncoder().encode(secret);
}

const SESSION_COOKIE = "bloxfruitsworth_session";
const STATE_COOKIE = "bloxfruitsworth_oauth_state";

export const ROBLOX_CONFIG = {
  authorizeUrl: "https://authorize.roblox.com",
  tokenUrl: "https://apis.roblox.com/oauth/v1/token",
  userinfoUrl: "https://apis.roblox.com/oauth/v1/userinfo",
  usersApiUrl: "https://users.roblox.com/v1/users",
  clientId: process.env.ROBLOX_CLIENT_ID || "",
  clientSecret: process.env.ROBLOX_CLIENT_SECRET || "",
  redirectUri: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/auth/callback/roblox`,
};

export async function createSessionToken(user: RobloxUser): Promise<string> {
  return new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<RobloxSession | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return payload as unknown as RobloxSession;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<RobloxSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function setSessionCookie(user: RobloxUser): Promise<void> {
  const token = await createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function generateState(): string {
  return crypto.randomUUID();
}

export async function setStateCookie(state: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 10,
  });
}

export async function getAndClearStateCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  const state = cookieStore.get(STATE_COOKIE)?.value || null;
  if (state) {
    cookieStore.set(STATE_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
  return state;
}

export async function exchangeCode(code: string): Promise<string> {
  const params = new URLSearchParams({
    client_id: ROBLOX_CONFIG.clientId,
    client_secret: ROBLOX_CONFIG.clientSecret,
    grant_type: "authorization_code",
    code,
    redirect_uri: ROBLOX_CONFIG.redirectUri,
  });

  const res = await fetch(ROBLOX_CONFIG.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token exchange failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  return data.access_token as string;
}

export async function fetchUserInfo(accessToken: string): Promise<{
  sub: string;
  preferred_username: string;
  name: string;
  picture: string;
  hasVerifiedBadge: boolean;
}> {
  const res = await fetch(ROBLOX_CONFIG.userinfoUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) throw new Error(`Userinfo fetch failed: ${res.status}`);

  const data = await res.json();
  return {
    sub: data.sub,
    preferred_username: data.preferred_username,
    name: data.name || data.preferred_username,
    picture: data.picture || "",
    hasVerifiedBadge: !!data.hasVerifiedBadge,
  };
}

export async function getRobloxUserDetails(userId: string): Promise<{
  createdAt: string;
  hasVerifiedBadge: boolean;
  displayName: string;
}> {
  const res = await fetch(`${ROBLOX_CONFIG.usersApiUrl}/${userId}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return { createdAt: "", hasVerifiedBadge: false, displayName: "" };
  }

  const data = await res.json();
  return {
    createdAt: data.created || "",
    hasVerifiedBadge: !!data.hasVerifiedBadge,
    displayName: data.displayName || "",
  };
}

export function buildAuthorizeUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: ROBLOX_CONFIG.clientId,
    response_type: "code",
    scope: "openid profile",
    redirect_uri: ROBLOX_CONFIG.redirectUri,
    state,
  });
  return `${ROBLOX_CONFIG.authorizeUrl}?${params.toString()}`;
}
