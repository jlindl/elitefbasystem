import { FACTS, FACTS_CHECKED, FEES_CHECKED_NOTE as SHARED_FEES_CHECKED_NOTE } from "./facts";

/**
 * Module 1's fee tables (size tiers, referral fees, storage, Prime facts), built on facts.ts, the
 * course's shared facts file. Numbers that appear in both (VAT, surcharges, plan prices, the test
 * batch, the "Fees checked" note) come from facts.ts, so there is only one place to change them.
 * Lead editor: merge these tables into facts.ts when convenient.
 *
 * Sources (checked November 2026):
 * - Amazon UK FBA rate card effective 2 November 2026 (non-peak fees unchanged since 1 February 2026;
 *   festive peak fee 15 October 2026 to 14 January 2027):
 *   https://m.media-amazon.com/images/G/02/sell/images/261014-FBA-Rate-Card-EN.pdf
 * - Selling plans and referral fees: https://sell.amazon.co.uk/pricing
 * - VAT registration threshold: https://www.gov.uk/register-for-vat
 * - Prime price and delivery: About Amazon UK; Prime Video homes: Barb, Q2 2026.
 *
 * Re-check whenever Amazon announces a change, and at least every January, July and October.
 * Widgets show FEES_CHECKED_NOTE under every fee table.
 */

export const FACTS_LAST_CHECKED = FACTS_CHECKED;
export const FEES_CHECKED_NOTE = SHARED_FEES_CHECKED_NOTE;
export const RATE_CARD_EFFECTIVE = "2 November 2026";
export const PEAK_PERIOD = { from: "15 October 2026", to: "14 January 2027" } as const;

/* ---------- Selling plans (excluding VAT) ---------- */

export const PROFESSIONAL_PLAN_PER_MONTH: number = FACTS.fees.professionalMonthly;
export const INDIVIDUAL_PLAN_PER_ITEM: number = FACTS.fees.individualPerItem;
/** £25 ÷ £0.75 = 33.3, so Professional is cheaper from 34 sales a month. */
export const PROFESSIONAL_CHEAPER_FROM_SALES = 34;

/* ---------- Charges on top of Amazon's fees ---------- */

/** UK VAT that Amazon adds to its fees (since 1 August 2024). A cost if you're not VAT-registered. */
export const VAT_RATE: number = FACTS.vatRate;
/** Fuel and logistics surcharge on FBA fulfilment fees: 2% since 2 November 2026 (1.5% from 17 April 2026). */
export const FUEL_SURCHARGE_RATE: number = FACTS.fees.fuelAndLogisticsSurcharge;
/** Amazon's UK digital services fee on its referral and FBA fees. */
export const DIGITAL_SERVICES_FEE_RATE: number = FACTS.fees.digitalServicesFee;

/** Professional plan with the digital services fee and VAT: about £30 a month if you're not VAT-registered. */
export const PROFESSIONAL_PLAN_ALL_IN = round2(PROFESSIONAL_PLAN_PER_MONTH * (1 + DIGITAL_SERVICES_FEE_RATE) * (1 + VAT_RATE));

/* ---------- Tax (GOV.UK) ---------- */

/** Register for VAT if taxable sales go over this in any rolling 12 months. */
export const VAT_THRESHOLD = 90000;

/* ---------- Storage and old stock ---------- */

/** Standard-size, non-clothing storage per cubic foot per month. */
export const STORAGE_PER_CUBIC_FOOT = { janToSep: 0.76, octToDec: 1.51 } as const;
/** The aged inventory surcharge applies to stock older than 240 days. */
export const AGED_INVENTORY_SURCHARGE_FROM_DAYS = 241;
/** Our rule: decide what to do with stock older than this, before the surcharge starts. */
export const OLD_STOCK_DECISION_DAYS = 180;

/** Standard-size items of 0-200 g. */
export const RETURN_TO_SELLER_FROM = 0.5;
export const DISPOSAL_FROM = 0.74;
/** Charged per unit if you don't tell Amazon what is in each box. */
export const MANUAL_PROCESSING_FEE_PER_UNIT: number = FACTS.fees.boxContentsPerUnit;

/* ---------- Course rules ---------- */

/** One unit = one finished bundle as the customer receives it. */
export const TEST_BATCH: string = FACTS.testBatch.label;
/** The floor rule: at least £5 net and at least a 30% margin, at the same time. */
export const FLOOR: { net: number; margin: number } = FACTS.floor;

/* ---------- Referral fees ---------- */

export type ReferralCategory =
  | "homeProducts"
  | "beautyHealth"
  | "baby"
  | "grocery"
  | "kitchen"
  | "toysGames"
  | "petSupplies"
  | "toolsHomeImprovement"
  | "automotive";

export const REFERRAL_CATEGORIES: Record<ReferralCategory, { name: string; rule: string }> = {
  homeProducts: { name: "Home Products", rule: "8% up to £20, 15% above" },
  beautyHealth: { name: "Beauty, Health and Personal Care", rule: "8% up to £10, 15% above" },
  baby: { name: "Baby", rule: "8% up to £10, 15% above" },
  grocery: { name: "Grocery and Gourmet", rule: "5% up to £10, 15% above" },
  kitchen: { name: "Kitchen", rule: "15%" },
  toysGames: { name: "Toys and Games", rule: "15%" },
  petSupplies: { name: "Pet Supplies", rule: "15%" },
  toolsHomeImprovement: { name: "Tools and Home Improvement", rule: "13%" },
  automotive: { name: "Automotive", rule: "15% up to £45, 9% on the part above" },
};

/** The rate that applies at this price (for Automotive, the rate on the first £45). */
export function referralRate(category: ReferralCategory, price: number): number {
  switch (category) {
    case "homeProducts":
      return price <= 20 ? 0.08 : 0.15;
    case "beautyHealth":
    case "baby":
      return price <= 10 ? 0.08 : 0.15;
    case "grocery":
      return price <= 10 ? 0.05 : 0.15;
    case "toolsHomeImprovement":
      return 0.13;
    default:
      return 0.15;
  }
}

/** Referral fee in pounds: a percentage of the price the customer pays, including delivery. */
export function referralFee(category: ReferralCategory, price: number): number {
  const fee =
    category === "automotive"
      ? Math.min(price, 45) * 0.15 + Math.max(0, price - 45) * 0.09
      : price * referralRate(category, price);
  // Most categories charge at least £0.25 per item; Grocery has no minimum.
  return round2(category === "grocery" ? fee : Math.max(fee, 0.25));
}

/* ---------- Size tiers and FBA fulfilment fees (UK, standard size) ---------- */

export type FeeBand = { upToGrams: number; nonPeak: number; peak: number; lowPrice?: number };

export type SizeTierId =
  | "light-envelope"
  | "standard-envelope"
  | "large-envelope"
  | "extra-large-envelope"
  | "small-parcel"
  | "standard-parcel";

export type SizeTier = {
  id: SizeTierId;
  name: string;
  /** Longest, middle and shortest side. */
  maxCm: [number, number, number];
  maxGrams: number;
  bands: FeeBand[];
};

/**
 * Non-peak and peak (15 Oct 2026 to 14 Jan 2027) fees per unit, before the fuel and logistics surcharge.
 * lowPrice: Low-Price FBA rate (unchanged in peak), for products priced £20 or less (£10 or less in some
 * categories) that ship as an envelope or a small parcel up to 400 g.
 * Parcels pay on the greater of real and dimensional weight; envelopes and Low-Price FBA on real weight.
 */
export const SIZE_TIERS: SizeTier[] = [
  {
    id: "light-envelope",
    name: "Light envelope",
    maxCm: [33, 23, 2.5],
    maxGrams: 100,
    bands: [
      { upToGrams: 20, nonPeak: 1.83, peak: 1.83, lowPrice: 1.46 },
      { upToGrams: 40, nonPeak: 1.87, peak: 1.87, lowPrice: 1.5 },
      { upToGrams: 60, nonPeak: 1.89, peak: 1.89, lowPrice: 1.52 },
      { upToGrams: 80, nonPeak: 2.07, peak: 2.07, lowPrice: 1.67 },
      { upToGrams: 100, nonPeak: 2.08, peak: 2.08, lowPrice: 1.7 },
    ],
  },
  {
    id: "standard-envelope",
    name: "Standard envelope",
    maxCm: [33, 23, 2.5],
    maxGrams: 460,
    bands: [
      { upToGrams: 210, nonPeak: 2.1, peak: 2.1, lowPrice: 1.73 },
      { upToGrams: 460, nonPeak: 2.16, peak: 2.16, lowPrice: 1.87 },
    ],
  },
  {
    id: "large-envelope",
    name: "Large envelope",
    maxCm: [33, 23, 4],
    maxGrams: 960,
    bands: [{ upToGrams: 960, nonPeak: 2.72, peak: 2.79, lowPrice: 2.42 }],
  },
  {
    id: "extra-large-envelope",
    name: "Extra-large envelope",
    maxCm: [33, 23, 6],
    maxGrams: 960,
    bands: [{ upToGrams: 960, nonPeak: 2.94, peak: 3.01, lowPrice: 2.65 }],
  },
  {
    id: "small-parcel",
    name: "Small parcel",
    maxCm: [35, 25, 12],
    maxGrams: 3900,
    bands: [
      { upToGrams: 150, nonPeak: 2.91, peak: 3.02, lowPrice: 2.67 },
      { upToGrams: 400, nonPeak: 3.0, peak: 3.11, lowPrice: 2.7 },
      { upToGrams: 900, nonPeak: 3.04, peak: 3.15 },
      { upToGrams: 1400, nonPeak: 3.05, peak: 3.16 },
      { upToGrams: 1900, nonPeak: 3.25, peak: 3.37 },
      { upToGrams: 3900, nonPeak: 3.27, peak: 3.39 },
    ],
  },
  {
    id: "standard-parcel",
    name: "Standard parcel",
    maxCm: [45, 34, 26],
    maxGrams: 11900,
    bands: [
      { upToGrams: 150, nonPeak: 2.94, peak: 3.05 },
      { upToGrams: 400, nonPeak: 3.01, peak: 3.12 },
      { upToGrams: 900, nonPeak: 3.06, peak: 3.18 },
      { upToGrams: 1400, nonPeak: 3.26, peak: 3.38 },
      { upToGrams: 1900, nonPeak: 3.48, peak: 3.61 },
      { upToGrams: 2900, nonPeak: 3.49, peak: 3.62 },
      { upToGrams: 3900, nonPeak: 3.54, peak: 3.67 },
      { upToGrams: 5900, nonPeak: 3.56, peak: 3.69 },
      { upToGrams: 8900, nonPeak: 3.57, peak: 3.7 },
      { upToGrams: 11900, nonPeak: 3.58, peak: 3.71 },
    ],
  },
];

export function sizeTier(id: SizeTierId): SizeTier {
  const tier = SIZE_TIERS.find((t) => t.id === id);
  if (!tier) throw new Error(`Unknown size tier ${id}`);
  return tier;
}

/** Lowest and highest fee in a tier, for display. */
export function tierFeeRange(tier: SizeTier, season: "nonPeak" | "peak" = "nonPeak"): [number, number] {
  const fees = tier.bands.map((b) => b[season]);
  return [Math.min(...fees), Math.max(...fees)];
}

/** FBA fulfilment fee for one unit, before the fuel and logistics surcharge. */
export function fbaFee(
  id: SizeTierId,
  shippingWeightGrams: number,
  opts: { peak?: boolean; lowPrice?: boolean } = {},
): number {
  const tier = sizeTier(id);
  const band = tier.bands.find((b) => shippingWeightGrams <= b.upToGrams) ?? tier.bands[tier.bands.length - 1];
  if (opts.lowPrice && band.lowPrice !== undefined) return band.lowPrice;
  return opts.peak ? band.peak : band.nonPeak;
}

/** Dimensional weight in grams: length × width × height in cm ÷ 5,000 (in kg). */
export function dimensionalWeightGrams(l: number, w: number, h: number): number {
  return Math.round(((l * w * h) / 5000) * 1000);
}

/* ---------- The fee stack on one sale ---------- */

export type FeeStack = {
  referral: number;
  fulfilment: number;
  /** 2% fuel and logistics surcharge on the fulfilment fee, plus the 2% digital services fee on all of it. */
  surcharges: number;
  /** Referral + fulfilment + surcharges. */
  amazonFees: number;
  /** 20% VAT on Amazon's fees: a real cost if you're not VAT-registered. */
  vatOnFees: number;
};

/**
 * Every line rounded to the penny, so the rows a member sees always add up. Same method as
 * amazonFees() in facts.ts: the digital services fee is charged on the referral fee, the
 * fulfilment fee and the fuel and logistics surcharge.
 */
export function feeStack(referral: number, fulfilment: number): FeeStack {
  const fuel = fulfilment * FUEL_SURCHARGE_RATE;
  const surcharges = round2(fuel + (referral + fulfilment + fuel) * DIGITAL_SERVICES_FEE_RATE);
  const amazonFees = round2(referral + fulfilment + surcharges);
  return { referral, fulfilment, surcharges, amazonFees, vatOnFees: round2(amazonFees * VAT_RATE) };
}

/* ---------- Prime (UK) ---------- */

export const PRIME = {
  pricePerYear: 95,
  pricePerMonth: 8.99,
  /** Barb, Q2 2026: 13.6 million UK homes had Prime Video. */
  ukHomesWithPrimeVideo: "45.9%",
  ukHomesWithPrimeVideoMillions: 13.6,
} as const;

/* ---------- Formatting ---------- */

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** £1,234.56 */
export function gbp(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}£${Math.abs(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** £1,235 */
export function gbpWhole(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}£${Math.round(Math.abs(n)).toLocaleString("en-GB")}`;
}
