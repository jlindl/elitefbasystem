"use client";

import { useRef, useState } from "react";

type Pitfall = {
  id: string;
  icon: string;
  title: string;
  symptom: string;
  cause: string;
  fix: string;
  preventable: boolean;
};

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.125rem*var(--lesson-scale,1))]",
};

const PITFALLS: Pitfall[] = [
  {
    id: "name-mismatch",
    icon: "🪪",
    title: "Name mismatch between ID and bank",
    symptom: "Amazon says the documents you submitted don't match the details you entered.",
    cause:
      "Often a middle name that's on your passport but not on your bank account, or a shortened first name. Amazon checks that names match exactly.",
    fix:
      "Ask your bank to update the account to your full legal name, then upload a new statement that shows it. Don't change your registration to match a shortened bank name: your ID is the one that counts.",
    preventable: true,
  },
  {
    id: "blurry-doc",
    icon: "📸",
    title: "Document photo rejected",
    symptom: "Amazon says the image isn't clear enough, or that the edges of the document aren't visible.",
    cause:
      "A phone photo with glare, a finger in the frame, a shadow across the machine-readable lines at the bottom of a passport photo page, or a cropped edge.",
    fix:
      "Retake the photo on a flat, dark surface in good, even light. Show all four corners, with no cropping and no filters. Use the file types and size limit shown on the upload screen.",
    preventable: true,
  },
  {
    id: "address",
    icon: "🏠",
    title: "Address can't be verified",
    symptom: "Amazon says it couldn't verify your address, or a postcard code doesn't arrive or doesn't work.",
    cause:
      "The address you registered doesn't match your proof-of-address document, or it's a PO box or somewhere you can't receive post.",
    fix:
      "Upload a bank statement (last 180 days) or a utility bill showing exactly the address you registered. If you're waiting for a postcard, ask for a new one from the Business Address and Phone Number page and use only the newest code.",
    preventable: true,
  },
  {
    id: "video-call",
    icon: "🎥",
    title: "Video call missed or not passed",
    symptom: "Amazon asked you for a video call, and your registration hasn't moved on since.",
    cause:
      "The call was missed, or the agent couldn't match you or your documents to your registration.",
    fix:
      "Join an instant call, or book a new one, using the link in Amazon's email or the banner in Seller Central. Use Chrome (Safari on an iPhone or iPad), sit somewhere quiet and well lit, and have your original ID and bank statement ready.",
    preventable: true,
  },
  {
    id: "card-rejected",
    icon: "💳",
    title: "Card rejected",
    symptom: "Amazon says it couldn't charge the card you added.",
    cause:
      "A prepaid card, a card in someone else's name, or a security check (3D Secure) you didn't approve in your banking app.",
    fix:
      "Use a Visa, Mastercard or Amex card in your own name, and approve the check in your banking app when it pops up.",
    preventable: true,
  },
  {
    id: "bank-unverified",
    icon: "🏦",
    title: "Bank account not verified",
    symptom: "Amazon asks you to upload a bank statement, or says it couldn't verify your bank account.",
    cause:
      "Amazon couldn't confirm the account automatically, for example because the name on it doesn't exactly match your registration.",
    fix:
      "Upload a bank statement dated within the last 180 days, in the same name as your registration. If the name on the account is different, ask your bank to correct it first.",
    preventable: true,
  },
  {
    id: "someone-else",
    icon: "👪",
    title: "Someone else's card or bank account",
    symptom: "Amazon says the card or bank account doesn't match the person registering.",
    cause: "The card or account belongs to a partner, a parent or a friend, not to you.",
    fix: "Use a card and a bank account in your own name. Amazon pays your sales to the person registering, so both must be yours.",
    preventable: true,
  },
  {
    id: "linked-account",
    icon: "🔗",
    title: "Linked to another seller account",
    symptom: "Amazon says your account may be related to another seller account, and stops your registration.",
    cause:
      "Amazon found a connection (the same device, internet connection, card or bank account) to another seller account, often one that was suspended.",
    fix:
      "To prevent it, register on your own device and internet connection, with a card and bank account only you use. If someone in your home already sells on Amazon, say so if Amazon asks. If it happens, reply honestly through the link in Amazon's message and explain the connection.",
    preventable: true,
  },
];

/** On phones the detail panel sits under the tiles, so bring it into view after a tap. */
function revealOnPhone(el: HTMLElement | null) {
  if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
  const top = el.getBoundingClientRect().top;
  if (top >= 0 && top < window.innerHeight * 0.6) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

export function ApprovalPitfalls() {
  const [activeId, setActiveId] = useState<string>(PITFALLS[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = PITFALLS.find((p) => p.id === activeId) ?? PITFALLS[0];

  function select(id: string) {
    setActiveId(id);
    revealOnPhone(panelRef.current);
  }

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-rose-50/30 p-5 md:p-6">
      <p className={`text-center font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden>⚠️ </span>Common Approval Pitfalls
        <span aria-hidden> · </span>
        <span className="sr-only">. </span>Tap one
      </p>
      <p className={`text-center ${T.small} text-ink-muted mb-5`}>
        Common reasons verification fails, and how to fix each one.
      </p>

      <p aria-live="polite" className="sr-only">
        {`Showing: ${active.title}`}
      </p>

      <div role="group" aria-label="Approval pitfalls" className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
        {PITFALLS.map((p) => {
          const isActive = activeId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(p.id)}
              className={`relative rounded-xl border-2 p-3 text-left transition-all duration-200 ${
                isActive
                  ? "border-rose-400 bg-rose-50 ring-4 ring-rose-300/30 motion-safe:-translate-y-0.5 shadow-md"
                  : "border-line bg-surface hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden className="block text-2xl leading-none">
                {p.icon}
              </span>
              <span
                className={`mt-2 block font-display ${T.small} font-bold leading-tight ${
                  isActive ? "text-rose-900" : "text-ink"
                }`}
              >
                {p.title}
              </span>
            </button>
          );
        })}
      </div>

      <div ref={panelRef} className="scroll-mt-28 rounded-xl border-2 border-rose-300 bg-white p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-line">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <span aria-hidden className="text-3xl leading-none flex-shrink-0">
              {active.icon}
            </span>
            <div className="min-w-0">
              <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700`}>Pitfall</p>
              <h4 className={`font-display ${T.title} font-bold text-ink leading-tight mt-1`}>{active.title}</h4>
            </div>
          </div>
          <span
            className={`flex-shrink-0 inline-flex min-h-6 px-2 items-center rounded-full font-mono ${T.label} font-bold tracking-[0.08em] uppercase ${
              active.preventable ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
            }`}
          >
            <span aria-hidden>{active.preventable ? "✓ " : "! "}</span>
            {active.preventable ? "Preventable" : "Harder to prevent"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>What you see</p>
            <p className={`${T.body} text-ink leading-relaxed`}>{active.symptom}</p>
          </div>
          <div>
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1.5`}>Why it happens</p>
            <p className={`${T.body} text-ink leading-relaxed`}>{active.cause}</p>
          </div>
          <div>
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-emerald-700 mb-1.5`}>The fix</p>
            <p className={`${T.body} text-ink leading-relaxed`}>{active.fix}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
