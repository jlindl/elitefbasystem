"use client";

import { useRef, useState } from "react";
import { useLocalValue, writeLocal } from "../_lib/use-local-store";

type Item = {
  id: string;
  icon: string;
  title: string;
  detail: string;
  examples: string[];
};

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.125rem*var(--lesson-scale,1))]",
};

/** Ticks are remembered on this device. */
const STORAGE_KEY = "efba_m2_preflight_ready";

const ITEMS: Item[] = [
  {
    id: "id",
    icon: "🪪",
    title: "Government-issued photo ID",
    detail:
      "A valid passport or driving licence in the legal name of the person registering the account. Amazon matches this to every other field, so use the exact spelling that appears on it everywhere else.",
    examples: ["UK passport", "UK driving licence", "EU/EEA national ID card"],
  },
  {
    id: "bank",
    icon: "🏦",
    title: "UK bank account in your own name",
    detail:
      "A personal current account is fine: you don't need a business account to start. It must be in the same legal name as the person registering, because Amazon pays your sales into it. Online-only banks such as Starling or Monzo are fine, as long as the account is in the same name and you can download a statement. If Amazon can't verify the account automatically, it asks for a statement dated within the last 180 days.",
    examples: [
      "Sort code (6 digits)",
      "Account number (8 digits)",
      "Account holder name as it appears on statements",
    ],
  },
  {
    id: "card",
    icon: "💳",
    title: "Chargeable debit or credit card",
    detail:
      "Amazon charges it for things like the monthly Professional plan fee (once you upgrade) and any advertising. It checks the card when you register, and your bank may ask you to approve that check in its app, so have your banking app ready.",
    examples: [
      "Visa, Mastercard or American Express (credit or debit)",
      "Not a prepaid card, not PayPal",
      "In your own name, with the same billing address",
    ],
  },
  {
    id: "address",
    icon: "🏠",
    title: "Verifiable address",
    detail:
      "The address where you actually live and can receive post. Amazon checks it against your bank statement or utility bill, and may post you a card with a 6-digit code to confirm it. Don't use a PO box.",
    examples: [
      "Your home address",
      "Written the same way as on your bank statement",
      "A bank statement (last 180 days) or utility bill showing it",
    ],
  },
  {
    id: "tax",
    icon: "🧾",
    title: "National Insurance number",
    detail:
      "You're registering as an individual (a sole trader), so your National Insurance number is the only tax detail Amazon needs. You don't need a limited company, a company number or a VAT number. Amazon reports each seller's sales to HMRC every January, which is why it asks. You'll enter it in Seller Central's tax information page once the account is open.",
    examples: [
      "On a payslip, a P60 or in the HMRC app",
      "No company number needed",
      "No VAT number needed",
    ],
  },
  {
    id: "phone",
    icon: "📱",
    title: "A phone you'll keep",
    detail:
      "Amazon texts or calls you with codes when you register and when you sign in on a new device. A mobile is easiest, and you can add an authenticator app later. Use a number you'll keep long-term.",
    examples: ["UK mobile (easiest)", "Can receive texts or calls", "A number you'll keep"],
  },
  {
    id: "email",
    icon: "📧",
    title: "Dedicated business email",
    detail:
      "Don't use the personal email you already shop with on Amazon. Create a fresh inbox for the seller account, so notifications, performance alerts and payout statements don't get lost among your shopping emails.",
    examples: [
      "A new Gmail or Outlook address",
      "Or a custom domain if you have one",
      "Forwarding rules optional",
    ],
  },
];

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

export function PreflightChecklist() {
  const checked = parseTicks(useLocalValue(STORAGE_KEY));
  const [activeId, setActiveId] = useState<string>("id");
  const panelRef = useRef<HTMLDivElement>(null);

  const active = ITEMS.find((i) => i.id === activeId) ?? ITEMS[0];
  const readyCount = ITEMS.filter((i) => checked.has(i.id)).length;
  const allChecked = readyCount === ITEMS.length;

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
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-blue-50/30 p-5 md:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden>📋 </span>Pre-flight Checklist
        </p>
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          {readyCount} of {ITEMS.length} ready
        </p>
      </div>

      <p aria-live="polite" className="sr-only">
        {`Details: ${active.title}`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-4 md:gap-5">
        <ul className="space-y-2">
          {ITEMS.map((item) => {
            const isChecked = checked.has(item.id);
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <div
                  className={`w-full rounded-xl border-2 py-1 pl-1 pr-3 transition-all duration-200 flex items-center gap-1 ${
                    isActive
                      ? "border-blue-400 bg-blue-50 ring-4 ring-blue-300/30"
                      : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggle(item.id)}
                    aria-label={`Ready: ${item.title}`}
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg"
                  >
                    <span
                      aria-hidden
                      className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors duration-150 ${
                        isChecked
                          ? "border-emerald-700 bg-emerald-700 text-white"
                          : "border-ink/30 bg-surface"
                      }`}
                    >
                      {isChecked && <span className="text-[0.8rem] font-bold leading-none">✓</span>}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => select(item.id)}
                    aria-pressed={isActive}
                    className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span aria-hidden className="text-xl leading-none flex-shrink-0">
                      {item.icon}
                    </span>
                    <span
                      className={`font-display font-semibold leading-tight ${T.body} ${
                        isChecked ? "text-ink-muted line-through" : "text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div ref={panelRef} className="scroll-mt-28 rounded-xl border-2 border-blue-200 bg-white/70 p-5">
          <div className="flex items-center gap-3 mb-3">
            <span aria-hidden className="text-3xl leading-none">
              {active.icon}
            </span>
            <div>
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-blue-700`}>
                What you need
              </p>
              <h4 className={`font-display ${T.title} font-bold text-ink leading-tight`}>{active.title}</h4>
            </div>
          </div>
          <p className={`${T.body} text-ink leading-relaxed`}>{active.detail}</p>
          <p className={`font-mono ${T.label} tracking-[0.12em] uppercase text-ink-subtle mt-4 mb-2`}>
            Examples
          </p>
          <ul className="space-y-1.5">
            {active.examples.map((ex) => (
              <li key={ex} className={`flex items-start gap-2 ${T.small} text-ink-muted leading-snug`}>
                <span aria-hidden className="flex-shrink-0 mt-0.5">
                  →
                </span>
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div role="status">
        {allChecked && (
          <div className="mt-5 rounded-xl border-2 border-emerald-300 bg-emerald-50 px-4 py-3 flex items-start gap-3">
            <span aria-hidden className="text-2xl leading-none">
              ✅
            </span>
            <div>
              <p className="font-display font-bold text-emerald-900">{"You're ready to start the registration"}</p>
              <p className={`${T.small} text-emerald-800 leading-relaxed mt-0.5`}>
                Every item is to hand. Next, choose your selling plan in Lesson 2.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
