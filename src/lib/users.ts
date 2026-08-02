import type { SupabaseClient } from "@supabase/supabase-js";

/** The user shape returned by the Roblox session. */
export interface SessionUser {
  robloxId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  hasVerifiedBadge: boolean;
  createdAt: string;
}

/**
 * Upserts a Roblox user into the users table. Kept in one place so both the
 * OAuth callback and any feature that references users stay in sync.
 */
export async function upsertUser(supabase: SupabaseClient, user: SessionUser) {
  return supabase.from("users").upsert(
    {
      roblox_id: user.robloxId,
      username: user.username,
      display_name: user.displayName,
      avatar_url: user.avatarUrl,
      has_verified_badge: user.hasVerifiedBadge,
      roblox_created_at: user.createdAt,
      last_seen_at: new Date().toISOString(),
    },
    { onConflict: "roblox_id" }
  );
}
