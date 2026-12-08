const comparisons = [
  {
    category: "Trust",
    prime: "Amazon-backed delivery and returns",
    nonPrime: "Unknown seller, more hesitation",
  },
  {
    category: "The Prime filter",
    prime: "Shown to shoppers using the Prime filter",
    nonPrime: "Hidden when the Prime filter is on",
  },
  {
    category: "Delivery speed",
    prime: "Usually One-Day for Prime members",
    nonPrime: "Set by the seller, often slower",
  },
  {
    category: "Price flexibility",
    prime: "Can often hold a slightly higher price",
    nonPrime: "Often has to compete on price",
  },
  {
    category: "Customer support",
    prime: "Amazon handles delivery questions and returns",
    nonPrime: "The seller handles everything",
  },
];

const PRIME_HEADER = "Prime (FBA)";
const NON_PRIME_HEADER = "Non-Prime (FBM)";

export function PrimeComparison() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-surface overflow-hidden">
      {/* Wider screens: a real table, so screen readers know which column each cell belongs to. */}
      <table className="hidden sm:table w-full border-collapse text-left">
        <caption className="sr-only">Prime (FBA) compared with non-Prime (FBM) offers</caption>
        <thead className="bg-slate-50 border-b-2 border-line">
          <tr>
            <th scope="col" className="px-4 py-3 font-mono text-[0.75rem] tracking-[0.12em] uppercase text-ink-subtle font-semibold">
              Benefit
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-[0.75rem] tracking-[0.12em] uppercase text-emerald-800 font-semibold border-l border-line">
              <span aria-hidden>⭐ </span>
              {PRIME_HEADER}
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-[0.75rem] tracking-[0.12em] uppercase text-rose-800 font-semibold border-l border-line">
              <span aria-hidden>📦 </span>
              {NON_PRIME_HEADER}
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisons.map((row, i) => (
            <tr key={row.category} className={`${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"} ${i < comparisons.length - 1 ? "border-b border-line" : ""}`}>
              <th scope="row" className="px-4 py-4 font-semibold text-ink text-[0.875rem] align-top">
                {row.category}
              </th>
              <td className="px-4 py-4 border-l border-line align-top text-[length:calc(0.875rem*var(--lesson-scale,1))] text-emerald-900 leading-snug">
                <span aria-hidden className="mr-1.5">
                  ✅
                </span>
                {row.prime}
              </td>
              <td className="px-4 py-4 border-l border-line align-top text-[length:calc(0.875rem*var(--lesson-scale,1))] text-rose-900 leading-snug">
                <span aria-hidden className="mr-1.5">
                  ❌
                </span>
                {row.nonPrime}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: one card per benefit, so nothing wraps word by word. */}
      <ul role="list" className="sm:hidden divide-y divide-line">
        {comparisons.map((row) => (
          <li key={row.category} className="px-4 py-4">
            <p className="font-semibold text-ink text-[0.9375rem]">{row.category}</p>
            <p className="mt-2 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-emerald-900 leading-snug">
              <span className="font-semibold">{PRIME_HEADER}: </span>
              {row.prime}
            </p>
            <p className="mt-1.5 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-rose-900 leading-snug">
              <span className="font-semibold">{NON_PRIME_HEADER}: </span>
              {row.nonPrime}
            </p>
          </li>
        ))}
      </ul>

      <div className="px-5 py-4 bg-gradient-to-r from-blue-50 to-blue-50/40 border-t-2 border-blue-200">
        <div className="flex items-start gap-3">
          <span aria-hidden className="text-2xl flex-shrink-0 leading-none">
            🚀
          </span>
          <div>
            <h4 className="font-semibold text-ink mb-1 text-[0.95rem]">Why We Only Use Prime (FBA)</h4>
            <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
              As a new seller with no history, the Prime badge levels the field. It puts your listing on the same
              delivery terms as established sellers, keeps you visible to shoppers using the Prime filter, and gives
              you room to hold a healthy price.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
