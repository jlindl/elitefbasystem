"use client";

import { useState } from "react";

const BENEFITS = [
  {
    id: "trust",
    icon: "🤝",
    title: "Instant Trust",
    headline: "Customers trust Amazon, not you (and that's fine).",
    detail:
      "Shoppers don't know your seller name and they don't need to. The Prime badge tells them Amazon will deliver this item quickly and look after returns and customer service, so they don't need to know or trust you. It doesn't mean Amazon has checked or approved the product itself.",
    color: "blue",
  },
  {
    id: "filter",
    icon: "👁️",
    title: "The Prime Filter",
    headline: "Many shoppers switch on the Prime filter, so a non-Prime listing can vanish from their search.",
    detail:
      "Lots of shoppers, especially Prime members, tick the Prime filter when they search. If your offer doesn't carry the Prime badge, your listing drops out of those results completely, however cheap it is and however good its reviews.",
    color: "amber",
  },
  {
    id: "pricing",
    icon: "💷",
    title: "Premium Pricing",
    headline: "Prime buyers will often pay a little more for speed.",
    detail:
      "Prime customers want their items quickly. Many will pay a little more for a Prime item that arrives tomorrow than for a cheaper version that takes a week. The badge helps you hold a healthier margin without losing the sale.",
    color: "emerald",
  },
] as const;

const COLORS = {
  blue: {
    btnActive: "border-blue-700 bg-blue-100 text-blue-900",
    panelBorder: "border-blue-300",
    panelBg: "bg-gradient-to-br from-blue-50 to-blue-100/30",
    headline: "text-blue-800",
  },
  amber: {
    btnActive: "border-amber-700 bg-amber-100 text-amber-900",
    panelBorder: "border-amber-300",
    panelBg: "bg-gradient-to-br from-amber-50 to-amber-100/30",
    headline: "text-amber-900",
  },
  emerald: {
    btnActive: "border-emerald-700 bg-emerald-100 text-emerald-900",
    panelBorder: "border-emerald-300",
    panelBg: "bg-gradient-to-br from-emerald-50 to-emerald-100/30",
    headline: "text-emerald-800",
  },
} as const;

export function PrimeBadgeBenefits() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = BENEFITS[activeIdx];
  const c = COLORS[active.color];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-surface p-5 md:p-6">
      <div role="group" aria-label="What the Prime badge does for you" className="flex flex-wrap gap-2 mb-5">
        {BENEFITS.map((b, i) => {
          const isActive = activeIdx === i;
          const bc = COLORS[b.color];
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-pressed={isActive}
              className={`flex min-h-11 items-center gap-2 px-4 py-2 rounded-full border-2 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? `${bc.btnActive} font-semibold`
                  : "border-line bg-surface text-ink-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              <span aria-hidden className="text-lg">
                {b.icon}
              </span>
              <span className="text-[0.875rem]">{b.title}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className={`rounded-xl border-2 ${c.panelBorder} ${c.panelBg} p-5 md:p-6`}>
        <div className="flex items-start gap-4 mb-3">
          <span aria-hidden className="text-4xl flex-shrink-0">
            {active.icon}
          </span>
          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">Prime unlock</p>
            <h3 className="font-display text-xl font-bold text-ink mt-0.5">{active.title}</h3>
          </div>
        </div>
        <p className={`text-[length:calc(0.95rem*var(--lesson-scale,1))] font-semibold ${c.headline} mb-3`}>
          {active.headline}
        </p>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
}
