"use client";

import { useState } from "react";

type Finding = { label: string; value: string; emoji: string };
type Step = { number: number; title: string; description: string; cost: string };
type Milestone = { milestone: string; timeframe: string; icon: string };

type Phase = {
  id: number;
  phase: string;
  subtitle: string;
  icon: string;
  tone: "blue" | "purple" | "emerald";
  duration: string;
  description?: string;
  findings?: Finding[];
  steps?: Step[];
  milestones?: Milestone[];
  outcomes?: string[];
  keyInsights: string[];
  learnIt: string;
};

const PHASES: Phase[] = [
  {
    id: 1,
    phase: "The Discovery",
    subtitle: "Spotting the Value Gap",
    icon: "🔍",
    tone: "blue",
    duration: "1 to 2 weeks",
    description:
      "While doing physical shelf research, we looked at high-turnover, everyday products and noticed a big value gap between the shop shelf and Amazon.",
    findings: [
      { label: "Shop price per unit", value: "£1 to £5", emoji: "🏪" },
      { label: "Amazon competitors", value: "30+ sellers", emoji: "⚔️" },
      { label: "Customer demand", value: "Multi-packs preferred", emoji: "📦" },
    ],
    keyInsights: [
      "Single units were stuck in price wars between 30+ sellers",
      "Customers wanted convenient bundles, not individual units",
      "The opportunity was a multi-unit value pack",
    ],
    learnIt: "Module 3 teaches this research, step by step.",
  },
  {
    id: 2,
    phase: "The Validation Bundle",
    subtitle: "The Strategy in 3 Key Steps",
    icon: "📋",
    tone: "purple",
    duration: "2 to 4 weeks",
    description:
      "Once we spotted the gap, we built a deliberately small, low-risk test: a brand-new bundle with its own ASIN. The whole point of this phase is to prove demand before putting real money into stock or branding.",
    steps: [
      {
        number: 1,
        title: "Barcode or Exemption",
        description:
          "The bundle needs its own product ID: its own barcode (a GTIN, the number under a shop barcode, bought from GS1 UK) or an approved GTIN exemption, because the barcodes on the items inside can't identify the bundle. Exemptions only cover products with no GS1 barcode.",
        cost: "Varies",
      },
      {
        number: 2,
        title: "The Right Brand",
        description:
          "The listing goes under the brand Amazon's rules require. 'Generic' is only for products with no brand on them at all, never a way to skip trade mark costs.",
        cost: "Free",
      },
      {
        number: 3,
        title: "Test Batch",
        description:
          "Bought enough from retail shelves to make 12 finished bundles (about £60 to £100 of stock), then bagged, labelled and shipped them to Amazon. Every receipt was kept, though Amazon may not accept a shop receipt as proof of where stock came from, which is one reason to move to wholesale invoices as soon as a test works.",
        cost: "£60 to £100",
      },
    ],
    keyInsights: [
      "A low-risk way to validate",
      "No branding costs until demand is proven",
      "A unique bundle gets its own ASIN, so at launch there's no one to share the Buy Box with",
      "A small test batch gives a clear answer for very little money",
    ],
    learnIt: "Module 4 covers the listing, barcode and brand; Module 5 covers bagging, labelling and shipping.",
  },
  {
    id: 3,
    phase: "The Result and Scale",
    subtitle: "From Test to Scalable Product",
    icon: "🚀",
    tone: "emerald",
    duration: "30+ days",
    description:
      "The test batch sold out completely within days. Because we had created a unique combination of items, we started as the only seller on the listing, with no one to share the featured offer (the Buy Box) with.",
    milestones: [
      { milestone: "Test batch sold out", timeframe: "Within days", icon: "✅" },
      { milestone: "Only seller at launch", timeframe: "Day 1", icon: "🥇" },
      { milestone: "Scale with wholesale", timeframe: "From day 30", icon: "📈" },
    ],
    outcomes: [
      "Formed a limited company and registered a trade mark",
      "Applied for Amazon Brand Registry for more control over the listing's content",
      "Cut stock costs in half via wholesale distributors",
      "Multiplied net profit with bulk purchasing",
    ],
    keyInsights: [
      "A head start from being first, then more control through Brand Registry",
      "50% cost reduction through wholesale scaling",
      "A scalable product, kept in stock by regular wholesale reorders",
    ],
    learnIt: "Module 3 Lesson 6 covers wholesale suppliers; Module 6 covers your company, trade mark and Brand Registry.",
  },
];

const TONES = {
  blue: {
    border: "border-blue-300",
    softBg: "bg-blue-50",
    midBg: "bg-blue-100/60",
    pill: "bg-blue-100 text-blue-800",
    text: "text-blue-900",
    sub: "text-blue-800",
    ring: "ring-blue-300/40",
    activeBorder: "border-blue-700",
    dotBg: "bg-blue-700",
  },
  purple: {
    border: "border-purple-300",
    softBg: "bg-purple-50",
    midBg: "bg-purple-100/60",
    pill: "bg-purple-100 text-purple-800",
    text: "text-purple-900",
    sub: "text-purple-800",
    ring: "ring-purple-300/40",
    activeBorder: "border-purple-700",
    dotBg: "bg-purple-700",
  },
  emerald: {
    border: "border-emerald-300",
    softBg: "bg-emerald-50",
    midBg: "bg-emerald-100/60",
    pill: "bg-emerald-100 text-emerald-800",
    text: "text-emerald-900",
    sub: "text-emerald-800",
    ring: "ring-emerald-300/40",
    activeBorder: "border-emerald-700",
    dotBg: "bg-emerald-700",
  },
} as const;

const BODY = "text-[length:calc(0.9rem*var(--lesson-scale,1))]";
const LABEL = "font-mono text-[0.75rem] tracking-[0.12em] uppercase";

export function CaseStudy() {
  const [activeId, setActiveId] = useState<number>(1);
  const active = PHASES.find((p) => p.id === activeId) ?? PHASES[0];
  const tone = TONES[active.tone];

  return (
    <div className="my-8 space-y-6">
      <section aria-label="The journey" className="rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-slate-50/40 p-5 md:p-7">
        <div className="flex items-center justify-between gap-3 mb-6">
          <p className={`${LABEL} text-ink-subtle`}>The journey · Tap any phase</p>
          <p className={`${LABEL} text-ink-subtle`}>Phase {activeId} of 3</p>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute inset-x-[16.67%] top-0 h-12 flex items-center pointer-events-none">
            <div className="relative h-1.5 w-full bg-line rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-700 via-purple-700 to-emerald-700 rounded-full motion-safe:transition-all motion-safe:duration-500 ease-out"
                style={{ width: activeId === 1 ? "0%" : activeId === 2 ? "50%" : "100%" }}
              />
            </div>
          </div>

          <div role="group" aria-label="Case study phases" className="relative grid grid-cols-3">
            {PHASES.map((p) => {
              const t = TONES[p.tone];
              const isActive = activeId === p.id;
              const isPast = activeId > p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={isActive}
                  className="group flex flex-col items-center text-center px-1 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <span className="sr-only">Phase </span>
                  <span
                    className={`relative h-12 w-12 rounded-full border-2 flex items-center justify-center font-display text-lg font-bold transition-all duration-300 ${
                      isActive
                        ? `${t.dotBg} text-white ${t.activeBorder} ring-4 ${t.ring} shadow-md motion-safe:scale-110`
                        : isPast
                        ? `${t.dotBg} text-white ${t.activeBorder} shadow-sm`
                        : "bg-surface text-ink-muted border-line group-hover:border-ink/40"
                    }`}
                  >
                    {isPast ? (
                      <>
                        <span aria-hidden>✓</span>
                        <span className="sr-only">{p.id}</span>
                      </>
                    ) : (
                      p.id
                    )}
                  </span>
                  <span className="sr-only">: </span>
                  <span
                    className={`mt-3.5 block font-display text-[0.9rem] md:text-[1rem] font-bold leading-tight ${
                      isActive || isPast ? t.text : "text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {p.phase}
                  </span>
                  <span className="sr-only">, </span>
                  <span
                    className={`mt-1.5 inline-flex items-center gap-1 ${LABEL} rounded-full px-2 py-0.5 ${
                      isActive || isPast ? t.pill : "bg-slate-100 text-ink-muted"
                    }`}
                  >
                    <span aria-hidden>⏱</span>
                    <span>{p.duration}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-live="polite" aria-label={`Phase ${active.id}: ${active.phase}`} className={`rounded-2xl border-2 ${tone.border} ${tone.softBg} overflow-hidden`}>
        <header className={`flex items-start gap-4 p-5 md:p-6 border-b ${tone.border}`}>
          <span aria-hidden className="text-4xl flex-shrink-0 leading-none">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className={`${LABEL} ${tone.sub}`}>
              Phase {active.id} · {active.duration}
            </p>
            <h3 className={`font-display text-2xl font-bold mt-1 ${tone.text}`}>{active.phase}</h3>
            <p className={`text-[0.9rem] ${tone.sub} mt-0.5`}>{active.subtitle}</p>
          </div>
        </header>

        <div className="p-5 md:p-6 bg-white/50 space-y-5">
          {active.description && <p className={`${BODY} text-ink leading-relaxed`}>{active.description}</p>}

          {active.findings && (
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {active.findings.map((f) => (
                <li key={f.label} className={`rounded-xl border-2 ${tone.border} bg-white p-4`}>
                  <p className={`${LABEL} ${tone.sub}`}>{f.label}</p>
                  <p className="flex items-baseline gap-2 mt-1.5">
                    <span className={`font-display text-2xl font-bold ${tone.text}`}>{f.value}</span>
                    <span aria-hidden className="text-xl">
                      {f.emoji}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}

          {active.steps && (
            <ol className="space-y-3">
              {active.steps.map((s) => (
                <li key={s.number} className={`rounded-xl border-2 ${tone.border} bg-white p-4 flex items-start gap-4`}>
                  <span
                    aria-hidden
                    className={`flex-shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full ${tone.dotBg} text-white font-display text-base font-bold`}
                  >
                    {s.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <h4 className={`font-display font-bold ${tone.text}`}>{s.title}</h4>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 ${LABEL} font-semibold ${tone.pill}`}>
                        Cost: {s.cost}
                      </span>
                    </div>
                    <p className={`${BODY} text-ink leading-relaxed mt-1`}>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          {active.milestones && (
            <div>
              <p className={`${LABEL} ${tone.sub} mb-2`}>Timeline</p>
              <ul className="space-y-2">
                {active.milestones.map((m) => (
                  <li key={m.milestone} className={`rounded-xl border-2 ${tone.border} bg-white px-4 py-3 flex items-center gap-4`}>
                    <span aria-hidden className="text-2xl flex-shrink-0 leading-none">
                      {m.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`font-display font-bold ${tone.text} leading-tight`}>{m.milestone}</p>
                      <p className={`${LABEL} ${tone.sub} mt-0.5`}>{m.timeframe}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {active.outcomes && (
            <div>
              <p className={`${LABEL} ${tone.sub} mb-2`}>Scaling plays</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {active.outcomes.map((o) => (
                  <li key={o} className={`rounded-xl border-2 ${tone.border} bg-white p-3 flex items-start gap-3`}>
                    <span aria-hidden className="text-lg flex-shrink-0 leading-none">
                      ✅
                    </span>
                    <p className={`${BODY} text-ink leading-snug`}>{o}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={`rounded-xl border-l-4 ${tone.activeBorder} ${tone.midBg} px-4 py-3`}>
            <p className={`${LABEL} ${tone.sub} mb-1.5`}>
              <span aria-hidden>🎯 </span>Key insights
            </p>
            <ul className="space-y-1.5">
              {active.keyInsights.map((insight) => (
                <li key={insight} className={`${BODY} ${tone.text} flex gap-2 leading-snug`}>
                  <span aria-hidden className="flex-shrink-0">
                    →
                  </span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className={`${BODY} text-ink-muted leading-relaxed`}>
            <span className="font-semibold text-ink">Where you learn it: </span>
            {active.learnIt}
          </p>
        </div>
      </section>
    </div>
  );
}
