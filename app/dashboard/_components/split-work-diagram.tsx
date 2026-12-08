const SIDES = [
  {
    id: "you",
    accent: "blue",
    icon: "💻",
    title: "Your Job",
    subtitle: "Mostly digital",
    items: [
      "Find profitable products from your phone or laptop",
      "Create the product listing on Amazon",
      "Bag and label each bundle, then pack them into a box",
      "Ship that box to Amazon",
      "Answer buyers' product questions within 24 hours",
    ],
  },
  {
    id: "amazon",
    accent: "amber",
    icon: "🏭",
    title: "Amazon's Job",
    subtitle: "The physical side",
    items: [
      "Store your stock on its warehouse shelves",
      "Pick the item the moment a customer orders",
      "Pack it into an Amazon box and deliver it to the buyer",
      "Handle delivery questions, returns and refunds",
    ],
  },
] as const;

const COLORS = {
  blue: {
    border: "border-blue-300",
    bg: "bg-blue-50",
    chip: "bg-blue-100 text-blue-800",
    tick: "text-blue-700",
  },
  amber: {
    border: "border-amber-300",
    bg: "bg-amber-50",
    chip: "bg-amber-100 text-amber-800",
    tick: "text-amber-800",
  },
} as const;

export function SplitWorkDiagram() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-blue-50/40 via-surface to-amber-50/40 p-5 md:p-6">
      <p className="text-center font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-4">
        A clean split of responsibilities
      </p>

      <div className="grid md:grid-cols-2 gap-3 md:gap-4">
        {SIDES.map((side) => {
          const c = COLORS[side.accent];
          return (
            <section
              key={side.id}
              aria-label={side.title}
              className={`rounded-xl border-2 p-5 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 ${c.border} ${c.bg}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span aria-hidden className="text-3xl">
                  {side.icon}
                </span>
                <span
                  className={`inline-flex min-h-6 px-2.5 items-center rounded-full font-mono text-[0.75rem] font-bold tracking-[0.1em] uppercase ${c.chip}`}
                >
                  {side.subtitle}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-ink mb-3">{side.title}</h3>
              <ul className="space-y-2">
                {side.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-snug"
                  >
                    <span aria-hidden className={`${c.tick} mt-0.5 font-bold flex-shrink-0`}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
