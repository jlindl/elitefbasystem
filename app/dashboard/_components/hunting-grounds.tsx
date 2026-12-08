"use client";

import { useState } from "react";
import { M3, fmt } from "./module-3-numbers";

type Ground = {
  id: string;
  icon: string;
  name: string;
  tagline: string;
  format: "physical" | "online";
  bestCategories: string[];
  whatToLookFor: string;
  scanRoutine: string;
  watchOut?: string;
  highlighted?: boolean;
};

const GROUNDS: Ground[] = [
  {
    id: "boots",
    icon: "💄",
    name: "Boots / Superdrug",
    tagline: "Brand discovery in beauty, personal care and baby.",
    format: "physical",
    bestCategories: ["Beauty", "Personal Care", "Baby"],
    whatToLookFor:
      "Walk the shelves at full shop price. The point here is brand discovery, not bargain-hunting. Most of what's here goes on skin, so a pack you make yourself needs the brand's written permission (Lesson 5): look for the non-consumables too, such as brushes, hair accessories and bathroom tools. You're looking for third-party branded products in our target categories that you can plausibly picture as a multipack. Note the brand on the packaging, then trace it back to its UK distributor for ongoing wholesale supply. We are not buying inventory off the shelf here.",
    scanRoutine:
      "Photograph any branded product priced at £4 to £10 that you think could work in a 2-pack or 3-pack. Note any brand you don't recognise from TV adverts. That evening, check who owns it and run it through Gate 3, search Amazon for an existing pack (and the single's pack-size options), and search 'BRAND wholesale UK' to see if there's a distributor.",
    watchOut:
      "Skip Boots' own brands, such as Boots and No7. They're sold through Boots itself, so focus on the other brands on the shelves.",
  },
  {
    id: "b-and-m",
    icon: "🏷️",
    name: "B&M / Home Bargains",
    tagline: "Discount retailers. Best for spotting mid-sized brands fast.",
    format: "physical",
    bestCategories: ["Home", "Cleaning", "Car Care", "DIY", "Garden"],
    whatToLookFor:
      "Our main source of first-bundle ideas. These shops carry mid-sized UK brands at low shop prices, with plenty that isn't consumable: cleaning tools, storage, car care, DIY and garden. Note any brand you don't recognise from TV adverts, then check who owns it and run it through Gate 3 that evening: brands get bought by big groups, so check every time rather than trusting a list. Use B&M and Home Bargains as a brand discovery channel, not a one-off bargain. We are noting which brands to pursue at wholesale for ongoing supply, not buying stock to flip.",
    scanRoutine:
      "Walk every aisle. Note the brands that appear consistently. Photograph anything that fits a multipack candidate. That evening, search the brand on Amazon to check for an existing pack, then search 'BRAND wholesale UK' to find the distributor's email address.",
    watchOut:
      "Skip anything with foreign-language packaging. It may not meet UK labelling rules (food needs a UK business address; cosmetics need a UK \"responsible person\"). And if it was first sold outside the UK or Europe (the EEA), the brand can treat your resale as trade mark infringement.",
  },
  {
    id: "pound-shops",
    icon: "💷",
    name: "Poundland / Savers",
    tagline: "Sub-£3 branded basics. Mini-sized products that bundle naturally.",
    format: "physical",
    bestCategories: ["Cleaning", "Home", "Stationery", "Personal Care"],
    whatToLookFor:
      "Cheap branded basics that bundle naturally into 3-packs: cleaning cloths, scourers and sponges, storage tubs and stationery. Customers often expect to buy these in multipacks, and Amazon often only lists single units. Toiletries and snacks are here too, but they're consumables, so a pack you make yourself needs the brand's permission. Skip anything printed 'sample' or 'not for individual sale'. Note the brand and trace it to wholesale; don't build a business on Poundland resale, because the supply isn't contractually stable.",
    scanRoutine:
      "Focus on branded items priced £1 to £2. Note the brand name and product, then check at home: does a multipack version exist on Amazon? Does the brand have a UK distributor you can email? Brands that pass both checks are your shortlist for wholesale outreach.",
    watchOut:
      "Check the dates. Amazon only accepts date-coded products that still have enough shelf life left when they reach the warehouse, and it removes stock as the date gets close. Its UK guide minimums include 90 days for snacks, 180 for pet food and treats, 540 for sweets and 900 for personal care, beauty and cleaning products. Add the time you'll need to sell your test batch, and skip anything with less life left than that. Check the current minimums in Seller Central Help (search 'expiration-dated products').",
  },
  {
    id: "mini-markets",
    icon: "🏪",
    name: "Local mini markets / corner shops",
    tagline:
      "Our standout hunting ground: every high street is different, and the brands here usually have accessible wholesale supply.",
    format: "physical",
    bestCategories: ["Snacks", "Drinks", "Personal Care", "Cleaning", "Pet"],
    highlighted: true,
    whatToLookFor:
      "This is the single best hunting ground on the high street, and we can't recommend it enough. Every town has its own independent mini markets and corner shops, and no two carry exactly the same brand mix, so you get a steady flow of local candidates that sellers in another town aren't looking at. The range is genuinely broad (snacks, drinks, beauty, cleaning, personal care, pet, baby), so almost any category we work in has something on the shelf. Brands you see in several independent shops usually have steady UK wholesale supply, often through cash-and-carries like Booker and Bestway, which sell in small case quantities. To buy there you'll need a trade account, and some ask for a registered company, so check what proof they need before you plan around them.",
    scanRoutine:
      "On your two shop trips this week, take in two or three mini markets each time. Photograph the branded products that appear across several shops, because repeat presence usually signals steady wholesale supply. Note the brand, then search 'BRAND wholesale UK' or 'BRAND cash and carry UK'. If you build rapport with the owner you can sometimes ask which cash-and-carry they buy from; some will happily tell you.",
    watchOut:
      "Look for the same brand in two or three independent shops: one rare brand on a single shelf isn't the signal. And skip price-marked packs (a shop price such as '£1.25' printed on the pack): Amazon's FBA packaging rules don't accept price tags or pre-priced labels, so you'd need the version without a printed price.",
  },
  {
    id: "specialist",
    icon: "🐾",
    name: "Pet shops, health stores, specialist retailers",
    tagline: "Niche categories with strong repeat customers.",
    format: "physical",
    bestCategories: ["Pet", "Health", "Specialist Beauty"],
    whatToLookFor:
      "Independent pet shops, Holland & Barrett, local health food stores, small specialist beauty retailers. Categories with passionate niches: dental dog treats, plant-based protein powders, sensitive-skin skincare. Margins are higher and competition is lower than mass-market. Nearly everything here is a consumable, so treat these shops as a place to learn brands for later, once you can get a brand's written permission.",
    scanRoutine:
      "Look for products with cult followings (lots of reviews on Amazon) but little listing variety. A specialist brand of dog dental chews with 2,000 reviews and only one seller could be a gap, but check who that one seller is. If it's the brand itself, treat it as a Gate 3 warning. If it's an independent seller, it's a genuine gap.",
    watchOut:
      "Some specialist brands restrict Amazon sales in their distribution agreements, so check the brand's website or ask before committing to wholesale. Vitamins and supplements often need Amazon's approval and have strict labelling rules: leave them until you've done the 'Can I sell it?' check in Lesson 3.",
  },
  {
    id: "online-amazon",
    icon: "🔍",
    name: "Amazon itself (reverse-discovery)",
    tagline: "Search Amazon to find products that need a bundle.",
    format: "online",
    bestCategories: ["Any category we already target"],
    whatToLookFor:
      "Search a broad term like 'scrub sponges' or 'microfibre cloths', then choose Sort by: Best Sellers. Find single-unit listings that sell strongly (a low Best Seller Rank, or a 'bought in past month' line) and ask: does a 3-pack or complementary bundle exist? Check the single's pack-size options too, because Amazon now creates virtual multipacks. If there's no pack, you've spotted a possible gap. Then trace the product back to shops or wholesale.",
    scanRoutine: `Pick a category. Choose Sort by: Best Sellers. Open the top 30 listings. Note which are single units with no pack equivalent. If a single sells ${fmt(M3.topSingleMonthlySales)} or more a month (for example, Amazon shows '${fmt(M3.topSingleMonthlySales)}+ bought in past month'), there's enough demand to be worth checking for an existing pack.`,
    watchOut:
      "If the exact same pack already exists, you must sell on that listing, not create a copy. Make your pack genuinely different instead.",
  },
  {
    id: "online-distributors",
    icon: "🌐",
    name: "Online distributor directories",
    tagline: "Find wholesale sources before you walk a single shop.",
    format: "online",
    bestCategories: ["Any"],
    whatToLookFor:
      "Directories like esources.co.uk, or simply searching 'BRAND NAME wholesale UK', often surface the regional distributor. Their websites list available products and minimum order quantities, and this is also where you find email addresses for outreach. Directories list suppliers but don't vouch for them, so run every supplier through the checks in Lesson 6.",
    scanRoutine:
      "Pick a brand you saw in a shop. Search 'BRAND NAME UK distributor' or 'BRAND NAME wholesale UK'. Open the first three results. Note the email addresses and minimum order quantities. Save them for Lesson 6.",
    watchOut:
      "Some suppliers listed in directories are resellers who buy from the real distributor and add their own margin, so their prices are barely below shop prices. If a supplier won't say where its stock comes from, or its prices are close to retail, go back to the brand and ask who its official UK distributors are.",
  },
];

function GroundButton({
  g,
  isActive,
  onSelect,
}: {
  g: Ground;
  isActive: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(g.id)}
      aria-pressed={isActive}
      className={`w-full text-left flex items-center gap-3 min-h-11 px-3 py-2 rounded-lg border-l-4 transition-colors duration-150 ${
        isActive
          ? g.highlighted
            ? "border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-300"
            : "border-purple-700 bg-purple-50 text-purple-900"
          : g.highlighted
          ? "border-transparent bg-amber-50/40 text-amber-900 hover:bg-amber-50"
          : "border-transparent text-ink-muted hover:bg-surface-alt hover:text-ink"
      }`}
    >
      <span aria-hidden="true" className="text-lg leading-none">
        {g.icon}
      </span>
      <span className="font-display font-semibold text-[length:calc(0.875rem*var(--lesson-scale,1))] leading-tight flex-1 min-w-0">
        {g.name}
        {g.highlighted && <span className="sr-only"> (standout pick)</span>}
      </span>
      {g.highlighted && (
        <span aria-hidden="true" className="text-sm leading-none flex-shrink-0">
          ⭐
        </span>
      )}
      {isActive && (
        <span aria-hidden="true" className="text-sm font-bold leading-none flex-shrink-0">
          ✓
        </span>
      )}
    </button>
  );
}

export function HuntingGrounds() {
  const initial = GROUNDS.find((g) => g.highlighted) ?? GROUNDS[0];
  const [activeId, setActiveId] = useState<string>(initial.id);
  const active = GROUNDS.find((g) => g.id === activeId) ?? initial;
  const physicalCount = GROUNDS.filter((g) => g.format === "physical").length;
  const onlineCount = GROUNDS.filter((g) => g.format === "online").length;

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-purple-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          <span aria-hidden="true">🛒 </span>Your Hunting Grounds
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          {physicalCount} physical · {onlineCount} online
        </p>
      </div>
      <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-3">
        Walk the aisles on the high street and search the directories online.
        Tap a hunting ground to see what to look for and how to scan it.
      </p>
      <div className="mb-5 rounded-xl border-2 border-amber-300 bg-amber-50/60 px-4 py-3 flex items-start gap-3">
        <span aria-hidden="true" className="text-2xl leading-none flex-shrink-0">
          ⭐
        </span>
        <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-amber-900 leading-relaxed">
          <span className="font-display font-bold">
            Local mini markets are our standout pick.
          </span>{" "}
          They are unique to every high street, carry a broad range across our
          target categories, and the brands you see across several of them
          usually have accessible wholesale supply. Start there.
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${active.name}`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4">
        <div
          role="group"
          aria-label="Hunting grounds"
          className="rounded-xl border-2 border-line bg-surface p-2 space-y-1"
        >
          <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle px-3 pt-2 pb-1">
            On the high street
          </p>
          {GROUNDS.filter((g) => g.format === "physical").map((g) => (
            <GroundButton key={g.id} g={g} isActive={activeId === g.id} onSelect={setActiveId} />
          ))}

          <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-ink-subtle px-3 pt-3 pb-1">
            Online
          </p>
          {GROUNDS.filter((g) => g.format === "online").map((g) => (
            <GroundButton key={g.id} g={g} isActive={activeId === g.id} onSelect={setActiveId} />
          ))}
        </div>

        <div
          className={`rounded-2xl border-2 bg-white p-5 md:p-6 ${
            active.highlighted ? "border-amber-400 shadow-md" : "border-purple-300"
          }`}
        >
          {active.highlighted && (
            <div className="mb-4 -mt-1 -mx-1 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1">
              <span aria-hidden="true" className="text-sm leading-none">
                ⭐
              </span>
              <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-amber-800 font-bold">
                Standout pick · Start here
              </span>
            </div>
          )}
          <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
            <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
              {active.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p
                className={`font-mono text-[0.75rem] tracking-[0.12em] uppercase ${
                  active.highlighted ? "text-amber-800" : "text-purple-700"
                }`}
              >
                {active.format === "physical" ? "On the high street" : "Online"}
              </p>
              <h3 className="font-display text-xl font-bold text-ink leading-tight mt-1">
                {active.name}
              </h3>
              <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted italic mt-0.5">
                {active.tagline}
              </p>
            </div>
          </div>

          <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-purple-700 mb-1.5">
            Best categories
          </p>
          <ul className="flex flex-wrap gap-1.5 mb-4" aria-label="Best categories">
            {active.bestCategories.map((c) => (
              <li
                key={c}
                className="inline-flex min-h-6 px-2.5 py-0.5 items-center rounded-full bg-purple-50 text-purple-800 font-mono text-[0.75rem] font-semibold tracking-[0.06em] uppercase"
              >
                {c}
              </li>
            ))}
          </ul>

          <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-purple-700 mb-1.5">
            What to look for
          </p>
          <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">
            {active.whatToLookFor}
          </p>

          <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-purple-700 mt-4 mb-1.5">
            Your scan routine
          </p>
          <p className="text-[length:calc(0.92rem*var(--lesson-scale,1))] text-ink leading-relaxed">
            {active.scanRoutine}
          </p>

          {active.watchOut && (
            <div className="mt-5 rounded-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-3">
              <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800 mb-1">
                <span aria-hidden="true">⚠️ </span>Watch out
              </p>
              <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-amber-900 leading-relaxed">
                {active.watchOut}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
