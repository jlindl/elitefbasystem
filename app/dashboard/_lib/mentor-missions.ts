"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { getAuthClaims, getAuthUser } from "@/lib/supabase/auth-user";

/**
 * Missions set by the mentor in Jakzwite HQ ("complete modules 2 and 3 by Friday").
 * They live in HQ; this asks HQ for the signed-in member's missions and saves their tick.
 * Needs HQ_URL and ELITEFBA_HQ_SECRET. Without them the member simply sees none.
 */

export type MentorMission = {
  id: string;
  title: string;
  note: string | null;
  modules: Array<{ id: string; number: number; title: string }>;
  dueOn: string | null;
  completedAt: string | null;
  createdAt: string;
};

function hq() {
  const url = (process.env.HQ_URL || "https://jakzwite-hq.vercel.app").replace(/\/$/, "");
  const secret = process.env.ELITEFBA_HQ_SECRET;
  return secret ? { endpoint: `${url}/api/ingest/elitefba/missions`, headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" } } : null;
}

export async function getMyMentorMissions(): Promise<MentorMission[]> {
  const claims = await getAuthClaims();
  const conf = hq();
  if (!claims || !conf) return [];
  try {
    const res = await fetch(`${conf.endpoint}?student=${encodeURIComponent(claims.id)}`, { headers: conf.headers, cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) return [];
    const body = (await res.json()) as { missions?: MentorMission[] };
    return body.missions ?? [];
  } catch {
    return [];
  }
}

export async function setMentorMissionDone(missionId: string, done: boolean): Promise<{ ok: true } | { ok: false; error: string }> {
  // Full check with Supabase Auth: a revoked session can't tick anything.
  const user = await getAuthUser();
  const conf = hq();
  if (!user) return { ok: false, error: "Not signed in." };
  if (!conf) return { ok: false, error: "Missions aren't connected yet." };
  try {
    const res = await fetch(conf.endpoint, {
      method: "POST",
      headers: conf.headers,
      body: JSON.stringify({ missionId: String(missionId), studentId: user.id, done: !!done }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { ok: false, error: "Couldn't save that. Try again in a moment." };
  } catch {
    return { ok: false, error: "Couldn't save that. Try again in a moment." };
  }
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
