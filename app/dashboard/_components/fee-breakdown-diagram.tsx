import {
  DIGITAL_SERVICES_FEE_RATE,
  FEES_CHECKED_NOTE,
  FUEL_SURCHARGE_RATE,
  INDIVIDUAL_PLAN_PER_ITEM,
  PROFESSIONAL_PLAN_PER_MONTH,
  VAT_RATE,
} from "../_lib/fba-facts";

const pct = (n: number) => `${Math.round(n * 100)}%`;

type Item = { icon: string; label: string; detail: string };

const GROUPS: { id: string; title: string; when: string; tone: "blue" | "amber" | "rose"; items: Item[] }[] = [
  {
    id: "per-sale",
    title: "Taken from every sale",
    when: "Per sale",
    tone: "blue",
    items: [
      {
        icon: "💼",
        label: "Referral fee",
        detail:
          "Amazon's commission: a percentage of the price, set by the category and the price (5% to 15% in the categories this course uses).",
      },
      {
        icon: "📦",
        label: "FBA fulfilment fee",
        detail: `Set by the size and weight of your packed bundle (small items at £20 or less, or £10 or less in some categories, can get cheaper Low-Price FBA rates), plus a ${pct(
          FUEL_SURCHARGE_RATE,
        )} fuel and logistics surcharge.`,
      },
      {
        icon: "🧾",
        label: "Digital services fee",
        detail: `${pct(DIGITAL_SERVICES_FEE_RATE)} on top of the referral and fulfilment fees.`,
      },
      {
        icon: "🏷️",
        label: "Individual plan only",
        detail: `${Math.round(INDIVIDUAL_PLAN_PER_ITEM * 100)}p for every item sold (Professional sellers don't pay this).`,
      },
    ],
  },
  {
    id: "monthly",
    title: "Charged once a month",
    when: "Monthly",
    tone: "amber",
    items: [
      {
        icon: "🏬",
        label: "Storage",
        detail: "Rent on every cubic foot of shelf space your stock takes up. It roughly doubles from October to December.",
      },
      {
        icon: "📅",
        label: "Professional plan",
        detail: `£${PROFESSIONAL_PLAN_PER_MONTH} a month plus VAT.`,
      },
    ],
  },
  {
    id: "tax",
    title: "Tax on top of Amazon's fees",
    when: "Tax",
    tone: "rose",
    items: [
      {
        icon: "💷",
        label: "VAT on Amazon's fees",
        detail: `${pct(
          VAT_RATE,
        )} on every Amazon fee above. If you're not VAT-registered you can't claim it back, so it's a real cost.`,
      },
    ],
  },
];

const TONES = {
  blue: { border: "border-blue-300", bg: "bg-blue-50", chip: "bg-blue-100 text-blue-900", title: "text-blue-900" },
  amber: { border: "border-amber-300", bg: "bg-amber-50", chip: "bg-amber-100 text-amber-900", title: "text-amber-900" },
  rose: { border: "border-rose-300", bg: "bg-rose-50", chip: "bg-rose-100 text-rose-900", title: "text-rose-900" },
} as const;

function Connector({ tone = "bg-ink/30" }: { tone?: string }) {
  return (
    <div aria-hidden className="flex justify-center my-2">
      <div className={`w-0.5 h-6 ${tone}`} />
    </div>
  );
}

export function FeeBreakdownDiagram() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-slate-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-5">
        Where your money goes
      </p>

      <div className="rounded-xl border-2 border-ink/80 bg-ink text-white px-5 py-4 text-center shadow-sm">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-white/80">The customer pays</p>
        <p className="font-display text-xl md:text-2xl font-bold mt-1">The price, including any delivery charge</p>
      </div>

      <Connector />

      <div className="grid gap-3">
        {GROUPS.map((g) => {
          const t = TONES[g.tone];
          return (
            <section key={g.id} aria-labelledby={`fee-group-${g.id}`} className={`rounded-xl border-2 ${t.border} ${t.bg} p-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 id={`fee-group-${g.id}`} className={`font-display font-bold ${t.title}`}>
                  {g.title}
                </h4>
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[0.75rem] tracking-[0.08em] uppercase font-semibold ${t.chip}`}>
                  {g.when}
                </span>
              </div>
              <ul className="space-y-2.5">
                {g.items.map((it) => (
                  <li key={it.label} className="flex items-start gap-3 rounded-lg bg-white/70 px-3 py-2.5">
                    <span aria-hidden className="text-xl flex-shrink-0 leading-none mt-0.5">
                      {it.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink text-[0.9375rem]">{it.label}</span>
                      <span className="block text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink leading-snug mt-0.5">
                        {it.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Connector tone="bg-emerald-700" />

      <div className="rounded-xl border-2 border-emerald-700 bg-emerald-50 px-5 py-4 text-center">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-emerald-800">What&rsquo;s left</p>
        <p className="font-display text-xl md:text-2xl font-bold text-emerald-900 mt-1">What actually lands in your account</p>
        <p className="mt-2 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-emerald-900 leading-snug">
          Then take off your own costs (the product, plus prep, packaging and shipping to Amazon) to find your real profit.
        </p>
      </div>

      <p className="mt-4 text-center text-[0.8125rem] text-ink-muted">{FEES_CHECKED_NOTE}</p>
    </div>
  );
}
