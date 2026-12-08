"use client";

import { useId, useState } from "react";

type Label = {
  id: string;
  icon: string;
  name: string;
  scope: "Per unit" | "Per outer box" | "Per outer box (conditional)";
  required: boolean;
  whatItIs: string;
  whereToPrint: string;
  whereItGoes: string;
  watchOut?: string;
};

const LABELS: Label[] = [
  {
    id: "fnsku",
    icon: "🏷️",
    name: "FNSKU Label",
    scope: "Per unit",
    required: true,
    whatItIs:
      "A barcode-and-text label unique to your product (SKU). It tells Amazon which seller, which product and which condition. Amazon creates one FNSKU per product per seller, and every unit you send needs one.",
    whereToPrint:
      "Print them before you bag anything: from Inventory > Manage All Inventory (tick your SKU, then Print item labels), or in step 1 of Send to Amazon. Amazon gives you a PDF for 21-per-A4 label sheets (63.5 × 38.1 mm, the Avery L7160 layout) or a thermal label printer. Print one per unit, plus two spares.",
    whereItGoes:
      "On the outside of each polybag, on its flattest side, at least 6 mm from any edge and not over a seam, fold or corner. One label per unit. It must scan without anyone unfolding or opening the bag.",
    watchOut:
      "Hide every other barcode first. Turn each item's own barcode inwards or cover it with a blank label, so the FNSKU is the only barcode that scans. Never cover warnings, ingredients, allergens or dates.",
  },
  {
    id: "shipping",
    icon: "📮",
    name: "Carrier Shipping Label",
    scope: "Per outer box",
    required: true,
    whatItIs:
      "The label the carrier uses to route your box: it carries the destination fulfilment centre's address and the tracking barcode. With an Amazon partnered carrier, Send to Amazon creates it after you accept the shipping charge.",
    whereToPrint:
      "In the Print box labels step, after you accept the charges. With a partnered carrier it comes on the same sheet as the FBA box ID label. Print at 100% scale, never 'Fit to page'. With your own courier, the carrier label comes from your courier instead.",
    whereItGoes:
      "On the largest flat side of the box, away from seams and edges. Best: print on self-adhesive A4 label sheets so you need no tape. On plain paper, tape around the edges only and keep tape off every barcode.",
    watchOut:
      "Reusing a box? Remove or cover every old label and barcode first. A box with two visible shipping barcodes can be sent to the wrong place.",
  },
  {
    id: "shipment-id",
    icon: "🆔",
    name: "FBA Box ID Label",
    scope: "Per outer box",
    required: true,
    whatItIs:
      "Amazon's own box label (Seller Central calls it the FBA box ID label). It tells the warehouse which shipment the box belongs to and what you said is inside. Every box gets its own label with its own number, for example 'Box 1 of 2'.",
    whereToPrint:
      "In the Print box labels step of Send to Amazon. With an Amazon partnered carrier, it prints on the same sheet as the carrier label: cut them apart and stick both on. With your own courier you only get Amazon's box label.",
    whereItGoes:
      "On a flat side of its own box, next to the carrier label and away from seams.",
    watchOut:
      "Never photocopy a box label or reuse one from another box. Stick each label on the box whose contents you entered for it.",
  },
  {
    id: "heavy",
    icon: "⚠️",
    name: "Heavy Parcel Labels",
    scope: "Per outer box (conditional)",
    required: false,
    whatItIs:
      "A 'Team Lift' or 'Heavy Parcel' safety label (often sold as 'Heavy Package' labels). Needed on any box that weighs 15 kg or more. It tells the carrier and warehouse staff to treat the box as a two-person lift. Amazon doesn't set a colour.",
    whereToPrint:
      "Amazon doesn't supply them. Print your own in English (any clear label that says Team Lift or Heavy Parcel) or buy a pre-printed roll from a packaging supplier.",
    whereItGoes:
      "Five per box: one on the top and one on each of the four sides, so whoever lifts it sees one from any side.",
    watchOut:
      "Easiest of all: keep every box under 15 kg and you need none. A heavy box without its labels can be refused, and repeated problems can block your future shipments.",
  },
  {
    id: "do-not-separate",
    icon: "🔗",
    name: "'Sold as Set' Label",
    scope: "Per unit",
    required: false,
    whatItIs:
      "A clear label (any colour) that says 'Sold as set', 'Ready to ship' or 'This is a set. Do not separate.' The condition: it goes on every polybag that holds more than one item, such as a 3-pack or a pair of different items. You apply it when you bag each unit (Lesson 2), not at the shipment stage.",
    whereToPrint:
      "Buy a pre-printed roll (usually bright yellow or red, which is fine but not required) or print your own on white labels.",
    whereItGoes:
      "On the outside of the polybag, next to the FNSKU but not covering it.",
    watchOut:
      "Needed on every bag that holds more than one item. Most bundles in this course do, so treat it as required.",
  },
];

const SCOPE_COLOR = {
  "Per unit": "bg-pink-100 text-pink-800",
  "Per outer box": "bg-blue-100 text-blue-800",
  "Per outer box (conditional)": "bg-amber-100 text-amber-800",
} as const;

export function LabelTypes() {
  const [activeId, setActiveId] = useState<string>(LABELS[0].id);
  const active = LABELS.find((l) => l.id === activeId) ?? LABELS[0];
  const panelId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-pink-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          <span aria-hidden="true">🏷️ </span>The Five Label Types
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">3 always, 2 conditional</p>
      </div>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        An FBA shipment uses up to five different kinds of label. Three you
        will use on every shipment; two depend on the bundle or the box. Tap
        each tile for what it is, how to print it and where on the package it
        goes.
      </p>

      <div role="group" aria-label="FBA label types" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mb-5">
        {LABELS.map((l) => {
          const isActive = activeId === l.id;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveId(l.id)}
              aria-pressed={isActive}
              aria-controls={panelId}
              className={`min-h-[44px] text-left rounded-xl border-2 px-3 py-3 transition-all duration-150 ${
                isActive ? "border-pink-500 bg-pink-50 ring-2 ring-pink-200" : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span aria-hidden="true" className="block text-xl leading-none">
                {l.icon}
              </span>
              <span
                className={`mt-1 block font-display font-semibold text-[length:calc(0.8rem*var(--lesson-scale,1))] leading-tight ${
                  isActive ? "text-pink-900" : "text-ink"
                }`}
              >
                {l.name}
              </span>
              {isActive && (
                <span aria-hidden="true" className="mt-1 block text-[0.75rem] font-semibold text-pink-900">
                  ✓ Showing
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div id={panelId} aria-live="polite" className="rounded-2xl border-2 border-pink-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className="font-display text-xl font-bold text-ink leading-tight">{active.name}</h4>
              <span
                className={`inline-flex min-h-5 px-2 items-center rounded-full font-mono text-[0.75rem] font-semibold tracking-[0.06em] uppercase ${SCOPE_COLOR[active.scope]}`}
              >
                {active.scope}
              </span>
              <span
                className={`inline-flex min-h-5 px-2 items-center rounded-full font-mono text-[0.75rem] font-semibold tracking-[0.06em] uppercase ${
                  active.required ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {active.required ? "Always required" : "Conditional"}
              </span>
            </div>
          </div>
        </div>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-pink-700 mb-1.5">What it is</p>
        <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.whatItIs}</p>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-pink-700 mt-4 mb-1.5">How to print it</p>
        <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.whereToPrint}</p>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-pink-700 mt-4 mb-1.5">Where it goes on the package</p>
        <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.whereItGoes}</p>

        {active.watchOut && (
          <div className="mt-4 rounded-lg border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-rose-700 mb-1">
              <span aria-hidden="true">⚠️ </span>Watch out
            </p>
            <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">{active.watchOut}</p>
          </div>
        )}
      </div>
    </div>
  );
}
