"use client";

import { useRef, useState } from "react";

type Job = {
  id: string;
  icon: string;
  /** The job, in plain words. Menu names change; jobs don't. */
  task: string;
  /** Where it usually lives in the classic menus. */
  where: string;
  /** What to type into the Seller Central search box if the menus look different. */
  search: string;
  oneLiner: string;
  whatItDoes: string;
  whenYouUseIt: string;
  watchOut?: string;
};

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.92rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.25rem*var(--lesson-scale,1))]",
};

const JOBS: Job[] = [
  {
    id: "add-product",
    icon: "📚",
    task: "Add a product",
    where: "Catalogue > Add Products",
    search: "Add Products",
    oneLiner: "Create and edit your product listings.",
    whatItDoes:
      "Add a new product, edit your listings and see your drafts. This is also where you request approval to sell in a restricted category.",
    whenYouUseIt: "Every time you launch a new bundle. You'll spend a lot of time here in Module 4.",
    watchOut:
      "Changes to a live listing can take up to 24 hours to show on Amazon. Make one careful edit and wait, rather than five rushed ones.",
  },
  {
    id: "stock",
    icon: "📦",
    task: "See and send your stock",
    where: "Inventory > Manage All Inventory (Send to Amazon is in the same menu)",
    search: "Manage All Inventory",
    oneLiner: "What stock you have, and sending more in.",
    whatItDoes:
      "Manage All Inventory shows every product you've listed and how many units are available, inbound (on their way in) or reserved. Send to Amazon, in the same menu, is where you create a shipment, and unfinished shipments wait in the Shipping Queue. Your Inventory Performance Index (IPI) score is here too: it checks how well you manage your FBA stock, and excess or slow-selling stock pulls it down.",
    whenYouUseIt: "In Module 5, when you create your first shipment, then every week once your stock is at Amazon.",
    watchOut:
      "Stranded stock is stock at Amazon with no active listing (for example, the listing was closed, suppressed or deleted). It can't sell, but it still costs storage. Check for it every week: search 'stranded'.",
  },
  {
    id: "orders",
    icon: "🧾",
    task: "See your orders",
    where: "Orders > Manage Orders",
    search: "Manage Orders",
    oneLiner: "Every sale, refund and return.",
    whatItDoes:
      "A live list of your orders, refunds and returns. Filter by date or status, and open any order to see what was bought and what the customer paid.",
    whenYouUseIt:
      "Daily while your test batch is selling, to see the bundle is moving. Weekly after that, to spot returns or problems.",
    watchOut:
      "Amazon's customer service handles delivery and refund questions on FBA orders, but buyers can still message you about the product. Reply within 24 hours.",
  },
  {
    id: "payouts",
    icon: "💷",
    task: "See your payouts",
    where: "Payments (statements are under All Statements)",
    search: "Payments",
    oneLiner: "Your balance, payouts and statements.",
    whatItDoes:
      "Shows your balance, your next payout and your payment statements. Amazon pays out your available balance about every 14 days, and holds the money from each sale until 7 days after the customer receives it.",
    whenYouUseIt:
      "Monthly: download your statements and check each payout against your bank. They're also the Amazon records you keep for HMRC.",
    watchOut:
      "Your payout isn't your profit. Amazon has already taken its fees, storage and refunds, but you've still paid for stock, packaging and anything else bought outside Amazon.",
  },
  {
    id: "health",
    icon: "💚",
    task: "Check your Account Health",
    where: "Performance > Account Health",
    search: "Account Health",
    oneLiner: "Your rating, your Order Defect Rate and any warnings.",
    whatItDoes:
      "Shows your Account Health Rating (from 0 to 1,000: 200 or more is healthy), your Order Defect Rate and any policy warnings. Order Defect Rate counts negative seller feedback, A-to-z Guarantee claims and chargebacks, not product reviews, and must stay under 1%. Late Shipment Rate is here too, but it only counts orders you post yourself, so it doesn't apply to FBA orders.",
    whenYouUseIt: "Weekly. If your rating drops or a warning appears, deal with it the same day.",
    watchOut:
      "Reply to any Performance Notification within 24 hours, even if the answer is short. A 1-star product review doesn't change your Order Defect Rate, and you must never contact a buyer to change or remove a review.",
  },
  {
    id: "settings",
    icon: "⚙️",
    task: "Change a setting",
    where: "Settings (the gear icon, top right) > Account Info",
    search: "Account Info",
    oneLiner: "Your plan, bank, tax details and logins.",
    whatItDoes:
      "Account Info holds your selling plan, bank account, tax information and business address. Settings also has Login Settings, Notification Preferences, User Permissions and your Fulfilment by Amazon settings.",
    whenYouUseIt: "On day one, for the setup tasks in Lesson 6, then whenever your details change.",
    watchOut: "Change your bank details only from inside Seller Central, never through a link in an email.",
  },
  {
    id: "pricing",
    icon: "🏷️",
    task: "Change a price",
    where: "Pricing (you can also edit a price in Manage All Inventory)",
    search: "Pricing",
    oneLiner: "Set and review your prices.",
    whatItDoes:
      "Change your prices by hand and, later, set up Automate Pricing rules. Each rule has a minimum and an optional maximum price, so it never goes too far.",
    whenYouUseIt: "When you launch a new bundle, when Amazon changes its fees, and when you plan for busy seasons.",
    watchOut:
      "Leave Automate Pricing off while you test a new bundle, and set your price by hand. If you use it later, set a minimum price that still leaves you a profit before you switch any rule on.",
  },
  {
    id: "later",
    icon: "📣",
    task: "Ads, reports and your brand",
    where: "Advertising, Reports and Brands menus",
    search: "Business Reports",
    oneLiner: "Tools for later in the course.",
    whatItDoes:
      "Advertising takes you to your ads account (Amazon now calls it Amazon Ads Agent; older guides say Campaign Manager), where you create Sponsored Products ads. Sponsored Brands also needs Brand Registry, and Sponsored Display is now called display ads. Reports holds your Business Reports, which show sales and traffic. Brands is where your Brand Registry tools appear once you're enrolled.",
    whenYouUseIt: "Brands in Module 6, Advertising in Module 7, and Business Reports monthly once you're selling.",
    watchOut:
      "Only Professional sellers can advertise, and a product must be in stock and able to be the featured offer (the Buy Box) before you can advertise it.",
  },
];

/** On phones the detail panel sits under the list, so bring it into view after a tap. */
function revealOnPhone(el: HTMLElement | null) {
  if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
  const top = el.getBoundingClientRect().top;
  if (top >= 0 && top < window.innerHeight * 0.6) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

const INTRO =
  "The jobs you'll do most. Tap one to see where it usually lives, and what to type into the search box if Amazon has moved it.";
const TIP =
  "Can't find a page? Type its name into the search box at the top of Seller Central. Help is in the top bar too: open a Seller Support case from the order or product it's about, and if the first reply doesn't solve it, reply on the same case, quote your case ID and politely ask for it to be escalated.";

export function SellerCentralTour() {
  const [activeId, setActiveId] = useState<string>(JOBS[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = JOBS.find((j) => j.id === activeId) ?? JOBS[0];

  function select(id: string) {
    setActiveId(id);
    revealOnPhone(panelRef.current);
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-rose-50/20 p-5 md:p-6">
      <p className={`text-center font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden>🗺️ </span>Seller Central, Job by Job
      </p>
      <p className={`text-center ${T.small} text-ink-muted mb-5`}>{INTRO}</p>

      <p aria-live="polite" className="sr-only">
        {`Showing: ${active.task}`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-5">
        <div role="group" aria-label="Seller Central jobs" className="rounded-xl border-2 border-line bg-surface p-2 space-y-1">
          {JOBS.map((j) => {
            const isActive = activeId === j.id;
            return (
              <button
                key={j.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => select(j.id)}
                className={`w-full min-h-11 text-left flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-150 ${
                  isActive
                    ? "bg-rose-50 text-rose-900 ring-2 ring-rose-300"
                    : "text-ink-muted hover:bg-surface-alt hover:text-ink"
                }`}
              >
                <span aria-hidden className="text-lg leading-none">
                  {j.icon}
                </span>
                <span className={`font-display font-semibold ${T.body} leading-tight`}>{j.task}</span>
              </button>
            );
          })}
        </div>

        <div ref={panelRef} className="scroll-mt-28 rounded-2xl border-2 border-rose-300 bg-white p-5 md:p-6">
          <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
            <span aria-hidden className="text-4xl leading-none flex-shrink-0">
              {active.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700`}>Job</p>
              <h4 className={`font-display ${T.title} font-bold text-ink leading-tight mt-1`}>{active.task}</h4>
              <p className={`${T.small} text-ink-muted mt-0.5 italic`}>{active.oneLiner}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>Usually found in</p>
              <p className={`font-mono ${T.small} text-ink leading-snug bg-slate-50 border border-line rounded-md px-3 py-2`}>
                {active.where}
              </p>
            </div>
            <div>
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>Or search for</p>
              <p className={`font-mono ${T.small} text-ink leading-snug bg-slate-50 border border-line rounded-md px-3 py-2`}>
                {`'${active.search}'`}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>{"What you'll find"}</p>
            <p className={`${T.body} text-ink leading-relaxed`}>{active.whatItDoes}</p>
          </div>

          <div className="mt-4">
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>{"When you'll need it"}</p>
            <p className={`${T.body} text-ink leading-relaxed`}>{active.whenYouUseIt}</p>
          </div>

          {active.watchOut && (
            <div className="mt-5 rounded-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-3">
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-amber-800 mb-1`}>
                <span aria-hidden>⚠️ </span>Watch out
              </p>
              <p className={`${T.small} text-amber-900 leading-relaxed`}>{active.watchOut}</p>
            </div>
          )}
        </div>
      </div>

      <p className={`mt-4 text-center ${T.small} text-ink-muted`}>{TIP}</p>
    </div>
  );
}
