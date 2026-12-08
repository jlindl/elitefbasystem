import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/app/components/icons";
import { BundleProfitCalculator } from "../../_components/bundle-profit-calculator";
import { getCurrentStudent } from "../../_lib/get-student";
import { FACTS_CHECKED } from "../../_lib/facts";
import { RATE_CARD_EFFECTIVE } from "../../_lib/fba-facts";
import { TARGETS } from "../../_lib/bundle-profit";

export const metadata: Metadata = {
  title: "Bundle profit calculator - EliteFBA",
  description: "Work out the size tier, every Amazon fee and the profit on your own bundle.",
};

const MODULE_1 = "/dashboard/modules/29b20c1c-884d-8077-b9c5-e7e5d68384e8";

export default async function CalculatorPage() {
  // Signed-in members only (redirects otherwise).
  await getCurrentStudent();

  return (
    <>
      <div className="mx-auto max-w-[1240px] space-y-10 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <nav aria-label="Breadcrumb" className="dash-rise" style={{ ["--i" as string]: 0 }}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.9375rem]">
            <li>
              <Link href="/dashboard/tools" className="font-medium text-ink-muted underline decoration-ink/25 underline-offset-4 hover:text-ink hover:decoration-ink">
                My tools
              </Link>
            </li>
            <li aria-hidden className="text-ink-muted">
              ›
            </li>
            <li>
              <span aria-current="page" className="font-semibold text-ink">
                Profit calculator
              </span>
            </li>
          </ol>
        </nav>

        <header className="dash-rise grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end" style={{ ["--i" as string]: 1 }}>
          <div>
            <p className="text-[0.9375rem] font-semibold text-orange-800">Toolkit</p>
            <h1 className="mt-1 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.5rem]">Bundle profit calculator</h1>
            <p className="mt-3 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-muted">
              Enter your bundle&rsquo;s price, size, weight and costs. You&rsquo;ll see its size tier, every Amazon fee, what one sale leaves you, and whether
              it clears our floor. It uses the same fee tables as the lessons: Amazon UK&rsquo;s rate card effective {RATE_CARD_EFFECTIVE}, checked in{" "}
              {FACTS_CHECKED}.
            </p>
          </div>
          <dl className="grid grid-cols-4 gap-3">
            {[
              ["Profit", `£${TARGETS.net}+`],
              ["Margin", `${TARGETS.margin * 100}%+`],
              ["Sales", `${TARGETS.monthlySales}+`],
              ["Sell-through", `<${TARGETS.daysToSell} days`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line bg-surface p-3">
                <dt className="text-[0.8125rem] font-medium text-ink-muted">{k}</dt>
                <dd className="mt-1 font-display text-[1.125rem] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="dash-rise" style={{ ["--i" as string]: 2 }}>
          <BundleProfitCalculator />
        </div>

        <section aria-labelledby="next-h" className="dash-rise grid gap-4 md:grid-cols-2" style={{ ["--i" as string]: 3 }}>
          <h2 id="next-h" className="sr-only">
            Keep going
          </h2>
          <Link href={MODULE_1} className="spot lift group flex flex-col rounded-3xl border border-line bg-surface p-6">
            <span className="text-[0.875rem] font-medium text-ink-muted">Learn the maths</span>
            <span className="mt-1 font-display text-[1.25rem] font-semibold text-ink">Module 1: fees and unit economics</span>
            <span className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">Lessons 4 and 6 explain every line in this calculator, and the four floor targets.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9375rem] font-semibold text-ink">
              Open Module 1 <ArrowRight size={15} className="nudge" />
            </span>
          </Link>
          <a
            href="https://sellercentral.amazon.co.uk/revcalpublic"
            target="_blank"
            rel="noopener noreferrer"
            className="spot lift group flex flex-col rounded-3xl border border-line bg-surface p-6"
          >
            <span className="text-[0.875rem] font-medium text-ink-muted">Double-check before you buy stock</span>
            <span className="mt-1 font-display text-[1.25rem] font-semibold text-ink">Amazon&rsquo;s Revenue Calculator</span>
            <span className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">Amazon&rsquo;s own fee lookup for any product already on the site.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9375rem] font-semibold text-ink">
              Open it (new tab) <ArrowRight size={15} className="nudge" />
            </span>
          </a>
        </section>
      </div>
    </>
  );
}
