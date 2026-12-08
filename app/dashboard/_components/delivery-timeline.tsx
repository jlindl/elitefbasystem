type Stage = {
  range: string;
  icon: string;
  title: string;
  what: string;
  /** What the member does at this stage (often: nothing yet). */
  youDo: string;
  status: "you" | "carrier" | "amazon" | "live";
};

const STAGES: Stage[] = [
  {
    range: "Day 0",
    icon: "🖨️",
    title: "Labels on, box handed over",
    what: "Your units are bagged, the box is packed and labelled, and the shipment shows Ready to ship. With UPS you can drop the box at a UPS Access Point (check its weight limit on the UPS locator first) or book a collection. Amazon's DPD option is collection only.",
    youDo: "Hand the box over and keep the drop-off receipt or collection confirmation.",
    status: "you",
  },
  {
    range: "Day 1 to 3",
    icon: "🚚",
    title: "In transit with the carrier",
    what: "The carrier takes the box to the fulfilment centre (Amazon warehouse) printed on its label, and the status shows Shipped or In transit. With a partnered carrier, tracking appears in Seller Central automatically. Most boxes arrive within 1 to 3 working days.",
    youDo: "Nothing: the tracking updates by itself.",
    status: "carrier",
  },
  {
    range: "Day 3 to 5",
    icon: "🏬",
    title: "Delivered, then checked in",
    what: "The status moves to Delivered when the carrier hands the box over, then to Checked-in when it is at the warehouse dock, waiting to be unloaded. This can take a few days.",
    youDo: "Nothing yet. Only open a case if nothing has changed 10 days after Delivered.",
    status: "amazon",
  },
  {
    range: "Day 5 to 10",
    icon: "📥",
    title: "Receiving: units scanned into stock",
    what: "Warehouse staff scan each bagged unit and shelve it. Units become available to buy as they are scanned, so your listing can go live before receiving finishes. Boxes can go to more than one fulfilment centre, and full receiving can take up to about 18 days, longer at peak.",
    youDo: "Check your listing: it can go live during this stage. Open a case only if Receiving runs past 18 days.",
    status: "amazon",
  },
  {
    range: "Day 7 to 12",
    icon: "✅",
    title: "Live on Amazon",
    what: "Once units are available, your listing shows your price and an Add to Basket button instead of 'Currently unavailable'. FBA stock can qualify for the Prime badge once it has been received, with no application.",
    youDo: "Check the listing shows your price, 'In stock' and the Prime badge.",
    status: "live",
  },
  {
    range: "When it closes",
    icon: "🧮",
    title: "Closed: Amazon has finished counting",
    what: "The shipment closes when Amazon has finished counting what arrived, or once it has been open for 45 to 75 days. Closed doesn't always mean every unit arrived.",
    youDo: "Compare the units you sent with the units received, and reconcile any gap straight away.",
    status: "you",
  },
];

const STATUS_META = {
  you: { color: "bg-blue-500", text: "text-blue-800", bg: "bg-blue-50", label: "You", srPrefix: "Who: " },
  carrier: { color: "bg-amber-500", text: "text-amber-800", bg: "bg-amber-50", label: "Carrier", srPrefix: "Who: " },
  amazon: { color: "bg-violet-500", text: "text-violet-800", bg: "bg-violet-50", label: "Amazon", srPrefix: "Who: " },
  // "Who: Live" would make no sense read aloud, so this pill is announced as a stage.
  live: { color: "bg-emerald-500", text: "text-emerald-800", bg: "bg-emerald-50", label: "Live", srPrefix: "Stage: " },
} as const;

export function DeliveryTimeline() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-cyan-50/30 p-5 md:p-6">
      <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-1">
        <span aria-hidden="true">🚚 </span>From Dispatch to Sellable
      </p>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        In a quiet (non-peak) week, it usually takes about 7 to 12 working days
        from handing the box over to your listing going live. Peak periods
        (October to December, and Prime Day week) are slower.
      </p>

      <div className="relative">
        <div className="absolute left-[19px] top-3 bottom-3 w-0.5 bg-line" aria-hidden="true" />
        <ol className="space-y-4 relative">
          {STAGES.map((s) => {
            const meta = STATUS_META[s.status];
            return (
              <li key={s.title} className="flex items-start gap-4">
                <div
                  className={`relative z-10 flex-shrink-0 h-10 w-10 rounded-full border-2 border-white ${meta.color} flex items-center justify-center text-base shadow-sm`}
                  aria-hidden="true"
                >
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0 rounded-2xl border-2 border-line bg-white p-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                    <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">{s.range}</p>
                    <span
                      className={`inline-flex min-h-5 px-2 items-center rounded-full font-mono text-[0.75rem] font-semibold tracking-[0.06em] uppercase ${meta.bg} ${meta.text}`}
                    >
                      <span className="sr-only">{meta.srPrefix}</span>
                      {meta.label}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-ink leading-tight">{s.title}</h4>
                  <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed mt-1.5">{s.what}</p>
                  <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink leading-relaxed mt-2">
                    <span className="font-semibold">What you do: </span>
                    {s.youDo}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
