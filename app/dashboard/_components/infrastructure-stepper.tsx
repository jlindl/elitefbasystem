"use client";

import { useState } from "react";

const STEPS = [
  {
    num: 1,
    icon: "📝",
    title: "List the Products",
    short: "Seller Central setup",
    detail:
      "With your seller account open (Module 2), list the items. You either add your offer to an existing product page (when you sell an established product exactly as it is) or create a brand-new listing in Seller Central. Module 4 shows you how.",
    color: "blue",
  },
  {
    num: 2,
    icon: "🏷️",
    title: "Prep and Label Your Stock",
    short: "Strict packaging rules",
    detail:
      "Every unit needs an Amazon barcode called an FNSKU (Fulfilment Network Stock Keeping Unit), which ties that unit to your account. Bag and seal each bundle, then stick the FNSKU on the outside so it's the only barcode a scanner can read: cover or turn inwards every other barcode, but never cover safety warnings or ingredient lists. Amazon no longer does this prep for you in the UK, so you (or a prep centre you pay) do it before shipping.",
    color: "amber",
  },
  {
    num: 3,
    icon: "📦",
    title: "Create Your Shipment",
    short: "Send to Amazon in Seller Central",
    detail:
      "In Seller Central, tell Amazon what you're sending and how it's packed (the box contents). Print two labels for each box: the FBA box ID label (what's inside) and the carrier's shipping label (where it's going). Then book a collection or drop the box at the carrier. Amazon decides which fulfilment centre, or centres, receives it. Skip the box contents and Amazon charges 15p a unit to sort it by hand. Module 5 walks you through every click.",
    color: "purple",
  },
  {
    num: 4,
    icon: "🤖",
    title: "Storage and Fulfilment",
    short: "Amazon takes over",
    detail:
      "Your boxes arrive at an Amazon fulfilment centre. Warehouse staff open them and scan each unit, and your stock goes live as each unit is received. This usually takes a few days after delivery, and longer at busy times. When a customer orders, Amazon picks, packs and delivers the item in an Amazon box, and answers delivery and return questions.",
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
  purple: {
    border: "border-purple-300",
    bg: "bg-purple-50",
    activeBg: "bg-purple-100",
    activeBorder: "border-purple-700",
    chip: "bg-purple-200 text-purple-900",
  },
  emerald: {
    border: "border-emerald-300",
    bg: "bg-emerald-50",
    activeBg: "bg-emerald-100",
    activeBorder: "border-emerald-700",
    chip: "bg-emerald-200 text-emerald-900",
  },
} as const;

export function InfrastructureStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STEPS[activeIdx];
  const ac = COLORS[active.color];

  return (
    <div className="my-8">
      <div role="group" aria-label="The four steps from your door to Amazon's shelves" className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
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
              <span className="flex items-center gap-2 mb-2">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${c.chip} text-[0.75rem] font-bold font-mono`}
                >
                  {s.num}
                </span>
                <span aria-hidden className="text-2xl">
                  {s.icon}
                </span>
              </span>
              <span className="block font-display text-[0.95rem] font-bold text-ink leading-tight">{s.title}</span>
              <span className="block text-[0.75rem] text-ink-muted mt-1 leading-snug">{s.short}</span>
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
