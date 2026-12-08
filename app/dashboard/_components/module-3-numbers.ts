/**
 * Module 3 rules of thumb, kept in one place so the research tools can't drift apart again.
 * Used by the Pre-Validation Gate, Hunting Grounds, Amazon Validator, Helium 10 walkthrough and
 * Bundle Scorecard. The lesson text and quizzes quote the same numbers.
 *
 * These are course rules of thumb, not Amazon figures (Jakub confirms them under OD-05).
 * Fees quoted in the tools come from the Amazon UK rate card effective 2 November 2026.
 */
export const M3 = {
  /** When the numbers and fees were last checked. */
  checked: "November 2026",
  /** Best Seller Rank in the main category: under this is worth a closer look. */
  bsrWorthALook: 20000,
  /** Best Seller Rank in the main category: over this is too slow. */
  bsrTooSlow: 100000,
  /** Minimum reviews on the single-unit listing. */
  minReviews: 30,
  /** Monthly sales of the top single-unit listing that show real demand. */
  topSingleMonthlySales: 200,
  /** A different, competing pack is a strong rival at this many reviews (with steady sales). */
  strongPackReviews: 100,
  /** About 1 in this many candidates clears every validation step. */
  passRatio: 10,
  /** The floor rule: at least this much net profit per bundle (pounds)... */
  netProfitFloor: 5,
  /** ...and at least this margin (per cent), both at once. */
  marginFloor: 30,
  /** Minutes for a full validation pass once practised, and for your first few. */
  validationMinutes: 20,
  validationMinutesAtFirst: 40,
  /** Test batch: finished bundles, not single items. */
  testBatchMin: 10,
  testBatchMax: 12,
} as const;

/** 20000 -> "20,000" (the same on the server and in the browser). */
export function fmt(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
