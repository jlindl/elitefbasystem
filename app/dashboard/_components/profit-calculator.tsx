"use client";

import { useState } from "react";
import {
  FEES_CHECKED_NOTE,
  FLOOR,
  PROFESSIONAL_PLAN_ALL_IN,
  PROFESSIONAL_PLAN_PER_MONTH,
  VAT_THRESHOLD,
  fbaFee,
  feeStack,
  gbp,
  gbpWhole,
  referralFee,
  round2,
} from "../_lib/fba-facts";

// Example: a Kitchen 3-pack at £20 (15% referral fee), shipping as a small parcel of up to 900 g,
// Professional plan, seller not VAT-registered, non-peak fees. Made-up numbers, not earnings.
const SALE_PRICE = 20;
const COGS = 6;
const PREP_AND_SHIPPING_IN = 0.5;
const FEES = feeStack(referralFee("kitchen", SALE_PRICE), fbaFee("small-parcel", 900));
const COST_PER_UNIT = round2(COGS + FEES.amazonFees + FEES.vatOnFees + PREP_AND_SHIPPING_IN);
const PROFIT_PER_UNIT = round2(SALE_PRICE - COST_PER_UNIT);
const PROFIT_IF_YOU_FORGET = round2(SALE_PRICE - COGS - FEES.amazonFees);
const MARGIN = (PROFIT_PER_UNIT / SALE_PRICE) * 100;
const DEFAULT_UNITS_PER_MONTH = 80;

export function ProfitCalculator() {
  const [units, setUnits] = useState(DEFAULT_UNITS_PER_MONTH);

  const monthlyRevenue = units * SALE_PRICE;
  const monthlyCosts = units * COST_PER_UNIT + PROFESSIONAL_PLAN_ALL_IN;
  const monthlyProfit = monthlyRevenue - monthlyCosts;
  const yearlySales = monthlyRevenue * 12;
  const overVatThreshold = yearlySales > VAT_THRESHOLD;

  return (
    <div className="my-8 rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50/60 via-surface to-emerald-50/20 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">Worked example</p>
          <h3 className="font-display text-xl font-bold text-ink flex items-center gap-2 mt-0.5">
            <span aria-hidden>📦</span> A 3-Pack Bundle at £20
          </h3>
        </div>
        <span className="inline-flex min-h-8 px-3 items-center rounded-full font-mono text-[0.75rem] font-bold tracking-wider bg-emerald-100 text-emerald-800 whitespace-nowrap">
          Example
        </span>
      </div>

      <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Here is an example of the maths on a £20 3-pack. Your own numbers will be different, so always check them
        in Amazon&rsquo;s free Revenue Calculator before you buy any stock.
      </p>

      <div className="space-y-2">
        <Row label="Customer pays Amazon" value={SALE_PRICE} tint="positive" />
        <Row label="Your product cost (the 3 items)" value={COGS} tint="negative" />
        <Row
          label="Amazon's fees"
          detail={`Referral fee ${gbp(FEES.referral)}, FBA fee ${gbp(FEES.fulfilment)}, surcharges ${gbp(FEES.surcharges)}`}
          value={FEES.amazonFees}
          tint="negative"
        />
        <Row label="VAT on Amazon's fees (20%, if you're not VAT-registered)" value={FEES.vatOnFees} tint="negative" />
        <Row label="Prep, packaging and shipping to Amazon" value={PREP_AND_SHIPPING_IN} tint="negative" />
      </div>

      <div className="mt-4 pt-4 border-t-2 border-dashed border-emerald-300">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-base font-semibold text-ink">Profit per bundle</span>
          <span className="font-mono text-3xl font-bold text-emerald-700">{gbp(PROFIT_PER_UNIT)}</span>
        </div>
        <div className="mt-1 text-right text-[0.8125rem] text-ink-muted">
          Margin: <span className="font-mono font-bold text-ink">{MARGIN.toFixed(1)}%</span>
        </div>
        <p className="mt-3 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          Forget the VAT and prep lines and you&rsquo;d think this bundle made {gbp(PROFIT_IF_YOU_FORGET)}. It really
          makes {gbp(PROFIT_PER_UNIT)}.
        </p>
        <p className="mt-2 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          Our rule: a bundle must leave at least £{FLOOR.net} and a {FLOOR.margin * 100}% margin after every cost. This
          one only just passes, so in real life we&rsquo;d want more room. Lesson 6 covers the rule in full.
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-emerald-200">
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink-muted mb-4">
          Now see how the maths changes with the number sold. Drag the slider. It shows the sum, not a forecast: most new listings start well below the middle of this range.
        </p>

        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="units-per-month" className="text-[0.875rem] text-ink-muted">
            Bundles sold per month
          </label>
          <output htmlFor="units-per-month" className="font-mono text-[1.05rem] font-bold text-ink">
            {units}
          </output>
        </div>
        <input
          id="units-per-month"
          type="range"
          min={0}
          max={400}
          step={10}
          value={units}
          onChange={(e) => setUnits(parseInt(e.target.value, 10))}
          className="w-full accent-emerald-700 cursor-pointer"
        />

        <div aria-live="polite" aria-atomic="true">
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Tile label="Monthly sales" value={monthlyRevenue} tint="neutral" />
            <Tile label="Monthly costs" value={monthlyCosts} tint="negative" />
            <Tile label="Monthly profit" value={monthlyProfit} tint={monthlyProfit < 0 ? "negative" : "positive"} emphasis />
          </div>

          <p className="mt-5 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
            At {units} bundles a month, this example listing would leave about {gbpWhole(monthlyProfit)} a month after
            the Professional plan (£{PROFESSIONAL_PLAN_PER_MONTH} a month plus VAT, about £30 if you&rsquo;re not
            VAT-registered), before storage, returns, any advertising and Income Tax.
          </p>

          {overVatThreshold && (
            <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-amber-950 leading-relaxed">
              <span aria-hidden>⚠️ </span>
              At this level your sales would be about {gbpWhole(yearlySales)} a year, over the {gbpWhole(VAT_THRESHOLD)} VAT threshold.
              You would have to register for VAT, which changes these numbers (Lesson 6 explains).
            </p>
          )}
        </div>

        <p className="mt-5 text-[0.8125rem] text-ink-muted leading-relaxed">
          Example with made-up numbers, not earnings: a Kitchen 3-pack (15% referral fee) that ships as a small parcel
          of up to 900 g, on the Professional plan, seller not VAT-registered, non-peak fees. From 15 October to 14 January Amazon charges slightly higher peak
          FBA fees, so its Revenue Calculator may show a few pence more. Storage isn&rsquo;t shown: on a bundle this
          size it&rsquo;s pennies a month (Lesson 4 shows the sum). {FEES_CHECKED_NOTE}
        </p>
      </div>
    </div>
  );
}

function Row({
  label,
  detail,
  value,
  tint,
}: {
  label: string;
  detail?: string;
  value: number;
  tint: "positive" | "negative";
}) {
  const sign = tint === "negative" ? "-" : "";
  const color = tint === "negative" ? "text-rose-700" : "text-ink";
  return (
    <div className="flex items-baseline justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/70 border border-emerald-100">
      <span className="min-w-0">
        <span className="block text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink-muted">{label}</span>
        {detail && <span className="block text-[0.8125rem] text-ink-muted mt-0.5">{detail}</span>}
      </span>
      <span className={`font-mono text-[1.05rem] font-bold whitespace-nowrap ${color}`}>
        {sign}
        {gbp(value)}
      </span>
    </div>
  );
}

function Tile({
  label,
  value,
  tint,
  emphasis,
}: {
  label: string;
  value: number;
  tint: "positive" | "negative" | "neutral";
  emphasis?: boolean;
}) {
  const color = tint === "positive" ? "text-emerald-700" : tint === "negative" ? "text-rose-700" : "text-ink";
  const bg =
    tint === "positive"
      ? "bg-emerald-50 border-emerald-300"
      : tint === "negative"
      ? "bg-rose-50 border-rose-200"
      : "bg-surface border-line";
  return (
    <div className={`rounded-xl border-2 p-3.5 ${bg}`}>
      <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle leading-tight">{label}</p>
      <p className={`mt-1 font-mono font-bold ${color} ${emphasis ? "text-2xl" : "text-xl"}`}>{gbpWhole(value)}</p>
    </div>
  );
}
