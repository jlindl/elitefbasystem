import "server-only";
import { cache } from "react";
import { createSupabaseServerClient } from "./server";

/**
 * Who is signed in, read from the session token and verified on this server against the
 * project's public signing key (cached), so it costs no round trip to Supabase. Use it for
 * reading the member's own data: row level security checks the same token again in the
 * database. Shared within one request.
 */
export const getAuthClaims = cache(async (): Promise<{ id: string; email: string } | null> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  const id = data?.claims?.sub;
  if (error || !id) return null;
  const email = data.claims.email;
  return { id, email: typeof email === "string" ? email : "" };
});

/**
 * The full signed-in user, checked with Supabase Auth (a network round trip, once per
 * request). Needed for account details that aren't in the token, and before any write made
 * with the service role, because it also catches a session that was revoked.
 */
export const getAuthUser = cache(async () => {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});
