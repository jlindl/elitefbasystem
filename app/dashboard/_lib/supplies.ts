/**
 * The physical kit for a first FBA shipment. The rules match the course (mostly Module 5,
 * plus the Jargon Dictionary) and were checked against Amazon UK's packaging, barcode,
 * shipping and expiry-date help pages in November 2026. Numbers shared with other pages
 * come from facts.ts - keep it all in step with the lessons.
 *
 * The course says Elite FBA's own eBay shop will stock "the exact polybags, labels and
 * boxes we use" and that links are coming. When it's live, set SUPPLIES_SHOP_URL and
 * add each item's `shopUrl`; the page switches to "Buy from the Elite FBA shop".
 */

import { FACTS } from "./facts";

export const SUPPLIES_SHOP_URL: string | null = null;

export type SupplyNeed = "essential" | "recommended" | "if-needed" | "optional";
export type SupplyCategoryId = "bagging" | "printing" | "box" | "tools";

export type SupplyCategory = { id: SupplyCategoryId; label: string; emoji: string; blurb: string };

export type SupplyItem = {
  id: string;
  category: SupplyCategoryId;
  name: string;
  emoji: string;
  need: SupplyNeed;
  why: string;
  rulesTitle?: string;
  rules: string[];
  tip?: string;
  lesson?: { label: string; href: string };
  search: { label: string; href: string }[];
  shopUrl?: string;
};

const M4 = "/dashboard/modules/29b20c1c-884d-8020-901c-e9c36fb64c9c";
const M5 = "/dashboard/modules/29b20c1c-884d-8036-b117-fb46fa089178";

const ebay = (q: string) => ({ label: "Find on eBay", href: `https://www.ebay.co.uk/sch/i.html?_nkw=${encodeURIComponent(q)}` });
const amazon = (q: string) => ({ label: "Find on Amazon", href: `https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}` });

const { polybag, fnskuLabel, box, envelope, expiry } = FACTS;
const HEAVY_LABELS = ["no", "one", "two", "three", "four", "five", "six"][box.heavyLabelCount] ?? String(box.heavyLabelCount);

export const SUPPLY_CATEGORIES: SupplyCategory[] = [
  { id: "bagging", label: "Bagging your bundles", emoji: "🛍️", blurb: "Every bundle goes into its own sealed polybag with the right labels on the outside. Get these right and your shipment passes receiving without flags." },
  { id: "printing", label: "Printing your labels", emoji: "🖨️", blurb: "Amazon gives you the FNSKU labels (one per unit), plus an FBA box ID label and a carrier label for each box, as PDFs. Print the FNSKU labels first, before you bag: from Manage All Inventory or in step 1 of Send to Amazon." },
  { id: "box", label: "Packing the outer box", emoji: "📦", blurb: "All your bagged bundles go into one outer box. It's the only thing the carrier ever sees, so it has to survive the journey." },
  { id: "tools", label: "Measuring and weighing", emoji: "⚖️", blurb: "The size and weight you enter must match what Amazon measures when your box arrives." },
];

export const SUPPLIES: SupplyItem[] = [
  {
    id: "polybags",
    category: "bagging",
    name: "Clear polybags",
    emoji: "🛍️",
    need: "essential",
    why: "One per bundle. Get them slightly larger than the bundle so the bag closes flat without straining.",
    rules: [
      `Clear polythene, at least ${polybag.minMicrons} microns (${polybag.minMil} mil) thick`,
      "Completely sealed: use the self-seal strip, tape the flap down, or heat-seal it. A fold on its own isn't enough",
      `No more than ${polybag.maxBiggerThanProductCm} cm bigger than the bundle`,
      `Buy bags with the suffocation warning printed on them (Amazon requires it on any bag with an opening over ${polybag.warningOpeningOverCm} cm, which is nearly all of them)`,
    ],
    tip: "Buy bags with the warning already printed: it saves sticking a label on every unit, so for your first shipment it's the simpler choice.",
    lesson: { label: "Module 5, Lesson 2", href: `${M5}/polybag` },
    search: [ebay("FBA polybags with suffocation warning"), amazon("FBA polybags with suffocation warning")],
  },
  {
    id: "dns-labels",
    category: "bagging",
    name: "Do Not Separate (Sold as set) labels",
    emoji: "🔗",
    need: "essential",
    why: "Tells Amazon's warehouse staff to keep the items together and pick the whole bundle as one. You'll need them for most bundles in this course.",
    rules: [
      "Needed on every bag that holds more than one item, such as a 3-pack",
      "Amazon sets the wording, not the colour: any clear label reading “Sold as set”, “Ready to ship” or “This is a set. Do not separate” works",
      "Turn each item so its own barcode faces inwards, or cover it, so the only barcode you can see is your FNSKU",
      "Front of the polybag, next to the FNSKU label, not covering it",
    ],
    tip: "Sold as pre-printed sticker rolls. You can also print your own on white label sheets.",
    lesson: { label: "Module 5, Lesson 2", href: `${M5}/polybag` },
    search: [ebay("do not separate sold as set labels"), amazon("do not separate sold as set labels")],
  },
  {
    id: "blank-labels",
    category: "bagging",
    name: "Blank white labels",
    emoji: "⬜",
    need: "if-needed",
    why: "For covering barcodes you can't turn inwards: on the items inside a bundle, or old barcodes on a reused box.",
    rulesTitle: "How to use them",
    rules: [
      "Plain, non-glossy white labels big enough to hide the whole barcode",
      "Don't cover serial-number or Transparency codes",
      "Never cover warnings, ingredients, allergens, dates or other information the law requires on the pack",
    ],
    lesson: { label: "Module 5, Lesson 2", href: `${M5}/polybag` },
    search: [ebay("blank white labels"), amazon("blank white sticker labels")],
  },
  {
    id: "suffocation-labels",
    category: "bagging",
    name: "Suffocation warning labels",
    emoji: "⚠️",
    need: "if-needed",
    why: "Only if your polybags don't already have the warning printed on them.",
    rules: [
      `Required on any polybag with an opening over ${polybag.warningOpeningOverCm} cm (in practice, every FBA bag)`,
      "On the front of the bag, easy to read and not covered by another label",
      "Amazon gives example wording, not a fixed text: “Warning: To avoid danger of suffocation, keep this plastic bag away from babies and children.” Longer versions printed on FBA bags are fine too",
    ],
    lesson: { label: "Module 5, Lesson 2", href: `${M5}/polybag` },
    search: [ebay("suffocation warning labels"), amazon("suffocation warning labels")],
  },
  {
    id: "expiry-labels",
    category: "bagging",
    name: "Expiry date labels",
    emoji: "📅",
    need: "if-needed",
    why: "For any bundle with a best-before or use-by date: food, pet treats, sweets, soaps, lotions and creams.",
    rules: [
      "Fill in the expiry fields when you create the listing",
      "Write the earliest date in the bundle on the outside of every bag, as DD-MM-YYYY or MM-YYYY",
      `Put the same date on the outer box in large print (${expiry.boxDateMinPoint}-point or bigger), with one date per product per box`,
      `Check the date before you buy: pet treats need at least ${expiry.minShelfLifeDays.petTreats} days left, sweets ${expiry.minShelfLifeDays.sweets} days and soaps, lotions and creams ${expiry.minShelfLifeDays.personalCare} days when they reach Amazon`,
      "Send stock with plenty of life left: Amazon throws away units that arrive out of date and won't send them back",
    ],
    lesson: { label: "Module 5, Lesson 2", href: `${M5}/polybag` },
    search: [ebay("best before date labels"), amazon("best before date labels")],
  },
  {
    id: "bubble-wrap",
    category: "bagging",
    name: "Bubble wrap",
    emoji: "🛡️",
    need: "if-needed",
    why: "For glass, ceramic and other breakable items in your bundles.",
    rulesTitle: "How to use it",
    rules: [
      "Wrap each breakable item on its own before it goes into the bag",
      "Each packed unit should survive a drop onto a hard floor (Amazon tests some packaging with a 125 cm drop)",
      "Since July 2026 Amazon won't prep or protect items for you, so this is always your job",
    ],
    lesson: { label: "Module 5, Lesson 1", href: `${M5}/prep` },
    search: [ebay("bubble wrap roll"), amazon("bubble wrap roll")],
  },
  {
    id: "brand-sticker",
    category: "bagging",
    name: "Brand label (only for your own brand)",
    emoji: "🏷️",
    need: "optional",
    why: "Only if you list under your own brand name. If your listing's brand is Generic, skip this item.",
    rulesTitle: "Before you use one",
    rules: [
      "Listing as Generic? Don't use any brand or shop sticker: a Generic listing must show no brand name or logo anywhere",
      "Listing under your own brand? The brand name must be permanently on the packaging itself (printed, or a permanent, non-removable label), exactly as on your listing, the same way on every unit and as in your exemption photos",
      "For Brand Registry, Amazon wants the brand printed on the product or packaging, not a sticker",
    ],
    lesson: { label: "Module 4, Lesson 2", href: `${M4}/gtin` },
    search: [],
  },
  {
    id: "printer",
    category: "printing",
    name: "Laser or thermal printer",
    emoji: "🖨️",
    need: "essential",
    why: `A laser printer (or a thermal label printer) at ${fnskuLabel.minDpi} dpi or better. Amazon's label rules say not to use inkjet, because the ink smudges and the barcode stops scanning. No laser printer? A local print shop can print your label sheets for you.`,
    rulesTitle: "Get it right",
    rules: [
      "Print at 100% scale (“Actual size”), never “Fit to page”: shrinking the sheet makes the barcodes too small to scan",
      "New printer? Print one test sheet and scan a barcode with a barcode-scanner app (a phone's camera on its own may only read QR codes) before you print the rest",
    ],
    lesson: { label: "Module 5, Lesson 5", href: `${M5}/labels` },
    search: [],
  },
  {
    id: "label-sheets",
    category: "printing",
    name: "Adhesive label sheets (21 per A4)",
    emoji: "📄",
    need: "essential",
    why: "For your FNSKU labels, one per unit.",
    rulesTitle: "What to look for",
    rules: [
      `Avery L7160 or any equivalent laser sheet: ${fnskuLabel.sheet}`,
      "White, non-glossy labels; Amazon prefers removable adhesive",
      `Each FNSKU goes on a flat side of the bag (usually the front), at least ${fnskuLabel.edgeGapMm} mm from any edge and not over a seam or fold. It must be the only barcode the scanner can see`,
    ],
    tip: "Any 21-per-A4 laser label sheet of the same size from an office supplier works.",
    lesson: { label: "Module 5, Lesson 5", href: `${M5}/labels` },
    search: [ebay("L7160 laser labels 21 per sheet"), amazon("L7160 labels 21 per sheet")],
  },
  {
    id: "a4-paper",
    category: "printing",
    name: "A4 paper or full-page label sheets",
    emoji: "📃",
    need: "essential",
    why: "For the carrier label and the FBA box ID label: one of each per outer box. Full-page A4 self-adhesive label sheets are best, because you need no tape.",
    rulesTitle: "How to use it",
    rules: [
      "Print at 100% scale",
      "Every box gets its own FBA box ID label: never photocopy one, and stick each on the box whose contents you declared for it",
      "Cut along the line between the two labels and apply each one separately",
      "On plain paper, tape round the edges only and keep tape off every barcode",
    ],
    lesson: { label: "Module 5, Lesson 5", href: `${M5}/labels` },
    search: [],
  },
  {
    id: "thermal-printer",
    category: "printing",
    name: "Thermal label printer and rolls",
    emoji: "⚡",
    need: "optional",
    why: "Prints one sticky label at a time using heat instead of ink, for example a DYMO LabelWriter. Faster and cheaper once you ship often, but not needed to start.",
    rules: [],
    tip: "If you use one, choose the thermal-label format when you print labels in Send to Amazon.",
    lesson: { label: "Module 5, Lesson 5", href: `${M5}/labels` },
    search: [ebay("thermal label printer"), amazon("thermal label printer")],
  },
  {
    id: "box",
    category: "box",
    name: "Twin-wall cardboard box",
    emoji: "📦",
    need: "essential",
    why: "Double-walled corrugated cardboard, big enough to hold all your polybagged units with a little padding around them.",
    rules: [
      `No single side longer than ${box.maxSideCm} cm`,
      `${box.maxKg} kg maximum when packed, including the box itself`,
      `Over ${box.maxKg} kg? Move some units into a second box. Both boxes can go in the same shipment`,
      "Peel off or cover any old shipping labels and barcodes from a previous use",
    ],
    lesson: { label: "Module 5, Lesson 3", href: `${M5}/box` },
    search: [ebay("double wall cardboard boxes"), amazon("double wall cardboard boxes")],
  },
  {
    id: "packing-tape",
    category: "box",
    name: "50 mm packing tape",
    emoji: "🩹",
    need: "essential",
    why: "Brown or clear parcel tape. Avoid masking tape or anything that peels in transit.",
    rulesTitle: "How to tape the box",
    rules: [
      "At least three strips across the opening seam",
      "One strip down each side for reinforcement, but don't wrap the whole box in tape",
      "Keep tape off every barcode. Best: print box labels on self-adhesive sheets so you need no tape at all",
    ],
    lesson: { label: "Module 5, Lesson 3", href: `${M5}/box` },
    search: [ebay("50mm parcel tape"), amazon("50mm packing tape")],
  },
  {
    id: "void-fill",
    category: "box",
    name: "Void fill",
    emoji: "🫧",
    need: "essential",
    why: "Full sheets of kraft paper, air pillows or bubble wrap to fill empty space, so nothing moves in transit.",
    rulesTitle: "How to pack",
    rules: [
      "Pack so nothing moves when you shake the box gently",
      "A box that rattles damages your bundles, and your account health when customers receive crushed units",
      "No packing peanuts (even biodegradable ones), shredded paper, crinkle wrap or foam strips. Amazon rejects them",
    ],
    tip: "Paper is cheaper, air pillows are lighter.",
    lesson: { label: "Module 5, Lesson 3", href: `${M5}/box` },
    search: [ebay("kraft paper void fill"), amazon("air pillows packaging")],
  },
  {
    id: "heavy-labels",
    category: "box",
    name: "Heavy Package (Team Lift) labels",
    emoji: "🏋️",
    need: "if-needed",
    why: `A “Team Lift” or “Heavy Parcel” warning label for any box of ${box.heavyLabelFromKg} kg or more. Amazon doesn't supply them or set a colour: buy a roll or print your own in English.`,
    rules: [
      `Under ${box.heavyLabelFromKg} kg: no label needed. Easiest of all is to keep every box under ${box.heavyLabelFromKg} kg`,
      `${box.heavyLabelFromKg} kg or more: ${HEAVY_LABELS} labels, one on the top and one on each of the four sides`,
      `Over ${box.maxKg} kg: move some units into a second box in the same shipment`,
    ],
    tip: `If you do need them, it's ${HEAVY_LABELS} per box, so buy a roll rather than a few loose stickers.`,
    lesson: { label: "Module 5, Lesson 3", href: `${M5}/box` },
    search: [ebay("heavy package team lift labels"), amazon("heavy package labels")],
  },
  {
    id: "scale",
    category: "tools",
    name: "Kitchen or parcel scale",
    emoji: "⚖️",
    need: "essential",
    why: "Anything that reads up to 25 kg accurately. You'll weigh single units and the finished box.",
    rulesTitle: "How to weigh",
    rules: [
      "Weigh the closed box before you create the shipment",
      "Round up to the next 0.1 kg (100 g)",
      "Enter the real figure. Amazon checks box weights and sizes on arrival, and under-declared or over-limit boxes can mean extra fees or a block on new shipments",
    ],
    lesson: { label: "Module 5, Lesson 4", href: `${M5}/shipment` },
    search: [ebay("parcel scale 25kg"), amazon("parcel scale 25kg")],
  },
  {
    id: "tape-measure",
    category: "tools",
    name: "Tape measure",
    emoji: "📏",
    need: "essential",
    why: "For your packed bundles and the outer box. A 30 cm ruler works for small boxes.",
    rulesTitle: "How to measure",
    rules: [
      "Bundle (for the listing): measure it bagged and round each side up to the next millimetre",
      "Outer box (for the shipment): round each side up to the next whole centimetre",
      "Going just over a size limit can add up to about £1 a unit, so measure the bagged bundle before you list it",
    ],
    lesson: { label: "Module 5, Lesson 4", href: `${M5}/shipment` },
    search: [ebay("tape measure"), amazon("tape measure 5m")],
  },
  {
    id: "calipers",
    category: "tools",
    name: "Calipers",
    emoji: "📐",
    need: "optional",
    why: "For measuring your prototype bundle precisely before you send anything in, so you know which size tier it should fall in.",
    rulesTitle: "Why it matters",
    rules: [
      `A polybag can add a few millimetres. If your bundle is close to ${envelope.maxThicknessCm} cm thick, or close to ${envelope.maxLengthCm} × ${envelope.maxWidthCm} cm, that can push it out of the cheap envelope tiers and add roughly 55p to £1.10 a unit (UK rates from November 2026, before Amazon's 2% digital services fee and VAT)`,
      "Measure the bagged bundle, not the bare product, and aim to keep it at least 5 mm under each size limit",
    ],
    lesson: { label: "Module 1, Unit Economics", href: "/dashboard/modules/29b20c1c-884d-8077-b9c5-e7e5d68384e8/unit_economics" },
    search: [ebay("digital calipers"), amazon("digital calipers")],
  },
];
