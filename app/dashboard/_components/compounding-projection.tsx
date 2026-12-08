"use client";

import { useState } from "react";
import { VAT_THRESHOLD, gbpWhole } from "../_lib/fba-facts";

type Key = "bundles" | "units" | "price" | "profit";

const SLIDERS: { key: Key; label: string; min: number; max: number; step: number; unit: string; default: number }[] = [
  { key: "bundles", label: "Active bundles", min: 1, max: 20, step: 1, unit: "", default: 5 },
  { key: "units", label: "Units per bundle per month", min: 30, max: 200, step: 10, unit: "", default: 80 },
  { key: "price", label: "Average sale price", min: 8, max: 40, step: 1, unit: "£", default: 16 },
  { key: "profit", label: "Net profit per unit", min: 2, max: 20, step: 1, unit: "£", default: 6 },
];

/** Show a heads-up once yearly sales are within this share of the VAT threshold. */
const APPROACHING_SHARE = 0.8;

export function CompoundingProjection() {
  const [values, setValues] = useState<Record<Key, number>>(
    () => Object.fromEntries(SLIDERS.map((s) => [s.key, s.default])) as Record<Key, number>,
  );
  const { bundles, units, price, profit } = values;

  const monthly = bundles * units * profit;
  const annual = monthly * 12;
  const perBundleMonthly = units * profit;
  const yearlySales = bundles * units * price * 12;
  const overThreshold = yearlySales > VAT_THRESHOLD;
  const approaching = !overThreshold && yearlySales >= VAT_THRESHOLD * APPROACHING_SHARE;
  const profitTooHigh = profit > price;

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-emerald-50/40 via-surface to-blue-50/30 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-1">
        Stacking bundles calculator
      </p>
      <p className="text-center text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-6">
        Slide the inputs to see what several bundles add up to. Example only: not a forecast or a promise of earnings.
      </p>

      <div aria-live="polite" aria-atomic="true">
        <div className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-white p-5 md:p-6 mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800">Monthly net profit</p>
              <p className="font-display text-4xl md:text-5xl font-bold text-emerald-900 mt-1 leading-none">{gbpWhole(monthly)}</p>
              <p className="text-[0.8125rem] text-emerald-800 mt-2 leading-snug">
                From {bundles} {bundles === 1 ? "bundle" : "bundles"} making roughly {gbpWhole(perBundleMonthly)} each per month.
              </p>
            </div>
            <div className="sm:border-l-2 sm:border-emerald-200 sm:pl-5">
              <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800">Over a year</p>
              <p className="font-display text-4xl md:text-5xl font-bold text-emerald-900 mt-1 leading-none">{gbpWhole(annual)}</p>
              <p className="text-[0.8125rem] text-emerald-800 mt-2 leading-snug">
                Projected over twelve months, before tax (Income Tax, or Corporation Tax for a company) and, if you&rsquo;re
                VAT-registered, before VAT.
              </p>
            </div>
          </div>
        </div>

        <div
          className={`rounded-xl border-2 px-4 py-3 mb-6 ${
            overThreshold ? "border-amber-400 bg-amber-50" : "border-line bg-surface"
          }`}
        >
          <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-muted">Estimated yearly sales</p>
          <p className="font-display text-2xl font-bold text-ink mt-0.5">{gbpWhole(yearlySales)}</p>
          <p className="text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted mt-1">
            Bundles × units × price × 12. VAT registration depends on your sales, not your profit.
          </p>
          {overThreshold && (
            <p className="mt-2 text-[length:calc(0.875rem*var(--lesson-scale,1))] font-semibold text-amber-950 leading-relaxed">
              <span aria-hidden>⚠️ </span>
              Over £90,000 of sales in 12 months? You must register for VAT, and about one-sixth of each sale then goes
              to HMRC, so the profit figures shown here are overstated at this level. Talk to an accountant before you get there.
            </p>
          )}
          {approaching && (
            <p className="mt-2 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink leading-relaxed">
              <span aria-hidden>💡 </span>
              You&rsquo;re getting close to the £90,000 VAT threshold. Plan for it now: once you&rsquo;re registered, about
              one-sixth of every standard-rated sale goes to HMRC.
            </p>
          )}
          {profitTooHigh && (
            <p className="mt-2 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink leading-relaxed">
              Your profit per unit is higher than your sale price, which can&rsquo;t happen. Lower the profit or raise the price.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {SLIDERS.map((s) => {
          const value = values[s.key];
          return (
            <div key={s.key}>
              <div className="flex items-baseline justify-between mb-2">
                <label htmlFor={`slider-${s.key}`} className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-muted">
                  {s.label}
                </label>
                <output htmlFor={`slider-${s.key}`} className="font-display text-lg font-bold text-ink">
                  {s.unit}
                  {value}
                </output>
              </div>
              <input
                id={`slider-${s.key}`}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={value}
                onChange={(e) => setValues((v) => ({ ...v, [s.key]: Number(e.target.value) }))}
                className="w-full accent-emerald-700"
              />
              <div aria-hidden className="flex justify-between font-mono text-[0.75rem] tracking-[0.08em] uppercase text-ink-muted mt-1">
                <span>
                  {s.unit}
                  {s.min}
                </span>
                <span>
                  {s.unit}
                  {s.max}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border-l-4 border-emerald-700 bg-emerald-100/50 px-4 py-3 mt-6">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800 mb-1">
          <span aria-hidden>💡 </span>What this shows
        </p>
        <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-emerald-900 leading-relaxed">
          A single bundle at the floor produces modest monthly cash. Five or ten validated bundles, each with its own
          listing and kept in stock by regular wholesale reorders, add up to a real business without needing staff or a
          warehouse of your own.
        </p>
      </div>
    </div>
  );
}
