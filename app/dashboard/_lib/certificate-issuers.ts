import "server-only";
import { getAuthUser } from "@/lib/supabase/auth-user";

/**
 * Who may issue certificates by hand (the First Sale certificate): the signed-in emails listed in
 * CERTIFICATE_ISSUERS, comma-separated, e.g. CERTIFICATE_ISSUERS=jakub@example.com.
 * While it isn't set, nobody can on the live site; on a local dev server any signed-in user can,
 * so the page can be tried out.
 */
export async function canIssueCertificates(): Promise<boolean> {
  const user = await getAuthUser();
  if (!user?.email) return false;
  const list = (process.env.CERTIFICATE_ISSUERS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (!list.length) return process.env.NODE_ENV === "development";
  return list.includes(user.email.toLowerCase());
}
