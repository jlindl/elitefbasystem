import { AGED_INVENTORY_SURCHARGE_FROM_DAYS, PROFESSIONAL_PLAN_PER_MONTH } from "../_lib/fba-facts";

const TARGETS = [
  {
    icon: "💷",
    value: "£5+",
    label: "Net profit per unit",
    reason: "Anything thinner and returns, a fee rise or a price cut will swallow the margin.",
  },
  {
    icon: "📈",
    value: "30%+",
    label: "Margin floor",
    reason: "Leaves headroom for fee changes, seasonal swings and the occasional discount without going negative.",
  },
  {
    icon: "🚀",
    value: "60+",
    label: "Sales per month",
    reason: `Roughly two sales a day. Below this, the monthly profit (under £300 at the floor) rarely repays the time you spend sourcing, prepping and restocking it, and your Professional plan (£${PROFESSIONAL_PLAN_PER_MONTH} a month plus VAT) takes a bigger bite of each sale.`,
  },
  {
    icon: "⏱",
    value: "Under 45 days",
    label: "To sell through a batch",
    reason: `Anything slower ties up your cash and can cut how much stock Amazon lets you send in. (Extra aged-stock charges only start after ${
      AGED_INVENTORY_SURCHARGE_FROM_DAYS - 1
    } days.)`,
  },
] as const;

export function EconomicsTargets() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-emerald-50/40 via-surface to-slate-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-1">The four targets</p>
      <p className="text-center text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        A bundle doesn&rsquo;t get sourced unless all four targets are met at the same time, on conservative numbers.
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {TARGETS.map((t) => (
          <li key={t.label} className="rounded-2xl border-2 border-emerald-200 bg-white p-4 text-center flex flex-col">
            <span aria-hidden className="text-2xl leading-none">
              {t.icon}
            </span>
            <p className="font-display text-2xl md:text-3xl font-bold text-emerald-800 mt-2 leading-none">{t.value}</p>
            <p className="font-mono text-[0.75rem] tracking-[0.1em] uppercase text-emerald-800 mt-2 leading-tight">{t.label}</p>
            <p className="text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted leading-snug mt-2 flex-1">{t.reason}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
