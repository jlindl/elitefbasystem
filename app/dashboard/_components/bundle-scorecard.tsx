"use client";

import { useId, useState } from "react";
import { M3, fmt } from "./module-3-numbers";

type Criterion = {
  id: string;
  icon: string;
  title: string;
  /** Knock-out: if this fails, skip the bundle whatever the score. */
  knockout?: boolean;
  passingTest: string;
  failingFlag: string;
};

type Mark = "pass" | "fail";

const CRITERIA: Criterion[] = [
  {
    id: "can-sell",
    icon: "🛂",
    title: "Can I sell it?",
    knockout: true,
    passingTest:
      "You searched this exact product on Seller Central's Add Products page and saw no approval requirement. It isn't likely to be dangerous goods (aerosols, flammable or corrosive cleaners, lithium batteries), or you have its safety data sheet. Any best-before date leaves plenty of shelf life. And the bundle follows Amazon's live UK bundling policy: a bundle of another brand's consumables needs the brand's own packaging or its Letter of Authorisation.",
    failingFlag:
      "Amazon shows an approval requirement and you don't have supplier invoices, or it's a medicine, a supplement with health claims, or anything you can't get a safety data sheet for, or the bundle breaks Amazon's bundling policy. Skip it for now: approval needs supplier invoices and the Professional plan.",
  },
  {
    id: "demand",
    icon: "📈",
    title: "Proven single-unit demand",
    passingTest: `The single-unit version of the product (or both items, for a complementary pair) has a BSR under ${fmt(M3.bsrWorthALook)} in its main category and at least ${fmt(M3.minReviews)} reviews on Amazon.`,
    failingFlag: `BSR over ${fmt(M3.bsrWorthALook)} or fewer than ${fmt(M3.minReviews)} reviews. The market is too slow, too small or too new to count as proven.`,
  },
  {
    id: "uniqueness",
    icon: "🧩",
    title: "Genuinely different pack",
    passingTest: `No identical pack (same item, same count) is on Amazon, including as a pack-size option on the single's page. Any different, competing pack has under ${fmt(M3.strongPackReviews)} reviews.`,
    failingFlag: `An identical pack already exists, even a weak one: Amazon expects you to sell on that listing, not create a copy. Or a different, competing pack has ${fmt(M3.strongPackReviews)} or more reviews and steady sales.`,
  },
  {
    id: "margin",
    icon: "💷",
    title: "Margin clears the floor",
    knockout: true,
    passingTest: `Projected net profit per bundle clears £${M3.netProfitFloor} and the margin clears ${M3.marginFloor}%, using your real costs (including any VAT you can't claim back, prep and shipping to Amazon) at today's normal, non-Christmas price.`,
    failingFlag: `Margin under ${M3.marginFloor}% or net under £${M3.netProfitFloor} per bundle. Returns, a fee rise or one price cut would erase the profit.`,
  },
  {
    id: "sourcing",
    icon: "🏭",
    title: "Sourcing route exists",
    passingTest:
      "You can name the wholesale distributor for the brand (found on the brand website or via a 'BRAND wholesale UK' search), or you have seen the brand repeatedly across local mini markets and discount retailers, which signals a cash-and-carry route you can confirm.",
    failingFlag:
      "Brand sells direct-only with no distributor, or supply only appeared as a one-off retail batch. You will hit a stockout in month 2.",
  },
];

type VerdictKey = "go" | "conditional" | "rework" | "skip" | "knockout" | "pending";
type Tone = "emerald" | "amber" | "rose" | "neutral";

export function BundleScorecard() {
  const baseId = useId();
  const [marks, setMarks] = useState<Record<string, Mark>>({});

  function mark(id: string, value: Mark) {
    setMarks((prev) => {
      const next = { ...prev };
      if (next[id] === value) delete next[id];
      else next[id] = value;
      return next;
    });
  }

  const total = CRITERIA.length;
  const passes = CRITERIA.filter((c) => marks[c.id] === "pass").length;
  const fails = CRITERIA.filter((c) => marks[c.id] === "fail").length;
  const answered = passes + fails;
  const knockedOut = CRITERIA.find((c) => c.knockout && marks[c.id] === "fail");

  const verdict: VerdictKey = knockedOut
    ? "knockout"
    : fails >= 3
    ? "skip"
    : answered < total
    ? "pending"
    : passes === total
    ? "go"
    : passes === total - 1
    ? "conditional"
    : "rework";

  const VERDICT_META: Record<VerdictKey, { icon: string; label: string; tone: Tone; narrative: string }> = {
    go: {
      icon: "🚀",
      label: "Go",
      tone: "emerald",
      narrative: `All five criteria pass. This bundle deserves capital. Start supplier conversations now (Lesson 6), because suppliers are slow, but don't place a big order yet: build your listing (Module 4) and send your test batch of ${M3.testBatchMin} to ${M3.testBatchMax} bundles (Module 5) first.`,
    },
    conditional: {
      icon: "🟡",
      label: "Conditional Go",
      tone: "amber",
      narrative:
        "Four of five pass, including both knock-outs, so there's one specific gap to fix. Fix the failing criterion before committing capital. On your first bundle, aim for five out of five.",
    },
    rework: {
      icon: "🛠️",
      label: "Rework",
      tone: "amber",
      narrative:
        "Three pass. The idea has merit, but two things need fixing. Rework the combination, the pack or the sourcing, then score it again.",
    },
    skip: {
      icon: "⛔",
      label: "Skip This Bundle",
      tone: "rose",
      narrative:
        "Three or more criteria fail. This isn't the bundle. Move on to the next candidate; don't try to salvage a structurally weak idea.",
    },
    knockout: {
      icon: "⛔",
      label: "Skip This Bundle (Knock-out)",
      tone: "rose",
      narrative: `'${knockedOut?.title ?? ""}' fails. If you can't list it or it loses money, nothing else on the card can save it. Move on to the next candidate.`,
    },
    pending: {
      icon: "⏳",
      label: "Keep Scoring",
      tone: "neutral",
      narrative: `${answered} of ${total} answered. The verdict appears once every criterion is marked, or straight away if a knock-out fails.`,
    },
  };

  const v = VERDICT_META[verdict];
  const toneBox =
    v.tone === "emerald"
      ? "border-emerald-300 bg-emerald-50"
      : v.tone === "amber"
      ? "border-amber-300 bg-amber-50"
      : v.tone === "rose"
      ? "border-rose-300 bg-rose-50"
      : "border-line bg-surface";
  const toneLabel =
    v.tone === "emerald"
      ? "text-emerald-800"
      : v.tone === "amber"
      ? "text-amber-800"
      : v.tone === "rose"
      ? "text-rose-800"
      : "text-ink-subtle";
  const toneText =
    v.tone === "emerald"
      ? "text-emerald-900"
      : v.tone === "amber"
      ? "text-amber-900"
      : v.tone === "rose"
      ? "text-rose-900"
      : "text-ink";

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-rose-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          <span aria-hidden="true">📦 </span>The Bundle Scorecard
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          {passes} of {total} criteria pass
        </p>
      </div>

      <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-4">
        Mark each criterion Passes or Fails for your candidate bundle. The two
        knock-outs must both pass. The verdict at the end updates as you go.
      </p>

      <ul className="space-y-2.5">
        {CRITERIA.map((c) => {
          const m = marks[c.id];
          const isPassed = m === "pass";
          const isFailed = m === "fail";
          const titleId = `${baseId}-${c.id}-title`;
          const passId = `${baseId}-${c.id}-pass`;
          const failId = `${baseId}-${c.id}-fail`;
          return (
            <li
              key={c.id}
              className={`rounded-xl border-2 p-4 transition-colors duration-200 ${
                isPassed
                  ? "border-emerald-400 bg-emerald-50"
                  : isFailed
                  ? "border-rose-400 bg-rose-50"
                  : "border-line bg-surface"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`flex-shrink-0 h-7 w-7 rounded-md border-2 flex items-center justify-center text-[0.9rem] font-bold leading-none ${
                    isPassed
                      ? "bg-emerald-700 border-emerald-700 text-white"
                      : isFailed
                      ? "bg-rose-700 border-rose-700 text-white"
                      : "border-ink/20 bg-surface"
                  }`}
                >
                  {isPassed ? "✓" : isFailed ? "✕" : ""}
                </span>
                <span aria-hidden="true" className="text-2xl leading-none flex-shrink-0">
                  {c.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="flex flex-wrap items-center gap-2">
                    <span
                      id={titleId}
                      className={`font-display font-bold leading-tight ${
                        isPassed ? "text-emerald-900" : isFailed ? "text-rose-900" : "text-ink"
                      }`}
                    >
                      {c.title}
                    </span>
                    {c.knockout && (
                      <span className="inline-flex items-center rounded-full border border-rose-300 bg-white px-2 py-0.5 font-mono text-[0.75rem] font-bold uppercase tracking-[0.06em] text-rose-800">
                        Knock-out
                      </span>
                    )}
                  </p>
                  <p
                    id={passId}
                    className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed mt-1"
                  >
                    <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-emerald-800 mr-1.5">
                      Passes if
                    </span>
                    {c.passingTest}
                  </p>
                  <p
                    id={failId}
                    className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-rose-800 leading-relaxed mt-1.5"
                  >
                    <span className="font-mono text-[0.75rem] tracking-[0.1em] uppercase mr-1.5">
                      Fails if
                    </span>
                    {c.failingFlag}
                  </p>
                  <div role="group" aria-labelledby={titleId} className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => mark(c.id, "pass")}
                      aria-pressed={isPassed}
                      aria-describedby={passId}
                      className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-full border-2 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold transition-colors duration-200 ${
                        isPassed
                          ? "bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800"
                          : "bg-surface border-emerald-700 text-emerald-800 hover:bg-emerald-50"
                      }`}
                    >
                      <span aria-hidden="true">{isPassed ? "✓" : "○"}</span>
                      Passes
                    </button>
                    <button
                      type="button"
                      onClick={() => mark(c.id, "fail")}
                      aria-pressed={isFailed}
                      aria-describedby={failId}
                      className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-full border-2 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold transition-colors duration-200 ${
                        isFailed
                          ? "bg-rose-700 border-rose-700 text-white hover:bg-rose-800"
                          : "bg-surface border-rose-700 text-rose-800 hover:bg-rose-50"
                      }`}
                    >
                      <span aria-hidden="true">{isFailed ? "✕" : "○"}</span>
                      Fails
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className={`mt-5 rounded-2xl border-2 p-5 ${toneBox}`}>
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="text-3xl leading-none flex-shrink-0">
            {v.icon}
          </span>
          <div>
            <p className={`font-mono text-[0.75rem] tracking-[0.14em] uppercase ${toneLabel}`}>
              Verdict
            </p>
            <p className={`font-display text-2xl font-bold leading-tight ${toneText}`}>
              {v.label}
            </p>
            <p className={`text-[length:calc(0.92rem*var(--lesson-scale,1))] leading-relaxed mt-2 ${toneText}`}>
              {v.narrative}
            </p>
          </div>
        </div>
        {answered > 0 && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => setMarks({})}
              className="inline-flex items-center min-h-11 px-4 rounded-full border-2 border-line bg-surface font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-ink hover:border-ink/30"
            >
              Score another bundle
            </button>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-[0.75rem] text-ink-subtle italic leading-snug">
        {`Thresholds are Module 3 rules of thumb, not Amazon figures. Fees checked: ${M3.checked}, Amazon UK rate card.`}
      </p>
    </div>
  );
}
