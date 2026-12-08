"use client";

import { useEffect, useId, useRef, useState } from "react";

type Guide =
  | { kind: "photo"; steps: string[] }
  | { kind: "ai"; prompt: string };

type Slot = {
  id: string;
  num: number;
  icon: string;
  title: string;
  required: boolean;
  amazonRules: string[];
  ourRules: string[];
  contentIdea: string;
  guide: Guide;
};

const AI_START = "Using the attached photo of my product, without changing the product itself,";

const SLOTS: Slot[] = [
  {
    id: "main",
    num: 1,
    icon: "🎯",
    title: "Main Image",
    required: true,
    amazonRules: [
      "A real photo of exactly what the customer receives, showing its true size, quantity and colour. A 3-pack shows all three units.",
      "Pure white background (RGB 255, 255, 255). Off-white fails.",
      "The product fills about 85% of the frame.",
      "No added text, badges, logos or watermarks, and nothing that isn't included.",
    ],
    ourRules: [
      "No hands, models or props (our house rule, stricter than Amazon's).",
      "Square, 2,000 × 2,000 px.",
    ],
    contentIdea:
      "A clean photo of the real bundle. For a 3-pack, the three units side by side with no overlap. This is the image shoppers judge first in search results, so it has to look exactly like what arrives.",
    guide: {
      kind: "photo",
      steps: [
        "Set up by a window in daylight, with a sheet of white card behind and under the bundle.",
        "Rest your phone on a stack of books so it stays level and still.",
        "Fill the frame with the bundle, leaving a little white space around the edges.",
        "Take several shots and keep the sharpest.",
        "Use a free background-removal tool to make the background pure white, without changing the product.",
      ],
    },
  },
  {
    id: "lifestyle-1",
    num: 2,
    icon: "🏡",
    title: "Lifestyle Shot",
    required: false,
    amazonRules: ["Shows the actual product you sell, clearly visible and identifiable."],
    ourRules: ["Square, 2,000 × 2,000 px.", "Any real-world setting that shows who the product is for."],
    contentIdea:
      "Show the product in use. A cutlery set laid on a dining table; a hand cream on a bedside table. This is where you show who the product is for.",
    guide: {
      kind: "ai",
      prompt: `${AI_START} place it in {USE CONTEXT, e.g. a bright modern dining room in the evening, with place settings on a wooden table}. Keep the product clearly visible and identifiable in the foreground. Soft natural daylight from a window, real-world setting, shallow depth of field, warm tones. Square 1:1 aspect ratio, photorealistic. No text overlays and no new text on the product.`,
    },
  },
  {
    id: "infographic",
    num: 3,
    icon: "📊",
    title: "Benefits Infographic",
    required: false,
    amazonRules: ["Shows the actual product. Any claim in the text must be true for your product."],
    ourRules: [
      "Text at least 60 px tall on a 2,000 × 2,000 px image. Check it at thumbnail size on your phone.",
      "Add the words in Canva, not with AI.",
    ],
    contentIdea:
      "Three or four short icon-and-text callouts around the product, each with one benefit from the packaging (for example 'Dishwasher safe', '24 pieces', 'Stainless steel', 'Sets for 6').",
    guide: {
      kind: "ai",
      prompt: `${AI_START} place it in the centre of a clean, soft neutral background for an Amazon listing infographic. Leave clear empty space around the product for four short text callouts, which I will add myself in Canva. Do not add any text, icons or logos. Even, soft lighting. Square 1:1 aspect ratio, photorealistic.`,
    },
  },
  {
    id: "use-case",
    num: 4,
    icon: "🎬",
    title: "How to Use It",
    required: false,
    amazonRules: ["Shows the actual product being used."],
    ourRules: [
      "Two to four numbered steps that make sense without reading any text.",
      "Photograph each step yourself, then add the step numbers in Canva.",
    ],
    contentIdea:
      "A short sequence showing the product being used. For a cutlery set: take it out of the box, lay the table, put it in the dishwasher. It answers the 'how do I actually use this?' question before it's asked.",
    guide: {
      kind: "ai",
      prompt: `Using the attached photos of my product being used, without changing the product itself, arrange them as {NUMBER} equal panels side by side with matching lighting and a soft neutral background. Leave a small empty circle in the top-left corner of each panel for a step number, which I will add myself in Canva. Do not add any text. Square 1:1 aspect ratio, photorealistic.`,
    },
  },
  {
    id: "feature-detail",
    num: 5,
    icon: "🔬",
    title: "Feature Close-Up",
    required: false,
    amazonRules: ["A real photo of your product."],
    ourRules: [
      "Choose a feature where material and finish do the talking, not text.",
      "High resolution: this is where customers zoom.",
    ],
    contentIdea:
      "A close-up of the one feature that best justifies the price: the polished edge of a knife, the texture of a cream. Shoot it yourself, so the detail is your real product.",
    guide: {
      kind: "photo",
      steps: [
        "Put the product by a window so the light falls across it from one side.",
        "Use your phone's close-up or portrait mode, and tap the screen to focus on the feature.",
        "Keep the background plain and out of focus.",
        "Take several shots and keep the sharpest.",
      ],
    },
  },
  {
    id: "bundle-contents",
    num: 6,
    icon: "🎁",
    title: "What's in the Bundle",
    required: false,
    amazonRules: ["A real photo showing exactly what the customer gets, with the right quantities."],
    ourRules: ["Every item laid out neatly so it's easy to count.", "Pure white or soft neutral background."],
    contentIdea:
      "An overhead flat-lay of every item in the pack, arranged so the customer can count what they are getting. For a 24-piece cutlery set: 6 knives, 6 forks, 6 spoons and 6 teaspoons in four neat rows.",
    guide: {
      kind: "photo",
      steps: [
        "Lay a sheet of white card on a table by a window.",
        "Arrange every item in neat rows with even gaps, none overlapping.",
        "Hold your phone level, directly above the items (stand safely, or rest the phone on two piles of books either side).",
        "Count the items in the photo against the pack before you use it.",
      ],
    },
  },
  {
    id: "lifestyle-2",
    num: 7,
    icon: "👤",
    title: "Target Customer Scene",
    required: false,
    amazonRules: [
      "Shows the actual product.",
      "Realistic AI-generated people need Amazon's 'contains-synthetic-performer' tag when you upload.",
    ],
    ourRules: ["A different use or customer from your first lifestyle shot."],
    contentIdea:
      "If your first lifestyle shot was family dining, this one might be a dinner party with friends. Two different settings help more customers recognise themselves in the listing.",
    guide: {
      kind: "ai",
      prompt: `${AI_START} place it in {SETTING, e.g. a relaxed dinner party at home with candles on the table}, with {TARGET CUSTOMER, e.g. a small group of friends in their late twenties} nearby. Keep the product clearly visible. Real-world context, warm natural lighting, candid framing, shallow depth of field. Square 1:1 aspect ratio, photorealistic. No text overlays.`,
    },
  },
];

// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  tile: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
  heading: "text-[length:calc(1.25rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  prompt: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
  spec: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.8125rem*var(--lesson-scale,1))]",
};

type CopyState = "idle" | "copied" | "failed";

function RuleList({ items, marker }: { items: string[]; marker: string }) {
  return (
    <ul className="space-y-1.5 mb-4">
      {items.map((r) => (
        <li key={r} className={`${T.body} text-ink leading-relaxed flex items-start gap-2`}>
          <span aria-hidden="true" className={`${marker} flex-shrink-0`}>
            ▸
          </span>
          <span>{r}</span>
        </li>
      ))}
    </ul>
  );
}

export function ListingImagesGuide() {
  const [activeId, setActiveId] = useState<string>(SLOTS[0].id);
  const active = SLOTS.find((s) => s.id === activeId) ?? SLOTS[0];
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const promptRef = useRef<HTMLParagraphElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detailId = useId();

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // A new image starts fresh: no "Copied" left over from the last one.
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

  async function copyPrompt(text: string) {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
      timer.current = setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      // Clipboard blocked: select the text so the member can copy it by hand.
      selectPrompt();
      setCopyState("failed");
    }
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-pink-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden="true">📷 </span>Your Main Image Plus Six More
        </p>
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle`}>
          1 required, 6 recommended
        </p>
      </div>
      <p className={`${T.intro} text-ink-muted mb-5`}>
        Amazon recommends a main image plus at least six more, and a video if you
        can. Tap an image to see the rules, what to show and how to make it: a
        shot list for photos you take yourself, or an AI prompt that starts from
        your own photo. AI never draws your product.
      </p>

      <div role="group" aria-label="Listing images" className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
        {SLOTS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => choose(s.id)}
              aria-pressed={isActive}
              aria-controls={detailId}
              className={`min-h-[44px] text-left rounded-xl border-2 px-3 py-3 transition-colors duration-150 ${
                isActive
                  ? "border-pink-700 bg-pink-50 ring-2 ring-pink-200"
                  : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="flex items-baseline justify-between gap-1">
                <span aria-hidden="true" className="text-xl leading-none">
                  {s.icon}
                </span>
                <span className={`font-mono ${T.eyebrow} tracking-[0.1em] uppercase text-ink-subtle`}>
                  {isActive ? (
                    <span aria-hidden="true" className="font-semibold text-pink-800">
                      ✓{" "}
                    </span>
                  ) : null}
                  #{s.num}
                </span>
              </span>
              <span
                className={`block font-display font-semibold ${T.tile} leading-tight mt-1 ${
                  isActive ? "text-pink-900" : "text-ink"
                }`}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      <div id={detailId} aria-live="polite" className="rounded-2xl border-2 border-pink-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-3 mb-4 pb-4 border-b border-line">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className={`font-display ${T.heading} font-bold text-ink leading-tight`}>
                Image {active.num}: {active.title}
              </h4>
              <span
                className={`inline-flex min-h-6 px-2 py-0.5 items-center rounded-full font-mono ${T.eyebrow} font-semibold tracking-[0.08em] uppercase ${
                  active.required ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {active.required ? "Required" : "Recommended"}
              </span>
            </div>
          </div>
        </div>

        <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-pink-700 mb-2`}>
          {"Amazon's rules"}
        </p>
        <RuleList items={active.amazonRules} marker="text-pink-700" />

        <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-ink-subtle mb-2`}>
          Our recommendations
        </p>
        <RuleList items={active.ourRules} marker="text-ink-subtle" />

        <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-pink-700 mb-2`}>
          What to show
        </p>
        <p className={`${T.body} text-ink leading-relaxed mb-5`}>{active.contentIdea}</p>

        {active.guide.kind === "photo" ? (
          <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/60 p-4">
            <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-emerald-800 mb-2`}>
              <span aria-hidden="true">📸 </span>Shot list: take this photo yourself
            </p>
            <ol className="space-y-1.5 list-decimal pl-5">
              {active.guide.steps.map((step) => (
                <li key={step} className={`${T.body} text-ink leading-relaxed`}>
                  {step}
                </li>
              ))}
            </ol>
            <p className={`${T.small} text-emerald-900 italic leading-snug mt-3`}>
              Compare the finished image with the real product before you upload it.
            </p>
          </div>
        ) : (
          <div className="rounded-xl border-2 border-violet-200 bg-violet-50/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-violet-800`}>
                <span aria-hidden="true">🤖 </span>AI prompt: starts from your photo
              </p>
              <button
                type="button"
                onClick={() => copyPrompt(active.guide.kind === "ai" ? active.guide.prompt : "")}
                className={`min-h-[44px] rounded-lg border-2 border-violet-300 bg-white px-3 font-mono ${T.eyebrow} font-semibold tracking-[0.12em] uppercase text-violet-800 hover:border-violet-700 transition-colors`}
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
              {active.guide.prompt}
            </p>
            <p role="status" aria-live="polite" className={`${T.small} mt-2 text-violet-900`}>
              {copyState === "copied"
                ? "Copied. Paste it into your AI image tool with your photo attached."
                : copyState === "failed"
                  ? "Couldn't copy automatically. The prompt is selected: press and hold to copy (or press Ctrl+C)."
                  : ""}
            </p>
            <p className={`${T.small} text-violet-900 italic leading-snug mt-2`}>
              Attach your own photo, paste the prompt into an AI tool that edits
              images (such as ChatGPT or Google Gemini) and fill the placeholders in
              curly braces. Compare every result with the real product before you
              upload it.
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 rounded-2xl border-2 border-line bg-surface p-5">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-3`}>
          Image specs (every image)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-lg border border-line bg-white px-3 py-2.5">
            <p className={`font-mono ${T.eyebrow} tracking-[0.1em] uppercase text-ink-subtle`}>Size</p>
            <p className={`${T.spec} text-ink font-semibold mt-0.5`}>
              At least 1,000 px on the longest side
            </p>
            <p className={`${T.small} text-ink-muted mt-1`}>
              {"That turns on zoom (Amazon's minimum is 500 px). Aim for 2,000 × 2,000 px so images stay sharp."}
            </p>
          </div>
          <div className="rounded-lg border border-line bg-white px-3 py-2.5">
            <p className={`font-mono ${T.eyebrow} tracking-[0.1em] uppercase text-ink-subtle`}>Shape</p>
            <p className={`${T.spec} text-ink font-semibold mt-0.5`}>Square (our recommendation)</p>
            <p className={`${T.small} text-ink-muted mt-1`}>
              {"Amazon doesn't require square, but it keeps you in control of how your images crop."}
            </p>
          </div>
          <div className="rounded-lg border border-line bg-white px-3 py-2.5">
            <p className={`font-mono ${T.eyebrow} tracking-[0.1em] uppercase text-ink-subtle`}>File</p>
            <p className={`${T.spec} text-ink font-semibold mt-0.5`}>JPEG, PNG or TIFF</p>
            <p className={`${T.small} text-ink-muted mt-1`}>
              Amazon accepts RGB or CMYK colour. We save JPEG in sRGB, under 10 MB,
              named with the SKU and image number.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
