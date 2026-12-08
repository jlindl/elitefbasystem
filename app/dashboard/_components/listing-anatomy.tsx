"use client";

import { useId, useState } from "react";

type Part = {
  id: string;
  icon: string;
  title: string;
  position: string;
  job: "visibility" | "click" | "conversion";
  what: string;
  why: string;
};

const PARTS: Part[] = [
  {
    id: "title",
    icon: "🏷️",
    title: "Title",
    position: "Phone: near the top, above the photos. Computer: beside the main image.",
    job: "visibility",
    what: "Up to 75 characters, including spaces, saying exactly what the product is. It's the first text shoppers read in search results, and Amazon's search reads it too.",
    why: "If a customer searches 'stainless steel cutlery set' and your title contains those words, Amazon can show you for that search. If not, it probably won't. Amazon rewrites titles that run over 75 characters, so keep yours tight.",
  },
  {
    id: "item-highlights",
    icon: "✨",
    title: "Item Highlights",
    position: "Under the title, in search results and on the product page.",
    job: "visibility",
    what: "Up to 125 characters of short, comma-separated phrases for the detail that no longer fits in the title: materials, what's in the pack, the main use.",
    why: "Amazon added this field in July 2026, when it cut titles to 75 characters. It's searchable, so it's a second home for your main keywords. Lesson 4 shows you how to write it.",
  },
  {
    id: "main-image",
    icon: "🖼️",
    title: "Main Image",
    position: "Phone: the first photo in the swipeable gallery. Computer: the large photo beside the title. It's also the picture shoppers see in search results.",
    job: "click",
    what: "A real photo of exactly what the customer gets, on a pure white background, filling about 85% of the frame. No added text, badges or props.",
    why: "It's the picture shoppers judge in search results, often before they read your title. A clean, well-lit shot makes people far more likely to click than a busy or unclear one.",
  },
  {
    id: "bullets",
    icon: "📋",
    title: "Bullet Points",
    position: "In the 'About this item' section: further down on a phone, beside the photos on a computer.",
    job: "conversion",
    what: "Five short statements about the product, each up to 255 characters, starting with exactly what's in the pack. No guarantees, emojis or symbols.",
    why: "Many buyers never reach the description, so the bullets are where they decide whether to add to basket. Lead with what's included, then the benefits, each backed up with a fact from the pack.",
  },
  {
    id: "description",
    icon: "📝",
    title: "Description",
    position: "Further down the page, below the bullets.",
    job: "conversion",
    what: "A longer block of plain text that expands on the bullets. Amazon no longer supports HTML here and may run your lines together, so write short sentences with a label at the start of each idea.",
    why: "It catches the careful buyer who wants more detail before buying. Amazon reads it too, so it's a good home for secondary keywords.",
  },
  {
    id: "aplus",
    icon: "🎨",
    title: "A+ Content",
    position: "Further down the page, in its own section (brand owners only).",
    job: "conversion",
    what: "An image-led section with modules, comparison charts and a brand story. It's free, but only for listings under a brand registered in Amazon Brand Registry.",
    why: "Richer images and a brand story help shoppers trust what they're buying. But a listing created under 'Generic' can never get A+: it can't be moved to your brand later, so if you launch your own brand (Module 6), you create a new listing, and the reviews don't carry over.",
  },
  {
    id: "price",
    icon: "💷",
    title: "Price & Offer",
    position: "Phone: under the photos, above the Add to Basket button. Computer: in the box with the Add to Basket button.",
    job: "click",
    what: "Your selling price, delivery promise, Prime badge and stock status: the featured offer (the Buy Box) that shoppers buy from. You set your price as part of creating the listing and can change it any time from Manage All Inventory.",
    why: "Price is part of the click decision. A clear, single price is easier to trust than a crossed-out price with confusing discount maths. The Prime badge shows here once your FBA stock is received (Module 1).",
  },
  {
    id: "reviews",
    icon: "⭐",
    title: "Reviews & Star Rating",
    position: "The star rating sits just under the title. Written reviews are near the bottom of the page.",
    job: "conversion",
    what: "Customer ratings and written reviews. You can't control them directly, and you must never pay for or ask for positive ones (Module 7 covers the rules).",
    why: "Shoppers look at both the number of reviews and the star average before they buy: lots of reviews show the product is real and popular, the average shows quality. Your star rating also shows in search results, so good reviews help the click as well.",
  },
  {
    id: "bsr",
    icon: "📊",
    title: "Best Seller Rank",
    position: "In the product information section, further down the page.",
    job: "visibility",
    what: "Amazon's rank of how well this product sells in its main category. A lower number is better. It's a result of your sales, not something you write.",
    why: "There is no fixed rule for how many sales a BSR means: it changes by category and by season. Use the monthly sales estimate in Helium 10 X-Ray (Module 3 Lesson 4) instead of guessing. Once your listing is live and in stock, BSR is one simple way to see whether it is starting to sell.",
  },
];

const JOB_META = {
  visibility: { label: "Visibility (get found)", color: "text-violet-800 bg-violet-50 ring-1 ring-violet-200" },
  click: { label: "Click (get clicked)", color: "text-blue-800 bg-blue-50 ring-1 ring-blue-200" },
  conversion: { label: "Conversion (get bought)", color: "text-emerald-800 bg-emerald-50 ring-1 ring-emerald-200" },
} as const;

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  tile: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  selected: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  heading: "text-[length:calc(1.25rem*var(--lesson-scale,1))]",
  position: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9375rem*var(--lesson-scale,1))]",
};

export function ListingAnatomy() {
  const [activeId, setActiveId] = useState<string>(PARTS[0].id);
  const active = PARTS.find((p) => p.id === activeId) ?? PARTS[0];
  const detailId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-blue-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden="true">🧱 </span>Anatomy of an Amazon Listing
        </p>
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          {PARTS.length} parts, 3 jobs
        </p>
      </div>
      <p className={`${T.intro} text-ink-muted mb-5`}>
        Every Amazon listing is made of these {PARTS.length} parts. Each one does
        one of three jobs: getting found (visibility), getting clicked (click) or
        getting bought (conversion). Positions differ a little between the Amazon
        app, a phone browser and a computer. Tap any part to see what it does.
      </p>

      <div role="group" aria-label="Parts of a listing" className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-5">
        {PARTS.map((p) => {
          const isActive = activeId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              aria-pressed={isActive}
              aria-controls={detailId}
              className={`min-h-[44px] text-left rounded-xl border-2 px-3 py-3 transition-colors duration-150 ${
                isActive
                  ? "border-blue-700 bg-blue-50 ring-2 ring-blue-200"
                  : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <span aria-hidden="true" className="text-xl leading-none">
                  {p.icon}
                </span>
                {isActive && (
                  <span aria-hidden="true" className={`font-semibold ${T.selected} text-blue-800`}>
                    ✓ Selected
                  </span>
                )}
              </span>
              <span
                className={`block font-display font-semibold ${T.tile} leading-tight mt-1 ${
                  isActive ? "text-blue-900" : "text-ink"
                }`}
              >
                {p.title}
              </span>
            </button>
          );
        })}
      </div>

      <div id={detailId} aria-live="polite" className="rounded-2xl border-2 border-blue-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className={`font-display ${T.heading} font-bold text-ink leading-tight`}>
                {active.title}
              </h4>
              <span
                className={`inline-flex min-h-6 px-2 py-0.5 items-center rounded-full font-mono ${T.eyebrow} font-semibold tracking-[0.06em] uppercase ${JOB_META[active.job].color}`}
              >
                {JOB_META[active.job].label}
              </span>
            </div>
            <p className={`${T.position} text-ink-subtle italic mt-1`}>
              {active.position}
            </p>
          </div>
        </div>

        <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-blue-700 mb-1.5`}>
          What it is
        </p>
        <p className={`${T.body} text-ink leading-relaxed`}>{active.what}</p>

        <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-blue-700 mt-4 mb-1.5`}>
          Why it matters
        </p>
        <p className={`${T.body} text-ink leading-relaxed`}>{active.why}</p>
      </div>
    </div>
  );
}
