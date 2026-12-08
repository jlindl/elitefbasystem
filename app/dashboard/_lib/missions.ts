// Missions: real-world tasks and quiz rounds broken into bite-size, tappable
// steps. The app checks every step itself, so students get instant feedback
// and XP. Shared by server and client - keep it
// free of server-only imports.

import { FACTS, amazonFees } from "./facts";
import { LISTING_BUILDER, PRODUCT_HUNTER, maxQuizXp, quizPoints, sanitizeAnswers, type Exercise, type ProductCard, type QuizAnswers } from "./mission-quizzes";

export const MODULE_IDS = {
  m1: "29b20c1c-884d-8077-b9c5-e7e5d68384e8",
  m2: "29b20c1c-884d-8066-a004-d51fa41bb93d",
  m3: "29b20c1c-884d-80fe-9004-dc3735899118",
  m4: "29b20c1c-884d-8020-901c-e9c36fb64c9c",
  m5: "29b20c1c-884d-8036-b117-fb46fa089178",
} as const;

/* ------------------------------------------------------------------ */
/* Step definitions                                                   */
/* ------------------------------------------------------------------ */

type Base = { id: string; title: string; prompt: string; xp: number; tip?: string; tipLink?: { label: string; href: string } };

export type ChecklistStep = Base & {
  type: "checklist";
  items: { id: string; label: string; hint?: string }[];
};
export type ChoiceStep = Base & {
  type: "choice";
  options: { value: string; label: string; emoji?: string; hint?: string }[];
  /** If set, only these values complete the step; others save progress. */
  completeOn?: string[];
  /** Shown after picking, keyed by value. */
  reactions?: Record<string, string>;
};
/** Pick the right product from examples. Wrong picks get feedback and another go. */
export type PickProductStep = Base & {
  type: "pick-product";
  options: ProductCard[];
  answer: number;
  why: string;
  wrongWhy: string;
};
export type CalcPreset = { price: number; cost: number; fees: number; note: string };
export type CalculatorStep = Base & {
  type: "calculator";
  /** Starting numbers, keyed by the answer to another step (e.g. the bundle size). */
  presets?: { from: string; byValue: Record<string, CalcPreset> };
};
export type VerdictStep = Base & { type: "verdict" };
/** A Duolingo-style round of exercises. XP comes from first-try answers. */
export type QuizStep = Base & { type: "quiz"; exercises: Exercise[] };
export type ShipmentStep = Base & { type: "shipment" };
export type SaleStep = Base & { type: "sale" };

export type Step =
  | ChecklistStep
  | ChoiceStep
  | PickProductStep
  | CalculatorStep
  | VerdictStep
  | QuizStep
  | ShipmentStep
  | SaleStep;

export type Mission = {
  id: string;
  moduleId: string;
  moduleNumber: number;
  title: string;
  tagline: string;
  why: string;
  estimate: string;
  badge: { name: string; emoji: string };
  /** Mission-complete bonus XP. */
  bonus: number;
  unlock?: { mission: string; when: "started" | "complete" };
  steps: Step[];
};

/* ------------------------------------------------------------------ */
/* Numbers Game presets: Amazon's real fees, VAT included              */
/* ------------------------------------------------------------------ */

const money = (n: number) => (n < 1 ? `${Math.round(n * 100)}p` : `£${n.toFixed(2)}`);

// Example with made-up prices: dog dental chews, Pet Supplies (15% referral), Professional
// plan, seller not VAT-registered. The 3-pack (about 550 g, £20.99) pays the standard small
// parcel fee; the 2-pack (about 380 g, under £20) gets the Low-Price FBA rate.
const FEES_3 = amazonFees({ price: 20.99, referralRate: 0.15, fbaFee: FACTS.fees.fba.smallParcel900g });
const FEES_2 = amazonFees({ price: 13.99, referralRate: 0.15, fbaFee: FACTS.fees.fba.lowPriceSmallParcel400g });

const feeNote = (f: ReturnType<typeof amazonFees>, weight: string, fbaLabel: string) =>
  `Amazon's fees (Pet Supplies, ${weight}, Professional plan): referral fee (15%) ${money(f.referral)}, ${fbaLabel} ${money(f.fbaFee)}, fuel and digital services surcharges (2% each) ${money(f.surcharges)}, and VAT on Amazon's fees (you're not VAT-registered yet) ${money(f.vat)}: ${money(f.total)} in all.`;

export const MISSIONS: Mission[] = [
  {
    id: "numbers-game",
    moduleId: MODULE_IDS.m1,
    moduleNumber: 1,
    title: "The Numbers Game",
    tagline: "Pick a winner, then run the numbers.",
    why: "Every decision in this system starts with the maths. Now you've seen how Amazon's real fees, VAT included, decide whether a bundle clears the floor, and why buying at wholesale prices matters.",
    estimate: "5 min",
    badge: { name: "Numbers Person", emoji: "🧮" },
    bonus: 30,
    steps: [
      {
        id: "product",
        type: "pick-product",
        title: "Pick your product",
        prompt: "Both of these sell well on Amazon. Which one would you turn into a multipack?",
        tip: "Think replenishables: things people run out of, share or stockpile.",
        options: [
          {
            kind: "product",
            emoji: "🫖",
            name: "Electric kettle",
            facts: [
              { label: "You pay in the shop", value: "£15.00" },
              { label: "Sells on Amazon for", value: "£24.99" },
              { label: "Sales rank", value: "#2,300 Kitchen" },
            ],
          },
          {
            kind: "product",
            emoji: "🦴",
            name: "Dog dental chews (single bag)",
            facts: [
              { label: "You pay in the shop", value: "£2.50" },
              { label: "Sells on Amazon for", value: "£7.99" },
              { label: "Sales rank", value: "#4,800 Pet Supplies" },
            ],
          },
        ],
        answer: 1,
        why: "Dog chews get used up and rebought, so three bags is obvious value. And at £7.99 on Amazon against £2.50 in the shop, the price gap is 3.2x: inside the course's rule of thumb of 2.5x to 4x.",
        wrongWhy: "The kettle sells, but nobody buys three kettles - it's a one-off purchase. It's also bulky, and size tier is fee tier. Try the other one.",
        xp: 20,
      },
      {
        id: "bundle",
        type: "choice",
        title: "Pick your bundle",
        prompt: "How would you package it?",
        options: [
          { value: "2-pack", label: "2-pack", emoji: "✌️" },
          { value: "3-pack", label: "3-pack", emoji: "🥉" },
        ],
        reactions: {
          "2-pack": "Let's see if it pays. Next you'll run the numbers: watch the margin.",
          "3-pack": "Good instinct. 3-packs often work well for cheap everyday items because the saving is easy to see; for bulky or pricier items, test a 2-pack too.",
        },
        xp: 10,
      },
      {
        id: "numbers",
        type: "calculator",
        title: "Run the numbers",
        prompt: "We've filled in the numbers for your bundle, with Amazon's real fees. Drag the price and see what happens to your profit.",
        tip: "Fees here are an estimate on Amazon UK's non-peak rates (a small peak fee is added from mid-October to mid-January). On a real product, check them in Amazon's free Revenue Calculator. Not VAT-registered? Add 20% to Amazon's fees: you pay VAT on them and can't claim it back.",
        tipLink: { label: "Open Amazon's FBA Revenue Calculator", href: "https://sell.amazon.co.uk/learn/fba-revenue-calculator" },
        presets: {
          from: "bundle",
          byValue: {
            "3-pack": {
              price: 20.99,
              cost: 8,
              fees: FEES_3.total,
              note: `Example with made-up prices. Price: 3 × £7.99 is £23.97, minus about a 12% multipack discount. Cost: 3 bags at £2.50 plus 50p packaging. ${feeNote(FEES_3, "small parcel of about 550 g", "FBA fee")}`,
            },
            "2-pack": {
              price: 13.99,
              cost: 5.5,
              fees: FEES_2.total,
              note: `Example with made-up prices. Price: 2 × £7.99 is £15.98, minus about a 12% multipack discount. Cost: 2 bags at £2.50 plus 50p packaging. ${feeNote(FEES_2, "small parcel of about 380 g", "Low-Price FBA fee (it's under £20 and under 400 g)")}`,
            },
          },
        },
        xp: 40,
      },
      {
        id: "call",
        type: "verdict",
        title: "Make the call",
        prompt: "Would you build this bundle?",
        xp: 10,
      },
    ],
  },
  {
    id: "open-for-business",
    moduleId: MODULE_IDS.m2,
    moduleNumber: 2,
    title: "Open for Business",
    tagline: "Get your seller account live.",
    why: "Nothing else can happen without an approved account, and verification takes time - start it early.",
    estimate: "2-3 hrs + Amazon's review",
    badge: { name: "Open for Business", emoji: "🏪" },
    bonus: 30,
    unlock: { mission: "numbers-game", when: "complete" },
    steps: [
      {
        id: "preflight",
        type: "checklist",
        title: "Pre-flight check",
        prompt: "Tap each one you've got ready. Details must match exactly across all of them.",
        items: [
          { id: "id", label: "Government-issued photo ID (your original, both sides)" },
          { id: "bank", label: "UK business or personal bank account, with a statement from the last 180 days" },
          { id: "card", label: "Credit or debit card in your name (not prepaid)" },
          { id: "address", label: "Proof of address: a bank statement or utility bill in your name" },
          { id: "tax", label: "National Insurance number (or company number), plus any VAT number" },
          { id: "phone", label: "Mobile phone for two-step verification" },
          { id: "email", label: "Dedicated business email" },
        ],
        xp: 30,
      },
      {
        id: "plan",
        type: "choice",
        title: "Choose your plan",
        prompt: "Which plan are you signing up on?",
        options: [
          { value: "individual", label: "Individual", emoji: "🌱" },
          { value: "professional", label: "Professional", emoji: "🚀" },
        ],
        reactions: {
          individual: "Fine while you learn: no monthly fee, but 75p (plus VAT) for every item sold. The course switches to Professional at the end of Module 4, before your first shipment.",
          professional: "Good. You'll need it for ads and Amazon's new-seller credits, and Amazon only starts charging the £25 a month (plus VAT) once your account is verified.",
        },
        tip: "Module 2, Lesson 2 compares them side by side.",
        xp: 10,
      },
      {
        id: "registration",
        type: "choice",
        title: "Registration tracker",
        prompt: "Where's your account up to? Come back and move it on as it progresses.",
        options: [
          { value: "submitted", label: "Registration submitted", emoji: "📨" },
          { value: "booked", label: "Video call booked (if Amazon asks)", emoji: "📅" },
          { value: "verified", label: "Identity check done", emoji: "🎥" },
          { value: "approved", label: "Approved and live", emoji: "✅" },
        ],
        completeOn: ["approved"],
        reactions: {
          submitted: "Saved. Amazon checks your ID and selfie next, and some sellers are also asked for a short video call. Tap back in when there's news.",
          booked: "Saved. The night before, re-read the video call part of Module 2, Lesson 4, and have your original ID and a recent bank statement ready. Join using the link in Amazon's email.",
          verified: "Nearly there. Tap back in the moment approval lands.",
          approved: "You're live. 🎉",
        },
        xp: 60,
      },
      {
        id: "day-one",
        type: "checklist",
        title: "Day-one setup",
        prompt: "The three critical tasks to do on day one.",
        items: [
          { id: "2fa", label: "Switch two-step verification to an authenticator app" },
          { id: "tax", label: "Complete the tax interview" },
          { id: "bank", label: "Verify the deposit bank account" },
        ],
        xp: 30,
      },
    ],
  },
  {
    id: "product-hunter",
    moduleId: MODULE_IDS.m3,
    moduleNumber: 3,
    title: "Product Hunter",
    tagline: "Spot the winners. Kill the losers.",
    why: "Research is a funnel, not a search. The faster you can read the signals, the less money you waste.",
    estimate: "5 min",
    badge: { name: "Product Hunter", emoji: "🔎" },
    bonus: 40,
    unlock: { mission: "open-for-business", when: "started" },
    steps: [{ id: "quiz", type: "quiz", title: "Product Hunter", prompt: "", xp: 0, exercises: PRODUCT_HUNTER }],
  },
  {
    id: "listing-builder",
    moduleId: MODULE_IDS.m4,
    moduleNumber: 4,
    title: "Listing Builder",
    tagline: "Tell a winning listing from a weak one.",
    why: "A listing has three jobs: get found, get clicked, get bought. You'll spot what does each - and what kills it.",
    estimate: "5 min",
    badge: { name: "Listing Builder", emoji: "✍️" },
    bonus: 40,
    unlock: { mission: "product-hunter", when: "complete" },
    steps: [{ id: "quiz", type: "quiz", title: "Listing Builder", prompt: "", xp: 0, exercises: LISTING_BUILDER }],
  },
  {
    id: "first-box",
    moduleId: MODULE_IDS.m5,
    moduleNumber: 5,
    title: "First Box Shipped",
    tagline: "Prep, pack and send your first shipment.",
    why: "This is the moment it becomes a real business.",
    estimate: "A quiet 2 hrs",
    badge: { name: "First Box Shipped", emoji: "📦" },
    bonus: 50,
    unlock: { mission: "listing-builder", when: "complete" },
    steps: [
      {
        id: "supplies",
        type: "checklist",
        title: "Lay out your tools",
        prompt: "30 minutes if everything's ready, 3 hours if you're missing tape.",
        items: [
          { id: "bags", label: "Clear polybags sized to your bundle" },
          { id: "fnsku", label: "FNSKU labels, one per unit (print them before you bag)" },
          { id: "warn", label: "Suffocation warning on every bag" },
          { id: "dns", label: "Sold as set labels (any bag with more than one item)" },
          { id: "box", label: "Cardboard outer box and strong tape" },
          { id: "fill", label: "Void fill: kraft paper or air pillows (no packing peanuts)" },
          { id: "scale", label: "Scale and tape measure" },
          { id: "printer", label: "Laser or thermal printer and label sheets (not inkjet)" },
        ],
        xp: 20,
      },
      {
        id: "pack",
        type: "checklist",
        title: "Prep and pack",
        prompt: "Amazon enforces these. Check every one.",
        items: [
          { id: "bagged", label: "Every unit polybagged and completely sealed (a fold isn't a seal)" },
          { id: "labelled", label: "FNSKU label on every unit, on a flat side outside the bag" },
          { id: "inner", label: "Barcodes on the items inside are covered or face inwards" },
          { id: "set", label: "Sold as set label on every multi-unit bag" },
          { id: "expiry", label: "Expiry date on each bag and the box (if it has one)" },
          { id: "edge", label: `No box edge over ${FACTS.box.maxSideCm} cm` },
          { id: "weight", label: `Box weighs ${FACTS.box.maxKg} kg or less` },
          { id: "heavy", label: `Heavy Package labels on the top and all four sides if ${FACTS.box.heavyLabelFromKg} kg or more (or not needed)` },
          { id: "rattle", label: "Packed snug, with no rattle" },
          { id: "contents", label: "Box contents entered in Send to Amazon" },
        ],
        xp: 30,
      },
      { id: "shipment", type: "shipment", title: "Create the shipment", prompt: "Make it in Send to Amazon, then log it here.", xp: 30 },
      {
        id: "tracking",
        type: "choice",
        title: "Track it in",
        prompt: "Move it along as it travels. Done when Amazon starts receiving.",
        options: [
          { value: "transit", label: "In transit", emoji: "🚚" },
          { value: "delivered", label: "Delivered to Amazon", emoji: "🏭" },
          { value: "checked-in", label: "Checked-in", emoji: "🏷️" },
          { value: "receiving", label: "Receiving", emoji: "📥" },
          { value: "closed", label: "Closed", emoji: "✅" },
        ],
        completeOn: ["receiving", "closed"],
        reactions: {
          transit: "On its way. Check back in a couple of days.",
          delivered: "Delivered. Check-in and receiving usually start within a few days.",
          "checked-in": "At Amazon's dock, waiting to be unloaded. Receiving comes next.",
          receiving: "Amazon is scanning your units in, and each one becomes sellable as it's scanned, so your listing can go live now. Full receiving can take up to about 18 days.",
          closed: "Amazon has finished counting. Compare the units you sent with the units received, and use the shipment's reconcile option for any that are missing.",
        },
        xp: 40,
      },
    ],
  },
  {
    id: "first-sale",
    moduleId: MODULE_IDS.m5,
    moduleNumber: 5,
    title: "First Sale",
    tagline: "The big one.",
    why: "Your first sale proves the whole system works for you.",
    estimate: "Whenever it lands",
    badge: { name: "First Sale", emoji: "🎉" },
    bonus: 100,
    unlock: { mission: "first-box", when: "complete" },
    steps: [{ id: "sale", type: "sale", title: "Log your first sale", prompt: "Someone, somewhere, bought something you put into the world.", xp: 100 }],
  },
];

export const MISSIONS_BY_ID = new Map(MISSIONS.map((m) => [m.id, m]));
export const missionsForModule = (moduleId: string) => MISSIONS.filter((m) => m.moduleId === moduleId);

/* ------------------------------------------------------------------ */
/* Data shapes per step                                               */
/* ------------------------------------------------------------------ */

export type StepData = Record<string, unknown>;
export type MissionData = Record<string, StepData>; // stepId -> data

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.slice(0, max) : "");
const num = (v: unknown) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};

/** Keeps only the keys a step type uses, with sane types and sizes. */
export function sanitize(step: Step, raw: StepData): StepData {
  switch (step.type) {
    case "checklist": {
      const ids = new Set(step.items.map((i) => i.id));
      const done = Array.isArray(raw.done) ? raw.done.filter((x): x is string => typeof x === "string" && ids.has(x)) : [];
      return { done: [...new Set(done)] };
    }
    case "choice":
      return { value: step.options.some((o) => o.value === raw.value) ? raw.value : null };
    case "verdict":
      return { value: ["build", "rework", "walk"].includes(String(raw.value)) ? raw.value : null };
    case "pick-product":
      return { pick: Number.isInteger(raw.pick) && (raw.pick as number) >= 0 && (raw.pick as number) < step.options.length ? raw.pick : null };
    case "calculator":
      return { price: num(raw.price), cost: num(raw.cost), fees: num(raw.fees) };
    case "quiz":
      return { answers: sanitizeAnswers(step.exercises, raw.answers) };
    case "shipment":
      return { id: str(raw.id, 40).toUpperCase().trim(), units: num(raw.units) };
    case "sale":
      return { date: str(raw.date, 20), price: num(raw.price), product: str(raw.product, 160) };
  }
}

/* ------------------------------------------------------------------ */
/* Auto-checks                                                        */
/* ------------------------------------------------------------------ */

/** The floor rule: at least £5 net AND at least a 30% margin, at the same time. */
export const FLOOR = FACTS.floor;

export function profitOf(d: StepData) {
  const price = num(d.price);
  const cost = num(d.cost);
  const fees = num(d.fees);
  if (!price || price <= 0 || cost === null || fees === null) return null;
  const net = price - cost - fees;
  const margin = net / price;
  return { price, cost, fees, net, margin, clears: net >= FLOOR.net && margin >= FLOOR.margin };
}

const gbp = (n: number) => n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });

/** Which part of the floor a result misses, in words. */
export function floorMisses(p: { net: number; margin: number }) {
  const net = p.net < FLOOR.net;
  const margin = p.margin < FLOOR.margin;
  if (net && margin) return `both floors (£${FLOOR.net} net and a ${FLOOR.margin * 100}% margin)`;
  if (net) return `the £${FLOOR.net} net floor`;
  if (margin) return `the ${FLOOR.margin * 100}% margin floor`;
  return null;
}

/** Coach feedback on the Module 1 'make the call' step, based on their numbers. */
export function verdictReaction(choice: unknown, numbers: StepData | undefined) {
  const p = profitOf(numbers ?? {});
  if (!choice || !p) return null;
  const pct = `${(p.margin * 100).toFixed(0)}%`;
  if (p.clears) {
    if (choice === "build")
      return { tone: "good" as const, text: `Agreed: at ${gbp(p.net)} net and a margin of ${pct}, it clears the floor. Aim well above it before you source.` };
    return { tone: "accent" as const, text: "It does clear the floor, but being cautious isn't wrong. Check demand and competition before you commit." };
  }
  const misses = floorMisses(p);
  if (choice === "build")
    return {
      tone: "warn" as const,
      text: `Careful. At ${gbp(p.net)} net and a margin of ${pct}, it misses ${misses}. Thin margins disappear fast once returns, fee rises or a price war arrive.`,
    };
  return {
    tone: "good" as const,
    text: `Exactly right. Spotting a bundle that doesn't work, before you spend a penny, is the whole skill. At these prices it misses ${misses}. That's why we move to wholesale: once your cost per item drops, the same bundle can clear the floor.`,
  };
}

const SHIPMENT_ID = /^FBA[0-9A-Z]{6,}$/;

/** Whether a step's saved data completes it. */
export function isStepComplete(step: Step, d: StepData | undefined): boolean {
  if (!d) return false;
  switch (step.type) {
    case "checklist":
      return ((d.done as string[]) ?? []).length === step.items.length;
    case "choice":
      return d.value != null && (!step.completeOn || step.completeOn.includes(String(d.value)));
    case "verdict":
      return d.value != null;
    case "pick-product":
      return d.pick === step.answer;
    case "calculator":
      return profitOf(d) !== null;
    case "quiz":
      return step.exercises.every((ex) => (d.answers as QuizAnswers | undefined)?.[ex.id] !== undefined);
    case "shipment":
      return SHIPMENT_ID.test(str(d.id)) && (num(d.units) ?? 0) > 0;
    case "sale":
      return !Number.isNaN(Date.parse(str(d.date))) && (num(d.price) ?? 0) > 0 && str(d.product).trim().length >= 2;
  }
}

/**
 * Starting data for a step, e.g. the calculator pre-filled for the chosen
 * bundle. Returns null to keep what's there: anything the student has edited
 * themselves is never overwritten, but an untouched preset follows the bundle.
 */
export function seedStepData(step: Step, mission: MissionData): StepData | null {
  if (step.type !== "calculator" || !step.presets) return null;
  const key = mission[step.presets.from]?.value;
  const preset = typeof key === "string" ? step.presets.byValue[key] : undefined;
  if (!preset) return null;
  const cur = mission[step.id] ?? {};
  const untouched =
    Object.keys(cur).length === 0 ||
    Object.values(step.presets.byValue).some((p) => p.price === cur.price && p.cost === cur.cost && p.fees === cur.fees);
  return untouched ? { price: preset.price, cost: preset.cost, fees: preset.fees } : null;
}

export function presetNote(step: Step, mission: MissionData) {
  if (step.type !== "calculator" || !step.presets) return null;
  const key = mission[step.presets.from]?.value;
  return typeof key === "string" ? step.presets.byValue[key]?.note ?? null : null;
}

/** Steps like trackers can be saved part-way; everything else needs completing. */
export const canSavePartial = (step: Step) => step.type === "choice" && !!step.completeOn;

export const shipmentIdOk = (id: string) => SHIPMENT_ID.test(id.trim().toUpperCase());

/* ------------------------------------------------------------------ */
/* Progress, XP, levels, streaks                                      */
/* ------------------------------------------------------------------ */

export type StepRecord = { data: StepData; completedAt: string | null };
export type Progress = {
  steps: Record<string, StepRecord>; // `${missionId}::${stepId}`
};

export const stepKey = (missionId: string, stepId: string) => `${missionId}::${stepId}`;

export function missionData(p: Progress, m: Mission): MissionData {
  return Object.fromEntries(m.steps.map((s) => [s.id, p.steps[stepKey(m.id, s.id)]?.data ?? {}]));
}

export function missionState(p: Progress, m: Mission) {
  const done = m.steps.filter((s) => !!p.steps[stepKey(m.id, s.id)]?.completedAt).length;
  const touched = m.steps.some((s) => p.steps[stepKey(m.id, s.id)]);
  return { done, total: m.steps.length, started: touched, complete: done === m.steps.length };
}

export function isUnlocked(p: Progress, m: Mission) {
  if (!m.unlock) return true;
  const req = MISSIONS_BY_ID.get(m.unlock.mission);
  if (!req) return true;
  const s = missionState(p, req);
  return m.unlock.when === "started" ? s.started : s.complete;
}

export function missionXp(p: Progress, m: Mission) {
  const s = missionState(p, m);
  let xp = m.steps.reduce((sum, st) => {
    const rec = p.steps[stepKey(m.id, st.id)];
    if (!rec?.completedAt) return sum;
    return sum + (st.type === "quiz" ? quizXp(st, rec.data) : st.xp);
  }, 0);
  if (s.complete) xp += m.bonus;
  return xp;
}

export const quizXp = (step: QuizStep, d: StepData) =>
  quizPoints(step.exercises, (d.answers as QuizAnswers) ?? {}).xp;

/** Most XP a mission can give (quizzes count every first-try answer). */
export const maxMissionXp = (m: Mission) =>
  m.bonus + m.steps.reduce((sum, st) => sum + (st.type === "quiz" ? maxQuizXp(st.exercises) : st.xp), 0);

export const totalXp = (p: Progress) => MISSIONS.reduce((sum, m) => sum + missionXp(p, m), 0);

export const LEVELS = [
  { min: 0, name: "Rookie", emoji: "🐣" },
  { min: 100, name: "Hustler", emoji: "⚡" },
  { min: 250, name: "Seller", emoji: "🛒" },
  { min: 450, name: "Operator", emoji: "⚙️" },
  { min: 700, name: "Brand Builder", emoji: "🏗️" },
  { min: 1000, name: "Elite", emoji: "👑" },
];

export function levelFor(xp: number) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].min) i++;
  const cur = LEVELS[i];
  const next = LEVELS[i + 1] ?? null;
  const pct = next ? (xp - cur.min) / (next.min - cur.min) : 1;
  return { index: i, ...cur, next, pct, toNext: next ? next.min - xp : 0 };
}

const londonDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-CA", { timeZone: "Europe/London" });

/** Consecutive days (ending today or yesterday) with at least one step completed. */
export function streakDays(p: Progress, now = new Date()) {
  const days = new Set(
    Object.values(p.steps)
      .map((s) => s.completedAt)
      .filter((d): d is string => !!d)
      .map(londonDay),
  );
  const day = (offset: number) => londonDay(new Date(now.getTime() - offset * 86400000).toISOString());
  const start = days.has(day(0)) ? 0 : days.has(day(1)) ? 1 : -1;
  if (start < 0) return { days: 0, today: false };
  let n = 0;
  while (days.has(day(start + n))) n++;
  return { days: n, today: days.has(day(0)) };
}

export function nextMission(p: Progress) {
  return (
    MISSIONS.find((m) => isUnlocked(p, m) && missionState(p, m).started && !missionState(p, m).complete) ??
    MISSIONS.find((m) => isUnlocked(p, m) && !missionState(p, m).complete) ??
    null
  );
}
