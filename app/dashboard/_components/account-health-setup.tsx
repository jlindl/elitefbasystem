"use client";

import { useRef, useState } from "react";
import { useLocalValue, writeLocal } from "../_lib/use-local-store";

type Task = {
  id: string;
  icon: string;
  title: string;
  what: string;
  where: string;
  why: string;
  priority: "critical" | "high" | "later";
};

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.125rem*var(--lesson-scale,1))]",
};

/** Ticks are remembered on this device. */
const STORAGE_KEY = "efba_m2_hygiene_done";

const TASKS: Task[] = [
  {
    id: "2sv",
    icon: "🔐",
    title: "Switch two-step verification to an app",
    what:
      "Your account already uses two-step verification: Amazon sends a code to your phone. Add an authenticator app (Google Authenticator, Microsoft Authenticator or your password manager) and a backup phone number, so a lost phone can't lock you out.",
    where: "Settings > Login Settings > Advanced security settings (or search 'two-step verification')",
    why:
      "A hijacked seller account can have its bank details changed and its payouts taken. An authenticator app is more secure than text messages, and a backup method means you won't get locked out if you lose your phone.",
    priority: "critical",
  },
  {
    id: "tax",
    icon: "🧾",
    title: "Check your tax information",
    what:
      "In Settings > Account Info, open Tax Information and check Amazon has your UK details: your National Insurance number (sole trader) or company registration number (limited company), plus your VAT number if you have one. If Amazon asks you to complete its tax interview, that's about US tax: as a UK resident you answer that you're not a US person, and it creates a form called a W-8BEN. It takes a few minutes.",
    where: "Settings > Account Info > Tax Information",
    why:
      "Amazon uses these details in the yearly report of your sales it sends to HMRC. A W-8BEN lasts about three years, and Amazon will ask you to renew it.",
    priority: "critical",
  },
  {
    id: "deposit",
    icon: "🏦",
    title: "Check your bank account is verified",
    what:
      "Check that your bank account shows as verified under Deposit Methods. If Amazon asks for a bank statement, upload one dated within the last 180 days, in the same name.",
    where: "Settings > Account Info > Deposit Methods",
    why:
      "No verified bank account, no payouts. Even once it's verified, Amazon pays out about every 14 days and holds the money from each sale until 7 days after delivery, and new sellers often have all their funds held at first. So your first payout can come about three weeks after your first sale, sometimes longer. Plan your cash for that.",
    priority: "critical",
  },
  {
    id: "unfulfillable",
    icon: "↩️",
    title: "Decide what happens to damaged stock",
    what:
      "Turn on automated unfulfillable settings and choose what happens to units that can't be sold as new: Return (sent back to an address you choose) or Liquidate (Amazon sells them off to recover some of their value). If you choose Return, enter the address you want them sent to. If you can't find these settings yet, come back to this task before your first shipment.",
    where: "Usually Settings > Fulfilment by Amazon (if you can't see it, search 'unfulfillable')",
    why:
      "Without this setting, Amazon UK gives you 23 days' notice, then disposes of or donates unsellable units, and once that disposal order is created it can't be cancelled.",
    priority: "critical",
  },
  {
    id: "phishing",
    icon: "📧",
    title: "Learn to spot fake Amazon emails",
    what:
      "Fake 'Amazon' emails asking you to log in through a link are a common way accounts get hijacked. Never log in through an email link: type sellercentral.amazon.co.uk yourself (or use your bookmark), then check for real messages in Seller Central.",
    where: "Performance > Performance Notifications (or search 'notifications')",
    why:
      "If an email says your account is at risk, sign in the usual way and check there instead of clicking. A real warning will be in Seller Central too.",
    priority: "high",
  },
  {
    id: "app",
    icon: "📱",
    title: "Install the Amazon Seller app",
    what: "Install the Amazon Seller app on your phone, sign in and turn on its notifications.",
    where: "Your phone's app store: search 'Amazon Seller'",
    why: "You'll see warnings and buyer messages on your phone as they arrive, instead of finding them days later on your computer.",
    priority: "high",
  },
  {
    id: "notifications",
    icon: "🔔",
    title: "Set your notification preferences",
    what:
      "Choose which events send you an email. Turn off the noisy ones (an email for every single order) and make sure the important ones (account health, listing problems) are on.",
    where: "Settings > Notification Preferences",
    why:
      "The default settings can flood your inbox with order emails and bury the one notification that matters, such as a policy warning. Tune it once and forget it.",
    priority: "high",
  },
  {
    id: "records",
    icon: "🗂️",
    title: "Start your records for HMRC",
    what:
      "Create a simple records folder (paper or online) for every receipt and supplier invoice, plus Amazon's monthly statements. Add to it from your very first purchase.",
    where: "A folder on your computer or at home. Amazon's statements are under Payments > All Statements",
    why:
      "It's a legal duty: sole traders must keep business records for at least 5 years after the 31 January deadline for that tax year, and Amazon reports your sales to HMRC every January. Good records also make your tax return quick.",
    priority: "high",
  },
  {
    id: "incentives",
    icon: "💷",
    title: "Note your New Seller Incentives dates",
    what:
      "Open the New Seller Incentives page in Seller Central and read what's on offer. The clocks start when your first product goes on sale, so come back then and put your own deadlines in your calendar.",
    where: "Search 'New Seller Incentives' in Seller Central",
    why:
      "The credits, such as £80 for shipping your stock in with Amazon's Partnered Carrier programme, are only for Professional sellers and most have a 90-day clock. Miss a deadline and you miss the credit.",
    priority: "later",
  },
  {
    id: "fba-channel",
    icon: "🚚",
    title: "Set every listing to FBA (Module 4)",
    what:
      "When you create each listing in Module 4, set the fulfilment channel to Amazon (FBA). Then check that Inventory > Manage All Inventory shows Amazon as the fulfilment method.",
    where: "The fulfilment channel on each listing, then Inventory > Manage All Inventory",
    why: "A seller-fulfilled listing with stock can be bought, and then you'd have to post the order yourself.",
    priority: "later",
  },
  {
    id: "users",
    icon: "👥",
    title: "Add users instead of sharing your login",
    what:
      "If a virtual assistant, accountant or partner needs access, invite them as a user with only the permissions they need, instead of sharing your login.",
    where: "Settings > User Permissions",
    why:
      "Shared logins break two-step verification and make it impossible to see who did what. Users you add can be checked and removed at any time.",
    priority: "later",
  },
  {
    id: "brand-registry-prep",
    icon: "🛡️",
    title: "Prepare for Brand Registry (Module 6)",
    what:
      "Make a note to come back here once your trade mark application is filed. You'll need a pending or registered trade mark and your brand name permanently on the product or its packaging. Module 6 covers it in detail.",
    where: "Amazon's Brand Registry site (brandregistry.amazon.co.uk); once you're enrolled, the Brands menu in Seller Central",
    why:
      "Brand Registry gives you more control over your listing's content and tools to report sellers who misuse your brand or sell fakes. It also unlocks A+ Content, Brand Stores, Sponsored Brands and Brand Analytics. It's free. Amazon's new-seller bonus for Brand Registry (10% back on your first £40,000 of branded sales) needs you to enrol within six months of listing your first eligible product, so plan your trade mark early (Module 6).",
    priority: "later",
  },
];

const PRIORITY_META = {
  critical: { pillBg: "bg-rose-100", pillText: "text-rose-800", label: "Critical", when: "Day 1" },
  high: { pillBg: "bg-amber-100", pillText: "text-amber-800", label: "High", when: "Week 1" },
  later: { pillBg: "bg-slate-100", pillText: "text-slate-700", label: "Later", when: null },
} as const;

/** "Critical · Day 1", with the dot hidden from screen readers (they hear "Critical, Day 1"). */
function PriorityLabel({ priority }: { priority: Task["priority"] }) {
  const meta = PRIORITY_META[priority];
  return (
    <>
      {meta.label}
      {meta.when && (
        <>
          <span aria-hidden> · </span>
          <span className="sr-only">, </span>
          {meta.when}
        </>
      )}
    </>
  );
}

function parseTicks(raw: string | null): Set<string> {
  if (!raw) return new Set();
  try {
    const v: unknown = JSON.parse(raw);
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

/** On phones the detail panel sits under the list, so bring it into view after a tap. */
function revealOnPhone(el: HTMLElement | null) {
  if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
  const top = el.getBoundingClientRect().top;
  if (top >= 0 && top < window.innerHeight * 0.6) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

export function AccountHealthSetup() {
  const checked = parseTicks(useLocalValue(STORAGE_KEY));
  const [activeId, setActiveId] = useState<string>(TASKS[0].id);
  const panelRef = useRef<HTMLDivElement>(null);

  const active = TASKS.find((t) => t.id === activeId) ?? TASKS[0];
  const criticalTotal = TASKS.filter((t) => t.priority === "critical").length;
  const criticalDone = TASKS.filter((t) => t.priority === "critical" && checked.has(t.id)).length;
  const doneCount = TASKS.filter((t) => checked.has(t.id)).length;

  function toggle(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeLocal(STORAGE_KEY, JSON.stringify([...next]));
  }

  function select(id: string) {
    setActiveId(id);
    revealOnPhone(panelRef.current);
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-emerald-50/30 via-surface to-slate-50 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden>💚 </span>Day-One Account Hygiene
        </p>
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          Critical: {criticalDone} of {criticalTotal}
          <span aria-hidden> · </span>
          <span className="sr-only">. </span>
          All: {doneCount} of {TASKS.length}
        </p>
      </div>

      <p aria-live="polite" className="sr-only">
        {`Showing: ${active.title}`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-4 md:gap-5">
        <ul className="space-y-2">
          {TASKS.map((t) => {
            const isChecked = checked.has(t.id);
            const isActive = activeId === t.id;
            const meta = PRIORITY_META[t.priority];
            return (
              <li key={t.id}>
                <div
                  className={`w-full rounded-xl border-2 py-1 pl-1 pr-3 transition-all duration-200 flex items-center gap-1 ${
                    isActive
                      ? "border-emerald-400 bg-emerald-50 ring-4 ring-emerald-300/20"
                      : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggle(t.id)}
                    aria-label={`Done: ${t.title}`}
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg"
                  >
                    <span
                      aria-hidden
                      className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors duration-150 ${
                        isChecked ? "border-emerald-700 bg-emerald-700 text-white" : "border-ink/30 bg-surface"
                      }`}
                    >
                      {isChecked && <span className="text-[0.8rem] font-bold leading-none">✓</span>}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => select(t.id)}
                    aria-pressed={isActive}
                    className="flex min-h-11 min-w-0 flex-1 items-center gap-3 py-1 text-left"
                  >
                    <span aria-hidden className="text-xl leading-none flex-shrink-0">
                      {t.icon}
                    </span>
                    <span className="block min-w-0 flex-1">
                      <span
                        className={`block font-display ${T.body} font-semibold leading-tight ${
                          isChecked ? "text-ink-muted line-through" : "text-ink"
                        }`}
                      >
                        {t.title}
                      </span>
                      <span
                        className={`mt-1 inline-flex min-h-5 px-2 items-center rounded-full ${T.label} font-semibold ${meta.pillBg} ${meta.pillText}`}
                      >
                        <PriorityLabel priority={t.priority} />
                      </span>
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div ref={panelRef} className="scroll-mt-28 rounded-xl border-2 border-emerald-300 bg-white p-5 md:p-6">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-line">
            <span aria-hidden className="text-3xl leading-none flex-shrink-0">
              {active.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-emerald-700`}>
                Hygiene task
                <span aria-hidden> · </span>
                <span className="sr-only">: </span>
                <PriorityLabel priority={active.priority} />
              </p>
              <h4 className={`font-display ${T.title} font-bold text-ink leading-tight`}>{active.title}</h4>
            </div>
          </div>

          <p className={`font-mono ${T.label} tracking-[0.12em] uppercase text-emerald-700 mb-1.5`}>What you do</p>
          <p className={`${T.body} text-ink leading-relaxed`}>{active.what}</p>

          <p className={`font-mono ${T.label} tracking-[0.12em] uppercase text-emerald-700 mt-4 mb-1.5`}>
            Where it usually lives
          </p>
          <p className={`font-mono ${T.small} text-ink leading-snug bg-slate-50 border border-line rounded-md px-3 py-2`}>
            {active.where}
          </p>

          <p className={`font-mono ${T.label} tracking-[0.12em] uppercase text-emerald-700 mt-4 mb-1.5`}>Why it matters</p>
          <p className={`${T.body} text-ink leading-relaxed`}>{active.why}</p>
        </div>
      </div>
    </div>
  );
}
