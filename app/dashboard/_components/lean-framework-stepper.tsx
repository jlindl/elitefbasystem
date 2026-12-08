"use client";

import { useState } from "react";

const STEPS = [
  {
    num: 1,
    icon: "🌱",
    title: "Lean: Start Small",
    short: "Open with no monthly fee, go Professional before your first shipment",
    detail:
      "Keep your costs low while you learn. You can open your seller account on the Individual plan (no monthly fee, 75p per item sold) while Amazon checks your identity and you work through the course. Switch to the Professional plan (£25 a month plus VAT, about £30 if you're not VAT-registered) at the end of Module 4, before you create your first shipment, so any review of the upgrade has time to finish. Only Professional sellers can advertise, apply to sell in restricted categories and claim Amazon's new-seller credits (such as £80 towards shipping your first stock in with Amazon's partnered carrier), and from about 34 sales a month it's cheaper than paying 75p per item anyway. Module 2 shows you how to switch.",
    color: "blue",
  },
  {
    num: 2,
    icon: "📦",
    title: "Validate: Test 10 to 12 Bundles",
    short: "A small test batch of finished bundles",
    detail:
      "We don't buy hundreds of items. We buy enough from local retail and discount shops to make 10 to 12 finished bundles, exactly as the customer will receive them (for a 3-pack, that's 30 to 36 single items), and we keep every receipt. On the £20 example above, 12 bundles is about £72 of stock, plus a few pounds of bags and labels and your first month on the Professional plan: around £110 in total, and slow stock can usually be sold off to get most of that back.",
    color: "amber",
  },
  {
    num: 3,
    icon: "📈",
    title: "Scale: Reorder From Wholesale",
    short: "Bigger orders only once demand is proven",
    detail:
      "Send those 10 to 12 bundles to FBA. If they sell out fast, you have validated demand: reorder in bigger quantities from the brand's wholesale distributor, with proper invoices. If they don't sell, you review the data, clear the stock and have only risked a small, known amount.",
    color: "emerald",
  },
] as const;

const COLORS = {
  blue: {
    border: "border-blue-300",
    bg: "bg-blue-50",
    activeBg: "bg-blue-100",
    activeBorder: "border-blue-700",
    chip: "bg-blue-200 text-blue-900",
  },
  amber: {
    border: "border-amber-300",
    bg: "bg-amber-50",
    activeBg: "bg-amber-100",
    activeBorder: "border-amber-700",
    chip: "bg-amber-200 text-amber-900",
  },
  emerald: {
    border: "border-emerald-300",
    bg: "bg-emerald-50",
    activeBg: "bg-emerald-100",
    activeBorder: "border-emerald-700",
    chip: "bg-emerald-200 text-emerald-900",
  },
} as const;

export function LeanFrameworkStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STEPS[activeIdx];
  const ac = COLORS[active.color];

  return (
    <div className="my-8">
      <div role="group" aria-label="Lean, Validate, Scale: the three steps" className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {STEPS.map((s, i) => {
          const c = COLORS[s.color];
          const isActive = activeIdx === i;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-pressed={isActive}
              className={`relative rounded-2xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? `${c.activeBg} ${c.activeBorder} shadow-md motion-safe:-translate-y-0.5`
                  : `${c.bg} ${c.border} motion-safe:hover:-translate-y-0.5`
              }`}
            >
              <span className="flex items-center gap-3 mb-2">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${c.chip} text-[0.75rem] font-bold font-mono`}
                >
                  {s.num}
                </span>
                <span aria-hidden className="text-2xl">
                  {s.icon}
                </span>
                {isActive && (
                  <span aria-hidden className="ml-auto font-mono text-[0.75rem] font-bold uppercase tracking-[0.1em] text-ink">
                    Showing
                  </span>
                )}
              </span>
              <span className="block font-display text-[1.05rem] font-bold text-ink leading-tight">{s.title}</span>
              <span className="block text-[0.8125rem] text-ink-muted mt-1 leading-snug">{s.short}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className={`rounded-2xl border-2 ${ac.border} ${ac.bg} p-5 md:p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <span aria-hidden className="text-3xl">
            {active.icon}
          </span>
          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
              Step {active.num} of {STEPS.length}
            </p>
            <h3 className="font-display text-lg font-bold text-ink mt-0.5">{active.title}</h3>
          </div>
        </div>
        <p className="text-[length:calc(0.95rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
}
