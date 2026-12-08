"use client";

import { useId, useState } from "react";

type Step = {
  num: number;
  icon: string;
  title: string;
  summary: string;
  detail: string;
  watchOut?: string;
};

const STEPS: Step[] = [
  {
    num: 1,
    icon: "🧭",
    title: "Check the Exemption Fits Your Product",
    summary: "Only for products with no barcode of their own that aren't already on Amazon.",
    detail:
      "Amazon only grants a GTIN exemption if your product has no GS1 barcode or other GTIN and isn't already in Amazon's catalogue. A bundle only qualifies if every item in it has no barcode of its own, or belongs to your own approved brand, and it must also follow Amazon's bundling policy. If any item carries another company's brand or barcode, the exemption isn't your route: go back to the brand guide in this lesson.",
    watchOut:
      "Search Amazon for your product first. If the same product is already in the catalogue, you add your offer to that listing instead of creating a new one.",
  },
  {
    num: 2,
    icon: "📸",
    title: "Take Your Photos",
    summary: "Two to nine real, unedited photos showing every side of the product.",
    detail:
      "Amazon asks for between two and nine photos showing all sides of your product. Take six with your phone: front, back, both sides, top and bottom, with the product on a table or in your hand. For a bundle, include each item on its own as well as the finished bundle. If the product carries your brand, it must be clearly visible in the photos, printed on the product or permanently fixed to its packaging. Don't edit, crop or filter anything.",
    watchOut:
      "A removable sticker, inside or outside the bag, is not enough: Amazon needs your brand name printed on the product or permanently fixed to its packaging. If your product has no brand, don't make a sticker: tick 'This product does not have a brand name' instead. Never cover or crop out a barcode, and use only photos you took yourself.",
  },
  {
    num: 3,
    icon: "📝",
    title: "Start the Application in Add a Product",
    summary: "The exemption request sits inside the normal listing form.",
    detail:
      "In Seller Central go to Catalogue > Add Products > 'I'm adding a product not sold on Amazon'. Pick the most accurate category. In the brand field, type your brand exactly as it appears on the packaging, or tick 'This product does not have a brand name' if it's genuinely unbranded. Tick 'I don't have a Product ID'. If your product can get an exemption, an 'Apply now' link appears: follow it, upload your photos and submit. If your category doesn't accept exemptions, the form won't let you continue.",
    watchOut:
      "Pick the category your product really belongs in, not the one that looks easiest. Some categories also need a separate approval to sell in, so check your category in Add a Product before you buy stock.",
  },
  {
    num: 4,
    icon: "📬",
    title: "Wait for Amazon's Reply",
    summary: "Amazon usually replies by email within 48 hours.",
    detail:
      "Amazon usually replies by email within 48 hours. You can also check the status in your Case Log in Seller Central. While you wait, carry on with your copy and photos in Lessons 3 to 5.",
    watchOut:
      "If you're turned down, don't resubmit the same photos unchanged. Find the reason in the email or your Case Log, fix it and apply again. The 'If Amazon Says No' checklist in this lesson shows what Amazon checks.",
  },
  {
    num: 5,
    icon: "🚀",
    title: "Create Your Listing",
    summary: "Wait 30 minutes, then list in the same category with the brand exactly as approved.",
    detail:
      "Wait 30 minutes after the approval email. Then start your listing in the same category and type the brand exactly as it appears in the approval, including capitals and spaces. Tick 'I don't have a Product ID' and leave the barcode field empty. From here the form works like any other listing, which is what Lessons 3 to 6 cover.",
    watchOut:
      "An approval covers one brand name in one category, in one Amazon store. You can create more listings for that brand in that category without applying again. A new category, a different brand name or another country's store needs a new application.",
  },
];

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.0625rem*var(--lesson-scale,1))]",
  summary: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9375rem*var(--lesson-scale,1))]",
};

export function GtinStepper() {
  const [activeNum, setActiveNum] = useState<number>(1);
  const baseId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-amber-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden="true">🏷️ </span>GTIN Exemption Walkthrough
        </p>
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          {STEPS.length} steps
        </p>
      </div>
      <p className={`${T.intro} text-ink-muted mb-5`}>
        Only for products with no barcode of their own: no brand at all, or your
        own brand on the packaging. Tap a step to see what to do and the mistake
        to avoid.
      </p>

      <ol className="space-y-3">
        {STEPS.map((s, idx) => {
          const isActive = activeNum === s.num;
          const isLast = idx === STEPS.length - 1;
          const panelId = `${baseId}-step-${s.num}`;
          return (
            <li key={s.num} className="relative">
              <h4 className="m-0">
                <button
                  type="button"
                  onClick={() => setActiveNum(isActive ? 0 : s.num)}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  className={`w-full text-left rounded-2xl border-2 transition-colors duration-200 ${
                    isActive
                      ? "border-amber-700 bg-amber-50 ring-2 ring-amber-200"
                      : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <span className="flex items-start gap-4 p-4 md:p-5">
                    <span
                      aria-hidden="true"
                      className={`flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full font-display font-bold border-2 ${
                        isActive
                          ? "bg-amber-700 border-amber-700 text-white"
                          : "bg-surface border-ink/20 text-ink-muted"
                      }`}
                    >
                      {s.num}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span
                        className={`block font-display ${T.title} font-bold leading-tight ${
                          isActive ? "text-amber-900" : "text-ink"
                        }`}
                      >
                        <span className="sr-only">{`Step ${s.num}: `}</span>
                        <span aria-hidden="true">{s.icon} </span>
                        {s.title}
                      </span>
                      <span className={`block ${T.summary} font-normal text-ink-muted leading-snug mt-1`}>
                        {s.summary}
                      </span>
                    </span>
                  </span>
                </button>
              </h4>

              <div
                id={panelId}
                hidden={!isActive}
                className="mt-2 rounded-2xl border-2 border-amber-200 bg-white p-5"
              >
                <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-amber-800 mb-1.5`}>
                  What to do
                </p>
                <p className={`${T.body} text-ink leading-relaxed`}>{s.detail}</p>
                {s.watchOut && (
                  <div className="mt-4 rounded-lg border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
                    <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-rose-700 mb-1`}>
                      <span aria-hidden="true">⚠️ </span>Watch out
                    </p>
                    <p className={`${T.summary} text-rose-900 leading-relaxed`}>{s.watchOut}</p>
                  </div>
                )}
              </div>

              {!isLast && (
                <div aria-hidden="true" className="flex justify-center py-1">
                  <div className="w-0.5 h-4 bg-line"></div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
