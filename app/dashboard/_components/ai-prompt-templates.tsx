"use client";

import { useEffect, useId, useRef, useState } from "react";

type Template = {
  id: string;
  icon: string;
  label: string;
  goal: string;
  prompt: string;
  fillIn: string[];
  watchOut: string;
};

const TEMPLATES: Template[] = [
  {
    id: "keywords",
    icon: "🔍",
    label: "Keyword Research Prompt",
    goal: "Generate a brainstormed list of 15 to 20 realistic customer search phrases for your product, before you write any listing copy.",
    prompt:
      "You are an Amazon UK SEO keyword researcher. I am about to launch a product on Amazon UK and need to identify the search phrases real UK customers would type into the Amazon search bar to find it. The product is: {ONE-SENTENCE PRODUCT DESCRIPTION}. The target customer is: {WHO BUYS THIS}. The main use case is: {WHEN AND WHY THEY USE IT}. Produce a list of 15 to 20 distinct keyword phrases that a UK customer might realistically type. Cover three angles: (1) what the product is, (2) who or what it is for, (3) the size, quantity, material, or finish. Use British English spellings throughout. Format the output as a simple numbered list, with the shortest most-common phrases first and the longer more specific phrases last. Do not include any phrase containing a brand name, and do not include marketing words like 'best' or 'amazing'.",
    fillIn: [
      "{ONE-SENTENCE PRODUCT DESCRIPTION}: e.g. a 24-piece stainless steel dining cutlery set for 6 people",
      "{WHO BUYS THIS}: e.g. UK households setting up a new kitchen or replacing worn cutlery",
      "{WHEN AND WHY THEY USE IT}: e.g. everyday meals at the dining table, dishwasher-safe",
    ],
    watchOut:
      "An AI keyword list is a brainstorm, not data: it can't tell you which phrases customers actually search, or how often. Check it against the suggestions that drop down when you type into the amazon.co.uk search bar, and any search volume Helium 10 shows. Seeing every phrase behind a competitor's listing needs Helium 10's Cerebro, which the free plan allows twice a day at the time of writing (Module 7 covers it). Keep your 5 to 10 best phrases for the Title prompt.",
  },
  {
    id: "title",
    icon: "🏷️",
    label: "Title Prompt",
    goal: "Generate a title of 75 characters or fewer, plus a separate Item Highlights line of up to 125 characters.",
    prompt:
      "You are an Amazon listing copywriter for the UK marketplace. Write a product title for a product I am about to list. The product is {QUANTITY} x {PRODUCT NAME}, {SIZE PER UNIT} each. The brand in my listing's brand field is: {BRAND}. The main search keywords I want to include are: {KEYWORD 1}, {KEYWORD 2}, {KEYWORD 3}. Output a single title of 75 characters or fewer, including spaces, and tell me the character count. Start with what the product is, then the key size or variant, then the pack quantity (for example '3 x 500 ml'). Only mention a brand if it is the exact brand in my brand field. Do not use the characters ! $ ? _ { } ^ ¬ ¦, do not use any word more than twice, and do not use promotional words such as 'best' or 'amazing'. Use British English. Then write one Item Highlights line of up to 125 characters: short, comma-separated phrases covering the material, what is included and the main use. Only use facts I have given you.",
    fillIn: [
      "{QUANTITY}: how many units are in the pack, for example 3 (write 1 for a single product)",
      "{PRODUCT NAME}: what the product is, for example 'stainless steel cutlery set' or 'hand cream'",
      "{SIZE PER UNIT}: for example 500 ml, 60 g or 24 pieces",
      "{BRAND}: the brand exactly as in your brand field (Lesson 2), or 'none' if your brand field is Generic",
      "{KEYWORD 1}, {KEYWORD 2}, {KEYWORD 3}: your top three phrases from your keyword research",
    ],
    watchOut:
      "AI tools can miscount characters, so check the count yourself: Amazon rewrites titles over 75 characters. Then read the title aloud once and fix anything that sounds robotic. The AI gets you most of the way; your edit finishes it.",
  },
  {
    id: "bullets",
    icon: "📋",
    label: "Bullets Prompt",
    goal: "Generate five scannable bullet points that follow Amazon UK's bullet rules.",
    prompt:
      "Write five bullet points for an Amazon UK listing. The product is: {ONE-SENTENCE PRODUCT DESCRIPTION}. Exactly what is in the pack: {CONTENTS AND SIZES}. The target customer is: {WHO BUYS THIS}. The main benefit they care about most is: {PRIMARY BENEFIT}. Cover these five themes in this order: (1) exactly what is in the pack (for a bundle or multipack, say how many items), (2) the main benefit, (3) quality, materials or ingredients, (4) how to use it, (5) size or compatibility. Start each bullet with a short benefit label followed by a colon, then one or two short sentences. Each bullet must be 10 to 255 characters and start with a capital letter. Use British English. Do not use emojis or symbols such as ™ ® © £. Do not include guarantee or refund promises, contact details, links or other brands, and do not make claims such as 'eco-friendly' or 'antibacterial' unless I tell you the packaging states them. Only use facts I have given you.",
    fillIn: [
      "{ONE-SENTENCE PRODUCT DESCRIPTION}: what the product physically is",
      "{CONTENTS AND SIZES}: every item and its size, copied from the packaging",
      "{WHO BUYS THIS}: your target customer",
      "{PRIMARY BENEFIT}: the single most important reason someone buys",
    ],
    watchOut:
      "AI loves filler words ('enjoy', 'experience', 'discover', 'revolutionary') and invented claims. Check every claim against the pack first, then strike the filler. Amazon removes bullets that break its rules and writes its own replacements.",
  },
  {
    id: "description",
    icon: "📝",
    label: "Description Prompt",
    goal: "Generate a plain-text description of 1,000 to 1,500 characters that still reads well if Amazon removes the line breaks.",
    prompt:
      "Write an Amazon UK product description for: {ONE-SENTENCE PRODUCT DESCRIPTION}. Exactly what is in the pack: {CONTENTS AND SIZES}. The customer problem it solves: {PAIN POINT}. Write plain text only: no HTML, no emojis and no symbols. Use three short sections, each starting with a label and a colon: 'Who it's for:', 'What's inside:' and 'How to use:'. Keep sentences short and put the most useful fact first in each section. The total length should be 1,000 to 1,500 characters. Use British English. Do not include guarantees, comparisons with other brands, contact details or any URL, and only use facts I have given you.",
    fillIn: [
      "{ONE-SENTENCE PRODUCT DESCRIPTION}: the same line you used in the bullets prompt",
      "{CONTENTS AND SIZES}: every item and its size, copied from the packaging",
      "{PAIN POINT}: the specific problem your customer is trying to solve",
    ],
    watchOut:
      "Paste the description into the form as plain text, exactly as written. Amazon may run your lines together, which is why each section starts with a label. Check every claim against the pack before you use it (Lesson 4).",
  },
];

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  button: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  prompt: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
};

type CopyState = "idle" | "copied" | "failed";

export function AiPromptTemplates() {
  const [activeId, setActiveId] = useState<string>(TEMPLATES[0].id);
  const active = TEMPLATES.find((t) => t.id === activeId) ?? TEMPLATES[0];
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const promptRef = useRef<HTMLParagraphElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // A new template starts fresh: no "Copied" left over from the last one.
  function choose(id: string) {
    if (timer.current) clearTimeout(timer.current);
    setCopyState("idle");
    setActiveId(id);
  }

  function selectPrompt() {
    const el = promptRef.current;
    const sel = typeof window !== "undefined" ? window.getSelection() : null;
    if (!el || !sel) return;
    sel.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(el);
    sel.addRange(range);
  }

  async function copyPrompt() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(active.prompt);
      setCopyState("copied");
      timer.current = setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      // Clipboard blocked: select the text so the member can copy it by hand.
      selectPrompt();
      setCopyState("failed");
    }
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-indigo-50/30 p-5 md:p-6">
      <p className={`text-center font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden="true">🤖 </span>AI Prompt Templates
      </p>
      <p className={`text-center ${T.intro} text-ink-muted mb-5`}>
        Four prompts you can paste into ChatGPT, Claude or any capable AI
        assistant: one for keyword ideas, then one each for the title, bullets
        and description. Start with Keyword Research and work through in order.
        Fill the placeholders with your product details before sending.
      </p>

      <div role="group" aria-label="Prompt templates" className="flex flex-wrap gap-2 mb-5 justify-center">
        {TEMPLATES.map((t) => {
          const isActive = activeId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => choose(t.id)}
              aria-pressed={isActive}
              aria-controls={panelId}
              className={`min-h-[44px] px-4 py-2 rounded-full font-display font-semibold ${T.button} transition-colors duration-200 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md ring-2 ring-indigo-300"
                  : "bg-surface border-2 border-line text-ink-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              <span aria-hidden="true">{isActive ? "✓ " : `${t.icon} `}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      <div id={panelId} className="rounded-2xl border-2 border-indigo-300 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-line bg-indigo-50/40">
          <h4 className={`font-display font-bold ${T.button} text-ink`}>{active.label}</h4>
          <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-indigo-700 mt-2`}>
            Goal
          </p>
          <p className={`${T.body} text-ink leading-relaxed mt-1`}>{active.goal}</p>
        </div>

        <div className="px-5 py-4 border-b border-line bg-slate-50">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
              Prompt
            </p>
            <button
              type="button"
              onClick={copyPrompt}
              className={`min-h-[44px] rounded-lg border-2 border-indigo-300 bg-white px-3 font-mono ${T.eyebrow} font-semibold tracking-[0.12em] uppercase text-indigo-800 hover:border-indigo-700 transition-colors`}
            >
              {copyState === "copied" ? (
                <>
                  <span aria-hidden="true">✓ </span>Copied
                </>
              ) : (
                "Copy prompt"
              )}
            </button>
          </div>
          <p
            ref={promptRef}
            className={`font-mono ${T.prompt} text-ink leading-relaxed whitespace-pre-wrap select-all`}
          >
            {active.prompt}
          </p>
          <p role="status" aria-live="polite" className={`${T.intro} mt-2 text-indigo-800`}>
            {copyState === "copied"
              ? "Copied. Paste it into your AI assistant."
              : copyState === "failed"
                ? "Couldn't copy automatically. The prompt is selected: press and hold to copy (or press Ctrl+C)."
                : ""}
          </p>
        </div>

        <div className="px-5 py-4 border-b border-line">
          <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-indigo-700 mb-2`}>
            Fill these in before sending
          </p>
          <ul className="space-y-1.5">
            {active.fillIn.map((f) => (
              <li key={f} className={`${T.body} text-ink leading-snug flex items-start gap-2`}>
                <span aria-hidden="true" className="text-indigo-700 flex-shrink-0">
                  ▸
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-5 py-4 bg-amber-50/60 border-l-4 border-amber-500">
          <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-amber-800 mb-1`}>
            <span aria-hidden="true">⚠️ </span>Watch out
          </p>
          <p className={`${T.body} text-amber-900 leading-relaxed`}>{active.watchOut}</p>
        </div>
      </div>
    </div>
  );
}
