"use client";

import { useState } from "react";
import { M3, fmt } from "./module-3-numbers";

type Metric = {
  id: string;
  icon: string;
  name: string;
  what: string;
  howToRead: string;
  greenZone: string;
  redZone: string;
};

const METRICS: Metric[] = [
  {
    id: "monthly-sales",
    icon: "📦",
    name: "Monthly Sales (units)",
    what:
      "Helium 10's own estimate of how many units of each listing sold in the last 30 days. It's a model's estimate, not Amazon data.",
    howToRead:
      "Look across the top 10 listings for your search, not just one. A single unusual listing tells you nothing; the pattern across competitors tells you the market size. Check the estimate against the BSR and any 'bought in past month' line Amazon shows.",
    greenZone: `The top single-unit listing in your niche sells ${fmt(M3.topSingleMonthlySales)} or more a month. That's enough demand to be worth checking for an existing pack. Your bundle doesn't need to match it.`,
    redZone: `The top single-unit listing sells under ${fmt(M3.topSingleMonthlySales)} a month. The niche is probably too small for a bundle to sell steadily.`,
  },
  {
    id: "monthly-revenue",
    icon: "💷",
    name: "Monthly Revenue (£)",
    what:
      "Estimated monthly revenue for the listing: the estimated units sold multiplied by the current price.",
    howToRead:
      "A quick sanity check. If a listing shows £20,000 a month in revenue and your bundle would sell at twice the price, even a small share of that market can be worth having.",
    greenZone:
      "Total revenue across the top 5 single-unit listings is over £30,000 a month. There is real money on the table.",
    redZone:
      "The top 5 single-unit listings together make under £5,000 a month. Even taking 10% of that with your bundle gives you under £500 a month in sales, which is too small to be worth your time and stock money.",
  },
  {
    id: "bsr",
    icon: "📊",
    name: "Best Seller Rank (BSR)",
    what:
      "Amazon's ranking of how well each listing sells in its main category, updated hourly. A lower number means more sales.",
    howToRead:
      "BSR is a rank, not a sales count. The same BSR means very different sales in different categories, and fewer sales in the UK than in the US. For a sales figure, use X-Ray's estimate or the 'bought in past month' line Amazon shows on many listings.",
    greenZone: `The top single-unit BSR is under ${fmt(M3.bsrWorthALook)} in its main category: worth a closer look.`,
    redZone: `The top single-unit BSR is over ${fmt(M3.bsrTooSlow)} in its main category. The listing barely moves; building a bundle around it ties up stock money you may never see again.`,
  },
  {
    id: "reviews",
    icon: "⭐",
    name: "Review Count",
    what: "How many reviews each listing has collected since launch.",
    howToRead:
      "A rough guide to how long the listing has been live and how much real demand exists. Compare it with the launch date if Helium 10 shows one.",
    greenZone: `The top single-unit listings each have at least ${fmt(M3.minReviews)} reviews: a market with real, steady demand rather than a fad.`,
    redZone: `The top listings have under ${fmt(M3.minReviews)} reviews despite a strong sales rank (a low BSR number). They're probably new listings running launch promotions, so real demand hasn't settled yet.`,
  },
];

type Step = {
  num: number;
  title: string;
  detail: string;
};

const SETUP_STEPS: Step[] = [
  {
    num: 1,
    title: "Install the extension",
    detail:
      "Go to the Chrome Web Store and search 'Helium 10'. Install the official extension. It's free to install.",
  },
  {
    num: 2,
    title: "Create a free Helium 10 account",
    detail:
      "Go to helium10.com and create a free account. It includes a limited number of X-Ray uses (10 at the time of writing), which is enough for spot checks on your final shortlist.",
  },
  {
    num: 3,
    title: "Connect to Seller Central (optional: skip it for now)",
    detail:
      "Skip this for now: nothing in Module 3 needs it. If you connect it later, you're giving Helium 10 permission to read your sales data. Only connect tools you trust, and remember you can remove access at any time in Seller Central's app settings.",
  },
  {
    num: 4,
    title: "Pin the extension to your browser bar",
    detail:
      "Click the puzzle-piece icon in Chrome, find Helium 10, and click the pin. The Helium 10 icon now sits in your toolbar, ready to use on any Amazon page.",
  },
];

export function Helium10Walkthrough() {
  const [activeId, setActiveId] = useState<string>(METRICS[0].id);
  const active = METRICS.find((m) => m.id === activeId) ?? METRICS[0];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-lime-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle mb-1">
        <span aria-hidden="true">🧪 </span>Helium 10 X-Ray, Section by Section
      </p>
      <p className="text-center text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        The Chrome extension overlays Helium 10&rsquo;s sales estimates, BSR
        and revenue on an Amazon search page. Tap a metric to see how to read
        it.
      </p>

      <div className="rounded-2xl border-2 border-lime-200 bg-white p-5 mb-5">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-lime-800 mb-3">
          Four-step setup
        </p>
        <ol className="space-y-2.5">
          {SETUP_STEPS.map((s) => (
            <li key={s.num} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex-shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full bg-lime-800 text-white font-display text-sm font-bold"
              >
                {s.num}
              </span>
              <div className="flex-1">
                <p className="font-display font-semibold text-ink leading-tight">
                  {s.title}
                </p>
                <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed mt-0.5">
                  {s.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="group"
        aria-label="X-Ray metrics"
        className="grid grid-cols-2 gap-2.5 mb-5"
      >
        {METRICS.map((m) => {
          const isActive = activeId === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveId(m.id)}
              aria-pressed={isActive}
              className={`relative rounded-xl border-2 p-3 text-left transition-colors duration-200 ${
                isActive
                  ? "border-lime-700 bg-lime-50 ring-4 ring-lime-300/30 motion-safe:-translate-y-0.5 shadow-md"
                  : "border-line bg-surface hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                {m.icon}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime-800 text-[0.75rem] font-bold text-white"
                >
                  ✓
                </span>
              )}
              <span
                className={`mt-2 block font-display text-[length:calc(0.85rem*var(--lesson-scale,1))] font-bold leading-tight ${
                  isActive ? "text-lime-900" : "text-ink"
                }`}
              >
                {m.name}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${active.name}`}
      </p>

      <div className="rounded-2xl border-2 border-lime-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-3 mb-3 pb-3 border-b border-line">
          <span aria-hidden="true" className="text-3xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-lime-800">
              X-Ray metric
            </p>
            <h3 className="font-display text-lg font-bold text-ink leading-tight">
              {active.name}
            </h3>
          </div>
        </div>

        <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-lime-800 mb-1.5">
          What it shows
        </p>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          {active.what}
        </p>

        <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-lime-800 mt-4 mb-1.5">
          How to read it
        </p>
        <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          {active.howToRead}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
          <div className="rounded-lg border-2 border-emerald-200 bg-emerald-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800 mb-1.5">
              <span aria-hidden="true">🟢 </span>Healthy market
            </p>
            <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-emerald-900 leading-relaxed">
              {active.greenZone}
            </p>
          </div>
          <div className="rounded-lg border-2 border-rose-200 bg-rose-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-rose-800 mb-1.5">
              <span aria-hidden="true">🔴 </span>Skip the niche
            </p>
            <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">
              {active.redZone}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-[0.75rem] text-ink-subtle italic leading-snug">
        {`Free accounts get a limited number of X-Ray uses (10 at the time of writing): save them for your final shortlist. Thresholds are Module 3 rules of thumb, not Helium 10 figures. Checked ${M3.checked}.`}
      </p>
    </div>
  );
}
