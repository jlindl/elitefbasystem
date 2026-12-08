/*
 * Lesson videos. A lesson with an entry here shows its video at the top of the lesson, with
 * clickable chapters; a lesson without one starts with its overview instead. Nothing else
 * needs changing to add a video.
 *
 * Adding a video:
 *  1. Upload the .mp4 somewhere public (a Supabase Storage bucket or Vercel Blob works well),
 *     or as an unlisted YouTube or Vimeo video, and copy its link.
 *  2. Add an entry below, keyed by "<module number>/<lesson id>" (the list is at the bottom).
 *  3. Optional but recommended:
 *     - captions: a .vtt file. Members watching on mute or who are deaf or hard of hearing rely on it.
 *       (YouTube and Vimeo use the captions you add on their site instead.)
 *     - chapters: the start time and a short name for each section of the video.
 *     - poster: an image shown before the video plays.
 *
 * Example:
 *   "1/basics": {
 *     src: "https://<project>.supabase.co/storage/v1/object/public/lesson-videos/m1-l1.mp4",
 *     captions: "https://<project>.supabase.co/storage/v1/object/public/lesson-videos/m1-l1.vtt",
 *     chapters: [
 *       ["0:00", "Welcome"],
 *       ["0:17", "Strip away the jargon"],
 *       ["0:41", "What FBA means"],
 *       ["0:57", "Split the work"],
 *       ["1:35", "Run it from anywhere"],
 *       ["1:51", "FBM vs FBA"],
 *       ["2:39", "How FBA works"],
 *       ["3:05", "The Prime badge"],
 *       ["3:23", "What the badge unlocks"],
 *       ["3:57", "How you make money"],
 *       ["4:39", "Our framework"],
 *       ["5:01", "The three steps"],
 *       ["5:47", "Up next"],
 *     ],
 *   },
 */

export type LessonVideo = {
  /** A direct .mp4/.webm link, or a YouTube or Vimeo link. */
  src: string;
  /** WebVTT captions for a direct video file. */
  captions?: string;
  /** Image shown before playback starts (direct video files only). */
  poster?: string;
  /** [start time as "m:ss", chapter name], in order. */
  chapters?: [string, string][];
};

export const LESSON_VIDEOS: Record<string, LessonVideo> = {
  // Served from my-app/public/lesson-videos. Source: video-studio/premium/lessons/M1L1.html.
  "1/basics": {
    src: "/lesson-videos/m1-l1-the-basics-of-amazon-fba.mp4?v=2",
    captions: "/lesson-videos/m1-l1-the-basics-of-amazon-fba.vtt?v=2",
    chapters: [
      ["0:00", "The myth"],
      ["0:23", "Strip it back"],
      ["0:37", "What FBA means"],
      ["0:52", "Who does what"],
      ["1:13", "Day to day"],
      ["1:37", "FBM or FBA"],
      ["2:04", "After you ship"],
      ["2:32", "The Prime badge"],
      ["2:46", "What the badge does"],
      ["3:16", "How you make money"],
      ["3:52", "The common mistake"],
      ["4:23", "One number to remember"],
      ["4:36", "What the gurus say"],
      ["4:48", "Lean, Validate, Scale"],
      ["5:26", "Quick question"],
      ["5:50", "Check you can sell it"],
      ["6:14", "Your next steps"],
      ["6:39", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M1L2.html.
  "1/infrastructure": {
    src: "/lesson-videos/m1-l2-how-the-infrastructure-works.mp4",
    captions: "/lesson-videos/m1-l2-how-the-infrastructure-works.vtt",
    chapters: [
      ["0:00", "The whole journey"],
      ["0:19", "The four steps"],
      ["0:59", "Prep and label"],
      ["1:24", "Create your shipment"],
      ["1:55", "Where your stock lives"],
      ["2:13", "Four stock statuses"],
      ["2:47", "The aged stock charge"],
      ["3:21", "Order to doorstep"],
      ["3:57", "When things go wrong"],
      ["4:15", "Customer service"],
      ["4:41", "What a return costs"],
      ["5:18", "Quick question"],
      ["5:42", "Your next steps"],
      ["6:05", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M1L3.html.
  "1/prime": {
    src: "/lesson-videos/m1-l3-the-prime-badge.mp4",
    captions: "/lesson-videos/m1-l3-the-prime-badge.vtt",
    chapters: [
      ["0:00", "One small badge"],
      ["0:15", "What Prime is"],
      ["0:37", "What the badge promises"],
      ["0:59", "The speed is real"],
      ["1:19", "Why the badge wins sales"],
      ["1:57", "Not magic"],
      ["2:10", "Prime or non-Prime"],
      ["2:39", "Try it now"],
      ["2:54", "How Prime members shop"],
      ["3:24", "Get the basics right"],
      ["3:44", "Two routes to the badge"],
      ["4:22", "We always use FBA"],
      ["4:40", "Quick question"],
      ["5:07", "Your next steps"],
      ["5:32", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M1L5.html.
  "1/case_study": {
    src: "/lesson-videos/m1-l5-case-study-our-blueprint.mp4",
    captions: "/lesson-videos/m1-l5-case-study-our-blueprint.vtt",
    chapters: [
      ["0:00", "It starts on a shelf"],
      ["0:21", "ASIN and SKU"],
      ["0:41", "The Buy Box"],
      ["0:57", "A new product"],
      ["1:18", "A head start, not a lock"],
      ["1:42", "Policy watch"],
      ["2:06", "Three phases"],
      ["2:25", "Phase 1 · Discovery"],
      ["2:51", "Phase 2 · Validation"],
      ["3:29", "Phase 3 · Scale"],
      ["3:50", "What it teaches"],
      ["4:17", "What could go wrong"],
      ["4:45", "Quick question"],
      ["5:10", "Your next steps"],
      ["5:33", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M1L6.html.
  "1/unit_economics": {
    src: "/lesson-videos/m1-l6-unit-economics.mp4",
    captions: "/lesson-videos/m1-l6-unit-economics.vtt",
    chapters: [
      ["0:00", "Learn to say no"],
      ["0:18", "One number"],
      ["0:46", "The full sum"],
      ["1:07", "The operator mindset"],
      ["1:24", "A single item"],
      ["1:47", "The bundle"],
      ["2:07", "Why bundles win"],
      ["2:27", "The three levers"],
      ["3:07", "The four targets"],
      ["3:40", "Where it goes wrong"],
      ["4:17", "Stacking bundles"],
      ["4:39", "The VAT threshold"],
      ["5:11", "Quick question"],
      ["5:36", "Your next steps"],
    ],
  },
  // Source: video-studio/premium/lessons/M1L4.html.
  "1/fees": {
    src: "/lesson-videos/m1-l4-storage-and-fees.mp4",
    captions: "/lesson-videos/m1-l4-storage-and-fees.vtt",
    chapters: [
      ["0:00", "Know every fee"],
      ["0:21", "The big picture"],
      ["0:53", "The referral fee"],
      ["1:31", "The fulfilment fee"],
      ["2:01", "Dimensional weight"],
      ["2:35", "Monthly storage"],
      ["3:12", "Other charges"],
      ["3:42", "The size traps"],
      ["4:18", "The price trap"],
      ["4:57", "Pack it tight"],
      ["5:25", "Three example bundles"],
      ["6:12", "When you get paid"],
      ["6:35", "Quick question"],
      ["7:06", "Your next steps"],
      ["7:33", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L1.html.
  "2/preflight": {
    src: "/lesson-videos/m2-l1-before-you-begin.mp4",
    captions: "/lesson-videos/m2-l1-before-you-begin.vtt",
    chapters: [
      ["0:00", "Not a quick form"],
      ["0:21", "This module"],
      ["0:42", "What you don't need"],
      ["0:55", "Individual first"],
      ["1:25", "Why not a company now"],
      ["1:48", "Preparation beats speed"],
      ["2:12", "Checklist · documents"],
      ["2:42", "Checklist · details"],
      ["3:02", "The shortened name"],
      ["3:19", "Two more to avoid"],
      ["3:41", "Tax in two minutes"],
      ["4:30", "Quick question"],
      ["4:57", "Your next steps"],
      ["5:28", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L2.html.
  "2/plans": {
    src: "/lesson-videos/m2-l2-choosing-your-selling-plan.mp4",
    captions: "/lesson-videos/m2-l2-choosing-your-selling-plan.vtt",
    chapters: [
      ["0:00", "Two plans, one decision"],
      ["0:15", "Individual vs Professional"],
      ["0:37", "34 sales a month"],
      ["0:55", "What Professional unlocks"],
      ["1:23", "When we upgrade"],
      ["1:40", "Why then"],
      ["2:04", "How to upgrade"],
      ["2:28", "Your first month in numbers"],
      ["2:58", "New-seller incentives"],
      ["3:24", "Quick question"],
      ["3:48", "Your next steps"],
      ["4:09", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L3.html.
  "2/registration": {
    src: "/lesson-videos/m2-l3-applying-step-by-step.mp4",
    captions: "/lesson-videos/m2-l3-applying-step-by-step.vtt",
    chapters: [
      ["0:00", "Where it becomes real"],
      ["0:15", "Before you click sign up"],
      ["0:42", "The eight screens"],
      ["1:00", "Step 1 · Pick Individual"],
      ["1:30", "Step 2 · Create your account"],
      ["1:55", "Step 3 · Choose individual"],
      ["2:35", "Two different Individuals"],
      ["2:59", "Step 4 · Your personal details"],
      ["3:39", "Step 5 · Card details"],
      ["4:05", "Step 6 · Store and products"],
      ["4:43", "Step 7 · Bank account"],
      ["5:10", "Step 8 · Identity check"],
      ["5:42", "After you submit"],
      ["6:12", "Spot fake emails"],
      ["6:30", "Quick question"],
      ["7:02", "Your next steps"],
      ["7:30", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L4.html.
  "2/approval": {
    src: "/lesson-videos/m2-l4-verification-and-approval.mp4",
    captions: "/lesson-videos/m2-l4-verification-and-approval.vtt",
    chapters: [
      ["0:00", "A matching exercise"],
      ["0:18", "What it's for"],
      ["0:39", "The checks, in layers"],
      ["0:56", "If Amazon asks for a video call"],
      ["1:18", "Getting ready for the call"],
      ["1:49", "If you don't know an answer"],
      ["2:05", "Where things go wrong"],
      ["2:43", "Where things go wrong, continued"],
      ["3:21", "If verification fails"],
      ["3:38", "Never a second account"],
      ["4:04", "Quick question"],
      ["4:33", "Your next steps"],
      ["4:58", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L5.html.
  "2/tour": {
    src: "/lesson-videos/m2-l5-seller-central-tour.mp4",
    captions: "/lesson-videos/m2-l5-seller-central-tour.vtt",
    chapters: [
      ["0:00", "One website"],
      ["0:17", "Learn the jobs, not the menus"],
      ["0:36", "The eight jobs"],
      ["0:57", "Products and stock"],
      ["1:30", "Orders and payouts"],
      ["1:57", "Account Health"],
      ["2:26", "Settings, prices and later"],
      ["2:54", "Practise · missing stock"],
      ["3:16", "Practise · bank details"],
      ["3:29", "Your weekly rhythm"],
      ["4:00", "Quick question"],
      ["4:27", "Your next steps"],
      ["4:50", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M2L6.html.
  "2/hygiene": {
    src: "/lesson-videos/m2-l6-day-one-account-hygiene.mp4",
    captions: "/lesson-videos/m2-l6-day-one-account-hygiene.vtt",
    chapters: [
      ["0:00", "Three things that catch beginners"],
      ["0:17", "Your job now"],
      ["0:38", "Critical 1 · Two-step verification"],
      ["1:04", "Critical 2 · Tax information"],
      ["1:34", "Critical 3 · Bank account"],
      ["2:00", "Critical 4 · Damaged stock"],
      ["2:37", "Your first week"],
      ["3:02", "Later in the course"],
      ["3:26", "A weekly rhythm"],
      ["3:50", "Prevention beats cure"],
      ["4:02", "Quick question"],
      ["4:27", "Your next steps"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L1.html.
  "3/mindset": {
    src: "/lesson-videos/mindset.mp4",
    captions: "/lesson-videos/mindset.vtt",
    chapters: [
      ["0:00", "The skill of saying no"],
      ["0:15", "Research is a funnel"],
      ["0:46", "A good first bundle"],
      ["1:34", "The two bundle routes"],
      ["2:06", "A head start, not a lock"],
      ["2:39", "Amazon's bundle rules"],
      ["3:09", "The Pre-Validation Gate"],
      ["3:42", "A four-minute rejection"],
      ["4:04", "The Big Brand Trap"],
      ["4:37", "The brands you want"],
      ["5:10", "The Recognition Test"],
      ["5:27", "Quick question"],
      ["5:56", "Your next steps"],
      ["6:26", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L2.html.
  "3/hunting": {
    src: "/lesson-videos/hunting.mp4",
    captions: "/lesson-videos/hunting.vtt",
    chapters: [
      ["0:00", "Not in a spreadsheet"],
      ["0:12", "Why shops beat spreadsheets"],
      ["0:40", "The operator routine"],
      ["0:56", "Where to hunt"],
      ["1:44", "Note brands, don't flip stock"],
      ["1:56", "Read the back of the pack"],
      ["2:30", "The capture habit"],
      ["3:02", "Use our supplier list"],
      ["3:37", "Your weekly loop"],
      ["4:01", "Your research log"],
      ["4:25", "Quick question"],
      ["4:56", "Your next steps"],
      ["5:19", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L3.html.
  "3/validation": {
    src: "/lesson-videos/validation.mp4",
    captions: "/lesson-videos/validation.vtt",
    chapters: [
      ["0:00", "Before you spend a penny"],
      ["0:14", "Seven pieces of evidence"],
      ["0:55", "Step 0 · Can I sell it?"],
      ["1:25", "Three quick questions"],
      ["2:05", "Buying first, checking later"],
      ["2:19", "Reading single-unit demand"],
      ["3:14", "The Module 3 numbers"],
      ["3:41", "The six-step workflow"],
      ["3:59", "Worked example"],
      ["4:39", "The three-times screen"],
      ["5:00", "The 10 to 1 rule"],
      ["5:17", "Quick question"],
      ["5:53", "Your next steps"],
      ["6:23", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L4.html.
  "3/helium": {
    src: "/lesson-videos/helium.mp4",
    captions: "/lesson-videos/helium.vtt",
    chapters: [
      ["0:00", "Before you've sold anything"],
      ["0:12", "Keep the toolkit small"],
      ["0:36", "What X-Ray shows"],
      ["1:01", "What's free, and what isn't"],
      ["1:27", "Install · steps 1 to 3"],
      ["1:59", "Install · steps 4 to 7"],
      ["2:39", "The four metrics"],
      ["3:08", "How we use X-Ray"],
      ["3:42", "Example · scrub sponges"],
      ["4:09", "Estimates are estimates"],
      ["4:32", "Quick question"],
      ["5:06", "Your next steps"],
      ["5:32", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L5.html.
  "3/bundles": {
    src: "/lesson-videos/bundles.mp4",
    captions: "/lesson-videos/bundles.vtt",
    chapters: [
      ["0:00", "The last check"],
      ["0:11", "The five criteria"],
      ["0:59", "How the verdict works"],
      ["1:27", "The Sunk Cost Trap"],
      ["1:44", "Amazon's bundle rules"],
      ["2:32", "What it means for your first bundle"],
      ["2:57", "Example · the scrub-sponge 3-pack"],
      ["3:30", "Scoring with hopeful numbers"],
      ["3:44", "Designing the pack"],
      ["4:20", "Costing your test batch"],
      ["4:40", "Pricing the bundle"],
      ["5:06", "Quick question"],
      ["5:37", "Your next steps"],
      ["6:05", "Up next"],
    ],
  },
  // Source: video-studio/premium/lessons/M3L6.html.
  "3/wholesale": {
    src: "/lesson-videos/wholesale.mp4",
    captions: "/lesson-videos/wholesale.vtt",
    chapters: [
      ["0:00", "Your cost per item"],
      ["0:18", "What wholesale really saves"],
      ["0:55", "When to start"],
      ["1:30", "Buying as a sole trader"],
      ["2:06", "If a supplier insists on a company"],
      ["2:51", "Finding suppliers"],
      ["3:33", "Check before you pay"],
      ["4:11", "When to walk away"],
      ["4:21", "What a distributor is checking"],
      ["4:53", "The first email"],
      ["5:28", "Permission in writing"],
      ["5:56", "Keep every supplier invoice"],
      ["6:18", "Quick question"],
      ["6:45", "Your next steps"],
    ],
  },
};

export function lessonVideo(moduleNumber: number, lessonId: string): LessonVideo | null {
  return LESSON_VIDEOS[`${moduleNumber}/${lessonId}`] ?? null;
}

export type VideoSource =
  | { kind: "file"; src: string }
  | { kind: "youtube"; id: string }
  | { kind: "vimeo"; id: string; hash: string | null };

export function videoSource(src: string): VideoSource {
  const yt = src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
  if (yt) return { kind: "youtube", id: yt[1] };
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/);
  if (vimeo) {
    let hash: string | null = vimeo[2] ?? null;
    try {
      hash ??= new URL(src).searchParams.get("h");
    } catch {}
    return { kind: "vimeo", id: vimeo[1], hash };
  }
  return { kind: "file", src };
}

/** "1:05" or "1:02:03" -> seconds. */
export function toSeconds(time: string): number {
  return time
    .split(":")
    .map(Number)
    .reduce((total, n) => total * 60 + (Number.isFinite(n) ? n : 0), 0);
}

/** 65 -> "1:05". */
export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/*
 * Lesson ids, for the keys above:
 *   "1/basics"           Lesson 1: The Basics of Amazon FBA
 *   "1/infrastructure"   Lesson 2: How the Infrastructure Works
 *   "1/prime"            Lesson 3: The Prime Badge
 *   "1/fees"             Lesson 4: Storage & Fees
 *   "1/case_study"       Lesson 5: Case Study: Our Blueprint
 *   "1/unit_economics"   Lesson 6: Unit Economics
 *   "2/preflight"        Lesson 1: Before You Begin
 *   "2/plans"            Lesson 2: Choosing Your Selling Plan
 *   "2/registration"     Lesson 3: Applying, Step by Step
 *   "2/approval"         Lesson 4: Verification & Approval
 *   "2/tour"             Lesson 5: Seller Central Tour
 *   "2/hygiene"          Lesson 6: Day-One Account Hygiene
 *   "3/mindset"          Lesson 1: The Research Mindset
 *   "3/hunting"          Lesson 2: Sourcing Hunting Grounds
 *   "3/validation"       Lesson 3: The Amazon Validation Method
 *   "3/helium"           Lesson 4: Helium 10 X-Ray
 *   "3/bundles"          Lesson 5: The Bundle Opportunity Test
 *   "3/wholesale"        Lesson 6: Approaching Wholesale Suppliers
 *   "4/foundations"      Lesson 1: Anatomy of a Listing
 *   "4/gtin"             Lesson 2: Generic Brand & GTIN Exemption
 *   "4/copywriting"      Lesson 3: Writing the Listing Copy
 *   "4/html"             Lesson 4: HTML Description Formatting
 *   "4/images"           Lesson 5: Listing Images
 *   "4/form"             Lesson 6: Completing the Form & Going Live
 *   "5/prep"             Lesson 1: Preparing Your Bundle
 *   "5/polybag"          Lesson 2: Polybagging Your Units
 *   "5/box"              Lesson 3: Packing the Outer Box
 *   "5/shipment"         Lesson 4: Creating the Shipment
 *   "5/labels"           Lesson 5: Printing Your Labels
 *   "5/shipping"         Lesson 6: Shipping & Arrival
 */
