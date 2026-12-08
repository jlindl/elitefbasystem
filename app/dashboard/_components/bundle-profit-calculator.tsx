"use client";

import { useId, useMemo, useState } from "react";
import {
  FEES_CHECKED_NOTE,
  INDIVIDUAL_PLAN_PER_ITEM,
  PEAK_PERIOD,
  PROFESSIONAL_PLAN_PER_MONTH,
  REFERRAL_CATEGORIES,
  gbp,
  gbpWhole,
  type ReferralCategory,
} from "../_lib/fba-facts";
import { TARGETS, calculateBundle, type BundleInputs, type SellingPlan, type Tip } from "../_lib/bundle-profit";

/** Text the member has typed, kept as text so a half-typed number ("2.") isn't rewritten under them. */
type Form = {
  price: string;
  category: ReferralCategory;
  length: string;
  width: string;
  height: string;
  grams: string;
  productCost: string;
  prep: string;
  ads: string;
  monthlySales: string;
  batch: string;
  plan: SellingPlan;
  peak: boolean;
  vatRegistered: boolean;
};

const START: Form = {
  price: "24.99",
  category: "toolsHomeImprovement",
  length: "22",
  width: "14",
  height: "3.5",
  grams: "450",
  productCost: "8.00",
  prep: "0.50",
  ads: "0",
  monthlySales: "60",
  batch: "12",
  plan: "professional",
  peak: false,
  vatRegistered: false,
};

/** The made-up bundles from Module 1, so members can see how the lessons' numbers come out. */
const EXAMPLES: { label: string; note: string; form: Partial<Form> }[] = [
  {
    label: "Flat multipack",
    note: "Module 1 Lesson 4, bundle A",
    form: { price: "9.99", category: "toysGames", length: "20", width: "15", height: "2", grams: "290", productCost: "3.00", prep: "0.50" },
  },
  {
    label: "Bulky parcel",
    note: "Module 1 Lesson 4, bundle B",
    form: { price: "24.99", category: "homeProducts", length: "42", width: "30", height: "25", grams: "2400", productCost: "11.00", prep: "1.50" },
  },
  {
    label: "Compact kit",
    note: "Module 1 Lesson 4, bundle C",
    form: { price: "24.99", category: "toolsHomeImprovement", length: "22", width: "14", height: "3.5", grams: "450", productCost: "8.00", prep: "0.50" },
  },
  {
    label: "Car-cleaning set",
    note: "Module 1 Lesson 6",
    form: { price: "15.99", category: "automotive", length: "25", width: "18", height: "10", grams: "900", productCost: "4.50", prep: "0.50" },
  },
];

const num = (s: string) => {
  const n = Number(s.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const kg = (g: number) => (g >= 1000 ? `${(g / 1000).toFixed(2)} kg` : `${Math.round(g)} g`);

export function BundleProfitCalculator() {
  const [form, setForm] = useState<Form>(START);
  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const inputs: BundleInputs = useMemo(
    () => ({
      price: num(form.price),
      category: form.category,
      length: num(form.length),
      width: num(form.width),
      height: num(form.height),
      grams: num(form.grams),
      productCost: num(form.productCost),
      prep: num(form.prep),
      ads: num(form.ads),
      monthlySales: Math.round(num(form.monthlySales)),
      batch: Math.max(1, Math.round(num(form.batch))),
      plan: form.plan,
      peak: form.peak,
      vatRegistered: form.vatRegistered,
    }),
    [form],
  );
  const r = useMemo(() => calculateBundle(inputs), [inputs]);
  const exVat = form.vatRegistered ? " (excluding VAT)" : " (including any VAT)";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
      {/* ---------------- Inputs ---------------- */}
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Your bundle">
        <Panel title="Start from an example" hint="Made-up bundles from Module 1. Pick one, then change the numbers to yours. Results can be a few pence lower than in the lesson, because this adds storage.">
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                title={ex.note}
                onClick={() => setForm((f) => ({ ...f, ...ex.form, plan: "none", peak: false, vatRegistered: false, ads: "0" }))}
                className="min-h-11 rounded-full border border-line bg-surface px-4 text-[0.9375rem] font-medium text-ink hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
              >
                {ex.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setForm(START)}
              className="min-h-11 rounded-full px-4 text-[0.9375rem] font-medium text-ink-muted underline decoration-ink/25 underline-offset-4 hover:text-ink"
            >
              Reset
            </button>
          </div>
        </Panel>

        <Panel title="1. Price and category">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Selling price" prefix="£" value={form.price} onChange={(v) => set("price", v)} hint="What the customer pays, including VAT." />
            <Select
              label="Amazon category"
              value={form.category}
              onChange={(v) => set("category", v as ReferralCategory)}
              options={(Object.keys(REFERRAL_CATEGORIES) as ReferralCategory[]).map((k) => ({ value: k, label: REFERRAL_CATEGORIES[k].name }))}
              hint={`Referral fee: ${REFERRAL_CATEGORIES[form.category].rule}.`}
            />
          </div>
        </Panel>

        <Panel title="2. The finished bundle" hint="Measure it bagged and ready to send, loose plastic included. Any order: we sort the sides for you.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Field label="Length" suffix="cm" value={form.length} onChange={(v) => set("length", v)} />
            <Field label="Width" suffix="cm" value={form.width} onChange={(v) => set("width", v)} />
            <Field label="Height" suffix="cm" value={form.height} onChange={(v) => set("height", v)} />
            <Field label="Weight" suffix="g" value={form.grams} onChange={(v) => set("grams", v)} />
          </div>
        </Panel>

        <Panel title="3. Your costs for one bundle">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Product cost" prefix="£" value={form.productCost} onChange={(v) => set("productCost", v)} hint={`All the items in one bundle${exVat}.`} />
            <Field label="Prep and shipping in" prefix="£" value={form.prep} onChange={(v) => set("prep", v)} hint="Bags, labels, boxes and the delivery to Amazon." />
            <Field label="Advertising" prefix="£" value={form.ads} onChange={(v) => set("ads", v)} hint="Per sale. Leave at 0 if you don't advertise." />
          </div>
        </Panel>

        <Panel title="4. Sales and your account">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Sales you expect a month" value={form.monthlySales} onChange={(v) => set("monthlySales", v)} hint="Be conservative. Our target is 60 or more." />
            <Field label="Bundles you'd send in" value={form.batch} onChange={(v) => set("batch", v)} hint="A first test batch is 10 to 12." />
            <Select
              label="Selling plan"
              value={form.plan}
              onChange={(v) => set("plan", v as SellingPlan)}
              options={[
                { value: "professional", label: `Professional (£${PROFESSIONAL_PLAN_PER_MONTH} a month)` },
                { value: "individual", label: `Individual (${Math.round(INDIVIDUAL_PLAN_PER_ITEM * 100)}p a sale)` },
                { value: "none", label: "Leave the plan out" },
              ]}
              hint="Professional is shared across this bundle's monthly sales. Leave it out if other bundles already cover it."
            />
            <Select
              label="Time of year"
              value={form.peak ? "peak" : "normal"}
              onChange={(v) => set("peak", v === "peak")}
              options={[
                { value: "normal", label: "January to September" },
                { value: "peak", label: "October to December (peak)" },
              ]}
              hint={`Peak adds the festive fee and higher storage. The festive fee runs ${PEAK_PERIOD.from} to ${PEAK_PERIOD.to}.`}
            />
          </div>
          <label className="mt-4 flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border border-line bg-surface-alt p-4">
            <input type="checkbox" checked={form.vatRegistered} onChange={(e) => set("vatRegistered", e.target.checked)} className="mt-1 h-5 w-5 accent-orange-700" />
            <span>
              <span className="block text-[0.9375rem] font-semibold text-ink">I&rsquo;m VAT-registered</span>
              <span className="mt-0.5 block text-[0.875rem] leading-relaxed text-ink-muted">
                Most new sellers aren&rsquo;t. If you are: one-sixth of the price goes to HMRC, you reclaim the VAT on Amazon&rsquo;s fees, and you enter
                your costs without VAT. Assumes a standard-rated (20%) product.
              </span>
            </span>
          </label>
        </Panel>
      </form>

      {/* ---------------- Results ---------------- */}
      <div className="space-y-5 lg:sticky lg:top-6" aria-live="polite" aria-atomic="false">
        {!r.ok ? (
          <div className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-6">
            <p className="font-display text-[1.25rem] font-semibold text-amber-950">We can&rsquo;t work this one out yet</p>
            <p className="mt-2 text-[1rem] leading-relaxed text-amber-950">{r.reason}</p>
          </div>
        ) : (
          <>
            <section
              aria-label="Result"
              className={`rounded-3xl border-2 p-6 ${
                r.profit < 0 ? "border-rose-300 bg-rose-50" : r.checks.net && r.checks.margin ? "border-emerald-300 bg-emerald-50" : "border-amber-300 bg-amber-50"
              }`}
            >
              <p className="text-[0.9375rem] font-semibold text-ink-muted">Profit on one sale</p>
              <p className={`mt-1 font-display text-[3.25rem] font-semibold leading-none tracking-[-0.04em] tabular-nums ${r.profit < 0 ? "text-rose-800" : "text-ink"}`}>
                {gbp(r.profit)}
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-3">
                <Stat label="Margin" value={pct(r.margin)} />
                <Stat label="Return on stock" value={pct(r.roi)} />
                <Stat label="Profit a month" value={gbpWhole(r.monthlyProfit)} />
              </dl>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-muted">
                {inputs.monthlySales} sales a month at {gbp(inputs.price)}. An estimate from the numbers you entered, not a forecast or a promise of earnings.
              </p>
            </section>

            <section aria-labelledby="floor-h" className="rounded-3xl border border-line bg-surface p-6">
              <h2 id="floor-h" className="font-display text-[1.25rem] font-semibold text-ink">
                The floor: {Object.values(r.checks).filter(Boolean).length} of 4 targets met
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <Check ok={r.checks.net} label={`${gbp(TARGETS.net)} or more profit`} value={gbp(r.profit)} />
                <Check ok={r.checks.margin} label={`${TARGETS.margin * 100}% or more margin`} value={pct(r.margin)} />
                <Check ok={r.checks.sales} label={`${TARGETS.monthlySales} or more sales a month`} value={String(inputs.monthlySales)} />
                <Check
                  ok={r.checks.days}
                  label={`Under ${TARGETS.daysToSell} days to sell the batch`}
                  value={Number.isFinite(r.daysToSell) ? `${Math.ceil(r.daysToSell)} days` : "No sales"}
                />
              </ul>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-muted">
                A bundle has to clear all four at once before we buy stock. The floor is the minimum, not the goal: aim well above it.
              </p>
            </section>

            <section aria-labelledby="where-h" className="rounded-3xl border border-line bg-surface p-6">
              <h2 id="where-h" className="font-display text-[1.25rem] font-semibold text-ink">
                Where the {gbp(inputs.price)} goes
              </h2>
              <table className="mt-3 w-full text-[0.9375rem]">
                <tbody>
                  {r.outputVat > 0 && <Row label="VAT in the price, to HMRC" value={-r.outputVat} />}
                  <Row label="Product cost" value={-inputs.productCost} />
                  <Row label={`Referral fee (${Math.round(r.referralRate * 100)}%, ${REFERRAL_CATEGORIES[inputs.category].name})`} value={-r.fees.referral} />
                  <Row
                    label={`FBA fulfilment fee (${r.tier.name}${r.lowPrice ? ", Low-Price rate" : ""}${inputs.peak ? ", peak" : ""})`}
                    value={-r.fees.fulfilment}
                  />
                  <Row label="Surcharges (2% fuel and logistics, 2% digital services)" value={-r.fees.surcharges} />
                  {!inputs.vatRegistered && <Row label="VAT on Amazon's fees (20%)" value={-r.vatOnFees} />}
                  {r.planShare > 0 && (
                    <Row label={inputs.plan === "professional" ? `Selling plan, shared over ${Math.max(1, inputs.monthlySales)} sales` : "Individual plan, per sale"} value={-r.planShare} />
                  )}
                  <Row label="Prep, packaging and shipping to Amazon" value={-inputs.prep} />
                  <Row label={`Storage (about ${gbp(r.storagePerMonth)} a month per bundle)`} value={-r.storage} />
                  {inputs.ads > 0 && <Row label="Advertising" value={-inputs.ads} />}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-ink">
                    <th scope="row" className="py-3 text-left font-semibold text-ink">
                      Profit on one sale
                    </th>
                    <td className={`py-3 text-right font-display text-[1.25rem] font-semibold tabular-nums ${r.profit < 0 ? "text-rose-800" : "text-ink"}`}>{gbp(r.profit)}</td>
                  </tr>
                </tfoot>
              </table>
              <dl className="mt-4 grid gap-3 rounded-2xl bg-surface-alt p-4 text-[0.875rem] sm:grid-cols-3">
                <Fact label="Size tier" value={r.tier.name} sub={`Up to ${r.tier.maxCm.join(" × ")} cm, ${kg(r.tier.maxGrams)}`} />
                <Fact label="Your bundle" value={`${r.sides.join(" × ")} cm`} sub={`${kg(inputs.grams)} on the scales`} />
                <Fact label="Amazon bills on" value={kg(r.billedGrams)} sub={r.billedOnDimensional ? "Dimensional weight" : "Real weight"} />
              </dl>
            </section>

            {r.tips.length > 0 && (
              <section aria-labelledby="tips-h" className="rounded-3xl border border-line bg-surface p-6">
                <h2 id="tips-h" className="font-display text-[1.25rem] font-semibold text-ink">
                  What we&rsquo;d look at
                </h2>
                <ul className="mt-4 space-y-3">
                  {r.tips.map((t) => (
                    <TipCard key={t.title} tip={t} />
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
          {FEES_CHECKED_NOTE}{" "}
          Covers UK standard-size bundles in the course&rsquo;s categories. Not included: returns, oversize items, the aged inventory and
          storage utilisation surcharges, and tax on your profit. Amazon changes its fees, so confirm with Amazon&rsquo;s own Revenue Calculator before you buy
          stock. General information, not financial or tax advice.
        </p>
      </div>
    </div>
  );
}

/* ---------------- Small pieces ---------------- */

function Panel({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-line bg-surface p-5 md:p-6">
      <legend className="float-left mb-1 w-full font-display text-[1.125rem] font-semibold text-ink">{title}</legend>
      {hint && <p className="clear-both mb-4 text-[0.875rem] leading-relaxed text-ink-muted">{hint}</p>}
      <div className="clear-both pt-2">{children}</div>
    </fieldset>
  );
}

function Field({
  label, value, onChange, prefix, suffix, hint,
}: { label: string; value: string; onChange: (v: string) => void; prefix?: string; suffix?: string; hint?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-medium text-ink">
        {label}
      </label>
      <div className="mt-1.5 flex min-h-12 items-center rounded-xl border border-line bg-white focus-within:border-orange-700 focus-within:ring-2 focus-within:ring-orange-700/20">
        {prefix && <span aria-hidden className="pl-3 text-[1rem] text-ink-muted">{prefix}</span>}
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.,]/g, ""))}
          aria-describedby={hint ? `${id}-h` : undefined}
          className="w-full min-w-0 bg-transparent px-3 py-2.5 text-[1.0625rem] font-medium tabular-nums text-ink outline-none"
        />
        {suffix && <span aria-hidden className="pr-3 text-[0.9375rem] text-ink-muted">{suffix}</span>}
      </div>
      {hint && (
        <p id={`${id}-h`} className="mt-1.5 text-[0.8125rem] leading-snug text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

function Select({
  label, value, onChange, options, hint,
}: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; hint?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-medium text-ink">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? `${id}-h` : undefined}
        className="mt-1.5 min-h-12 w-full rounded-xl border border-line bg-white px-3 text-[1rem] font-medium text-ink outline-none focus:border-orange-700 focus:ring-2 focus:ring-orange-700/20"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && (
        <p id={`${id}-h`} className="mt-1.5 text-[0.8125rem] leading-snug text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/70 p-3">
      <dt className="text-[0.8125rem] font-medium text-ink-muted">{label}</dt>
      <dd className="mt-1 font-display text-[1.25rem] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">{value}</dd>
    </div>
  );
}

function Fact({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <dt className="text-[0.8125rem] font-medium text-ink-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
      <dd className="text-[0.8125rem] text-ink-muted">{sub}</dd>
    </div>
  );
}

function Check({ ok, label, value }: { ok: boolean; label: string; value: string }) {
  return (
    <li className={`flex items-center gap-3 rounded-2xl border p-3 ${ok ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
      <span aria-hidden className={`inline-flex h-7 w-7 flex-none items-center justify-center rounded-full text-[0.875rem] font-bold text-white ${ok ? "bg-emerald-700" : "bg-rose-700"}`}>
        {ok ? "✓" : "✕"}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.875rem] leading-snug text-ink">
          <span className="sr-only">{ok ? "Met: " : "Not met: "}</span>
          {label}
        </span>
        <span className={`block text-[0.9375rem] font-semibold tabular-nums ${ok ? "text-emerald-900" : "text-rose-900"}`}>{value}</span>
      </span>
    </li>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <tr className="border-t border-line first:border-t-0">
      <th scope="row" className="py-2.5 pr-4 text-left font-normal leading-snug text-ink">
        {label}
      </th>
      <td className="py-2.5 text-right font-medium tabular-nums text-ink">{value === 0 ? "£0.00" : gbp(value)}</td>
    </tr>
  );
}

const TIP_STYLE: Record<Tip["tone"], { box: string; icon: string; word: string }> = {
  good: { box: "border-emerald-200 bg-emerald-50", icon: "💡", word: "Idea" },
  warn: { box: "border-amber-300 bg-amber-50", icon: "⚠️", word: "Watch out" },
  info: { box: "border-line bg-surface-alt", icon: "📏", word: "Worth knowing" },
};

function TipCard({ tip }: { tip: Tip }) {
  const s = TIP_STYLE[tip.tone];
  return (
    <li className={`rounded-2xl border p-4 ${s.box}`}>
      <p className="text-[0.9375rem] font-semibold text-ink">
        <span aria-hidden>{s.icon} </span>
        <span className="sr-only">{s.word}: </span>
        {tip.title}
      </p>
      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink">{tip.body}</p>
    </li>
  );
}
