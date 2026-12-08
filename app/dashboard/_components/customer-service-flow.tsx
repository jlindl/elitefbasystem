"use client";

import { useState } from "react";
import { DISPOSAL_FROM, RETURN_TO_SELLER_FROM } from "../_lib/fba-facts";

const pence = (n: number) => `${Math.round(n * 100)}p`;

type Who = "Buyer" | "Amazon" | "You";

type Flow = {
  id: string;
  title: string;
  icon: string;
  tone: "blue" | "orange" | "emerald";
  steps: { label: string; who: Who }[];
  summary: string;
};

const FLOWS: Flow[] = [
  {
    id: "question",
    title: "Customer Question",
    icon: "💬",
    tone: "blue",
    steps: [
      { label: "A buyer gets in touch about an order", who: "Buyer" },
      { label: "Delivery, refund and return questions are answered by Amazon's customer service", who: "Amazon" },
      { label: "Product questions (\"Will this fit…?\") arrive in your Buyer-Seller Messages", who: "You" },
      { label: "You reply within 24 hours, weekends included", who: "You" },
    ],
    summary: "Most \"where is my parcel?\" questions never reach you. Product questions still do.",
  },
  {
    id: "return",
    title: "Return Request",
    icon: "🔄",
    tone: "orange",
    steps: [
      { label: "The buyer starts a return in their Amazon account", who: "Buyer" },
      { label: "Amazon issues the return label and instructions", who: "Amazon" },
      { label: "Amazon refunds the buyer from your sales balance", who: "Amazon" },
      { label: "The item goes back to an Amazon fulfilment centre", who: "Buyer" },
    ],
    summary:
      "Amazon runs the whole return for you, but every return still costs you something, even when the item can be resold.",
  },
  {
    id: "check",
    title: "Returned Item Check",
    icon: "🔎",
    tone: "emerald",
    steps: [
      { label: "The returned item arrives at the warehouse", who: "Amazon" },
      { label: "Amazon's staff inspect it", who: "Amazon" },
      { label: "Sellable items go back on sale; the rest are marked Unfulfillable", who: "Amazon" },
      { label: "You decide whether Unfulfillable units are sent back to you or disposed of", who: "You" },
    ],
    summary: `Items in good condition are resold. Sending an Unfulfillable unit back to you costs from ${pence(
      RETURN_TO_SELLER_FROM,
    )} and disposal from ${pence(DISPOSAL_FROM)}, so decide quickly what to do with it.`,
  },
];

const TONES = {
  blue: { active: "bg-blue-700 text-white border-blue-700", num: "bg-blue-700 text-white" },
  orange: { active: "bg-orange-700 text-white border-orange-700", num: "bg-orange-700 text-white" },
  emerald: { active: "bg-emerald-700 text-white border-emerald-700", num: "bg-emerald-700 text-white" },
} as const;

const WHO_STYLE: Record<Who, string> = {
  Buyer: "bg-surface-alt text-ink",
  Amazon: "bg-amber-100 text-amber-900",
  You: "bg-blue-100 text-blue-900",
};

export function CustomerServiceFlow() {
  const [activeId, setActiveId] = useState(FLOWS[0].id);
  const flow = FLOWS.find((f) => f.id === activeId) ?? FLOWS[0];
  const tone = TONES[flow.tone];

  return (
    <div className="my-8 space-y-5">
      <p className="text-[0.875rem] text-ink-muted font-medium">Tap a flow to see its steps</p>

      <div role="group" aria-label="Customer service flows" className="grid grid-cols-3 gap-3">
        {FLOWS.map((f) => {
          const isActive = f.id === activeId;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveId(f.id)}
              aria-pressed={isActive}
              className={`min-h-11 p-3 rounded-xl border-2 text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isActive ? `${TONES[f.tone].active} shadow-md` : "bg-surface border-line text-ink hover:border-ink/40 hover:bg-surface-alt"
              }`}
            >
              <span aria-hidden className="text-2xl block mb-1">
                {f.icon}
              </span>
              <span className="text-[0.8125rem] font-semibold leading-tight">{f.title}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="p-5 md:p-6 rounded-2xl bg-surface-alt border border-line space-y-4">
        <h3 className="font-display font-semibold text-ink flex items-center gap-2">
          <span aria-hidden className="text-2xl">
            {flow.icon}
          </span>
          {flow.title}
        </h3>

        <ol className="space-y-3">
          {flow.steps.map((s, i) => (
            <li key={s.label} className="flex items-start gap-3 p-3 rounded-xl bg-surface border border-line">
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-[0.875rem] ${tone.num}`}
              >
                {i + 1}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[length:calc(0.9rem*var(--lesson-scale,1))] font-medium text-ink leading-snug">
                  {s.label}
                </span>
                <span
                  className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] ${WHO_STYLE[s.who]}`}
                >
                  {s.who === "You" ? "Your job" : s.who}
                </span>
              </span>
            </li>
          ))}
        </ol>

        <p className="pt-3 border-t border-line text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink leading-relaxed">
          {flow.summary}
        </p>
      </div>
    </div>
  );
}
