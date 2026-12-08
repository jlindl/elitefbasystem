"use client";

import { useId, useState } from "react";
import { M3, fmt } from "./module-3-numbers";

type Gate = {
  num: number;
  icon: string;
  title: string;
  question: string;
  howToCheck: string;
  greenLight: string;
  redLight: string;
};

type Result = "clears" | "fails";

const GATES: Gate[] = [
  {
    num: 1,
    icon: "🎯",
    title: "Multipack Fit",
    question:
      "Could a customer plausibly want this product as a 3-pack or matched pair?",
    howToCheck:
      "Look at the product in your hand or on the shelf. Is it something people replenish, share, run out of or stockpile? Or is it a single-use item with no natural bundling logic? It doesn't have to be something that gets eaten or used up: sponges, cleaning cloths, candles, light bulbs, replacement filters and refill cartridges all work, and they avoid Amazon's rules on consumable bundles. (Some items, like batteries and aerosols, can count as dangerous goods: the 'Can I sell it?' check in Lesson 3 covers that.)",
    greenLight:
      "You can immediately picture a 3-pack listing photo where the bundle reads as obvious value to a buyer who already wanted one.",
    redLight:
      "You can't say why a customer would buy three of these at once. The item is a one-and-done purchase.",
  },
  {
    num: 2,
    icon: "🔁",
    title: "No Identical Pack on Amazon",
    question:
      "Is the exact same pack (same item, same count) already on Amazon?",
    howToCheck:
      "Open Amazon and search 'BRAND PRODUCT 3-pack', 'BRAND PRODUCT multipack' or 'BRAND PRODUCT twin pack'. Then open the single-unit listing and look at its pack-size or 'number of items' options: Amazon now creates 'virtual multipacks' from single items, and they show up there.",
    greenLight: `No identical pack exists, and the single's page shows no option with your pack count. A different pack size (a 4-pack instead of a 3-pack) or a genuinely different pairing is a new product. A different, competing pack with under ${fmt(M3.strongPackReviews)} reviews leaves room for a better one.`,
    redLight: `An identical pack already exists, even a weak one (including as a pack-size option on the single's page). Amazon expects you to sell on that listing, not create a copy: join it only if you can win the featured offer (the Buy Box) at a profit, or change your pack. A different pack with ${fmt(M3.strongPackReviews)} or more reviews and steady sales is also a strong rival.`,
  },
  {
    num: 3,
    icon: "🚫",
    title: "Brand Is Not Amazon-Owned Territory",
    question:
      "Does the brand, or Amazon itself, dominate this product's presence on Amazon?",
    howToCheck:
      "Search the brand name alone on Amazon and open a few of its listings. If Amazon itself sells the product ('Sold by Amazon', or Amazon or Amazon.co.uk among the sellers), walk away. Then look for four other signals: a Brand Store linked under the brand name, A+ content (extra images and text lower down the page) on every product, Sponsored Brands ads (banner ads at the top of the search), and the brand selling on its own listings. Two or more of these and you walk away too.",
    greenLight:
      "Amazon isn't a seller, and you see at most one of the other four signals. Listings are mostly third-party sellers. This is the territory where a new operator can actually compete.",
    redLight:
      "Amazon itself sells the product, or you see two or more of the other signals. Typical examples: L'Oréal, Garnier and Maybelline, and brands from groups such as Procter & Gamble, Nestlé, Unilever and Reckitt. Walk away.",
  },
];

export function BundleCandidateGate() {
  const baseId = useId();
  const [activeNum, setActiveNum] = useState<number>(1);
  const [results, setResults] = useState<Record<number, Result>>({});

  function mark(num: number, result: Result) {
    setResults((prev) => {
      const next = { ...prev };
      if (next[num] === result) delete next[num];
      else next[num] = result;
      return next;
    });
  }

  function reset() {
    setResults({});
    setActiveNum(1);
  }

  const total = GATES.length;
  const cleared = GATES.filter((g) => results[g.num] === "clears").length;
  const failedGate = GATES.find((g) => results[g.num] === "fails");
  const allClear = cleared === total;
  const nextGate = GATES.find((g) => !results[g.num]);
  const anyAnswered = Object.keys(results).length > 0;

  const verdict = failedGate
    ? {
        tone: "rose" as const,
        icon: "⛔",
        label: "Candidate rejected",
        title: "Move on to the next one",
        body: `Gate ${failedGate.num} (${failedGate.title}) fails, so this candidate is dead. Don't try to push it through: rejecting it now is the cheapest decision you'll make today.`,
      }
    : allClear
    ? {
        tone: "emerald" as const,
        icon: "🚀",
        label: "Pre-validation passed",
        title: "Move on to the Amazon Validation Method",
        body: `All three gates clear. This candidate has earned the full validation run in Lesson 3 (about ${M3.validationMinutes} minutes once you're practised).`,
      }
    : {
        tone: "neutral" as const,
        icon: "⏳",
        label: "Not yet",
        title: nextGate ? `Next: Gate ${nextGate.num}, ${nextGate.title}` : "",
        body: "Work through the remaining gates and mark each one Clears or Fails. One fail ends the run.",
      };

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-blue-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          <span aria-hidden="true">🚦 </span>The Pre-Validation Gate
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
          {cleared} of {total} gates clear
        </p>
      </div>
      <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Three quick checks before you bother with the full Amazon Validation
        Method. Open each gate, read how to check it, then mark it Clears or
        Fails. One fail and the candidate is dead.
      </p>

      <div className="relative space-y-3">
        {GATES.map((g, idx) => {
          const isActive = activeNum === g.num;
          const result = results[g.num];
          const isCleared = result === "clears";
          const isFailed = result === "fails";
          const isLast = idx === GATES.length - 1;
          const buttonId = `${baseId}-gate-${g.num}`;
          const panelId = `${baseId}-panel-${g.num}`;
          return (
            <div key={g.num} className="relative">
              <h3 className="m-0">
                <button
                  type="button"
                  id={buttonId}
                  onClick={() => setActiveNum(isActive ? 0 : g.num)}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  className={`w-full text-left rounded-2xl border-2 transition-colors duration-200 ${
                    isActive
                      ? "border-blue-400 bg-blue-50 ring-4 ring-blue-300/30 shadow-md"
                      : isFailed
                      ? "border-rose-300 bg-rose-50 hover:border-rose-400"
                      : isCleared
                      ? "border-emerald-300 bg-emerald-50 hover:border-emerald-400"
                      : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <span className="flex items-start gap-4 p-4 md:p-5">
                    <span
                      aria-hidden="true"
                      className={`flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-bold border-2 ${
                        isFailed
                          ? "bg-rose-700 border-rose-700 text-white"
                          : isCleared
                          ? "bg-emerald-700 border-emerald-700 text-white"
                          : isActive
                          ? "bg-blue-700 border-blue-700 text-white"
                          : "bg-surface border-ink/20 text-ink-muted"
                      }`}
                    >
                      {isFailed ? "✕" : isCleared ? "✓" : g.num}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                          className={`font-display text-lg font-bold leading-tight ${
                            isFailed
                              ? "text-rose-900"
                              : isCleared
                              ? "text-emerald-900"
                              : isActive
                              ? "text-blue-900"
                              : "text-ink"
                          }`}
                        >
                          <span className="sr-only">{`Gate ${g.num}: `}</span>
                          <span aria-hidden="true">{g.icon} </span>
                          {g.title}
                        </span>
                        {result && (
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.75rem] font-bold uppercase tracking-[0.08em] ${
                              isFailed
                                ? "bg-rose-100 text-rose-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {isFailed ? "Fails" : "Clears"}
                          </span>
                        )}
                      </span>
                      <span className="block text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink-muted leading-snug mt-1 italic">
                        {g.question}
                      </span>
                    </span>
                  </span>
                </button>
              </h3>

              {isActive && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="mt-2 rounded-2xl border-2 border-blue-200 bg-white p-5 md:p-6"
                >
                  <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-blue-700 mb-1.5">
                    How to check
                  </p>
                  <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">
                    {g.howToCheck}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                    <div className="rounded-lg border-2 border-emerald-200 bg-emerald-50 px-4 py-3">
                      <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800 mb-1.5">
                        <span aria-hidden="true">🟢 </span>Gate clears
                      </p>
                      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-emerald-900 leading-relaxed">
                        {g.greenLight}
                      </p>
                    </div>
                    <div className="rounded-lg border-2 border-rose-200 bg-rose-50 px-4 py-3">
                      <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-rose-800 mb-1.5">
                        <span aria-hidden="true">🔴 </span>Gate fails
                      </p>
                      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">
                        {g.redLight}
                      </p>
                    </div>
                  </div>

                  <div
                    role="group"
                    aria-label={`Your result for gate ${g.num}`}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => mark(g.num, "clears")}
                      aria-pressed={isCleared}
                      className={`inline-flex items-center gap-2 min-h-11 px-5 rounded-full font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold border-2 transition-colors duration-200 ${
                        isCleared
                          ? "bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800"
                          : "bg-surface border-emerald-700 text-emerald-800 hover:bg-emerald-50"
                      }`}
                    >
                      <span aria-hidden="true">{isCleared ? "✓" : "○"}</span>
                      Clears
                    </button>
                    <button
                      type="button"
                      onClick={() => mark(g.num, "fails")}
                      aria-pressed={isFailed}
                      className={`inline-flex items-center gap-2 min-h-11 px-5 rounded-full font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold border-2 transition-colors duration-200 ${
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
              )}

              {!isLast && (
                <div aria-hidden="true" className="flex justify-center py-1">
                  <div
                    className={`w-0.5 h-4 ${
                      isCleared ? "bg-emerald-400" : "bg-line"
                    }`}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className={`mt-5 rounded-2xl border-2 p-5 ${
          verdict.tone === "rose"
            ? "border-rose-300 bg-rose-50"
            : verdict.tone === "emerald"
            ? "border-emerald-300 bg-emerald-50"
            : "border-line bg-surface"
        }`}
      >
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="text-3xl leading-none flex-shrink-0">
            {verdict.icon}
          </span>
          <div>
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
            {verdict.title && (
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
            )}
            <p
              className={`text-[length:calc(0.88rem*var(--lesson-scale,1))] leading-relaxed mt-1.5 ${
                verdict.tone === "rose"
                  ? "text-rose-900"
                  : verdict.tone === "emerald"
                  ? "text-emerald-900"
                  : "text-ink-muted"
              }`}
            >
              {verdict.body}
            </p>
          </div>
        </div>
      </div>

      {anyAnswered && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center min-h-11 px-4 rounded-full border-2 border-line bg-surface font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-ink hover:border-ink/30"
          >
            Start a new candidate
          </button>
        </div>
      )}
    </div>
  );
}
