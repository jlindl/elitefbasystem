"use client";

import { useState } from "react";

type LeverTone = "blue" | "purple" | "amber";

type Lever = {
  id: string;
  icon: string;
  title: string;
  sub: string;
  definition: string;
  moves: string[];
  mistake: string;
  tone: LeverTone;
};

const LEVERS: Lever[] = [
  {
    id: "price",
    icon: "💷",
    title: "Price",
    sub: "What the bundle commands",
    definition:
      "The figure the customer pays at checkout. The lever you have the most direct control over, because you set it.",
    moves: [
      "Build a unique combination so you start with no one racing you to the bottom on price",
      "Position the bundle as a convenient multi-pack, not a discounted stack of singles",
      "Polish the title, photos and bullet points to justify the higher number (A+ Content comes later, once you own a registered brand)",
    ],
    mistake:
      "Pricing the bundle at the exact sum of its parts. You are paid for the convenience of the bundle, not for adding up shop prices.",
    tone: "blue",
  },
  {
    id: "procurement",
    icon: "🏭",
    title: "Procurement",
    sub: "What each component costs",
    definition:
      "The wholesale or shop price you pay for every item that goes into the bundle. The lever that moves the most as you scale.",
    moves: [
      "Step up from shop-shelf sourcing to a regional distributor once your test batch proves demand",
      "Negotiate volume prices once your monthly sales are steady and predictable",
      "Combine shipments and suppliers so the delivery cost per unit falls",
    ],
    mistake:
      "Staying on shop-shelf sourcing after validation. Buying wholesale can cut your component costs a lot, and every penny saved goes straight into net profit.",
    tone: "purple",
  },
  {
    id: "packaging",
    icon: "📦",
    title: "Packaging",
    sub: "What the bundle physically is",
    definition:
      "The outer size, weight and material of the finished pack you send to Amazon. The lever that decides your size tier, and therefore your FBA fee.",
    moves: [
      "Wrap the bundle tight: no slack and no loose, floppy plastic",
      "Choose components that nest together neatly",
      "Measure the finished, bagged prototype and keep at least 5 mm under each tier limit",
    ],
    mistake:
      "Bagging the bundle loosely. Amazon's measuring machines count the loose plastic as part of the bundle, which can push you into the next size tier.",
    tone: "amber",
  },
];

const TONES = {
  blue: {
    softBg: "bg-blue-50",
    pill: "bg-blue-100 text-blue-900",
    text: "text-blue-900",
    sub: "text-blue-800",
    activeBorder: "border-blue-700",
  },
  purple: {
    softBg: "bg-purple-50",
    pill: "bg-purple-100 text-purple-900",
    text: "text-purple-900",
    sub: "text-purple-800",
    activeBorder: "border-purple-700",
  },
  amber: {
    softBg: "bg-amber-50",
    pill: "bg-amber-100 text-amber-900",
    text: "text-amber-900",
    sub: "text-amber-900",
    activeBorder: "border-amber-700",
  },
} as const;

export function ThreeLeversFramework() {
  const [activeId, setActiveId] = useState<string>("price");
  const active = LEVERS.find((l) => l.id === activeId) ?? LEVERS[0];
  const tone = TONES[active.tone];

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-slate-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-4">
        The three levers · Tap one
      </p>

      <div role="group" aria-label="The three levers" className="grid grid-cols-3 gap-2.5 md:gap-3 mb-5">
        {LEVERS.map((lever) => {
          const t = TONES[lever.tone];
          const isActive = activeId === lever.id;
          return (
            <button
              key={lever.id}
              type="button"
              onClick={() => setActiveId(lever.id)}
              aria-pressed={isActive}
              className={`relative rounded-2xl border-2 p-3 md:p-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive
                  ? `${t.activeBorder} ${t.softBg} shadow-md motion-safe:-translate-y-0.5`
                  : "border-line bg-surface hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden className="text-2xl leading-none">
                {lever.icon}
              </span>
              <span className={`mt-2 block font-display font-bold leading-tight ${isActive ? t.text : "text-ink"}`}>
                {lever.title}
              </span>
              <span className="mt-0.5 block font-mono text-[0.75rem] tracking-[0.06em] uppercase text-ink-subtle leading-tight">
                {lever.sub}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className={`rounded-xl border-2 ${tone.activeBorder} bg-white/70 p-5 md:p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <span aria-hidden className="text-3xl leading-none">
            {active.icon}
          </span>
          <div>
            <p className={`font-mono text-[0.75rem] tracking-[0.14em] uppercase ${tone.sub}`}>Lever</p>
            <h4 className={`font-display text-xl font-bold ${tone.text} leading-tight`}>{active.title}</h4>
          </div>
        </div>

        <p className="text-ink leading-relaxed text-[length:calc(0.95rem*var(--lesson-scale,1))]">{active.definition}</p>

        <div className="mt-5">
          <p className={`font-mono text-[0.75rem] tracking-[0.14em] uppercase ${tone.sub} mb-2`}>Move it in your favour</p>
          <ol className="space-y-2">
            {active.moves.map((m, i) => (
              <li
                key={m}
                className="flex items-start gap-2.5 text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-snug"
              >
                <span
                  aria-hidden
                  className={`flex-shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full ${tone.pill} font-mono text-[0.75rem] font-bold`}
                >
                  {i + 1}
                </span>
                <span>{m}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={`mt-5 rounded-lg border-l-4 ${tone.activeBorder} bg-rose-50/50 border-y border-r border-rose-200 px-4 py-3`}>
          <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-rose-800 mb-1">
            <span aria-hidden>⚠️ </span>Common mistake
          </p>
          <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">{active.mistake}</p>
        </div>
      </div>
    </div>
  );
}
