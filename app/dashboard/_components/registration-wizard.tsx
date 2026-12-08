"use client";

import { useState } from "react";
import { useLocalValue, writeLocal } from "../_lib/use-local-store";

type Step = {
  num: number;
  icon: string;
  title: string;
  /** The screen you're on. */
  subtitle: string;
  body: string;
  /** What to do on this screen, in order. */
  actions: string[];
  /** The one choice on this screen that matters most for our route. */
  choose?: string;
  watchOut?: string;
  duration: string;
};

/** Ticks are remembered on this device. */
const STORAGE_KEY = "efba_m2_signup_steps_done";

function parseDone(raw: string | null): Set<number> {
  if (!raw) return new Set();
  try {
    const v: unknown = JSON.parse(raw);
    return new Set(Array.isArray(v) ? v.filter((x): x is number => typeof x === "number") : []);
  } catch {
    return new Set();
  }
}

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.95rem*var(--lesson-scale,1))]",
  title: "text-[length:calc(1.25rem*var(--lesson-scale,1))]",
  num: "text-[length:calc(1rem*var(--lesson-scale,1))]",
};

/**
 * Amazon UK's sign-up steps for someone registering as an individual (sole trader) on the
 * Individual plan, in the order Amazon's registration guide gives them. Checked December 2026.
 * Amazon rewords its screens from time to time, so labels are described, not promised.
 */
const STEPS: Step[] = [
  {
    num: 1,
    icon: "🌐",
    title: "Start on the right page and pick Individual",
    subtitle: "Screen: Amazon's pricing page, sell.amazon.co.uk/pricing",
    body:
      "Your plan is chosen by the button you press before the form even starts, so this first click matters. We open on the Individual plan: no monthly fee while you learn.",
    actions: [
      "Sign out of your personal Amazon shopping account, or open a private browser window.",
      "Type sell.amazon.co.uk/pricing into the address bar yourself and check it says .co.uk, not .com.",
      "Find the two plans side by side and press Sign up for Individual. Lower down the page the same choice may read 'Sign up to become an individual seller'.",
    ],
    choose: "Sign up for Individual",
    watchOut:
      "Don't use a plain 'Sign up' button: it doesn't say which plan you're starting, and you could begin on Professional at £25 a month plus VAT. If you land on sell.amazon.com, close the tab and start again.",
    duration: "About 1 minute",
  },
  {
    num: 2,
    icon: "🔐",
    title: "Create your account",
    subtitle: "Screen: Create account",
    body:
      "This creates the login for your seller account. Use the business email you set up in Lesson 1, not the one you shop with.",
    actions: [
      "Press Create your Amazon account.",
      "Enter your name exactly as it appears on your passport or driving licence.",
      "Enter your business email and a strong password you don't use anywhere else.",
      "Enter the one-time code Amazon sends you. This turns on two-step verification, which every seller account must have.",
    ],
    watchOut: "Use a phone number you'll keep. Amazon sends a code to it whenever you sign in on a new device.",
    duration: "About 3 minutes",
  },
  {
    num: 3,
    icon: "🧍",
    title: "Business information: choose individual",
    subtitle: "Screen: Business information",
    body:
      "This is the screen that decides whether you're registering as a person or as a company. We register as a person: a sole trader, with no limited company. Amazon doesn't ask an individual for a company number or a registered business address.",
    actions: [
      "Business location: choose United Kingdom.",
      "Business type: choose the individual option. Depending on the screen it reads 'None, I am an individual' or 'Individual (I don't have a registered business)'.",
      "Enter your first, middle and last names exactly as on your ID.",
      "Enter your mobile number and verify it with the PIN Amazon sends by text or call.",
      "Tick the agreement box and continue.",
    ],
    choose: "None, I am an individual / Individual (I don't have a registered business)",
    watchOut:
      "Don't choose 'Privately-owned business' or 'Charity': those are for registered companies and ask for documents you don't have. If Amazon later asks you to confirm you're a sole trader, or you form a company (Module 6), update this same account in Settings. Never open a second one.",
    duration: "About 3 minutes",
  },
  {
    num: 4,
    icon: "🪪",
    title: "Your personal details",
    subtitle: "Screen: Seller information",
    body:
      "Amazon now asks who you are. Everything here must match your ID and your bank statement letter for letter, including middle names.",
    actions: [
      "Enter your country of citizenship, country of birth and date of birth.",
      "Choose your ID type (passport or driving licence) and enter its number, expiry date and country of issue.",
      "Enter your home address exactly as it appears on your bank statement.",
      "Confirm your phone number.",
      "When asked for proof of address, upload your PDF bank statement (dated within the last 180 days) or a utility bill in your name.",
    ],
    watchOut:
      "Use the address where you live now and can receive post, not a PO box. Amazon checks it against your document and may post a code to it.",
    duration: "About 5 minutes",
  },
  {
    num: 5,
    icon: "💳",
    title: "Card details",
    subtitle: "Screen: Billing",
    body:
      "Amazon needs a card it can charge. On the Individual plan nothing is taken now: the card is checked with your bank, and later it pays for the Professional plan and any advertising.",
    actions: [
      "Enter the card number, expiry date and security code of a Visa, Mastercard or American Express card in your own name.",
      "Enter the billing address, the same as your home address.",
      "Approve the check in your banking app if your bank asks.",
    ],
    watchOut:
      "Amazon doesn't accept prepaid cards or PayPal. If you don't approve your bank's security check, the card can be refused.",
    duration: "About 3 minutes",
  },
  {
    num: 6,
    icon: "🏬",
    title: "Store name and product questions",
    subtitle: "Screen: Store and product information",
    body:
      "Your store name is what customers see as the seller on your listings. The product questions don't create any listings and don't lock you into anything: they just tell Amazon roughly what you plan to sell.",
    actions: [
      "Type a store name. Keep it neutral; you can change it later.",
      "Do your products have barcodes (UPCs or EANs)? Answer for what you plan to sell. If there's a 'some of them' option, that's a fair answer for bundles.",
      "Are you the manufacturer or brand owner? Answer No: you'll be selling other companies' branded products.",
      "Do you own a registered trade mark? Answer No, unless you already have one.",
    ],
    watchOut: "Don't pick a store name that sounds like another brand. Amazon may ask you to change it, and it confuses buyers.",
    duration: "About 3 minutes",
  },
  {
    num: 7,
    icon: "🏦",
    title: "Bank account",
    subtitle: "Screen: Deposit method",
    body:
      "This is the UK bank account Amazon pays your sales into. A personal current account in your own name is fine: you don't need a business account to start.",
    actions: [
      "Enter the account holder's name exactly as it appears on your statements.",
      "Enter the sort code (6 digits) and account number (8 digits).",
      "If Amazon can't verify the account automatically, upload a bank statement dated within the last 180 days when asked.",
    ],
    watchOut: "Use an account in your own name, not a partner's or a parent's: Amazon checks it belongs to the person registering.",
    duration: "About 2 minutes",
  },
  {
    num: 8,
    icon: "📸",
    title: "Identity check, then submit",
    subtitle: "Screen: Identity verification",
    body:
      "The last step is a selfie and photos of your ID, which Amazon compares automatically. Amazon says most checks finish within 48 hours, and usually within three working days.",
    actions: [
      "Follow the prompts to take a photo of your face in good light.",
      "Photograph your ID: the photo page of a passport, or both sides of a driving licence. Use the same ID you entered in Step 4.",
      "Check each photo is sharp, in colour and shows all four corners, then submit.",
      "Write down today's date, then bookmark sellercentral.amazon.co.uk.",
    ],
    watchOut:
      "Lay the document flat, with no glare and no fingers over it. Screenshots and photocopies aren't accepted. If a photo looks blurry, retake it before you submit.",
    duration: "About 5 minutes",
  },
];

/** Extra checks some sellers get. Neither is a guaranteed step. */
const EXTRAS = [
  {
    icon: "🎥",
    title: "A short video call",
    body:
      "Some sellers are also asked for a video call with an Amazon agent. You can usually join one straight away or book one a few working days ahead. It takes about 10 to 20 minutes in your web browser (Safari on an iPhone or iPad, Chrome on anything else). Join using the link in Amazon's email, with your original ID and a bank statement from the last 180 days to hand. Lesson 4 covers it.",
  },
  {
    icon: "📮",
    title: "A postcard with a 6-digit code",
    body:
      "Sometimes Amazon also posts a card with a 6-digit code to your address. It usually arrives within five to seven working days. When it does, enter the code straight away on the Business Address and Phone Number page in Seller Central. If it doesn't arrive, request a new card there and use only the code on the newest one. Don't move house in the middle of registering.",
  },
];

const TOTAL_TIME =
  "Total time: about 30 minutes of form-filling, then usually one to three working days for Amazon's checks. Screens checked December 2026 against Amazon UK's registration guide; Amazon rewords them from time to time. Your ticks are saved on this device.";

export function RegistrationWizard() {
  const [activeNum, setActiveNum] = useState<number>(1);
  const done = parseDone(useLocalValue(STORAGE_KEY));
  const toggleDone = (num: number) => {
    const next = new Set(done);
    if (next.has(num)) next.delete(num);
    else next.add(num);
    writeLocal(STORAGE_KEY, JSON.stringify([...next]));
  };
  const active = STEPS.find((s) => s.num === activeNum) ?? STEPS[0];
  const isFirst = activeNum === STEPS[0].num;
  const isLast = activeNum === STEPS[STEPS.length - 1].num;

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-amber-50/30 p-5 md:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          <span aria-hidden>✍️ </span>Your application, step by step
        </p>
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
          {done.size} of {STEPS.length} done
        </p>
      </div>

      <p aria-live="polite" className="sr-only">
        {`Showing step ${active.num} of ${STEPS.length}: ${active.title}`}
      </p>

      <div role="group" aria-label="Registration steps" className="grid grid-cols-4 md:grid-cols-8 gap-1.5 mb-5">
        {STEPS.map((s) => {
          const isActive = activeNum === s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveNum(s.num)}
              aria-pressed={isActive}
              className={`relative min-h-11 rounded-lg border-2 py-2.5 transition-all duration-200 ${
                isActive
                  ? "border-amber-500 bg-amber-50 ring-2 ring-amber-300/40 motion-safe:-translate-y-0.5 shadow-sm"
                  : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <span className="sr-only">{`Step ${s.num}: ${s.title}${done.has(s.num) ? " (done)" : ""}`}</span>
              <span
                aria-hidden
                className={`block font-display font-bold ${T.num} leading-none ${
                  isActive ? "text-amber-900" : "text-ink-muted"
                }`}
              >
                {s.num}
              </span>
              <span
                aria-hidden
                className={`mt-1 block font-mono ${T.label} tracking-[0.08em] uppercase leading-tight ${
                  isActive ? "text-amber-700" : "text-ink-subtle"
                }`}
              >
                {done.has(s.num) ? "Done ✓" : "Step"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border-2 border-amber-300 bg-white p-5 md:p-6">
        <div className="flex items-start gap-4 mb-4 pb-4 border-b border-line">
          <span aria-hidden className="text-4xl leading-none flex-shrink-0">
            {active.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-amber-700`}>
              Step {active.num}
              <span aria-hidden> · </span>
              <span className="sr-only">: </span>
              {active.duration}
            </p>
            <h4 className={`font-display ${T.title} font-bold text-ink leading-tight mt-1`}>{active.title}</h4>
            <p className={`${T.small} text-ink-muted mt-0.5`}>{active.subtitle}</p>
          </div>
        </div>

        <p className={`${T.body} text-ink leading-relaxed`}>{active.body}</p>

        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-amber-700 mt-5 mb-2`}>
          What to do on this screen
        </p>
        <ol className="space-y-2">
          {active.actions.map((f, n) => (
            <li key={f} className={`flex items-start gap-3 ${T.small} text-ink leading-snug`}>
              <span
                aria-hidden
                className="mt-px inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-[0.75rem] font-bold text-amber-900"
              >
                {n + 1}
              </span>
              <span className="pt-0.5">{f}</span>
            </li>
          ))}
        </ol>

        {active.choose && (
          <div className="mt-5 rounded-lg border-l-4 border-emerald-600 bg-emerald-50 px-4 py-3">
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-emerald-800 mb-1`}>
              <span aria-hidden>✓ </span>Choose this
            </p>
            <p className={`${T.body} font-semibold text-emerald-950 leading-snug`}>{active.choose}</p>
          </div>
        )}

        {active.watchOut && (
          <div className="mt-5 rounded-lg border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
            <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-rose-700 mb-1`}>
              <span aria-hidden>⚠️ </span>Watch out
            </p>
            <p className={`${T.small} text-rose-900 leading-relaxed`}>{active.watchOut}</p>
          </div>
        )}

        <label className={`mt-5 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border-2 border-line bg-surface px-4 py-2.5 ${T.small} font-semibold text-ink`}>
          <input
            type="checkbox"
            checked={done.has(active.num)}
            onChange={() => toggleDone(active.num)}
            className="h-5 w-5 flex-shrink-0 accent-emerald-700"
          />
          I&rsquo;ve done step {active.num}
        </label>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveNum((n) => Math.max(STEPS[0].num, n - 1))}
            disabled={isFirst}
            className={`min-h-11 rounded-lg border-2 border-line bg-surface px-4 font-semibold text-ink ${T.small} hover:border-ink/30 disabled:cursor-not-allowed disabled:opacity-40`}
          >
            <span aria-hidden>← </span>Previous step
          </button>
          <button
            type="button"
            onClick={() => setActiveNum((n) => Math.min(STEPS[STEPS.length - 1].num, n + 1))}
            disabled={isLast}
            className={`min-h-11 rounded-lg border-2 border-amber-500 bg-amber-50 px-4 font-semibold text-amber-900 ${T.small} hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40`}
          >
            Next step<span aria-hidden> →</span>
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border-2 border-line bg-surface p-5">
        <p className={`font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>If Amazon asks for more</p>
        <p className={`mt-1 ${T.small} text-ink-muted`}>
          {"Not every seller gets these. If you do, here's what to expect."}
        </p>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {EXTRAS.map((x) => (
            <li key={x.title} className="rounded-xl border border-line bg-white p-4">
              <p className={`flex items-center gap-2 font-display font-bold text-ink ${T.body}`}>
                <span aria-hidden>{x.icon}</span>
                {x.title}
              </p>
              <p className={`mt-1.5 ${T.small} text-ink leading-relaxed`}>{x.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className={`mt-4 text-center ${T.label} text-ink-subtle italic leading-snug`}>{TOTAL_TIME}</p>
    </div>
  );
}
