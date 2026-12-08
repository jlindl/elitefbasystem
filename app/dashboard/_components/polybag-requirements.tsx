"use client";

import { useId, useState } from "react";

type Requirement = {
  id: string;
  num: number;
  icon: string;
  title: string;
  required: boolean;
  /** Shown on the badge: when the item is needed. */
  badge: string;
  what: string;
  where: string;
  watchOut?: string;
};

const REQUIREMENTS: Requirement[] = [
  {
    id: "fnsku",
    num: 1,
    icon: "🏷️",
    title: "FNSKU Label",
    required: true,
    badge: "Required",
    what: "The barcode-and-text label Amazon creates for your product (SKU). It tells the warehouse which seller, which product and which condition. Every unit you send needs one, and it must be the only barcode on the unit that can be scanned.",
    where:
      "On the outside of the sealed bag, on its flattest side, where the label lies smooth: at least 6 mm from any edge, and not over a seam, fold, corner or the sealed edge. Never over warnings, ingredients, allergens or dates: move it to another flat spot instead.",
    watchOut:
      "Before you bag the bundle, hide every barcode on the items inside. Either turn each item so its barcode faces inward, or cover it with a blank white label you can't scan through. Then stick the FNSKU on the outside of the bag. Test it: scan the sealed bag from every side. Only the FNSKU should read. Never cover warnings, ingredients, allergens or best-before dates.",
  },
  {
    id: "suffocation",
    num: 2,
    icon: "⚠️",
    title: "Suffocation Warning",
    required: true,
    badge: "Required",
    what: "A printed warning needed on any polybag with an opening of more than 12 cm, which means every bag big enough for a bundle. Any clear suffocation warning is fine: Amazon gives an example, not a fixed text. A typical wording is: 'Warning: To avoid danger of suffocation, keep this plastic bag away from babies and children.' Pre-printed FBA bags often carry a longer version, which is also fine.",
    where:
      "Printed on the bag (the easiest route: most FBA polybags are sold this way), or as a separate warning label stuck on the bag. Make sure it is easy to read and not covered by another label.",
    watchOut:
      "Pre-printed bags cost a little more per bag but save you printing and sticking a warning on every unit. For your first 10 to 12 bundles, pre-printed bags are the simplest choice.",
  },
  {
    id: "do-not-separate",
    num: 3,
    icon: "🔗",
    title: "'Sold as Set' Label",
    required: true,
    badge: "Required for sets",
    what: "A clear label (any colour) on the outside of the bag that says 'Sold as set', 'Ready to ship' or 'This is a set. Do not separate.' It tells warehouse staff to keep the items together as one unit. Ready-made rolls are usually bright yellow or red, which is fine but not required.",
    where:
      "On the outside of the bag, next to the FNSKU but not covering it, where warehouse staff can see it at a glance.",
    watchOut:
      "If your bundle is a single item (one bottle, one boxed cutlery set), you don't need it. Every bag that holds more than one item does, which is most bundles in this course, so treat it as required.",
  },
  {
    id: "brand-sticker",
    num: 4,
    icon: "🎨",
    title: "Brand or Shop Sticker",
    required: false,
    badge: "Optional",
    what: "An optional small sticker with your shop or brand name. Only use one if your listing's brand name is exactly the name on the sticker.",
    where:
      "Anywhere on the bag where it does not cover the FNSKU, the suffocation warning or the 'Sold as set' label.",
    watchOut:
      "If your listing's brand is 'Generic', leave it off: a product with any visible brand name or logo can't be sold as Generic. A sticker on the bag is also not the permanent branding a GTIN exemption or Brand Registry needs; that has to be on the product or its own packaging (see Module 4).",
  },
];

export function PolybagRequirements() {
  const [activeId, setActiveId] = useState<string>(REQUIREMENTS[0].id);
  const active = REQUIREMENTS.find((r) => r.id === activeId) ?? REQUIREMENTS[0];
  const panelId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-amber-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          <span aria-hidden="true">🛍️ </span>The Polybag Anatomy
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">3 required, 1 optional</p>
      </div>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        These are the labels and markings that go on a bagged bundle. Three
        are required for the bag to pass receiving (the
        &lsquo;Sold as set&rsquo; label only when the bag holds more than one
        item); the fourth is optional, and only for some listings. Tap a tile
        to see what it is, where it goes and the mistake to avoid.
      </p>

      <div role="group" aria-label="Polybag labels and warnings" className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
        {REQUIREMENTS.map((r) => {
          const isActive = activeId === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveId(r.id)}
              aria-pressed={isActive}
              aria-controls={panelId}
              className={`min-h-[44px] text-left rounded-xl border-2 px-3 py-3 transition-all duration-150 ${
                isActive ? "border-amber-500 bg-amber-50 ring-2 ring-amber-200" : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="flex items-baseline justify-between gap-1">
                <span aria-hidden="true" className="text-xl leading-none">
                  {r.icon}
                </span>
                <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle">#{r.num}</span>
              </span>
              <span
                className={`mt-1 block font-display font-semibold text-[length:calc(0.8rem*var(--lesson-scale,1))] leading-tight ${
                  isActive ? "text-amber-900" : "text-ink"
                }`}
              >
                {r.title}
              </span>
              {isActive && (
                <span aria-hidden="true" className="mt-1 block text-[0.75rem] font-semibold text-amber-900">
                  ✓ Showing
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div id={panelId} aria-live="polite" className="rounded-2xl border-2 border-amber-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className="font-display text-xl font-bold text-ink leading-tight">{active.title}</h4>
              <span
                className={`inline-flex min-h-5 px-2 items-center rounded-full font-mono text-[0.75rem] font-semibold tracking-[0.06em] uppercase ${
                  active.required ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {active.badge}
              </span>
            </div>
          </div>
        </div>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800 mb-1.5">What it is</p>
        <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.what}</p>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800 mt-4 mb-1.5">Where it goes</p>
        <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">{active.where}</p>

        {active.watchOut && (
          <div className="mt-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-amber-800 mb-1">
              <span aria-hidden="true">⚠️ </span>Watch out
            </p>
            <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-amber-900 leading-relaxed">{active.watchOut}</p>
          </div>
        )}
      </div>
    </div>
  );
}
