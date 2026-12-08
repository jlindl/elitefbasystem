"use client";

import { useId, useState } from "react";

type Step = {
  num: number;
  icon: string;
  title: string;
  summary: string;
  detail: string;
  watchOut?: string;
};

// The current Send to Amazon flow (checked November 2026). Screen and button names change from
// time to time, so each step says what the screen asks for rather than which pixel to click.
const STEPS: Step[] = [
  {
    num: 1,
    icon: "🧭",
    title: "Open Send to Amazon",
    summary: "From the Shipping Queue in the Inventory menu, or the direct link.",
    detail:
      "In Seller Central, open the Inventory menu, go to the Shipping Queue and start a new shipment in Send to Amazon. Or go straight to sellercentral.amazon.co.uk/fba/sendtoamazon and bookmark it: you will use it every time you restock. Check the ship-from address is the address your box will leave from. If you stop half-way, your unfinished shipment is saved in the Shipping Queue, so you can pick it up later.",
  },
  {
    num: 2,
    icon: "🧮",
    title: "Choose inventory to send",
    summary: "Your SKU, how many units, the prep category, and who preps and labels.",
    detail:
      "This is the first screen of Send to Amazon (Amazon calls it step 1). Find your bundle's SKU and enter how many units you are sending: your 10 to 12 finished bundles. Choose individual units, not case packs. Case packs are sealed boxes from a manufacturer with the same number of the same item in each, which is not how bundles are packed. Set the prep category that matches your bundle. For who preps and who labels, choose 'By seller': that is you. Amazon stopped offering its prep and labelling service in the UK on 1 July 2026, so every unit must arrive bagged and labelled. Not printed your FNSKU labels yet? You can print them on this screen.",
    watchOut:
      "Double-check the unit count matches what is physically in the box. A wrong count is a common reason for missing-inventory cases.",
  },
  {
    num: 3,
    icon: "📏",
    title: "Pack individual units",
    summary: "How many boxes, what is in each, and each box's weight and size.",
    detail:
      "Tell Amazon how many boxes you are sending and what is in each one. With one SKU in one box, choose the option that says everything fits in one box. Then enter each box's weight and size: weigh the sealed box and round up to the next 0.1 kg, and measure each side and round up to the next whole centimetre. These figures set your carrier charge. Your FBA fee tier is set separately, by Amazon measuring each unit, which is why Module 4 had you measure the bagged bundle.",
    watchOut:
      "Always give the box contents. Skip them and Amazon processes your boxes by hand at the warehouse, charges £0.15 a unit (UK rate card, checked November 2026) and receives them more slowly. A box over 23 kg, or over 63.5 cm on any side, won't be accepted: split the units into two boxes in the same shipment (Lesson 3).",
  },
  {
    num: 4,
    icon: "🚚",
    title: "Confirm shipping",
    summary: "Amazon picks the destination; you set the date, small parcel and the carrier.",
    detail:
      "Amazon decides which fulfilment centre (Amazon warehouse) receives your stock. With more than one box, the boxes can go to different fulfilment centres, each with its own label. Set your ship date. Choose small parcel delivery (SPD: individual boxes), not pallets (LTL, less than truckload: for much bigger shipments). Then pick an Amazon partnered carrier: UPS or DPD at the time of writing, and the screen shows which you can use and what it costs. Partnered rates are discounted, tracking flows into Seller Central automatically, and Amazon handles boxes lost or damaged in transit under its standard FBA policy.",
    watchOut:
      "DPD's partnered option is collection only (no shop drop-off) and can't take dangerous goods. Use your own courier only if you have checked it is cheaper: you then have to add the tracking numbers yourself.",
  },
  {
    num: 5,
    icon: "💷",
    title: "Accept the charges",
    summary: "Check every entry, then accept the shipping charge.",
    detail:
      "Before you accept, pause and check: the unit count matches the box, each box's weight and size are right, the ship-from address is right and the ship date is set. Then accept the charge. Amazon charges the partnered-carrier cost to your seller account.",
    watchOut:
      "Made a mistake after accepting? You can void (cancel) a partnered small-parcel charge within 24 hours, fix your entries and accept again. After 24 hours, the charge stands.",
  },
  {
    num: 6,
    icon: "📄",
    title: "Print box labels",
    summary: "One FBA box ID label for every box, plus the carrier label.",
    detail:
      "Every box gets its own FBA box ID label with its own number (for example 'Box 1 of 2'). With an Amazon partnered carrier, the carrier label prints on the same sheet: cut them apart and stick both on the box. With your own courier you only get Amazon's box label, and the carrier label comes from your courier. Never photocopy or reuse a box label, and stick each one on the box whose contents you entered for it. Lesson 5 shows where each label goes.",
    watchOut:
      "Print at 100% scale, never 'Fit to page'. Best: print on self-adhesive A4 label sheets so you need no tape. On plain paper, tape around the edges only and keep tape off every barcode.",
  },
  {
    num: 7,
    icon: "📍",
    title: "Hand over and track",
    summary: "Drop the box off or book a collection, then follow the status.",
    detail:
      "Hand the box to the carrier (Lesson 6 covers drop-off and collection). With a partnered carrier, tracking appears in Seller Central by itself. With your own courier, add each box's tracking number to the shipment. You can follow the shipment's status from the Shipping Queue.",
  },
];

export function ShipmentWizard() {
  const [activeNum, setActiveNum] = useState<number>(1);
  const baseId = useId();

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-purple-50/30 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          <span aria-hidden="true">🖥️ </span>Create the Shipment in Seller Central
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-subtle">
          {STEPS.length} steps, about 15 minutes
        </p>
      </div>
      <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-ink-muted mb-5">
        Send to Amazon walks you through the whole shipment, screen by screen.
        Tap each step to see what the screen asks for, what to enter and the
        mistake to avoid. With your box already packed, this is about a
        15-minute job.
      </p>

      <div className="space-y-3">
        {STEPS.map((s, idx) => {
          const isActive = activeNum === s.num;
          const isLast = idx === STEPS.length - 1;
          const panelId = `${baseId}-step-${s.num}`;
          const buttonId = `${panelId}-button`;
          return (
            <div key={s.num} className="relative">
              {/* Accordion: the button sits inside the heading, never the other way round. */}
              <h4 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setActiveNum(isActive ? 0 : s.num)}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  className={`w-full text-left rounded-2xl border-2 transition-all duration-200 ${
                    isActive ? "border-purple-400 bg-purple-50 ring-2 ring-purple-200" : "border-line bg-surface hover:border-ink/30"
                  }`}
                >
                  <span className="flex items-start gap-4 p-4 md:p-5">
                    <span
                      className={`flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full font-display font-bold border-2 ${
                        isActive ? "bg-purple-700 border-purple-700 text-white" : "bg-surface border-ink/20 text-ink-muted"
                      }`}
                    >
                      <span className="sr-only">Step </span>
                      {s.num}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span
                        className={`block font-display text-lg font-bold leading-tight ${isActive ? "text-purple-900" : "text-ink"}`}
                      >
                        <span aria-hidden="true">{s.icon} </span>
                        {s.title}
                      </span>
                      <span className="mt-1 block text-[length:calc(0.85rem*var(--lesson-scale,1))] font-normal text-ink-muted leading-snug">
                        {s.summary}
                      </span>
                    </span>
                  </span>
                </button>
              </h4>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isActive}
                className="mt-2 rounded-2xl border-2 border-purple-200 bg-white p-5"
              >
                <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-purple-700 mb-1.5">What to do</p>
                <p className="text-[length:calc(0.9rem*var(--lesson-scale,1))] text-ink leading-relaxed">{s.detail}</p>
                {s.watchOut && (
                  <div className="mt-4 rounded-lg border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
                    <p className="font-mono text-[0.75rem] tracking-[0.14em] uppercase text-rose-700 mb-1">
                      <span aria-hidden="true">⚠️ </span>Watch out
                    </p>
                    <p className="text-[length:calc(0.85rem*var(--lesson-scale,1))] text-rose-900 leading-relaxed">{s.watchOut}</p>
                  </div>
                )}
              </div>

              {!isLast && (
                <div aria-hidden="true" className="flex justify-center py-1">
                  <div className="w-0.5 h-4 bg-line"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-[length:calc(0.8rem*var(--lesson-scale,1))] text-ink-muted leading-relaxed">
        Checked November 2026. Amazon renames screens and buttons from time to
        time: if a label on your screen differs, go by what the step asks for,
        or use the Seller Central search box.
      </p>
    </div>
  );
}
