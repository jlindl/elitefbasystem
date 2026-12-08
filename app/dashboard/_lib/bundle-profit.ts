/**
 * The maths behind the Bundle Profit Calculator (My Tools). Pure functions on top of fba-facts.ts,
 * so every rate comes from the same tables the lessons use and there is one place to update them.
 *
 * What it covers: UK standard-size bundles (light envelope to standard parcel), the nine referral
 * categories the course uses, Low-Price FBA, dimensional weight, the peak fee, both surcharges,
 * VAT on Amazon's fees, the selling plan, storage, prep and advertising.
 * What it leaves out: oversize items, returns, the aged inventory and storage utilisation surcharges,
 * and category-specific parcel rates (Grocery). The calculator says so on the page.
 */
import {
  DIGITAL_SERVICES_FEE_RATE,
  FLOOR,
  INDIVIDUAL_PLAN_PER_ITEM,
  PROFESSIONAL_CHEAPER_FROM_SALES,
  PROFESSIONAL_PLAN_PER_MONTH,
  SIZE_TIERS,
  STORAGE_PER_CUBIC_FOOT,
  VAT_RATE,
  VAT_THRESHOLD,
  dimensionalWeightGrams,
  fbaFee,
  feeStack,
  gbp,
  referralFee,
  referralRate,
  round2,
  type FeeStack,
  type ReferralCategory,
  type SizeTier,
} from "./fba-facts";

export type SellingPlan = "professional" | "individual" | "none";

export type BundleInputs = {
  /** Price the customer pays, including VAT. */
  price: number;
  category: ReferralCategory;
  /** The finished, bagged bundle, in cm, in any order. */
  length: number;
  width: number;
  height: number;
  /** The finished, bagged bundle, in grams. */
  grams: number;
  /** What the items in one bundle cost you. Including VAT unless you're VAT-registered. */
  productCost: number;
  /** Prep, packaging and shipping to Amazon, per bundle. */
  prep: number;
  /** Advertising per sale (0 if none). */
  ads: number;
  /** Sales you expect in a month. */
  monthlySales: number;
  /** Bundles you'd send in at once. */
  batch: number;
  plan: SellingPlan;
  /** October to December: peak fulfilment fees and higher storage. */
  peak: boolean;
  vatRegistered: boolean;
};

export type Tip = { tone: "good" | "warn" | "info"; title: string; body: string };

export type BundleResult =
  | { ok: false; reason: string }
  | {
      ok: true;
      tier: SizeTier;
      /** Longest, middle, shortest side. */
      sides: [number, number, number];
      dimensionalGrams: number;
      /** The weight Amazon bills on. */
      billedGrams: number;
      billedOnDimensional: boolean;
      lowPrice: boolean;
      lowPriceLimit: number;
      referralRate: number;
      fees: FeeStack;
      /** 0 if VAT-registered (reclaimed). */
      vatOnFees: number;
      /** VAT in the price that goes to HMRC. 0 unless VAT-registered. */
      outputVat: number;
      planShare: number;
      storage: number;
      storagePerMonth: number;
      cubicFeet: number;
      totalCosts: number;
      profit: number;
      /** Profit as a share of the price (of the price before VAT if VAT-registered). */
      margin: number;
      /** Profit as a share of product cost plus prep. */
      roi: number;
      monthlyProfit: number;
      yearlySales: number;
      daysToSell: number;
      checks: { net: boolean; margin: boolean; sales: boolean; days: boolean };
      tips: Tip[];
    };

/** The course's floor: all four at once. */
export const TARGETS = { net: FLOOR.net, margin: FLOOR.margin, monthlySales: 60, daysToSell: 45 } as const;

const CM3_PER_CUBIC_FOOT = 28316.85;
/** Low-Price FBA: £20 or less, or £10 or less in these categories. */
const LOW_PRICE_AT_10: ReferralCategory[] = ["beautyHealth", "grocery", "kitchen"];
/** Prices where the referral rate changes. */
const REFERRAL_STEP: Partial<Record<ReferralCategory, number>> = { homeProducts: 20, beautyHealth: 10, baby: 10, grocery: 10 };

export function lowPriceLimit(category: ReferralCategory): number {
  return LOW_PRICE_AT_10.includes(category) ? 10 : 20;
}

function sorted(i: BundleInputs): [number, number, number] {
  const s = [i.length, i.width, i.height].sort((a, b) => b - a);
  return [s[0], s[1], s[2]];
}

function fits(tier: SizeTier, sides: [number, number, number], grams: number): boolean {
  return sides[0] <= tier.maxCm[0] && sides[1] <= tier.maxCm[1] && sides[2] <= tier.maxCm[2] && grams <= tier.maxGrams;
}

/** The cheapest-first tier this bundle falls into, or null if it's oversize. */
export function findTier(sides: [number, number, number], grams: number): SizeTier | null {
  return SIZE_TIERS.find((t) => fits(t, sides, grams)) ?? null;
}

function core(i: BundleInputs) {
  const sides = sorted(i);
  const tier = findTier(sides, i.grams);
  if (!tier) return null;
  const isParcel = tier.id === "small-parcel" || tier.id === "standard-parcel";
  const dimensionalGrams = dimensionalWeightGrams(sides[0], sides[1], sides[2]);
  const limit = lowPriceLimit(i.category);
  // Low-Price FBA is charged on real weight, and only some weight bands have a Low-Price rate.
  const realBand = tier.bands.find((b) => i.grams <= b.upToGrams) ?? tier.bands[tier.bands.length - 1];
  const lowPrice = i.price <= limit && realBand.lowPrice !== undefined;
  const billedOnDimensional = isParcel && !lowPrice && dimensionalGrams > i.grams;
  const billedGrams = billedOnDimensional ? dimensionalGrams : i.grams;
  const fulfilment = fbaFee(tier.id, billedGrams, { peak: i.peak, lowPrice });
  const fees = feeStack(referralFee(i.category, i.price), fulfilment);

  const vat = i.vatRegistered ? 0 : VAT_RATE;
  const vatOnFees = i.vatRegistered ? 0 : fees.vatOnFees;
  const outputVat = i.vatRegistered ? round2(i.price - i.price / (1 + VAT_RATE)) : 0;

  // The plan carries the digital services fee and, if you can't reclaim it, VAT (as in the lessons).
  const planGross = (1 + DIGITAL_SERVICES_FEE_RATE) * (1 + vat);
  const planShare =
    i.plan === "professional"
      ? round2((PROFESSIONAL_PLAN_PER_MONTH * planGross) / Math.max(1, i.monthlySales))
      : i.plan === "individual"
        ? round2(INDIVIDUAL_PLAN_PER_ITEM * planGross)
        : 0;

  // Storage: a unit waits, on average, half the time the batch takes to sell.
  const cubicFeet = (sides[0] * sides[1] * sides[2]) / CM3_PER_CUBIC_FOOT;
  const storagePerMonth = cubicFeet * (i.peak ? STORAGE_PER_CUBIC_FOOT.octToDec : STORAGE_PER_CUBIC_FOOT.janToSep) * (1 + vat);
  const daysToSell = i.monthlySales > 0 ? (i.batch / i.monthlySales) * 30 : Infinity;
  const storage = Number.isFinite(daysToSell) ? round2(storagePerMonth * (daysToSell / 30 / 2)) : 0;

  const revenue = round2(i.price - outputVat);
  const totalCosts = round2(i.productCost + fees.amazonFees + vatOnFees + planShare + i.prep + storage + i.ads);
  const profit = round2(revenue - totalCosts);
  const margin = revenue > 0 ? profit / revenue : 0;
  const outlay = i.productCost + i.prep;
  return {
    tier, sides, dimensionalGrams, billedGrams, billedOnDimensional, lowPrice, lowPriceLimit: limit,
    referralRate: referralRate(i.category, i.price), fees, vatOnFees, outputVat, planShare, storage,
    storagePerMonth: round2(storagePerMonth), cubicFeet, totalCosts, profit, margin,
    roi: outlay > 0 ? profit / outlay : 0,
    monthlyProfit: round2(profit * i.monthlySales),
    yearlySales: i.price * i.monthlySales * 12,
    daysToSell,
  };
}

const cm = (n: number) => `${Math.round(n * 10) / 10} cm`;

export function calculateBundle(i: BundleInputs): BundleResult {
  if (!(i.price > 0)) return { ok: false, reason: "Enter a selling price to see the numbers." };
  if (!(i.length > 0 && i.width > 0 && i.height > 0 && i.grams > 0))
    return { ok: false, reason: "Enter the size and weight of the finished, bagged bundle." };
  const r = core(i);
  if (!r) {
    const big = SIZE_TIERS[SIZE_TIERS.length - 1];
    return {
      ok: false,
      reason: `This bundle is oversize: bigger than ${big.maxCm.join(" × ")} cm or heavier than ${big.maxGrams / 1000} kg. Oversize fees rise with every kilogram and aren't covered here. Use Amazon's Revenue Calculator, or make the bundle smaller.`,
    };
  }

  const tips: Tip[] = [];
  const { tier, sides } = r;

  // 1. Would a lower price earn more? (Referral rate steps and the Low-Price FBA limit.)
  const steps = [...new Set([REFERRAL_STEP[i.category], r.lowPriceLimit])].filter((s): s is number => s !== undefined && i.price > s && i.price - s <= 3);
  let best: { at: number; profit: number } | null = null;
  for (const s of steps) {
    const alt = core({ ...i, price: s - 0.01 });
    if (alt && alt.profit > r.profit && (!best || alt.profit > best.profit)) best = { at: s - 0.01, profit: alt.profit };
  }
  if (best)
    tips.push({
      tone: "good",
      title: `Price it at ${gbp(best.at)} and keep more`,
      body: `At ${gbp(best.at)} your profit is ${gbp(best.profit)} a sale, against ${gbp(r.profit)} at ${gbp(i.price)}. A lower price drops you into a cheaper fee band.`,
    });

  // 2. How far from the next cheaper size tier?
  const idx = SIZE_TIERS.indexOf(tier);
  for (let k = idx - 1; k >= 0; k--) {
    const t = SIZE_TIERS[k];
    const alt = core({ ...i, length: Math.min(sides[0], t.maxCm[0]), width: Math.min(sides[1], t.maxCm[1]), height: Math.min(sides[2], t.maxCm[2]), grams: Math.min(i.grams, t.maxGrams) });
    if (!alt || alt.tier.id !== t.id || alt.profit - r.profit < 0.05) continue;
    const need: string[] = [];
    if (sides[2] > t.maxCm[2]) need.push(`${cm(sides[2] - t.maxCm[2])} thinner (${cm(t.maxCm[2])} or under)`);
    if (sides[0] > t.maxCm[0] || sides[1] > t.maxCm[1]) need.push(`within ${t.maxCm[0]} × ${t.maxCm[1]} cm`);
    if (i.grams > t.maxGrams) need.push(`${Math.round(i.grams - t.maxGrams)} g lighter (${t.maxGrams} g or under)`);
    tips.push({
      tone: "info",
      title: `${t.name}: ${gbp(alt.profit - r.profit)} more a sale`,
      body: `To drop a tier, the finished bundle needs to be ${need.join(", and ")}. Only count it once you've measured a bagged prototype.`,
    });
    break;
  }

  // 3. Too close to a limit?
  const tight: string[] = [];
  if (tier.maxCm[2] - sides[2] < 0.5) tight.push(`${cm(tier.maxCm[2] - sides[2])} of thickness`);
  if (tier.maxCm[0] - sides[0] < 0.5) tight.push(`${cm(tier.maxCm[0] - sides[0])} on the longest side`);
  if (tier.maxCm[1] - sides[1] < 0.5) tight.push(`${cm(tier.maxCm[1] - sides[1])} on the middle side`);
  if (tight.length)
    tips.push({
      tone: "warn",
      title: "Very close to the size limit",
      body: `You have only ${tight.join(" and ")} to spare in the ${tier.name.toLowerCase()} tier. Amazon measures the bag too, loose plastic included. Aim for at least 5 mm under.`,
    });

  if (r.billedOnDimensional)
    tips.push({
      tone: "warn",
      title: "Billed on dimensional weight",
      body: `The bundle weighs ${(i.grams / 1000).toFixed(2)} kg but takes up the space of ${(r.dimensionalGrams / 1000).toFixed(2)} kg (length × width × height ÷ 5,000), so Amazon bills the higher figure. A smaller pack costs less.`,
    });
  if (r.lowPrice)
    tips.push({ tone: "good", title: "Low-Price FBA rate applied", body: `Priced at ${gbp(r.lowPriceLimit)} or less and small enough, so this bundle gets Amazon's cheaper fulfilment rate.` });
  if (i.category === "grocery" && (tier.id === "small-parcel" || tier.id === "standard-parcel"))
    tips.push({ tone: "warn", title: "Grocery parcels have their own rates", body: "Amazon uses a separate rate table for Grocery parcels, so treat the fulfilment fee here as a guide and check Amazon's Revenue Calculator." });
  if (i.plan === "individual" && i.monthlySales >= PROFESSIONAL_CHEAPER_FROM_SALES)
    tips.push({ tone: "info", title: "The Professional plan would be cheaper", body: `From ${PROFESSIONAL_CHEAPER_FROM_SALES} sales a month, £${PROFESSIONAL_PLAN_PER_MONTH} a month costs less than ${Math.round(INDIVIDUAL_PLAN_PER_ITEM * 100)}p a sale.` });
  if (!i.vatRegistered && r.yearlySales > VAT_THRESHOLD)
    tips.push({ tone: "warn", title: "Over the VAT threshold", body: "This bundle alone would take your sales past £90,000 in 12 months, so you would have to register for VAT. Switch on VAT-registered to see the difference, and speak to an accountant." });
  else if (!i.vatRegistered && r.yearlySales >= VAT_THRESHOLD * 0.8)
    tips.push({ tone: "info", title: "Getting close to the VAT threshold", body: "VAT registration depends on your total sales across every product and channel, not your profit. Plan for it before you reach £90,000 in 12 months." });

  return {
    ok: true,
    ...r,
    checks: {
      net: r.profit >= TARGETS.net,
      margin: r.margin >= TARGETS.margin,
      sales: i.monthlySales >= TARGETS.monthlySales,
      days: r.daysToSell < TARGETS.daysToSell,
    },
    tips,
  };
}
