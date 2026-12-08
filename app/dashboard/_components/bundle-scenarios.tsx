"use client";

import { useState } from "react";
import {
  FEES_CHECKED_NOTE,
  FLOOR,
  REFERRAL_CATEGORIES,
  dimensionalWeightGrams,
  fbaFee,
  feeStack,
  gbp,
  referralFee,
  referralRate,
  round2,
  sizeTier,
  type FeeStack,
  type ReferralCategory,
  type SizeTierId,
} from "../_lib/fba-facts";

// Made-up examples to show the maths (not products to copy or earnings to expect).
// Non-peak fees, Professional plan, seller not VAT-registered.
type ScenarioInput = {
  id: string;
  letter: string;
  title: string;
  bundle: string;
  category: ReferralCategory;
  tier: SizeTierId;
  /** Shipping weight used for the fee: real weight, or dimensional weight for parcels if higher. */
  shippingGrams: number;
  lowPrice: boolean;
  tierNote: string;
  sale: number;
  prep: number;
  cogs: number;
  badge?: { label: string; tone: "good" | "caution" };
  takeaway: string;
};

const INPUTS: ScenarioInput[] = [
  {
    id: "flat",
    letter: "A",
    title: "The Small Flat Multipack",
    bundle: "Three decks of plain, unbranded playing cards, 290 g, wrapped tightly in a slim polybag so the pack is only 2 cm thick.",
    category: "toysGames",
    tier: "standard-envelope",
    shippingGrams: 290,
    lowPrice: true,
    tierNote: "Standard envelope, Low-Price FBA rate (priced £20 or less)",
    sale: 9.99,
    prep: 0.5,
    cogs: 3.0,
    takeaway:
      "Flat and light keeps the fees low, and Low-Price FBA cuts them further. But at £9.99 there isn't enough left to reach our £5 floor. Price matters as much as size.",
  },
  {
    id: "bulky",
    letter: "B",
    title: "The Bulky Parcel Bundle",
    bundle: "Three large plastic storage boxes with lids, nested together in a 42 × 30 × 25 cm carton weighing 2.4 kg.",
    category: "homeProducts",
    tier: "standard-parcel",
    shippingGrams: Math.max(2400, dimensionalWeightGrams(42, 30, 25)),
    lowPrice: false,
    tierNote: "Standard parcel, charged on its 6.3 kg dimensional weight",
    sale: 24.99,
    prep: 1.5,
    cogs: 11.0,
    badge: { label: "Bulky", tone: "caution" },
    takeaway:
      "The price is £15 higher than Scenario A, but this bundle costs more to buy, to ship in and to store: each unit takes about 1.1 cubic feet of shelf, so storage adds about 85p a month (about £1.68 from October to December). Make one side longer than 45 cm and it becomes oversize, where fees rise with every kilogram.",
  },
  {
    id: "compact",
    letter: "C",
    title: "The Compact Higher-Value Bundle",
    bundle: "An unbranded precision screwdriver kit paired with a matching zip case: 22 × 14 × 3.5 cm and 450 g.",
    category: "toolsHomeImprovement",
    tier: "large-envelope",
    shippingGrams: 450,
    lowPrice: false,
    tierNote: "Large envelope (up to 4 cm thick)",
    sale: 24.99,
    prep: 0.5,
    cogs: 8.0,
    badge: { label: "Sweet spot", tone: "good" },
    takeaway:
      "This is the sweet spot: a higher price in a small, light pack. Before you copy the idea, check in Seller Central that you're allowed to list the product and brand, and buy only from suppliers who give you invoices.",
  },
];

type Scenario = ScenarioInput & { fees: FeeStack; profit: number; margin: number; clearsFloor: boolean };

const SCENARIOS: Scenario[] = INPUTS.map((s) => {
  const fees = feeStack(referralFee(s.category, s.sale), fbaFee(s.tier, s.shippingGrams, { lowPrice: s.lowPrice }));
  const profit = round2(s.sale - fees.amazonFees - fees.vatOnFees - s.prep - s.cogs);
  const margin = (profit / s.sale) * 100;
  return { ...s, fees, profit, margin, clearsFloor: profit >= FLOOR.net && margin >= FLOOR.margin * 100 };
});

const BADGE = {
  good: "bg-emerald-700 text-white",
  caution: "bg-amber-800 text-white",
} as const;

export function BundleScenarios() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const active = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const ratePct = Math.round(referralRate(active.category, active.sale) * 100);

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-emerald-50/30 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-1">
        Example bundle scenarios · Tap a card
      </p>
      <p className="text-center text-[0.8125rem] text-ink-muted mb-4">Example: made-up numbers, not earnings.</p>

      <div role="group" aria-label="Bundle scenarios" className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        {SCENARIOS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              aria-pressed={isActive}
              className={`relative rounded-2xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? "border-orange-700 bg-accent-soft shadow-md motion-safe:-translate-y-0.5"
                  : "border-line bg-surface hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              }`}
            >
              {s.badge && (
                <span
                  className={`absolute -top-2.5 right-4 inline-flex min-h-5 px-2 items-center rounded-full font-mono text-[0.75rem] font-bold tracking-[0.08em] uppercase shadow-sm ${BADGE[s.badge.tone]}`}
                >
                  <span aria-hidden>{s.badge.tone === "good" ? "✓ " : "⚠ "}</span>
                  {s.badge.label}
                </span>
              )}
              <span className="block font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">Scenario {s.letter}</span>
              <span className="block font-display text-[1rem] font-bold text-ink leading-tight mt-1">{s.title}</span>
              <span className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-ink">{s.margin.toFixed(1)}%</span>
                <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">margin</span>
              </span>
              <span className="block text-[0.8125rem] text-ink-muted mt-0.5">{gbp(s.profit)} net per unit</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="rounded-xl border-2 border-accent/30 bg-white/70 p-5">
        <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">
          Scenario {active.letter} · {REFERRAL_CATEGORIES[active.category].name} · {sizeTier(active.tier).name}
        </p>
        <h4 className="font-display text-xl font-bold text-ink mt-0.5 leading-tight">{active.title}</h4>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed mt-2 italic">{active.bundle}</p>

        <dl className="mt-4 rounded-lg border border-line bg-slate-50/60 divide-y divide-line font-mono text-[0.875rem]">
          <Row label="Sale price" value={gbp(active.sale)} positive />
          <Row label={`Referral fee (${REFERRAL_CATEGORIES[active.category].name}, ${ratePct}%)`} value={`-${gbp(active.fees.referral)}`} />
          <Row label={`FBA fulfilment fee (${active.tierNote})`} value={`-${gbp(active.fees.fulfilment)}`} />
          <Row label="Surcharges (2% fuel and logistics, 2% digital services)" value={`-${gbp(active.fees.surcharges)}`} />
          <Row label="VAT on Amazon's fees (20%, if you're not VAT-registered)" value={`-${gbp(active.fees.vatOnFees)}`} />
          <Row label="Prep, packaging and shipping to Amazon" value={`-${gbp(active.prep)}`} />
          <Row label="Product cost" value={`-${gbp(active.cogs)}`} />
          <div className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 bg-emerald-50">
            <dt className="font-display text-[0.95rem] font-bold text-emerald-900 not-italic">Net profit per unit</dt>
            <dd className="font-display text-lg font-bold text-emerald-900">{gbp(active.profit)}</dd>
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5 bg-emerald-100/60">
            <dt className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-emerald-900">Profit margin</dt>
            <dd className="font-display text-base font-bold text-emerald-900">{active.margin.toFixed(1)}%</dd>
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5">
            <dt className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-muted">Our floor: £5 and 30% (Lesson 6)</dt>
            <dd className={`font-display text-[0.95rem] font-bold ${active.clearsFloor ? "text-emerald-800" : "text-rose-800"}`}>
              {active.clearsFloor ? "Clears it" : "Falls short"}
            </dd>
          </div>
        </dl>

        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-amber-950 leading-relaxed">
          <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase block mb-1">
            <span aria-hidden>🎯 </span>Operator takeaway
          </span>
          {active.takeaway}
        </div>
      </div>

      <p className="mt-4 text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
        Non-peak fees, Professional plan, seller not VAT-registered. Check every product&rsquo;s category and fees in
        Amazon&rsquo;s Revenue Calculator before you buy: the category sets both the referral rate and the Low-Price FBA
        limit. {FEES_CHECKED_NOTE}
      </p>
    </div>
  );
}

function Row({ label, value, positive = false }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5">
      <dt className="text-ink-muted font-sans text-[length:calc(0.85rem*var(--lesson-scale,1))]">{label}</dt>
      <dd className={positive ? "text-ink font-semibold" : "text-rose-700"}>{value}</dd>
    </div>
  );
}
