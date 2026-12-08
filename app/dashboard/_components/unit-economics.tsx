import { FEES_CHECKED_NOTE, fbaFee, feeStack, gbp, referralFee, round2, type FeeStack } from "../_lib/fba-facts";

// Worked example, not live data: Automotive category (15% referral fee), Professional plan,
// seller not VAT-registered, non-peak fees. Made-up numbers, not earnings.
type SideInput = {
  name: string;
  example: string;
  competition: string;
  tierNote: string;
  sale: number;
  cogs: number;
  prep: number;
  fulfilment: number;
  tone: "rose" | "emerald";
};

const SINGLE_INPUT: SideInput = {
  name: "Single Branded Item",
  example: "A single car sponge on a crowded listing",
  competition: "35+ sellers",
  tierNote: "Small parcel under 150 g; at £5.99 it gets the Low-Price FBA rate",
  sale: 5.99,
  cogs: 1.5,
  prep: 0.2,
  fulfilment: fbaFee("small-parcel", 150, { lowPrice: true }),
  tone: "rose",
};

const BUNDLE_INPUT: SideInput = {
  name: "Your Bundle",
  example: "A car-cleaning set built around the sponge",
  competition: "None at launch",
  tierNote: "Small parcel over 400 g, so standard FBA rates apply",
  sale: 15.99,
  cogs: 4.5,
  prep: 0.5,
  fulfilment: fbaFee("small-parcel", 900),
  tone: "emerald",
};

type Side = SideInput & { fees: FeeStack; profit: number; margin: number; feeShare: number };

function build(s: SideInput): Side {
  const fees = feeStack(referralFee("automotive", s.sale), s.fulfilment);
  const profit = round2(s.sale - s.cogs - fees.amazonFees - fees.vatOnFees - s.prep);
  return { ...s, fees, profit, margin: (profit / s.sale) * 100, feeShare: (fees.amazonFees / s.sale) * 100 };
}

const SINGLE = build(SINGLE_INPUT);
const BUNDLE = build(BUNDLE_INPUT);

const TONES = {
  rose: {
    border: "border-rose-300",
    softBg: "bg-rose-50",
    rowBorder: "border-rose-100",
    text: "text-rose-900",
    sub: "text-rose-800",
    chip: "bg-rose-100 text-rose-900",
  },
  emerald: {
    border: "border-emerald-300",
    softBg: "bg-emerald-50",
    rowBorder: "border-emerald-100",
    text: "text-emerald-900",
    sub: "text-emerald-800",
    chip: "bg-emerald-100 text-emerald-900",
  },
} as const;

/** A loss shows as "a 15p loss", a profit as "£4.26". */
function profitWords(n: number) {
  return n < 0 ? `a ${Math.round(Math.abs(n) * 100)}p loss` : gbp(n);
}

function SideCard({ data }: { data: Side }) {
  const t = TONES[data.tone];
  const rows: { icon: string; label: string; value: string }[] = [
    { icon: "🏷️", label: "Amazon selling price", value: gbp(data.sale) },
    { icon: "🏭", label: "Product cost", value: `-${gbp(data.cogs)}` },
    { icon: "📊", label: "Referral fee (15%)", value: `-${gbp(data.fees.referral)}` },
    { icon: "📦", label: "FBA fee", value: `-${gbp(data.fees.fulfilment)}` },
    { icon: "⛽", label: "Surcharges (fuel, digital services)", value: `-${gbp(data.fees.surcharges)}` },
    { icon: "🧾", label: "VAT on Amazon's fees (if you're not VAT-registered)", value: `-${gbp(data.fees.vatOnFees)}` },
    { icon: "🚚", label: "Prep, packaging and shipping to Amazon", value: `-${gbp(data.prep)}` },
  ];
  return (
    <section aria-label={data.name} className={`rounded-2xl border-2 ${t.border} ${t.softBg} p-5 md:p-6`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h3 className={`font-display text-lg md:text-xl font-bold ${t.text} leading-tight`}>{data.name}</h3>
          <p className={`text-[0.8125rem] ${t.sub} mt-0.5 italic`}>{data.example}</p>
        </div>
        <span className={`flex-shrink-0 inline-flex items-baseline gap-1 rounded-full px-2 py-1 font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold ${t.chip}`}>
          {data.margin.toFixed(1)}% margin
        </span>
      </div>

      <p className={`mb-3 text-[0.8125rem] ${t.sub}`}>
        <span className="font-semibold">Competition: </span>
        {data.competition}
      </p>

      <dl className="space-y-2">
        {rows.map((m) => (
          <div key={m.label} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white border ${t.rowBorder}`}>
            <span aria-hidden className="text-lg flex-shrink-0 leading-none">
              {m.icon}
            </span>
            <dt className={`flex-1 text-[length:calc(0.8125rem*var(--lesson-scale,1))] ${t.sub}`}>{m.label}</dt>
            <dd className={`font-display font-bold whitespace-nowrap ${t.text}`}>{m.value}</dd>
          </div>
        ))}
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white border-2 ${t.border}`}>
          <span aria-hidden className="text-lg flex-shrink-0 leading-none">
            ✅
          </span>
          <dt className={`flex-1 font-semibold text-[length:calc(0.875rem*var(--lesson-scale,1))] ${t.text}`}>Net profit per unit</dt>
          <dd className={`font-display text-lg font-bold whitespace-nowrap ${t.text}`}>{gbp(data.profit)}</dd>
        </div>
      </dl>
      <p className={`mt-3 text-[0.8125rem] ${t.sub} leading-snug`}>{data.tierNote}.</p>
    </section>
  );
}

function ProportionalBar({ side }: { side: Side }) {
  const amazon = round2(side.fees.amazonFees + side.fees.vatOnFees);
  const profit = Math.max(0, side.profit);
  const total = side.cogs + amazon + side.prep + profit;
  const pct = (n: number) => (n / total) * 100;
  const t = TONES[side.tone];
  const segments = [
    { key: "cost", label: "Product", value: side.cogs, cls: "bg-rose-700" },
    { key: "fees", label: "Amazon fees and VAT", value: amazon, cls: "bg-amber-700" },
    { key: "prep", label: "Prep", value: side.prep, cls: "bg-slate-700" },
    { key: "profit", label: "Profit", value: profit, cls: "bg-emerald-700" },
  ].filter((s) => s.value > 0);
  const summary = `${side.name}, ${gbp(side.sale)} sale: product ${gbp(side.cogs)}, Amazon fees and VAT ${gbp(amazon)}, prep ${gbp(
    side.prep,
  )}, ${side.profit < 0 ? `loss ${gbp(Math.abs(side.profit))}` : `profit ${gbp(side.profit)}`}.`;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <p className={`font-display font-bold ${t.text}`}>
          {side.name} <span className="font-normal text-ink-muted">·</span>{" "}
          <span className="font-mono text-[0.8125rem] text-ink-muted">{gbp(side.sale)} sale</span>
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-ink-muted">
          {side.profit < 0 ? `Loss ${gbp(Math.abs(side.profit))}` : `Net ${gbp(side.profit)}`}
        </p>
      </div>
      <div aria-hidden className="flex h-8 rounded-lg overflow-hidden border border-line bg-line">
        {segments.map((s) => (
          <div
            key={s.key}
            className={`flex items-center justify-center ${s.cls} text-white text-[0.75rem] font-bold`}
            style={{ width: `${pct(s.value)}%` }}
          >
            {pct(s.value) > 16 ? gbp(s.value) : ""}
          </div>
        ))}
      </div>
      <p className="sr-only">{summary}</p>
      <p aria-hidden className="mt-1.5 text-[0.8125rem] text-ink-muted leading-snug">
        {segments.map((s) => `${s.label} ${gbp(s.value)}`).join(", ")}
        {side.profit < 0 ? `, loss ${gbp(Math.abs(side.profit))}` : ""}
      </p>
    </div>
  );
}

export function UnitEconomics() {
  const profitDifference = round2(BUNDLE.profit - SINGLE.profit);
  const priceIncrease = (((BUNDLE.sale - SINGLE.sale) / SINGLE.sale) * 100).toFixed(0);
  const feesIncrease = (((BUNDLE.fees.amazonFees - SINGLE.fees.amazonFees) / SINGLE.fees.amazonFees) * 100).toFixed(0);

  return (
    <div className="my-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SideCard data={SINGLE} />
        <SideCard data={BUNDLE} />
      </div>

      <div className="rounded-2xl border-2 border-line bg-surface p-5 md:p-6">
        <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle mb-1">
          Where every pound of each sale goes
        </p>
        <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted mb-5">
          Each bar shows how the costs and the profit split up. On the single item, the costs add up to more than the
          price, so there&rsquo;s no profit band at all.
        </p>
        <div className="space-y-5">
          <ProportionalBar side={SINGLE} />
          <ProportionalBar side={BUNDLE} />
        </div>
        <ul aria-hidden className="flex flex-wrap gap-x-5 gap-y-2 pt-4 mt-5 border-t border-line">
          {[
            { label: "Product cost", cls: "bg-rose-700" },
            { label: "Amazon fees and VAT", cls: "bg-amber-700" },
            { label: "Prep", cls: "bg-slate-700" },
            { label: "Net profit", cls: "bg-emerald-700" },
          ].map((l) => (
            <li key={l.label} className="flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.08em] uppercase text-ink-muted">
              <span className={`w-3 h-3 rounded ${l.cls}`} />
              <span>{l.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile tone="blue" label="Profit difference" value={gbp(profitDifference)} caption={`From ${profitWords(SINGLE.profit)} to ${profitWords(BUNDLE.profit)} a sale`} />
        <StatTile tone="purple" label="Price increase" value={`+${priceIncrease}%`} caption="A higher order value on every sale" />
        <StatTile
          tone="amber"
          label="Fee increase"
          value={`+${feesIncrease}%`}
          caption={`Fees take ${BUNDLE.feeShare.toFixed(0)}% of the bundle's price, against ${SINGLE.feeShare.toFixed(0)}% of the single item's`}
        />
        <StatTile tone="emerald" label="Competition" value="None at launch" caption="Others can join if they copy your bundle" />
      </ul>

      <p className="text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
        Worked example with made-up numbers, not earnings: Automotive category (15% referral fee), Professional plan,
        seller not VAT-registered, non-peak fees. Low-Price FBA rates only apply to items priced £20 or less that ship as
        an envelope or a small parcel up to 400 g. Your share of the selling plan and storage aren&rsquo;t in these cards:
        at 60 sales a month the Professional plan adds about 51p a unit, and the Bundle profit calculator in My tools
        counts both. {FEES_CHECKED_NOTE}
      </p>
    </div>
  );
}

const STAT_TONES = {
  blue: { border: "border-blue-200", bg: "bg-blue-50", text: "text-blue-900", sub: "text-blue-800" },
  purple: { border: "border-purple-200", bg: "bg-purple-50", text: "text-purple-900", sub: "text-purple-800" },
  amber: { border: "border-amber-200", bg: "bg-amber-50", text: "text-amber-900", sub: "text-amber-900" },
  emerald: { border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-900", sub: "text-emerald-800" },
} as const;

function StatTile({
  tone,
  label,
  value,
  caption,
}: {
  tone: keyof typeof STAT_TONES;
  label: string;
  value: string;
  caption: string;
}) {
  const t = STAT_TONES[tone];
  return (
    <li className={`rounded-2xl border-2 ${t.border} ${t.bg} p-4 text-center`}>
      <p className={`font-mono text-[0.75rem] tracking-[0.1em] uppercase ${t.sub}`}>{label}</p>
      <p className={`font-display text-xl md:text-2xl font-bold ${t.text} mt-1.5`}>{value}</p>
      <p className={`text-[0.8125rem] ${t.sub} mt-1 leading-snug`}>{caption}</p>
    </li>
  );
}
