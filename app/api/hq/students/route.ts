import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { courseOutline } from "@/app/dashboard/_lib/course";

export const dynamic = "force-dynamic";

/**
 * Jakzwite HQ reads every member's course progress from here, to track students and the
 * missions set for them. Read only. Guarded by ELITEFBA_HQ_SECRET (the same value is set on
 * HQ), sent as a bearer token.
 */
function authorised(req: Request): boolean {
  const secret = process.env.ELITEFBA_HQ_SECRET;
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!secret || !token || token.length !== secret.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(secret));
}

type Row = Record<string, unknown>;

export async function GET(req: Request) {
  if (!authorised(req)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const admin = createSupabaseAdminClient();
  if (!admin) return NextResponse.json({ error: "Service key not configured" }, { status: 503 });

  const users: Array<{ id: string; email?: string; created_at: string; last_sign_in_at?: string | null }> = [];
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) {
      console.error("[hq/students] listUsers", error.message);
      return NextResponse.json({ error: `listUsers: ${error.message}` }, { status: 500 });
    }
    users.push(...data.users);
    if (data.users.length < 200) break;
  }

  const [profiles, tabs, exams] = await Promise.all([
    admin.from("profiles").select("id, full_name, has_access"),
    admin.from("tab_completions").select("user_id, module_id, tab_id, completed_at"),
    admin.from("module_exam_passes").select("user_id, module_id, score_percent, passed_at"),
  ]);
  // A failed read is reported, not fatal, so HQ still gets everyone.
  const warnings = [
    profiles.error && `profiles: ${profiles.error.message}`,
    tabs.error && `tab_completions: ${tabs.error.message}`,
    exams.error && `module_exam_passes: ${exams.error.message}`,
  ].filter(Boolean) as string[];
  if (warnings.length) console.error("[hq/students]", warnings.join(" | "));

  const byUser = <T extends Row>(rows: T[] | null) => {
    const map = new Map<string, T[]>();
    for (const r of rows ?? []) {
      const id = String(r.user_id);
      map.set(id, [...(map.get(id) ?? []), r]);
    }
    return map;
  };
  const profileOf = new Map((profiles.data ?? []).map((p) => [String(p.id), p]));
  const tabsOf = byUser(tabs.data as Row[] | null);
  const examsOf = byUser(exams.data as Row[] | null);

  const students = users.map((u) => {
    const p = profileOf.get(u.id);
    return {
      id: u.id,
      email: u.email ?? "",
      name: (p?.full_name as string | null)?.trim() || null,
      hasAccess: !!p?.has_access,
      createdAt: u.created_at,
      lastSignInAt: u.last_sign_in_at ?? null,
      completed: (tabsOf.get(u.id) ?? []).map((t) => ({ module: String(t.module_id), tab: String(t.tab_id), at: String(t.completed_at) })),
      passed: (examsOf.get(u.id) ?? []).map((e) => ({ module: String(e.module_id), score: Number(e.score_percent), at: String(e.passed_at) })),
    };
  });

  return NextResponse.json({ course: courseOutline(), students, warnings }, { headers: { "cache-control": "no-store" } });
}
