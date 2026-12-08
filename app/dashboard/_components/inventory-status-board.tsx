import { DISPOSAL_FROM, RETURN_TO_SELLER_FROM } from "../_lib/fba-facts";

const pence = (n: number) => `${Math.round(n * 100)}p`;

const STATUSES = [
  {
    id: "inbound",
    icon: "🚚",
    title: "Inbound",
    short: "On its way",
    detail:
      "Units on their way to Amazon, or being checked in and received at the fulfilment centre. They can't be bought yet.",
    accent: "amber",
  },
  {
    id: "available",
    icon: "✅",
    title: "Available",
    short: "Live and selling",
    detail: "Ready for customers to buy with Prime delivery. This is the status that earns you money.",
    accent: "emerald",
  },
  {
    id: "reserved",
    icon: "🔒",
    title: "Reserved",
    short: "Temporarily held",
    detail:
      "Held for a customer order, being moved between Amazon sites, or being checked by Amazon (for example re-measured). Usually nothing for you to do.",
    accent: "blue",
  },
  {
    id: "unfulfillable",
    icon: "🛑",
    title: "Unfulfillable",
    short: "Needs a decision",
    detail: `Damaged or returned units that can't be sold. Decide quickly whether to have them sent back to you (from ${pence(
      RETURN_TO_SELLER_FROM,
    )} a unit) or disposed of (from ${pence(DISPOSAL_FROM)} a unit). Module 2 shows you how to set this up so it happens automatically.`,
    accent: "rose",
  },
] as const;

const COLORS = {
  amber: { border: "border-amber-300", bg: "bg-amber-50", chip: "bg-amber-100 text-amber-900", iconBg: "bg-amber-100" },
  emerald: { border: "border-emerald-300", bg: "bg-emerald-50", chip: "bg-emerald-100 text-emerald-800", iconBg: "bg-emerald-100" },
  blue: { border: "border-blue-300", bg: "bg-blue-50", chip: "bg-blue-100 text-blue-800", iconBg: "bg-blue-100" },
  rose: { border: "border-rose-300", bg: "bg-rose-50", chip: "bg-rose-100 text-rose-800", iconBg: "bg-rose-100" },
} as const;

export function InventoryStatusBoard() {
  return (
    <div className="my-8">
      <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-3">
        The four stock statuses in Seller Central
      </p>
      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STATUSES.map((s) => {
          const c = COLORS[s.accent];
          return (
            <li key={s.id} className={`rounded-2xl border-2 ${c.border} ${c.bg} p-5`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span aria-hidden className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${c.iconBg} text-2xl`}>
                  {s.icon}
                </span>
                <span
                  className={`inline-flex min-h-6 px-2.5 items-center rounded-full ${c.chip} font-mono text-[0.75rem] font-bold tracking-[0.1em] uppercase`}
                >
                  {s.short}
                </span>
              </div>
              <h4 className="font-display text-lg font-bold text-ink mb-2">{s.title}</h4>
              <p className="text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">{s.detail}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
