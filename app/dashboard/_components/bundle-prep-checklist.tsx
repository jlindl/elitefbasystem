"use client";

import { useId } from "react";
import { useLocalValue, writeLocal } from "../_lib/use-local-store";

type Group = {
  id: string;
  icon: string;
  title: string;
  items: { id: string; label: string; detail: string }[];
};

// Ticks are saved on this device, so the list survives a refresh or a reloaded tab.
const STORAGE_KEY = "efba_m5_prep_checklist";

const GROUPS: Group[] = [
  {
    id: "stock",
    icon: "🎁",
    title: "Stock",
    items: [
      {
        id: "stock-bundles",
        label: "Your finished bundles",
        detail:
          "Your test batch: 10 to 12 finished bundles. One unit is one finished bundle, exactly as the customer receives it, so a 3-pack test needs 30 to 36 single items.",
      },
      {
        id: "stock-spares",
        label: "One or two spare bundles",
        detail:
          "Useful for checking the final packed size and weight, and to keep at home in case you ever need to photograph the product again.",
      },
    ],
  },
  {
    id: "polybag",
    icon: "🛍️",
    title: "Polybag supplies",
    items: [
      {
        id: "polybag-bags",
        label: "Clear polybags sized to your bundle",
        detail:
          "Transparent, at least 38 microns (1.5 mil) thick, and no more than 7.5 cm bigger than the bundle. Bags with a self-seal strip are easiest; otherwise you need a heat sealer or tape to close the whole opening.",
      },
      {
        id: "polybag-fnsku",
        label: "FNSKU labels (1 per unit, plus 2 spares)",
        detail:
          "The barcode label Amazon creates for your product. Print them before you bag anything: Lesson 5 shows how.",
      },
      {
        id: "polybag-suffocation",
        label: "Suffocation warning on the bag",
        detail:
          "Needed on any polybag with an opening of more than 12 cm. Every bag big enough for a bundle will need one, so simply buy bags with the warning already printed.",
      },
      {
        id: "polybag-do-not-separate",
        label: "'Sold as set' labels (bags with more than one item)",
        detail:
          "Needed on every bag that holds more than one item, such as a 3-pack. Any colour is fine, as long as it clearly says 'Sold as set' or 'This is a set. Do not separate.'",
      },
      {
        id: "polybag-cover-labels",
        label: "Blank white labels",
        detail:
          "Plain labels you can't scan through, to cover any item barcode that would show through the bag. The FNSKU must be the only barcode that scans.",
      },
      {
        id: "polybag-extra-prep",
        label: "Extra prep supplies (only if your bundle needs them)",
        detail:
          "Bubble wrap for glass, fragile or sharp items, and date labels for anything with a best-before or expiry date. Lesson 2 explains each one.",
      },
      {
        id: "polybag-brand-sticker",
        label: "Brand or shop sticker (optional)",
        detail:
          "Optional, and only if your listing's brand name is exactly the name on the sticker. If your listing is 'Generic', leave it off. It does not count as your GTIN exemption branding (see Module 4).",
      },
    ],
  },
  {
    id: "box",
    icon: "📦",
    title: "Outer box supplies",
    items: [
      {
        id: "box-carton",
        label: "Cardboard outer box",
        detail:
          "A strong, six-sided, double-walled corrugated box with all its flaps, big enough for all your bagged units with a little padding. Reusing a box? Remove or cover every old label and barcode. Lesson 3 gives the size and weight limits.",
      },
      {
        id: "box-tape",
        label: "Strong packing tape",
        detail:
          "50 mm brown or clear parcel tape. Avoid masking tape or any tape that peels in transit.",
      },
      {
        id: "box-fill",
        label: "Void fill (paper or air pillows)",
        detail:
          "Full sheets of kraft paper, air pillows or bubble wrap, so the contents don't move in transit. Never packing peanuts or shredded paper: Amazon doesn't accept them.",
      },
      {
        id: "box-heavy-warning",
        label: "Heavy labels (only if a box weighs 15 kg or more)",
        detail:
          "'Team Lift' or 'Heavy Parcel' labels: you need five per box, one on the top and one on each of the four sides. Easiest of all: keep every box under 15 kg.",
      },
    ],
  },
  {
    id: "tools",
    icon: "🧰",
    title: "Tools",
    items: [
      {
        id: "tools-scale",
        label: "Parcel scale that reads up to at least 25 kg",
        detail:
          "For weighing the packed outer box. A kitchen scale is fine for single bundles but usually stops at about 5 kg.",
      },
      {
        id: "tools-tape",
        label: "Tape measure",
        detail:
          "For measuring the outer box before you create the shipment in Seller Central. A ruler is too short for most boxes.",
      },
      {
        id: "tools-printer",
        label: "Laser or thermal printer, plus label sheets",
        detail:
          "A laser printer or a thermal label printer, at 300 dpi or more. Not inkjet: the ink can smudge and stop the barcode scanning. Use white, matte (not glossy) labels with removable adhesive.",
      },
    ],
  },
];

const ALL_IDS = GROUPS.flatMap((g) => g.items.map((i) => i.id));

function parse(raw: string | null): Set<string> {
  if (!raw) return new Set();
  try {
    const v = JSON.parse(raw);
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export function BundlePrepChecklist() {
  const done = parse(useLocalValue(STORAGE_KEY));
  const baseId = useId();

  function toggle(id: string, on: boolean) {
    const next = new Set(done);
    if (on) next.add(id);
    else next.delete(id);
    writeLocal(STORAGE_KEY, JSON.stringify([...next]));
  }

  const total = ALL_IDS.length;
  const cleared = ALL_IDS.filter((id) => done.has(id)).length;

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-blue-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          <span aria-hidden="true">🧰 </span>Pre-Inbound Supplies Checklist
        </p>
        <p aria-live="polite" className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          {cleared} of {total} ready
        </p>
      </div>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Everything you need on the table before you start polybagging. Each
        item says what to look for. Tap an item to tick it off when you have it
        ready: your ticks are saved on this device.
      </p>

      <div className="space-y-4">
        {GROUPS.map((g) => (
          <div key={g.id} className="rounded-2xl border-2 border-line bg-surface p-4">
            <div className="flex items-baseline gap-3 mb-3">
              <span aria-hidden="true" className="text-xl leading-none">
                {g.icon}
              </span>
              <h4 className="font-display text-base font-bold text-ink leading-tight">{g.title}</h4>
            </div>
            <ul className="space-y-2">
              {g.items.map((item) => {
                const isDone = done.has(item.id);
                const inputId = `${baseId}-${item.id}`;
                return (
                  <li key={item.id}>
                    {/* The whole row is the control, so it is easy to tap on a phone. */}
                    <label
                      htmlFor={inputId}
                      className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-150 ${
                        isDone ? "border-emerald-200 bg-emerald-50" : "border-transparent hover:border-ink/20"
                      }`}
                    >
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={isDone}
                        onChange={(e) => toggle(item.id, e.target.checked)}
                        aria-labelledby={`${inputId}-label`}
                        aria-describedby={`${inputId}-detail`}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                          isDone ? "border-emerald-700 bg-emerald-700 text-white" : "border-ink/30 bg-white"
                        }`}
                      >
                        {isDone && (
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span
                          id={`${inputId}-label`}
                          className={`block text-[length:calc(0.9rem*var(--lesson-scale,1))] leading-snug ${
                            isDone ? "text-ink-muted line-through" : "text-ink"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          id={`${inputId}-detail`}
                          className="mt-1.5 block text-[length:calc(0.82rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed"
                        >
                          {item.detail}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
