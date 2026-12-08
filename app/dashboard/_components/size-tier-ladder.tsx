"use client";

import { useState } from "react";
import { FEES_CHECKED_NOTE, RATE_CARD_EFFECTIVE, SIZE_TIERS, gbp, tierFeeRange, type SizeTier } from "../_lib/fba-facts";

const NOTES: Record<SizeTier["id"], string> = {
  "light-envelope": "Very light, flat items. No peak fee.",
  "standard-envelope": "Many tightly packed flat bundles fit here. No peak fee.",
  "large-envelope":
    "Thicker bundles. Going over 2.5 cm thick costs 56p to 89p more per sale than a flat envelope on standard rates: the most common costly jump.",
  "extra-large-envelope": "Up to 6 cm thick. Still charged on real weight only.",
  "small-parcel":
    "Too big or too heavy for an envelope. Parcels are charged on the real weight or the dimensional weight, whichever is higher.",
  "standard-parcel": "Boxy items. Any side bigger than this makes it oversize, which costs more.",
};

const TONE: Record<SizeTier["id"], "green" | "amber" | "rose"> = {
  "light-envelope": "green",
  "standard-envelope": "green",
  "large-envelope": "amber",
  "extra-large-envelope": "amber",
  "small-parcel": "rose",
  "standard-parcel": "rose",
};

const TONES = {
  green: {
    border: "border-emerald-300",
    bg: "bg-emerald-50",
    chip: "bg-emerald-100 text-emerald-900",
    text: "text-emerald-900",
    activeBorder: "border-emerald-700",
  },
  amber: {
    border: "border-amber-300",
    bg: "bg-amber-50",
    chip: "bg-amber-100 text-amber-900",
    text: "text-amber-900",
    activeBorder: "border-amber-700",
  },
  rose: {
    border: "border-rose-300",
    bg: "bg-rose-50",
    chip: "bg-rose-100 text-rose-900",
    text: "text-rose-900",
    activeBorder: "border-rose-700",
  },
} as const;

const range = ([lo, hi]: [number, number]) => (lo === hi ? gbp(lo) : `${gbp(lo)} to ${gbp(hi)}`);
const dims = (t: SizeTier) => `Up to ${t.maxCm.join(" × ")} cm`;
const weight = (t: SizeTier) => (t.maxGrams >= 1000 ? `Up to ${(t.maxGrams / 1000).toString()} kg` : `Up to ${t.maxGrams} g`);

export function SizeTierLadder() {
  const [activeIdx, setActiveIdx] = useState(1);
  const active = SIZE_TIERS[activeIdx];
  const activeTone = TONES[TONE[active.id]];
  const nonPeak = tierFeeRange(active, "nonPeak");
  const peak = tierFeeRange(active, "peak");
  const peakDiffers = nonPeak[0] !== peak[0] || nonPeak[1] !== peak[1];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-rose-50/30 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-4">
        UK size tiers · Tap a tier
      </p>

      <div role="group" aria-label="Amazon UK standard size tiers" className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:gap-3">
        {SIZE_TIERS.map((tier, i) => {
          const tone = TONES[TONE[tier.id]];
          const isActive = activeIdx === i;
          const isCostlyJump = tier.id === "large-envelope";
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-pressed={isActive}
              className={`relative rounded-xl border-2 ${tone.bg} p-3 pt-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? `${tone.activeBorder} shadow-md motion-safe:-translate-y-0.5`
                  : `${tone.border} hover:shadow-sm motion-safe:hover:-translate-y-0.5`
              }`}
            >
              {isCostlyJump && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 inline-flex min-h-5 px-2 items-center rounded-full bg-rose-700 text-white font-mono text-[0.75rem] font-bold tracking-[0.06em] uppercase whitespace-nowrap shadow-sm">
                  <span aria-hidden>⚠️&nbsp;</span>Costly jump
                </span>
              )}
              <span className="block font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">Tier {i + 1}</span>
              <span className={`block font-display font-bold text-[0.95rem] leading-tight mt-1 ${tone.text}`}>{tier.name}</span>
              <span className="block font-display text-[1.05rem] font-bold text-ink mt-1.5">{range(tierFeeRange(tier))}</span>
              <span className="block text-[0.75rem] text-ink-muted mt-0.5 leading-tight">per unit, non-peak</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className={`mt-5 rounded-xl border-2 ${activeTone.activeBorder} bg-white/70 p-5`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
          <h4 className={`font-display text-lg font-bold ${activeTone.text}`}>{active.name}</h4>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold ${activeTone.chip}`}>
            Fee {range(nonPeak)}
          </span>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <div className="rounded-lg bg-slate-50 border border-line px-3 py-2">
            <dt className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">Max size</dt>
            <dd className="font-mono text-[0.9rem] text-ink mt-0.5">{dims(active)}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 border border-line px-3 py-2">
            <dt className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">Max weight</dt>
            <dd className="font-mono text-[0.9rem] text-ink mt-0.5">{weight(active)}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 border border-line px-3 py-2">
            <dt className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">Peak (15 Oct to 14 Jan)</dt>
            <dd className="font-mono text-[0.9rem] text-ink mt-0.5">{peakDiffers ? range(peak) : "No change"}</dd>
          </div>
        </dl>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">{NOTES[active.id]}</p>
      </div>

      <p className="mt-4 text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
        UK rates from Amazon&rsquo;s rate card effective {RATE_CARD_EFFECTIVE} (non-peak). From 15 October to 14 January,
        large envelopes and parcels cost 7p to 13p more. A 2% fuel and logistics surcharge is added to all fulfilment
        fees. Products priced £20 or less (£10 or less in Beauty, Grocery and Kitchen) pay about 24p to 40p less
        under Low-Price FBA if they ship as an envelope or a small parcel up to 400 g. Amazon&rsquo;s pricing page still
        shows an older size table; go by the rate card, which sets the fees. Cross a limit by a single millimetre and
        Amazon charges you for the next tier up. {FEES_CHECKED_NOTE}
      </p>
    </div>
  );
}
