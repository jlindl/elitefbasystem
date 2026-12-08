"use client";

import { useState } from "react";
import { FACTS_LAST_CHECKED, PRIME } from "../_lib/fba-facts";

// Only figures with a named, dated source. Checked November 2026.
const STATS = [
  {
    icon: "💷",
    value: `£${PRIME.pricePerYear}`,
    label: `A year for Prime (or £${PRIME.pricePerMonth} a month)`,
    detail: `UK Prime costs £${PRIME.pricePerYear} a year or £${PRIME.pricePerMonth} a month. People who pay for it want their money's worth, so they look for the Prime badge when they shop.`,
    source: "About Amazon UK",
  },
  {
    icon: "🏠",
    value: "46%",
    label: "Of UK homes have Prime Video",
    detail: `${PRIME.ukHomesWithPrimeVideoMillions} million UK homes (${PRIME.ukHomesWithPrimeVideo}) had Prime Video in mid-2026. Prime Video comes with a Prime membership (it can also be bought on its own), so this is the best public guide to how many homes have Prime: close to half.`,
    source: "Barb, Q2 2026",
  },
  {
    icon: "📦",
    value: "3 in 4",
    label: "FBA orders arrive in a day or less",
    detail:
      "Amazon says 3 out of 4 FBA orders in its main European stores, including the UK, arrive in one day or less. That speed is what the Prime badge promises the shopper.",
    source: "Amazon, 2024 figures",
  },
  {
    icon: "⚡",
    value: "One-Day",
    label: "The default for Prime members",
    detail:
      "Unlimited One-Day delivery is the default for Prime members on millions of items, and Same-Day delivery covers over a million items in more than 80 UK towns and cities.",
    source: "About Amazon UK",
  },
] as const;

export function PrimeStatsCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STATS[activeIdx];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-blue-50/40 via-surface to-purple-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-4">
        Prime by the numbers · Tap any figure
      </p>

      <div role="group" aria-label="Prime facts" className="grid grid-cols-2 gap-3 mb-5">
        {STATS.map((s, i) => {
          const isActive = activeIdx === i;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-pressed={isActive}
              className={`rounded-2xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? "border-orange-700 bg-accent-soft shadow-md motion-safe:-translate-y-0.5"
                  : "border-line bg-surface hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden className="text-2xl">
                {s.icon}
              </span>
              <span
                className={`mt-1.5 block font-display text-2xl md:text-[1.75rem] font-bold leading-tight ${
                  isActive ? "text-orange-800" : "text-ink"
                }`}
              >
                {s.value}
              </span>
              <span className="block text-[0.8125rem] text-ink-muted mt-1 leading-tight">{s.label}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="rounded-xl border-2 border-accent/30 bg-white/70 p-5">
        <div className="flex items-start gap-3 mb-2">
          <span aria-hidden className="text-2xl">
            {active.icon}
          </span>
          <div>
            <p className="font-display text-xl font-bold text-orange-800 leading-tight">{active.value}</p>
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-muted mt-0.5">{active.label}</p>
          </div>
        </div>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed mt-3">{active.detail}</p>
        <p className="mt-3 text-[0.8125rem] text-ink-muted">Source: {active.source}.</p>
      </div>

      <p className="mt-4 text-center text-[0.8125rem] text-ink-muted">Figures checked: {FACTS_LAST_CHECKED}.</p>
    </div>
  );
}
