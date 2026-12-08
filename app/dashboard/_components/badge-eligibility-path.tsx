const PATHS = [
  {
    id: "fba",
    icon: "🚚",
    title: "Fulfilment by Amazon (FBA)",
    subtitle: "The practical path",
    recommended: true,
    color: "emerald",
    steps: [
      "Send a box of stock to an Amazon fulfilment centre.",
      "Amazon receives the units and adds them to your available stock.",
      "Once your units are received and available, your offer normally shows the Prime badge.",
    ],
    summary:
      "No application and no delivery targets to hit, but you must follow Amazon's prep and labelling rules. This is the route the Elite FBA System uses.",
  },
  {
    id: "sfp",
    icon: "🏠",
    title: "Seller Fulfilled Prime (SFP)",
    subtitle: "The hard path",
    recommended: false,
    color: "amber",
    steps: [
      "Apply and pass a trial with same-day dispatch.",
      "Ship over 99% of orders on time from your own home or unit, using Amazon's approved carriers.",
      "Keep cancellations under 0.5% and keep hitting the targets, or lose the badge.",
    ],
    summary:
      "Possible, but it turns you into the warehouse, the packer and the delivery planner, every single day.",
  },
] as const;

const COLORS = {
  emerald: {
    border: "border-emerald-300",
    bg: "bg-emerald-50",
    chip: "bg-emerald-200 text-emerald-900",
    subtitleColor: "text-emerald-800",
  },
  amber: {
    border: "border-amber-300",
    bg: "bg-amber-50",
    chip: "bg-amber-200 text-amber-900",
    subtitleColor: "text-amber-800",
  },
} as const;

export function BadgeEligibilityPath() {
  return (
    <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-3">
      {PATHS.map((path) => {
        const c = COLORS[path.color];
        return (
          <section key={path.id} aria-label={path.title} className={`relative rounded-2xl border-2 ${c.border} ${c.bg} p-5`}>
            {path.recommended && (
              <span className="absolute -top-2.5 right-4 inline-flex min-h-6 px-2.5 items-center rounded-full bg-emerald-700 text-white font-mono text-[0.75rem] font-bold tracking-[0.1em] uppercase shadow-sm">
                <span aria-hidden>✓&nbsp;</span>Recommended
              </span>
            )}
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden className="text-3xl">
                {path.icon}
              </span>
              <div>
                <p className={`font-mono text-[0.75rem] tracking-[0.12em] uppercase ${c.subtitleColor}`}>{path.subtitle}</p>
                <h4 className="font-display text-[1.05rem] font-bold text-ink mt-0.5 leading-tight">{path.title}</h4>
              </div>
            </div>
            <ol className="space-y-2.5 mb-4">
              {path.steps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-[length:calc(0.875rem*var(--lesson-scale,1))] text-ink leading-snug"
                >
                  <span
                    aria-hidden
                    className={`flex-shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full ${c.chip} font-mono text-[0.75rem] font-bold`}
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-[length:calc(0.8125rem*var(--lesson-scale,1))] text-ink-muted italic leading-relaxed border-t border-line pt-3">
              {path.summary}
            </p>
          </section>
        );
      })}
    </div>
  );
}
