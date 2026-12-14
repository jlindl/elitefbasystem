"use client";

import Link from "next/link";
import { useOptimistic, useState, useTransition } from "react";
import { Calendar, Check, Target } from "@/app/components/icons";
import { setMentorMissionDone, type MentorMission } from "../_lib/mentor-missions";

/** Progress for one module, worked out on the server from the member's own lessons. */
export type ModuleProgress = { id: string; number: number; title: string; done: number; total: number; passed: boolean; locked: boolean };

function dueLabel(iso: string | null): { text: string; late: boolean } | null {
  if (!iso) return null;
  const due = new Date(`${iso}T23:59:59`);
  const days = Math.ceil((due.getTime() - Date.now()) / 86_400_000);
  const date = due.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  if (days < 0) return { text: `Was due ${date}`, late: true };
  if (days === 0) return { text: "Due today", late: false };
  if (days === 1) return { text: "Due tomorrow", late: false };
  return { text: `Due ${date}`, late: false };
}

function MissionCard({ mission, progress }: { mission: MentorMission; progress: Record<string, ModuleProgress> }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useOptimistic(!!mission.completedAt);
  const due = dueLabel(mission.dueOn);

  const toggle = () =>
    start(async () => {
      setError(null);
      setDone(!done);
      const res = await setMentorMissionDone(mission.id, !done);
      if (!res.ok) setError(res.error);
    });

  return (
    <article className={`rounded-3xl border p-5 sm:p-6 transition-colors ${done ? "border-line bg-surface-alt/50" : "border-line bg-surface"}`}>
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={toggle}
          disabled={pending}
          aria-pressed={done}
          aria-label={done ? `Mark "${mission.title}" as not done` : `Mark "${mission.title}" as done`}
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            done ? "border-accent bg-accent text-white" : "border-line text-transparent hover:border-accent"
          }`}
        >
          <Check size={16} />
        </button>
        <div className="min-w-0 flex-1">
          <h3 className={`font-display text-[1.15rem] font-semibold tracking-[-0.01em] ${done ? "text-ink-muted line-through decoration-1" : "text-ink"}`}>{mission.title}</h3>
          {mission.note && <p className="mt-1.5 whitespace-pre-line text-[0.925rem] leading-relaxed text-ink-muted">{mission.note}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[0.8rem]">
            {due && (
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${due.late && !done ? "bg-accent-soft text-accent" : "bg-surface-alt text-ink-muted"}`}>
                <Calendar size={13} /> {due.text}
              </span>
            )}
            {done && <span className="rounded-full bg-accent-soft px-2.5 py-1 text-accent">Done, nice work</span>}
          </div>

          {mission.modules.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {mission.modules.map((m) => {
                const p = progress[m.id];
                const pct = p && p.total ? Math.round((p.done / p.total) * 100) : 0;
                return (
                  <li key={m.id}>
                    <Link href={`/dashboard/modules/${m.id}`} className="block rounded-2xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent/50">
                      <span className="flex items-center justify-between gap-2">
                        <span className="min-w-0 truncate text-[0.875rem] font-medium text-ink">
                          Module {m.number}: {p?.title ?? m.title}
                        </span>
                        <span className="shrink-0 text-[0.75rem] text-ink-muted">{p?.passed ? "Exam passed" : p ? `${p.done}/${p.total}` : ""}</span>
                      </span>
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface-alt">
                        <span className="block h-full rounded-full bg-accent" style={{ width: `${p?.passed ? 100 : pct}%` }} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          {error && <p className="mt-3 text-[0.85rem] text-accent">{error}</p>}
        </div>
      </div>
    </article>
  );
}

export function MentorMissionList({ missions, progress }: { missions: MentorMission[]; progress: Record<string, ModuleProgress> }) {
  const open = missions.filter((m) => !m.completedAt);
  const done = missions.filter((m) => m.completedAt);
  if (!missions.length) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface-alt/40 px-4 py-12 text-center">
        <span aria-hidden className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-accent shadow-sm">
          <Target size={26} />
        </span>
        <h2 className="mt-4 font-display text-[1.2rem] font-semibold text-ink">No missions yet</h2>
        <p className="mt-2 max-w-[420px] text-[0.925rem] leading-relaxed text-ink-muted">
          When your mentor sets you a mission, it shows up here. Tick it off once you&rsquo;ve done it.
        </p>
        <Link href="/dashboard/modules" className="btn btn-primary mt-6">
          Go to your modules
        </Link>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display text-[1.25rem] font-semibold text-ink">To do {open.length > 0 && <span className="text-ink-muted">({open.length})</span>}</h2>
        <div className="mt-3 space-y-3">
          {open.length ? open.map((m) => <MissionCard key={m.id} mission={m} progress={progress} />) : <p className="text-[0.925rem] text-ink-muted">All done. Your mentor will set the next one.</p>}
        </div>
      </section>
      {done.length > 0 && (
        <section>
          <h2 className="font-display text-[1.25rem] font-semibold text-ink">Done <span className="text-ink-muted">({done.length})</span></h2>
          <div className="mt-3 space-y-3">
            {done.map((m) => (
              <MissionCard key={m.id} mission={m} progress={progress} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/** A small card for the dashboard home when there are open missions. */
export function MentorMissionsCard({ missions }: { missions: MentorMission[] }) {
  const open = missions.filter((m) => !m.completedAt);
  if (!open.length) return null;
  const next = open[0];
  const due = dueLabel(next.dueOn);
  return (
    <Link href="/dashboard/missions" className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 sm:p-6">
      <span aria-hidden className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <Target size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-accent">
          {open.length === 1 ? "1 mission from your mentor" : `${open.length} missions from your mentor`}
        </span>
        <span className="mt-1 block truncate font-display text-[1.1rem] font-semibold text-ink">{next.title}</span>
        {due && <span className={`mt-0.5 block text-[0.8rem] ${due.late ? "text-accent" : "text-ink-muted"}`}>{due.text}</span>}
      </span>
      <span className="shrink-0 text-[0.85rem] font-medium text-ink-muted group-hover:text-ink">Open</span>
    </Link>
  );
}
