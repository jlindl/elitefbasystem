/**
 * Shared course facts: numbers that appear in more than one place (fees, label and box
 * limits, thresholds, the test batch). Change a number here, not in the files that use it.
 *
 * Checked: November 2026, against the Amazon UK rate card effective 2 November 2026
 * (non-peak fees unchanged since 1 February 2026), Seller Central UK help pages and GOV.UK.
 * Re-check whenever Amazon announces a change, and at least every January, July and October.
 *
 * Read by supplies.ts, missions.ts and the Supplies page. Still hard-coded elsewhere (update
 * them by hand when a number here changes): dictionary.json, mission-quizzes.ts, the help
 * page, lesson text and the Module 1-5 widgets, quizzes and exams.
 *
 * Shared by server and client - keep it free of server-only imports.
 */

export const FACTS_CHECKED = "November 2026";

/** Shown under every fee widget and fee table. */
export const FEES_CHECKED_NOTE = `Fees checked: ${FACTS_CHECKED}, Amazon UK rate card.`;

export const FACTS = {
  /** One unit = one finished bundle as the customer receives it. */
  testBatch: { min: 10, max: 12, label: "10 to 12 finished bundles" },

  /** The floor rule: both at once, on conservative numbers. */
  floor: { net: 5, margin: 0.3 },

  /** UK VAT, charged on Amazon's fees; you can only reclaim it if you're VAT-registered. */
  vatRate: 0.2,

  fees: {
    /** Amazon's UK digital services fee, on selling and FBA fees. */
    digitalServicesFee: 0.02,
    /** On FBA fulfilment fees since 2 November 2026 (1.5% from 17 April 2026). */
    fuelAndLogisticsSurcharge: 0.02,
    /** Selling plans, excluding VAT. */
    individualPerItem: 0.75,
    professionalMonthly: 25,
    /** Not giving box contents in Send to Amazon. */
    boxContentsPerUnit: 0.15,
    /** Example FBA fulfilment fees (non-peak, standard size). */
    fba: {
      smallParcel400g: 3.0,
      smallParcel900g: 3.04,
      lowPriceSmallParcel400g: 2.7,
    },
  },

  polybag: { minMicrons: 38, minMil: 1.5, warningOpeningOverCm: 12, maxBiggerThanProductCm: 7.5 },

  fnskuLabel: { minDpi: 300, edgeGapMm: 6, sheet: "21 per A4 (63.5 × 38.1 mm)" },

  box: { maxKg: 23, oversizeSingleItemMaxKg: 30, heavyLabelFromKg: 15, heavyLabelCount: 5, maxSideCm: 63.5 },

  envelope: { maxThicknessCm: 2.5, maxLengthCm: 33, maxWidthCm: 23 },

  expiry: { boxDateMinPoint: 36, minShelfLifeDays: { petTreats: 180, sweets: 540, personalCare: 900 } },
} as const;

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Amazon's fees on one FBA sale for a seller who isn't VAT-registered: referral fee, FBA fee,
 * the fuel and logistics surcharge and digital services fee, then 20% VAT on all of it.
 */
export function amazonFees({ price, referralRate, fbaFee }: { price: number; referralRate: number; fbaFee: number }) {
  const referral = price * referralRate;
  const fuel = fbaFee * FACTS.fees.fuelAndLogisticsSurcharge;
  const digital = (referral + fbaFee + fuel) * FACTS.fees.digitalServicesFee;
  const beforeVat = referral + fbaFee + fuel + digital;
  const vat = beforeVat * FACTS.vatRate;
  const total = round2(beforeVat + vat);
  const parts = { referral: round2(referral), fbaFee: round2(fbaFee), surcharges: round2(fuel + digital), vat: round2(vat) };
  return { ...parts, total };
}
