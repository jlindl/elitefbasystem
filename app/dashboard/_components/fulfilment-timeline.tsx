"use client";

import { useState } from "react";

// The timings are illustrative: Amazon doesn't publish stage-by-stage times.
const STAGES = [
  {
    time: "Second 0",
    icon: "👆",
    title: "Customer Clicks Buy",
    short: "Order placed",
    detail:
      "A customer finds your listing and clicks Buy Now on Amazon.co.uk. Payment goes through Amazon's own checkout.",
  },
  {
    time: "Seconds 1-5",
    icon: "🔀",
    title: "Instant Order Routing",
    short: "Backend dispatch",
    detail:
      "Amazon's software sends the order to a warehouse holding your stock. You don't need to log in or approve a single thing.",
  },
  {
    time: "Minutes 1-30",
    icon: "🤖",
    title: "Robotic Retrieval",
    short: "Pick from shelf",
    detail:
      "Robots and picking staff find your item on the shelves and bring it to a packing station.",
  },
  {
    time: "Minutes 30-45",
    icon: "📦",
    title: "Quality Check and Packing",
    short: "Box and seal",
    detail: "The item is scanned for accuracy, placed into an Amazon box and sealed for dispatch.",
  },
  {
    time: "Hours 1-4",
    icon: "🚛",
    title: "Sorting and Vehicle Load",
    short: "On the road",
    detail:
      "The parcel is sorted onto a delivery vehicle in Amazon's network and routed towards the customer's address.",
  },
  {
    time: "Usually the next day",
    icon: "🏠",
    title: "Delivered",
    short: "On the doorstep",
    detail:
      "The parcel arrives on the customer's doorstep, usually the next day for Prime members. You pay a per-unit FBA fulfilment fee (plus small surcharges) for all of this, which turns a major operational headache into a predictable cost.",
  },
] as const;

export function FulfilmentTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STAGES[activeIdx];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-blue-50/40 via-surface to-emerald-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-5">
        From order to doorstep · Illustrative timings · Tap any stage
      </p>

      <div className="relative">
        <div aria-hidden className="hidden md:block absolute top-7 left-7 right-7 h-0.5 bg-line" />
        <div role="group" aria-label="Stages of an FBA order" className="grid grid-cols-2 md:grid-cols-6 gap-3 relative">
          {STAGES.map((s, i) => {
            const isActive = activeIdx === i;
            const isPast = i < activeIdx;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActiveIdx(i)}
                className="flex flex-col items-center rounded-xl text-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                aria-pressed={isActive}
              >
                <span
                  aria-hidden
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-full border-2 text-2xl transition-all duration-200 ${
                    isActive
                      ? "border-orange-700 bg-accent-soft shadow-lg ring-4 ring-orange-700/20 motion-safe:scale-110"
                      : isPast
                      ? "border-emerald-300 bg-emerald-50"
                      : "border-line bg-surface hover:border-ink/30 hover:bg-surface-alt"
                  }`}
                >
                  {s.icon}
                </span>
                <span
                  className={`mt-2 block font-mono text-[0.75rem] tracking-[0.12em] uppercase ${
                    isActive ? "text-orange-800 font-bold" : "text-ink-subtle"
                  }`}
                >
                  {s.time}
                </span>
                <span
                  className={`block text-[0.75rem] mt-0.5 leading-tight ${isActive ? "text-ink font-medium" : "text-ink-muted"}`}
                >
                  {s.short}
                </span>
                <span className="sr-only">{`: ${s.title}`}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="mt-6 rounded-xl border-2 border-accent/40 bg-white/70 p-5">
        <div className="flex items-center gap-3 mb-2">
          <span aria-hidden className="text-2xl">
            {active.icon}
          </span>
          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-orange-800">{active.time}</p>
            <h4 className="font-display text-lg font-bold text-ink">{active.title}</h4>
          </div>
        </div>
        <p className="text-[length:calc(0.95rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
}
