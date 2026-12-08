export function BoxSpecCard() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-lime-50/30 p-5 md:p-6">
      <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle mb-1">
        <span aria-hidden="true">📦 </span>Outer Box Rules
      </p>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Amazon sets two hard limits for every outer box of standard-size items
        like our bundles. Send to Amazon won&rsquo;t accept a box that breaks
        them. If a box arrives wrong (too heavy, or without its heavy labels),
        Amazon can refuse it or charge you, and repeated problems can block
        your future shipments.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border-2 border-lime-300 bg-white p-5">
          <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-lime-800 mb-2">Maximum side length</p>
          <p className="font-display text-3xl font-bold text-ink leading-none">63.5 cm</p>
          <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink-muted leading-snug mt-1">on any side of the box</p>
          <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink leading-relaxed mt-3">
            No side of the packed box can be longer than 63.5 cm. For most
            bundle boxes this is plenty of room. You may read that Amazon raised
            the limit to 91.4 cm in June 2025: it reversed that, and 63.5 cm
            applies again to new shipments.
          </p>
        </div>

        <div className="rounded-2xl border-2 border-lime-300 bg-white p-5">
          <p className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-lime-800 mb-2">Maximum weight</p>
          <p className="font-display text-3xl font-bold text-ink leading-none">23 kg</p>
          <p className="text-[length:calc(0.88rem*var(--lesson-scale,1))] text-ink-muted leading-snug mt-1">including the box itself, packed</p>
          <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink leading-relaxed mt-3">
            The complete packed box, with all the bagged units inside and the
            tape sealing it, must weigh 23 kg or less. Over 23 kg? Split the
            units into two boxes. It is still one shipment: in Send to Amazon,
            enter 2 boxes and give each its own weight and size.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border-2 border-amber-400 bg-amber-50 p-5">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="text-4xl leading-none flex-shrink-0">
            ⚠️
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-amber-800 mb-1">The 15 kg rule</p>
            <h4 className="font-display text-lg font-bold text-amber-900 leading-tight">
              A box of 15 kg or more needs five heavy labels
            </h4>
            <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-amber-900 leading-relaxed mt-2">
              If your packed box weighs 15 kg or more (up to the 23 kg maximum),
              stick a &lsquo;Team Lift&rsquo; or &lsquo;Heavy Parcel&rsquo; label
              on the top and on all four sides: five labels per box. Amazon
              doesn&rsquo;t supply them, so print your own in English or buy a
              roll. They tell the carrier and the warehouse staff to lift the box
              as a two-person job, whichever side they pick it up from.
            </p>
            <div className="mt-3 rounded-lg bg-white border border-amber-200 px-3 py-2">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-amber-800 mb-1">The simple rule of thumb</p>
              <ul className="space-y-1 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-amber-900 leading-snug">
                <li>Under 15 kg: no heavy labels.</li>
                <li>15 to 23 kg: five heavy labels, on the top and all four sides.</li>
                <li>Over 23 kg: split the units into two boxes in the same shipment.</li>
              </ul>
              <p className="mt-2 text-[length:calc(0.85rem*var(--lesson-scale,1))] text-amber-900 leading-snug">
                Our rule: keep every box under 15 kg. You need no heavy labels and
                it is safer to lift. If you plan to drop a box at a UPS Access
                Point, check its weight limit on the UPS locator first.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg border-l-4 border-blue-500 bg-blue-50 px-4 py-3">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-blue-800 mb-1">
          <span aria-hidden="true">💡 </span>Also check
        </p>
        <ul className="list-disc space-y-1 pl-5 text-[length:calc(0.88rem*var(--lesson-scale,1))] text-blue-900 leading-relaxed">
          <li>The box is at least 15.2 × 10 × 2.5 cm and weighs at least 0.15 kg packed.</li>
          <li>It is a strong, six-sided box with all its flaps. No staples, and don&rsquo;t wrap it in tape or stretch wrap.</li>
          <li>Reusing a box? Remove or cover every old label and barcode.</li>
          <li>
            Gaps are filled with full sheets of paper, air pillows or bubble wrap, so nothing moves when you shake it gently. Never
            packing peanuts (even biodegradable ones) or shredded paper.
          </li>
        </ul>
      </div>
    </div>
  );
}
