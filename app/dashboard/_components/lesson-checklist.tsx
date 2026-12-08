"use client";

import { useId, type ReactNode } from "react";
import { useLocalValue, writeLocal } from "../_lib/use-local-store";

type Item = { id: string; content: ReactNode };

function parse(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/**
 * A run of to-do items in a lesson ("Do this now"), as real checkboxes. Ticks are remembered on
 * this device, so members can come back to the list while they work through the steps.
 */
export function LessonChecklist({ storageKey, items }: { storageKey: string; items: Item[] }) {
  const done = new Set(parse(useLocalValue(storageKey)));
  const baseId = useId();
  const count = items.filter((i) => done.has(i.id)).length;

  function toggle(id: string, on: boolean) {
    const next = new Set(done);
    if (on) next.add(id);
    else next.delete(id);
    writeLocal(storageKey, JSON.stringify([...next]));
  }

  return (
    <div className="max-w-[68ch]">
      <ul role="list" className="space-y-2.5">
        {items.map((item, n) => {
          const id = `${baseId}-${n}`;
          const checked = done.has(item.id);
          return (
            <li key={item.id} data-read="">
              <label
                htmlFor={id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  checked ? "border-emerald-200 bg-emerald-50" : "border-line bg-surface hover:border-ink/25"
                }`}
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => toggle(item.id, e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                    checked ? "border-emerald-700 bg-emerald-700 text-white" : "border-ink/30 bg-surface"
                  }`}
                >
                  {checked && (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                <span className="min-w-0 text-[length:calc(1rem*var(--lesson-scale,1))] leading-relaxed text-ink">{item.content}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {items.length > 1 && (
        <p className="mt-2 pl-1 text-[0.875rem] font-medium text-ink-muted">
          {count === items.length ? "All done. Nice work." : `${count} of ${items.length} done`}
        </p>
      )}
    </div>
  );
}
