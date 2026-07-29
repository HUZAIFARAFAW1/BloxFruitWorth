import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || ""
);

export async function verifySessionToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as {
      robloxId: string;
      username: string;
      displayName: string;
      avatarUrl: string;
      hasVerifiedBadge: boolean;
      createdAt: string;
      iat: number;
      exp: number;
    };
  } catch {
    return null;
  }
}
