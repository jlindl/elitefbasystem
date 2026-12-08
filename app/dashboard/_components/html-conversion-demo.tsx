"use client";

import { useId, useState } from "react";

/*
 * Module 4 Lesson 4: "weak vs strong" plain-text description comparison.
 * (The block type keeps its old name, html_conversion_demo, so existing lesson content still renders it.
 * Amazon stopped supporting HTML in descriptions in June 2021, so this no longer teaches HTML.)
 * Example copy for a made-up, unbranded product: the 24-piece cutlery set used across Module 4.
 */

const WEAK_DRAFT = `<p>Discover the ultimate dining experience with our revolutionary cutlery set!</p><p>Enjoy unparalleled quality every day. This eco-friendly set is the best gift for any occasion and comes with a lifetime guarantee.</p>`;

const WEAK_PROBLEMS = [
  "HTML tags: Amazon stopped supporting them in 2021 and can delete a line that contains one.",
  "Filler words: 'discover', 'experience', 'revolutionary', 'enjoy', 'unparalleled'.",
  "A claim the box doesn't make ('eco-friendly'), a 'best' claim and a guarantee promise.",
  "It never says what's in the box or how big anything is.",
];

const STRONG_SECTIONS = [
  "Who it's for: households setting the table for up to six people, for everyday meals or when guests come round.",
  "What's inside: 6 dinner knives, 6 dinner forks, 6 dessert spoons and 6 teaspoons, 24 pieces in all, made of stainless steel. The dinner knives are 23 cm long and the teaspoons 14 cm.",
  "How to use: dishwasher safe. For the brightest finish, dry each piece by hand after washing.",
];

const CHECKLIST = [
  "Plain text only: no HTML tags, emojis or decorative symbols.",
  "A label at the start of each idea, such as 'What's inside:' or 'How to use:'.",
  "Every item in the pack, with its size or quantity.",
  "Only claims the packaging makes.",
  "No guarantees, links, contact details or comparisons with other brands.",
];

const VIEWS = [
  { id: "weak", label: "Weak first draft" },
  { id: "strong", label: "Strong plain text" },
  { id: "joined", label: "If Amazon joins the lines" },
] as const;

type View = (typeof VIEWS)[number]["id"];

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  button: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9375rem*var(--lesson-scale,1))]",
  note: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
};

function Label({ text }: { text: string }) {
  // Bold the "Label:" at the start of each section so the structure is easy to see.
  const i = text.indexOf(":");
  if (i < 0) return <>{text}</>;
  return (
    <>
      <span className="font-semibold">{text.slice(0, i + 1)}</span>
      {text.slice(i + 1)}
    </>
  );
}

export function HtmlConversionDemo() {
  const [view, setView] = useState<View>("weak");
  const panelId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-cyan-50/30 p-5 md:p-6">
      <p className={`text-center font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden="true">📝 </span>Weak vs Strong Description
      </p>
      <p className={`text-center ${T.intro} text-ink-muted mb-5`}>
        The same made-up cutlery set described three ways. Tap each version to
        compare them.
      </p>

      <div
        role="group"
        aria-label="Description versions"
        className="flex flex-wrap justify-center gap-1 mb-5 p-1 rounded-3xl bg-surface border-2 border-line w-fit max-w-full mx-auto"
      >
        {VIEWS.map((option) => {
          const isActive = view === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setView(option.id)}
              aria-pressed={isActive}
              aria-controls={panelId}
              className={`min-h-[44px] px-4 py-2 rounded-full font-display font-semibold ${T.button} transition-colors duration-150 ${
                isActive ? "bg-cyan-800 text-white shadow" : "text-ink-muted hover:text-ink"
              }`}
            >
              {isActive && <span aria-hidden="true">✓ </span>}
              {option.label}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        aria-live="polite"
        className="rounded-2xl border-2 border-cyan-300 bg-white p-5 md:p-6 min-h-[260px]"
      >
        {view === "weak" && (
          <>
            <h4 className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-rose-700 mb-2`}>
              {"Weak first draft (don't use)"}
            </h4>
            <p className={`font-mono ${T.note} text-ink leading-relaxed whitespace-pre-wrap break-words bg-slate-50 rounded-lg p-4 border border-line`}>
              {WEAK_DRAFT}
            </p>
            <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-rose-700 mt-4 mb-2`}>
              {"What's wrong with it"}
            </p>
            <ul className="space-y-1.5">
              {WEAK_PROBLEMS.map((p) => (
                <li key={p} className={`${T.body} text-ink leading-snug flex items-start gap-2`}>
                  <span aria-hidden="true" className="text-rose-700 flex-shrink-0">
                    ✕
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {view === "strong" && (
          <>
            <h4 className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-emerald-800 mb-2`}>
              Strong: plain text with labels
            </h4>
            <div className={`${T.body} text-ink leading-relaxed space-y-3`}>
              {STRONG_SECTIONS.map((s) => (
                <p key={s}>
                  <Label text={s} />
                </p>
              ))}
            </div>
            <p className={`${T.note} text-emerald-800 italic mt-4`}>
              {"Each idea starts with a label, says exactly what's in the box and makes only claims the packaging makes."}
            </p>
          </>
        )}

        {view === "joined" && (
          <>
            <h4 className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-cyan-800 mb-2`}>
              The strong version with its line breaks removed
            </h4>
            <p className={`${T.body} text-ink leading-relaxed`}>
              {STRONG_SECTIONS.map((s, i) => (
                <span key={s}>
                  {i > 0 && " "}
                  <Label text={s} />
                </span>
              ))}
            </p>
            <p className={`${T.note} text-ink-muted italic mt-4`}>
              Amazon may run your lines together into one block. The labels still
              show the reader where each idea starts, so it reads well either way.
            </p>
          </>
        )}
      </div>

      <div className="mt-5 rounded-2xl border-2 border-line bg-surface p-5">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-3`}>
          Description checklist
        </p>
        <ul className="space-y-2">
          {CHECKLIST.map((c) => (
            <li key={c} className={`${T.body} text-ink-muted leading-relaxed flex items-start gap-2`}>
              <span aria-hidden="true" className="text-cyan-800 flex-shrink-0">
                ✓
              </span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className={`${T.note} text-ink-subtle mt-3`}>
          Example copy for a made-up product. Every claim in your own description
          must match the real packaging.
        </p>
      </div>
    </div>
  );
}
