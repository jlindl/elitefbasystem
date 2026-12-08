"use client";

import { useId, useState } from "react";

type Section = {
  id: string;
  icon: string;
  title: string;
  summary: string;
  fields: Field[];
};

type Field = {
  name: string;
  whatItIs: string;
  howToFill: string;
  watchOut?: string;
};

const SECTIONS: Section[] = [
  {
    id: "identity",
    icon: "🪪",
    title: "Product Identity",
    summary: "Who made it, what it is and how many are in the pack. Field names vary a little by category.",
    fields: [
      {
        name: "Brand",
        whatItIs: "The brand on the product. It can't be changed once the listing exists.",
        howToFill:
          "Follow your route from Lesson 2. Tick 'This product does not have a brand name' only if there is no brand anywhere on the product or its packaging. Type your own brand exactly as it is printed on the packaging. For another company's branded products, it's their brand.",
        watchOut:
          "Never list a branded product as Generic, and never put a brand or shop sticker on units you sell as Generic.",
      },
      {
        name: "Item Highlights",
        whatItIs:
          "Up to 125 characters of short, comma-separated phrases that Amazon shows under your title, in search results and on the product page.",
        howToFill: "Paste the line you wrote in Lesson 4 and check the count, including spaces and commas.",
      },
      {
        name: "Number of Items (Pack Quantity)",
        whatItIs: "How many units the customer gets in one order. The exact field name varies by category.",
        howToFill:
          "Enter the real count: 3 for a 3-pack. Get it wrong and customers may think they're buying one item, and any price-per-unit figure Amazon shows will be wrong.",
      },
      {
        name: "Condition",
        whatItIs: "Whether the item is new or used.",
        howToFill: "Select New. Everything you sell in this course is new, sealed stock.",
      },
    ],
  },
  {
    id: "dimensions",
    icon: "📐",
    title: "Measurements & Weight",
    summary: "Measure the bundle sealed in its polybag, exactly as it ships.",
    fields: [
      {
        name: "Item Dimensions",
        whatItIs: "The size of a single item inside the pack, in centimetres.",
        howToFill:
          "Measure one item and round each side up to the next whole millimetre. These tell customers what they're getting; your fees depend on the package measurements.",
      },
      {
        name: "Package Dimensions",
        whatItIs: "The size of the bundle as it ships, sealed in its polybag.",
        howToFill:
          "Measure all three sides: the longest is the length, the middle one the width and the shortest the height. Round each up to the next whole millimetre. Don't add an FNSKU label first: you'll print it in Module 5.",
        watchOut:
          "Amazon measures your units itself, and its measurement sets your fee. Rounding up can't protect you: pack so the bundle sits at least 5 mm under each size-tier limit.",
      },
      {
        name: "Item Weight",
        whatItIs: "The weight of a single item, in grams.",
        howToFill: "Put one item on a kitchen scale and read the number.",
      },
      {
        name: "Package Weight",
        whatItIs: "The weight of the bundle as it ships.",
        howToFill: "Weigh the finished bundle sealed in its polybag, with any padding inside.",
      },
    ],
  },
  {
    id: "safety",
    icon: "🛡️",
    title: "Safety & Compliance",
    summary: "Questions that decide whether your listing can publish and how Amazon stores your stock.",
    fields: [
      {
        name: "Dangerous Goods",
        whatItIs:
          "Whether anything in the product is flammable, corrosive, oxidising, toxic or pressurised (aerosols), or contains a lithium battery. Many household cleaners, perfumes, nail varnish, hand gels and aerosol deodorants count, whatever the size of the bottle.",
        howToFill:
          "Check every item's label for the red-bordered diamond hazard symbols. If any item has one, or is an aerosol, contains a battery, or is a perfume, nail varnish, hand gel or cleaning chemical, ask your supplier for the Safety Data Sheet (SDS) before you list, and answer the dangerous goods questions from it. Amazon may hold the listing for a review that can take several working days.",
        watchOut:
          "Never answer from memory: a wrong 'No' is an account health problem. Dangerous goods also cost more (an extra £0.10 a unit and separate storage rates, Amazon UK rate card, checked November 2026). Not sure? Ask me before you submit.",
      },
      {
        name: "Expiry Date (Shelf Life)",
        whatItIs:
          "Whether the product has a shelf life or loses effectiveness over time, even with no printed date. Food, pet treats, sweets, supplements, creams, soaps, shampoos, cosmetics and cleaning products all count.",
        howToFill:
          "If it does, turn on the expiry-date setting when you create the listing. Module 5 shows how to label the dates on each unit and box.",
        watchOut: "Units that arrive at Amazon already expired are disposed of and can't be returned to you.",
      },
      {
        name: "Country of Origin",
        whatItIs: "Where the product was made, not where it was packed.",
        howToFill:
          "Read the packaging. 'Made in China' on the box means China, even if you pack the bundle in the UK. If the items come from different countries, pick the country of the main (highest-value) item and keep a note of why.",
      },
      {
        name: "Materials or Ingredients",
        whatItIs: "What the product is made of, or what it contains.",
        howToFill: "Copy it exactly from the packaging. Don't summarise or leave anything out: it must match the packaging.",
      },
      {
        name: "Product Safety Information",
        whatItIs:
          "Any safety warnings, age limits or other safety details the form asks for in your category. Sales to Northern Ireland follow EU product safety rules, so the form may ask for extra details.",
        howToFill:
          "Answer from the packaging and your supplier's paperwork. If you don't know an answer, ask your supplier before you submit. If the form asks for a responsible person for Northern Ireland or the EU and you're not sure what to put, ask me.",
      },
    ],
  },
  {
    id: "search-terms",
    icon: "🔍",
    title: "Search Terms",
    summary: "A hidden field Amazon reads. Under 250 bytes in total.",
    fields: [
      {
        name: "Search Terms",
        whatItIs: "Keywords customers never see, for words that aren't already in your title.",
        howToFill:
          "Type them separated by spaces, with no commas, brand names or repeats. The full rules and a worked example are in the part 'Search Terms and Your Launch Price' in this lesson.",
      },
    ],
  },
  {
    id: "pricing",
    icon: "💷",
    title: "Price & Offer",
    summary: "Set as part of creating the listing. You can change it any time from Manage All Inventory.",
    fields: [
      {
        name: "Your Price",
        whatItIs: "The price the customer pays.",
        howToFill:
          "Start from the Module 3 pricing rule, then check it leaves at least £5 profit and a 30% margin a unit. The part 'Search Terms and Your Launch Price' in this lesson walks you through it.",
      },
      {
        name: "Automate Pricing",
        whatItIs: "Amazon's tool that changes your price automatically.",
        howToFill:
          "Leave it off while you test, and set your price by hand. If you use it later, set a minimum price that still leaves you a profit.",
      },
      {
        name: "Fulfilment Channel",
        whatItIs: "FBA (Amazon ships) or FBM (you ship).",
        howToFill: "Select FBA. That's the whole point of this course.",
      },
    ],
  },
];

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  tile: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  field: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  heading: "text-[length:calc(1.125rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  watch: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
};

export function ListingFormWalkthrough() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const [activeField, setActiveField] = useState<number>(0);
  const active = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];
  const field = active.fields[activeField] ?? active.fields[0];
  const detailId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-orange-50/30 p-5 md:p-6">
      <p className={`text-center font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden="true">📋 </span>The Remaining Form Fields
      </p>
      <p className={`text-center ${T.intro} text-ink-muted mb-5`}>
        Once your brand, copy and images are ready, there are five more sections
        of the listing form. Field names can vary a little by category. Tap a
        section, then tap a field to see what it is and how to fill it.
      </p>

      <div role="group" aria-label="Form sections" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-5">
        {SECTIONS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveId(s.id);
                setActiveField(0);
              }}
              aria-pressed={isActive}
              className={`min-h-[44px] text-left rounded-xl border-2 px-3 py-3 transition-colors duration-150 ${
                isActive
                  ? "border-orange-700 bg-orange-50 ring-2 ring-orange-200"
                  : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="flex items-start justify-between gap-1">
                <span aria-hidden="true" className="text-xl leading-none">
                  {s.icon}
                </span>
                {isActive && (
                  <span aria-hidden="true" className={`font-semibold ${T.eyebrow} text-orange-800`}>
                    ✓
                  </span>
                )}
              </span>
              <span
                className={`block font-display font-semibold ${T.tile} leading-tight mt-1 ${
                  isActive ? "text-orange-900" : "text-ink"
                }`}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      <p className={`${T.intro} text-ink-muted leading-relaxed mb-3`}>{active.summary}</p>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3">
        <div
          role="group"
          aria-label={`Fields in ${active.title}`}
          className="rounded-xl border-2 border-line bg-surface p-2 space-y-1"
        >
          {active.fields.map((f, idx) => {
            const isActiveField = activeField === idx;
            return (
              <button
                key={f.name}
                type="button"
                onClick={() => setActiveField(idx)}
                aria-pressed={isActiveField}
                aria-controls={detailId}
                className={`min-h-[44px] w-full text-left px-3 py-2 rounded-lg border-l-4 transition-colors duration-150 ${
                  isActiveField
                    ? "border-orange-700 bg-orange-50 text-orange-900"
                    : "border-transparent text-ink-muted hover:bg-surface-alt hover:text-ink"
                }`}
              >
                <span className={`font-display font-semibold ${T.field} leading-tight`}>{f.name}</span>
              </button>
            );
          })}
        </div>

        <div id={detailId} aria-live="polite" className="rounded-2xl border-2 border-orange-300 bg-white p-5">
          <h4 className={`font-display ${T.heading} font-bold text-ink leading-tight`}>{field.name}</h4>

          <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-orange-800 mt-3 mb-1`}>
            What it is
          </p>
          <p className={`${T.body} text-ink leading-relaxed`}>{field.whatItIs}</p>

          <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-orange-800 mt-3 mb-1`}>
            How to fill it
          </p>
          <p className={`${T.body} text-ink leading-relaxed`}>{field.howToFill}</p>

          {field.watchOut && (
            <div className="mt-4 rounded-lg border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
              <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-rose-700 mb-1`}>
                <span aria-hidden="true">⚠️ </span>Watch out
              </p>
              <p className={`${T.watch} text-rose-900 leading-relaxed`}>{field.watchOut}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
