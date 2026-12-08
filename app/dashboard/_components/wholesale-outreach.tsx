"use client";

import { useState } from "react";

type Template = {
  id: string;
  label: string;
  scenario: string;
  subject: string;
  body: string[];
  annotations: { line: number; note: string }[];
};

const TEMPLATES: Template[] = [
  {
    id: "first-contact",
    label: "First Contact",
    scenario:
      "You found the brand in a shop and located the UK distributor, by searching 'BRAND wholesale UK' or by checking the back of the pack. You have an email address and you need to start a conversation.",
    subject: "Wholesale enquiry - {Your Trading Name}",
    body: [
      "Hi {First name},",
      "",
      "I'm launching a range of {Specific niche} bundles on Amazon UK, and {Brand Name} is a great fit. I'd like to buy direct from the start.",
      "",
      "Could I ask three quick questions?",
      "",
      "1. Can your products be resold on Amazon UK, including in multipacks I put together myself, and are there any restrictions on which brands or products I can list there?",
      "2. What does your minimum order quantity look like for a first order?",
      "3. Could you send across a current wholesale price list?",
      "",
      "It would also help to know whether the products are UK-labelled, and whether you can provide barcodes and, for any cleaning products, safety data sheets.",
      "",
      "Happy to share my business details on request.",
      "",
      "Best,",
      "{Your Name}",
      "{Your business name} · {Company number, or 'Sole trader'}",
      "{Phone} · {Trading Email}",
    ],
    annotations: [
      {
        line: 0,
        note: "Use the first name from the website's contact page or LinkedIn. Generic 'Dear Sir/Madam' goes straight to delete. If you don't know the first name, you can use their company name instead.",
      },
      {
        line: 2,
        note: "Open with a clear, specific reason for writing. 'I love your brand' reads as a beg; 'I'd like to buy direct from the start' reads as a buyer. Already selling the brand on Amazon? Say that instead, but only if it's true: 'I've been selling {Brand Name} on Amazon UK and it's doing well, so I'd like to buy direct.'",
      },
      {
        line: 8,
        note: "Three questions only. More than three signals you have no idea what you're doing. Yours answer: can we work together (including on Amazon), at what scale, and at what price. A written 'yes, you can resell on Amazon UK, including in your own multipacks' protects you later, and it's your opening to ask for a Letter of Authorisation.",
      },
      {
        line: 10,
        note: "This isn't a fourth question to debate, just a quick check that the stock is legal to sell here and ready for Amazon: UK labels, barcodes, and safety data sheets for anything that might be dangerous goods.",
      },
      {
        line: 12,
        note: "Pre-empt their next question. Distributors usually want your business details before quoting, so offering them up front saves a round of emails.",
      },
      {
        line: 16,
        note: "Sign off with your business details: your company number if you have one, or 'Sole trader' if you don't. It shows you're a real UK business, not a hobbyist asking for samples.",
      },
    ],
  },
  {
    id: "follow-up",
    label: "Follow-up",
    scenario:
      "Seven working days have passed since your first contact and you've heard nothing. Many cold emails get no first reply. A short, polite follow-up at this point often gets one.",
    subject: "Re: Wholesale enquiry - {Your Trading Name}",
    body: [
      "Hi {First name, or 'Account Team'},",
      "",
      "I'm following up on my email from last week regarding stock availability and trading terms for {Brand Name}.",
      "",
      "We are currently allocating our inventory budget for the upcoming month.",
      "",
      "Could you let me know if you currently have capacity for a new independent retail account, or if your books are closed to online stockists at this moment?",
      "",
      "Either way helps us update our sourcing ledger for this quarter.",
      "",
      "Best regards,",
      "",
      "{Your Name}",
      "{Your Trading Name}",
      "{Contact Number}",
    ],
    annotations: [
      {
        line: 0,
        note: "If you have a first name from the website or LinkedIn, use it. If not, 'Account Team' is the cleanest fallback. It reads as professional outreach to a business address rather than a personal cold email, and keeps the door open if the inbox is shared.",
      },
      {
        line: 4,
        note: "Signal active commercial intent. Mentioning that you're allocating your monthly stock budget tells the supplier this is a live buying window with a soft clock attached, not an open-ended enquiry.",
      },
      {
        line: 6,
        note: "Frame the question as binary: open or closed. This is easier to answer in one line than 'tell me about your account opening process'. Suppliers will type 'we are open' faster than they will write a paragraph, and you have a foot in the door either way.",
      },
      {
        line: 8,
        note: "Give them permission to say no. The phrase 'either way helps us' explicitly invites a closed-doors reply, which is what gets a response. A no you can act on beats a maybe that drags.",
      },
    ],
  },
  {
    id: "place-order",
    label: "Placing an Order",
    scenario:
      "The supplier has replied with their price list. You've checked the numbers against your Bundle Scorecard and the bundle still clears. Now you place the first order, get a proforma invoice back, run the checks before you pay, pay it, and start the lead time to your first wholesale-sourced stock.",
    subject: "Order request - {Your Trading Name}",
    body: [
      "Hi {First name, or 'Account Team'},",
      "",
      "Thank you for sending across the price list, that is exactly what I needed. The pricing works for our model, so I would like to go ahead and place a first order.",
      "",
      "Order details:",
      "- {SKU / Product 1}: {Quantity} units",
      "- {SKU / Product 2}: {Quantity} units",
      "- {SKU / Product 3}: {Quantity} units",
      "",
      "Delivery address:",
      "{Your Trading Name}",
      "{Your Address Line 1}",
      "{Your Address Line 2, if applicable}",
      "{Town and Postcode}",
      "",
      "Could you confirm the following so I can get payment over to you:",
      "",
      "1. A proforma invoice with the order total and your payment details.",
      "2. Your standard lead time from cleared payment to despatch.",
      "3. Whether the order will arrive boxed or palletised, so I can plan reception this end.",
      "4. A final VAT invoice after payment, made out to {Your name or business name} at {the address on your Amazon account}, listing each product and quantity.",
      "",
      "Happy to pay by card or BACS once the proforma is through. Looking forward to building this into a regular order rhythm.",
      "",
      "Best regards,",
      "",
      "{Your Name}",
      "{Your Trading Name}",
      "{Contact Number}",
    ],
    annotations: [
      {
        line: 2,
        note: "Open by confirming you read the price list and that the numbers work. Suppliers send price lists to filter; reacting decisively (rather than asking ten clarifying questions) signals you are a buyer, not a tyre-kicker, which is exactly the impression you want as a first-time account.",
      },
      {
        line: 4,
        note: "Be specific. List the exact products and quantities you want. Vague order requests ('a few of each, can you advise') push the supplier to chase you for detail and slow the conversation down. Decide in advance, write it once.",
      },
      {
        line: 20,
        note: "The four confirmation asks are deliberate. The proforma unlocks payment, the lead time tells you when stock can go to Amazon, and the delivery format (boxed or palletised) decides whether you need someone home to receive it. The final invoice is the one that matters later: Amazon can ask for supplier invoices in authenticity and approval checks, so it needs your exact name and address.",
      },
      {
        line: 22,
        note: "Saying you're ready to pay shows the supplier money is queued. But before your first payment, run the checks in 'Check Before You Pay' in the lesson: confirm the bank details by phone on a number from the supplier's own website, and pay by card if you can.",
      },
    ],
  },
];

type CopyState = "idle" | "copied" | "failed";

export function WholesaleOutreach() {
  const [activeId, setActiveId] = useState<string>(TEMPLATES[0].id);
  const active = TEMPLATES.find((t) => t.id === activeId) ?? TEMPLATES[0];
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  function select(id: string) {
    setActiveId(id);
    setCopyState("idle");
  }

  async function copyEmail() {
    const text = `Subject: ${active.subject}\n\n${active.body.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-cyan-50/30 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle mb-1">
        <span aria-hidden="true">🤝 </span>Wholesale Outreach Templates
      </p>
      <p className="text-center text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Three templates that walk the full supplier conversation from cold
        contact to first order. Tap one, read the annotations to see why each
        line is there, then copy the email without them.
      </p>

      <div role="group" aria-label="Email templates" className="flex flex-wrap gap-2 mb-5">
        {TEMPLATES.map((t) => {
          const isActive = activeId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => select(t.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 min-h-11 px-4 py-2 rounded-full border-2 font-display font-semibold text-[length:calc(0.875rem*var(--lesson-scale,1))] transition-colors duration-200 ${
                isActive
                  ? "bg-cyan-700 border-cyan-700 text-white shadow-md"
                  : "bg-surface border-line text-ink-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              {isActive && <span aria-hidden="true">✓</span>}
              {t.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing the ${active.label} template`}
      </p>

      <div className="rounded-2xl border-2 border-cyan-300 bg-white overflow-hidden">
        <div className="px-5 py-4 border-b border-line bg-cyan-50/40">
          <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-cyan-800">
            When to send this
          </p>
          <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink leading-relaxed mt-1">
            {active.scenario}
          </p>
        </div>

        <div className="px-5 py-4 border-b border-line bg-slate-50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle">
              Subject
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAnnotations((v) => !v)}
                aria-pressed={showAnnotations}
                className="inline-flex items-center gap-2 min-h-11 px-3 rounded-full border-2 border-cyan-700 bg-white font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-cyan-800 hover:bg-cyan-50"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border-2 border-cyan-700 text-[0.7rem] leading-none ${
                    showAnnotations ? "bg-cyan-700 text-white" : "bg-white"
                  }`}
                >
                  {showAnnotations ? "✓" : ""}
                </span>
                Show annotations
              </button>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full border-2 border-cyan-700 bg-cyan-700 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-bold text-white hover:bg-cyan-800"
              >
                <span aria-hidden="true">{copyState === "copied" ? "✓" : "⧉"}</span>
                {copyState === "copied" ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>
          <p className="font-mono text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink mt-2 break-words">
            {active.subject}
          </p>
          <p
            aria-live="polite"
            className={`mt-1 text-[0.8125rem] leading-snug ${
              copyState === "failed" ? "text-rose-800" : "text-ink-muted"
            }`}
          >
            {copyState === "copied"
              ? "Copied the subject and email, without the annotations."
              : copyState === "failed"
              ? "Couldn't copy automatically. Press and hold the email text to select it, then copy (switch the annotations off first)."
              : ""}
          </p>
        </div>

        <div className="px-5 py-5 font-mono text-[length:calc(0.88rem*var(--lesson-scale,1))] leading-relaxed text-ink whitespace-pre-line">
          {active.body.map((line, i) => {
            const annotation = active.annotations.find((a) => a.line === i);
            return (
              <div key={i} className="relative">
                <p className={line === "" ? "h-4" : ""}>{line || " "}</p>
                {showAnnotations && annotation && (
                  <div className="my-2 rounded-lg border-l-4 border-cyan-600 bg-cyan-50/70 px-3 py-2">
                    <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-cyan-800 mb-0.5">
                      <span aria-hidden="true">💡 </span>Why this line
                    </p>
                    <p className="font-sans text-[length:calc(0.82rem*var(--lesson-scale,1))] text-cyan-900 leading-snug">
                      {annotation.note}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center text-[0.75rem] text-ink-subtle italic leading-snug">
        Swap the placeholders in braces for your own details before sending.
      </p>
    </div>
  );
}
