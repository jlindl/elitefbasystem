"use client";

import { useState } from "react";
import { M3, fmt } from "./module-3-numbers";

type Step = {
  num: number;
  icon: string;
  title: string;
  action: string;
  whatYouSee: string;
  greenLight: string;
  redLight: string;
};

type Light = "green" | "red";

const STEPS: Step[] = [
  {
    num: 0,
    icon: "🛂",
    title: "Can I sell it?",
    action:
      "In Seller Central, open the Add Products page (it's in the Catalogue menu, or type 'Add Products' into the Seller Central search box) and search the product's barcode or exact name. Then ask three quick questions: could it be dangerous goods, does it have a best-before or expiry date, and does the brand sell on its own listings?",
    whatYouSee:
      "Either a listing you can sell on, or a message that you need Amazon's approval for that brand or category, often with an 'Apply to sell' button. For dangerous goods (aerosols, anything flammable or corrosive, lithium batteries), Amazon will ask for the manufacturer's safety data sheet before you can send it in, and it costs more to store.",
    greenLight:
      "No approval needed. It isn't dangerous goods, or you have its safety data sheet. Any expiry date leaves plenty of shelf life when it reaches Amazon (Amazon's UK guide asks for 900 days on personal care, beauty and cleaning products, for example). If the brand sells on its own listings, you've accepted it will watch them closely.",
    redLight:
      "Amazon needs to approve you and you don't have supplier invoices (shop receipts won't get you approved). Or it could be dangerous goods and you can't get a safety data sheet, or there won't be enough shelf life left. Stop here.",
  },
  {
    num: 1,
    icon: "🔎",
    title: "Search the exact product",
    action:
      "Open amazon.co.uk and type the brand name, product name and size exactly as they appear on the pack in your photo (for example the brand, then 'Coconut Shampoo 250ml').",
    whatYouSee:
      "A list of results. The first few are often adverts marked 'Sponsored', so skip those and open the listing whose brand, size and variant exactly match your photo. Below it you may see other variants, multipacks and related products.",
    greenLight: `The exact single-unit listing exists, has at least ${fmt(M3.minReviews)} reviews, and sells at a higher per-unit price than the shop price you paid.`,
    redLight: `No listing, no sales rank shown (the listing is dormant), or fewer than ${fmt(M3.minReviews)} reviews. It's either a dead category or a brand-new product. Skip it for now.`,
  },
  {
    num: 2,
    icon: "👥",
    title: "Count the offers",
    action:
      "Under the Add to Basket button, look for a line such as 'Other sellers on Amazon' or 'New (5) from £6.99', and tap it to see every seller. Count them, and check whether 'Amazon' or 'Amazon.co.uk' is one of them.",
    whatYouSee:
      "A number from 1 (only one seller) to 50 or more (a crowded listing), and the name of each seller.",
    greenLight:
      "Any number of sellers, as long as Amazon itself isn't one of them. Lots of sellers just proves demand: we're building our own listing, not joining theirs.",
    redLight:
      "Amazon itself is a seller (often shown as 'Sold by Amazon'). Avoid bundling around products Amazon sells, because its pricing is unpredictable and it often undercuts bundles too.",
  },
  {
    num: 3,
    icon: "💷",
    title: "Check the price and its history",
    action:
      "Record the current price of the single unit. If there are several offers, take the featured offer price (the Buy Box: the price next to the Add to Basket button). Then check the price history: the free Helium 10 extension adds a price chart to Amazon product pages.",
    whatYouSee:
      "A price in pounds and pence, sometimes with a crossed-out RRP. On the Helium 10 chart, a line showing how the price has moved over recent months.",
    greenLight:
      "The price has held steady for three to six months, and the single sells for well over three times what one unit costs you. That's a quick screen: Step 6 does the full sum.",
    redLight:
      "A steady price slide, a price that only holds up in November and December, or a single that sells for less than about three times your cost. Our £2.50 item selling at £6.25 (2.5 times) fails the floor rule: the worked example in the lesson shows why.",
  },
  {
    num: 4,
    icon: "📊",
    title: "Check the Best Seller Rank (BSR)",
    action:
      "Scroll down to the product details and find 'Best Sellers Rank', followed by a number and a category. Note the rank in the main category (the first one listed).",
    whatYouSee: `Something like '#1,247 in Beauty' or '#84,521 in Health & Personal Care'. A lower number means more sales. BSR is a rank, not a sales count: the same rank means very different sales in different categories, so also look for a 'bought in past month' line near the price. Between ${fmt(M3.bsrWorthALook)} and ${fmt(M3.bsrTooSlow)}, it's a slower seller: decide using that line and the other steps.`,
    greenLight: `BSR under ${fmt(M3.bsrWorthALook)} in the main category: worth a closer look. A 'bought in past month' line of ${fmt(M3.topSingleMonthlySales)} or more backs it up.`,
    redLight: `BSR over ${fmt(M3.bsrTooSlow)} in the main category: too slow. The bundle won't sell fast enough to justify the stock and storage.`,
  },
  {
    num: 5,
    icon: "📦",
    title: "Check for an existing pack",
    action:
      "Run a second search: 'BRAND PRODUCT 3-pack', 'BRAND PRODUCT multipack' or 'BRAND PRODUCT bundle'. Also open the single-unit listing and look at its pack-size or 'number of items' options: Amazon now creates 'virtual multipacks' from single items, and they show up there. If you're pairing two different products, search for the pair too.",
    whatYouSee:
      "Either an existing pack (with its own listing, sellers, BSR and reviews), a pack-size option on the single's page, or nothing relevant at all.",
    greenLight: `No identical pack (same item, same count) exists. A different pack size or a genuinely different pairing is a new product. If a different, competing pack exists, there's room for a better one when it has under ${fmt(M3.strongPackReviews)} reviews.`,
    redLight: `An identical pack already exists, even a weak one. Amazon expects you to sell on that listing, not create a copy, so join it only if you can win the featured offer at a profit, or change your pack. A different pack with ${fmt(M3.strongPackReviews)} or more reviews and steady sales is also a strong rival.`,
  },
  {
    num: 6,
    icon: "📈",
    title: "Project the bundle's profit",
    action:
      "Work out what the bundle could realistically sell for: take the single-unit price, multiply by the number of units in your pack, then subtract a 10 to 15% multipack discount.",
    whatYouSee:
      "A target price. Put it into Amazon's free Revenue Calculator with your real cost per bundle: include VAT on your stock if you're not VAT-registered, your bags and labels, and your share of the cost of shipping to Amazon. Referral fees depend on the category (Beauty, for example, is 8% up to £10 and 15% above). Make sure the FBA fee includes the 2% fuel and logistics surcharge, add Amazon's 2% digital services fee on its fees, and if you're not VAT-registered add 20% VAT on Amazon's fees. What's left is your net profit.",
    greenLight: `At least £${M3.netProfitFloor} net profit per bundle and a margin of at least ${M3.marginFloor}%, after all costs. The bundle goes on to the Scorecard.`,
    redLight: `Under £${M3.netProfitFloor} net or under ${M3.marginFloor}% margin. Too thin: returns, a fee rise, peak fees or one price cut would wipe out the profit.`,
  },
];

const FIRST = STEPS[0].num;
const LAST = STEPS[STEPS.length - 1].num;

export function AmazonValidator() {
  const [activeNum, setActiveNum] = useState<number>(FIRST);
  const [results, setResults] = useState<Record<number, Light>>({});
  const active = STEPS.find((s) => s.num === activeNum) ?? STEPS[0];
  const activeLight = results[active.num];

  function mark(num: number, light: Light) {
    setResults((prev) => {
      const next = { ...prev };
      if (next[num] === light) delete next[num];
      else next[num] = light;
      return next;
    });
  }

  function reset() {
    setResults({});
    setActiveNum(FIRST);
  }

  const answered = STEPS.filter((s) => results[s.num]).length;
  const firstRed = STEPS.find((s) => results[s.num] === "red");
  const allGreen = STEPS.every((s) => results[s.num] === "green");

  const verdict = firstRed
    ? {
        tone: "rose" as const,
        label: "Stop here",
        title: `Step ${firstRed.num} is a red light`,
        body: `Move on to your next candidate. Only about 1 in ${M3.passRatio} candidates clear every step, so rejecting most of them is normal.`,
      }
    : allGreen
    ? {
        tone: "emerald" as const,
        label: "All green",
        title: "Score it in the Bundle Scorecard",
        body: "Step 0 and all six steps are green. Take this candidate to the Bundle Scorecard in Lesson 5.",
      }
    : {
        tone: "neutral" as const,
        label: "In progress",
        title: `${answered} of ${STEPS.length} steps marked`,
        body: "Mark each step green or red as you go. One red light means stop.",
      };

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-amber-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          <span aria-hidden="true">🔍 </span>The Amazon Validation Method
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          Step {activeNum} of {LAST}
        </p>
      </div>

      <div
        role="group"
        aria-label="Validation steps"
        className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 mb-5"
      >
        {STEPS.map((s) => {
          const isActive = activeNum === s.num;
          const light = results[s.num];
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveNum(s.num)}
              className={`relative min-h-11 rounded-lg border-2 py-2.5 transition-colors duration-200 ${
                isActive
                  ? "border-amber-500 bg-amber-50 ring-2 ring-amber-300/40 motion-safe:-translate-y-0.5 shadow-sm"
                  : light === "green"
                  ? "border-emerald-500 bg-emerald-50"
                  : light === "red"
                  ? "border-rose-500 bg-rose-50"
                  : "border-line bg-surface hover:border-ink/30"
              }`}
              aria-pressed={isActive}
            >
              <span className="sr-only">{`Step ${s.num}: ${s.title}${
                light === "green" ? ", green light" : light === "red" ? ", red light" : ""
              }`}</span>
              <span
                aria-hidden="true"
                className={`block font-display font-bold text-base leading-none ${
                  isActive
                    ? "text-amber-900"
                    : light === "green"
                    ? "text-emerald-800"
                    : light === "red"
                    ? "text-rose-800"
                    : "text-ink-muted"
                }`}
              >
                {light === "green" ? "✓" : light === "red" ? "✕" : s.num}
              </span>
              <span
                aria-hidden="true"
                className={`block mt-1 font-mono text-[0.75rem] tracking-[0.06em] uppercase leading-tight ${
                  isActive ? "text-amber-800" : "text-ink-subtle"
                }`}
              >
                Step
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing step ${active.num}: ${active.title}`}
      </p>

      <div className="rounded-2xl border-2 border-amber-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-4 mb-4 pb-4 border-b border-line">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800">
              Step {active.num}
            </p>
            <h3 className="font-display text-xl font-bold text-ink leading-tight mt-1">
              {active.title}
            </h3>
          </div>
        </div>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800 mb-1.5">
          What you do
        </p>
        <p className="text-[length:calc(1rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          {active.action}
        </p>

        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-amber-800 mt-4 mb-1.5">
          What you see
        </p>
        <p className="text-[length:calc(1rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          {active.whatYouSee}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
          <div className="rounded-lg border-2 border-emerald-200 bg-emerald-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800 mb-1.5">
              <span aria-hidden="true">🟢 </span>Green light
            </p>
            <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-emerald-900 leading-relaxed">
              {active.greenLight}
            </p>
          </div>
          <div className="rounded-lg border-2 border-rose-200 bg-rose-50 px-4 py-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-rose-800 mb-1.5">
              <span aria-hidden="true">🔴 </span>Red light
            </p>
            <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">
              {active.redLight}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label={`Your result for step ${active.num}`}
          className="mt-5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => mark(active.num, "green")}
            aria-pressed={activeLight === "green"}
            className={`inline-flex items-center gap-2 min-h-11 px-5 rounded-full border-2 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold transition-colors duration-200 ${
              activeLight === "green"
                ? "bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800"
                : "bg-surface border-emerald-700 text-emerald-800 hover:bg-emerald-50"
            }`}
          >
            <span aria-hidden="true">{activeLight === "green" ? "✓" : "○"}</span>
            Green light
          </button>
          <button
            type="button"
            onClick={() => mark(active.num, "red")}
            aria-pressed={activeLight === "red"}
            className={`inline-flex items-center gap-2 min-h-11 px-5 rounded-full border-2 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold transition-colors duration-200 ${
              activeLight === "red"
                ? "bg-rose-700 border-rose-700 text-white hover:bg-rose-800"
                : "bg-surface border-rose-700 text-rose-800 hover:bg-rose-50"
            }`}
          >
            <span aria-hidden="true">{activeLight === "red" ? "✕" : "○"}</span>
            Red light
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setActiveNum((n) => Math.max(FIRST, n - 1))}
          disabled={activeNum === FIRST}
          className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border-2 border-line bg-surface font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-ink hover:border-ink/30 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span aria-hidden="true">←</span> Back
        </button>
        <button
          type="button"
          onClick={() => setActiveNum((n) => Math.min(LAST, n + 1))}
          disabled={activeNum === LAST}
          className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full border-2 border-ink bg-ink font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next step <span aria-hidden="true">→</span>
        </button>
      </div>

      <div
        aria-live="polite"
        className={`mt-5 rounded-2xl border-2 p-4 ${
          verdict.tone === "rose"
            ? "border-rose-300 bg-rose-50"
            : verdict.tone === "emerald"
            ? "border-emerald-300 bg-emerald-50"
            : "border-line bg-surface"
        }`}
      >
        <p
          className={`font-mono text-[0.75rem] tracking-[0.14em] uppercase ${
            verdict.tone === "rose"
              ? "text-rose-800"
              : verdict.tone === "emerald"
              ? "text-emerald-800"
              : "text-ink-subtle"
          }`}
        >
          {verdict.label}
        </p>
        <p
          className={`font-display text-lg font-bold leading-tight mt-1 ${
            verdict.tone === "rose"
              ? "text-rose-900"
              : verdict.tone === "emerald"
              ? "text-emerald-900"
              : "text-ink"
          }`}
        >
          {verdict.title}
        </p>
        <p
          className={`text-[length:calc(0.88rem*var(--lesson-scale,1))] leading-relaxed mt-1 ${
            verdict.tone === "rose"
              ? "text-rose-900"
              : verdict.tone === "emerald"
              ? "text-emerald-900"
              : "text-ink-muted"
          }`}
        >
          {verdict.body}
        </p>
        {answered > 0 && (
          <button
            type="button"
            onClick={reset}
            className="mt-3 inline-flex items-center min-h-11 px-4 rounded-full border-2 border-line bg-surface font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-ink hover:border-ink/30"
          >
            Start a new product
          </button>
        )}
      </div>

      <p className="mt-4 text-center text-[0.75rem] text-ink-subtle italic leading-snug">
        {`Step 0 plus six steps: about ${M3.validationMinutes} minutes per product once you're practised, and up to ${M3.validationMinutesAtFirst} minutes for your first few. Thresholds are Module 3 rules of thumb, not Amazon figures. Fees checked: ${M3.checked}, Amazon UK rate card.`}
      </p>
    </div>
  );
}
