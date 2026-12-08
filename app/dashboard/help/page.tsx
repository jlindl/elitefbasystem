import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/app/components/accordion";
import { OpenSearch } from "../_components/open-search";
import { PageHeader } from "../_components/ui/page-header";
import { getCurrentStudent } from "../_lib/get-student";

export const metadata: Metadata = {
  title: "Help - EliteFBA",
  description: "Get help and answers to common EliteFBA questions.",
};

const WHATSAPP_NUMBER = "447765977085";
const WHATSAPP_DISPLAY = "+44 7765 977085";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// Darker orange so in-text links pass WCAG AA contrast (text-accent only reaches about 2.9:1).
const LINK = "text-orange-700 underline hover:text-orange-800";

const faqs = [
  {
    id: "ask",
    title: "How do I get help or ask a question?",
    body: (
      <>
        The fastest way is to message Jakub directly on WhatsApp using the
        button at the top of this page. You&rsquo;ll usually get a reply the
        same day. For anything course-related, send the module or lesson
        you&rsquo;re on so we can point you straight to the answer.
      </>
    ),
  },
  {
    id: "structure",
    title: "How is the course structured?",
    body: (
      <>
        The course runs across nine modules, from Amazon FBA fundamentals
        through opening your seller account, product research, listing
        creation, sending stock to Amazon, launching a brand, marketing,
        expansion, and long-term maintenance. You work through each module
        lesson by lesson, and Modules 1 to 5 each finish with an exam. At the
        end of each lesson, tap Complete lesson to track your progress.
      </>
    ),
  },
  {
    id: "cost",
    title: "How much money do I need to start?",
    body: (
      <>
        Far less than most people think. The whole approach is built around a
        lean start: you test a product with a small test batch of 10 to 12
        finished bundles bought at retail, rather than spending thousands
        upfront. Beyond your test stock you&rsquo;ll need a few low-cost
        essentials (packaging supplies of roughly £30 to £50) and, before you
        send your first shipment, Amazon&rsquo;s Professional selling plan
        (£25 a month plus VAT, about £30 if you&rsquo;re not VAT-registered).
      </>
    ),
  },
  {
    id: "units",
    title: "How many units should I order for my first product?",
    body: (
      <>
        Start lean. Test demand with a small test batch of 10 to 12 finished
        bundles (so a 3-pack test means 30 to 36 single items), bought at
        retail, before committing real money. Once a product proves it sells,
        you move to buying it wholesale in larger quantities to cut your costs
        and scale. This &ldquo;validate first, scale second&rdquo; approach is
        the core of the framework and protects you from sinking cash into
        stock that doesn&rsquo;t sell.
      </>
    ),
  },
  {
    id: "company",
    title: "Do I need a limited company or VAT registration to start?",
    body: (
      <>
        No. You can start as a sole trader: on Amazon&rsquo;s sign-up form you
        choose the business type for an individual, which is separate from the
        Individual selling plan. Most new sellers aren&rsquo;t VAT-registered at
        first, but Amazon still adds 20% VAT to its fees, so build that into
        your sums. Register for Self Assessment once your trading income goes
        over £1,000 a year, and for VAT if your sales go over £90,000 in any 12
        months. Forming a limited company and registering a trade mark come
        later, once a product is proven and you&rsquo;re ready to build a
        protected brand. This is general information, not tax advice: speak to
        an accountant.
      </>
    ),
  },
  {
    id: "legal",
    title: "What do I need to register or tell the government about?",
    body: (
      <>
        <p>The main ones, roughly in the order members meet them:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <b>Self Assessment</b> with HMRC, once your trading income (sales
            before costs) goes over £1,000 in a tax year (6 April to 5 April).
          </li>
          <li>
            <b>Your records:</b> Amazon reports your sales to HMRC every
            January, so keep your own records from day one.
          </li>
          <li>
            <b>Food business registration</b> with your council, if you sell
            food or treats.
          </li>
          <li>
            <b>VAT</b>, if your sales (not your profit) go over £90,000 in any
            12 months.
          </li>
          <li>
            <b>Making Tax Digital</b> for sole traders with qualifying income
            over £50,000 (from April 2026), over £30,000 (from April 2027) or
            over £20,000 (from April 2028).
          </li>
          <li>
            <b>Identity verification</b> with Companies House, before you form
            a limited company.
          </li>
        </ul>
        <p className="mt-2">
          The official GOV.UK pages are in the Tax &amp; HMRC section of your{" "}
          <Link href="/dashboard/tools/links" className={LINK}>
            Useful Links
          </Link>
          . This is general information, not tax advice: speak to an
          accountant.
        </p>
      </>
    ),
  },
  {
    id: "food",
    title: "Can I sell food, sweets or pet treats?",
    body: (
      <>
        Yes, but with extra rules. Anyone who sells food, even only online from
        home, must register as a food business with their local council: in
        England, Wales and Northern Ireland, at least 28 days before you start
        trading (for pet food and treats, ask your council&rsquo;s trading
        standards team which registration you need). Amazon treats food,
        sweets and pet treats as expiry-dated, so every unit needs plenty of
        shelf life left when it arrives, for example at least 180 days for pet
        treats and 540 days for sweets. Amazon UK also says bundles of things
        people eat must all be the same brand and packed by that brand, or
        repackaged only with the brand&rsquo;s written permission, so message
        Jakub before you build one.
      </>
    ),
  },
  {
    id: "tools",
    title: "What tools do I actually need?",
    body: (
      <>
        Very few to begin with: Amazon Seller Central and its free Revenue
        Calculator, Helium 10&rsquo;s Chrome extension for research (start on
        the free account, which has limited X-Ray uses; the paid plan is
        optional later), and a free design tool like Canva for listing images.
        You&rsquo;ll find all of them, plus suppliers and plain-English
        definitions, in your{" "}
        <Link href="/dashboard/tools/links" className={LINK}>
          Useful Links
        </Link>
        ,{" "}
        <Link href="/dashboard/tools/suppliers" className={LINK}>
          Wholesale Suppliers
        </Link>
        , and{" "}
        <Link href="/dashboard/tools/dictionary" className={LINK}>
          Jargon Dictionary
        </Link>{" "}
        tools.
      </>
    ),
  },
  {
    id: "suppliers",
    title: "Where do I find products and suppliers?",
    body: (
      <>
        You validate cheaply with retail-bought stock first, then source the
        same product wholesale to scale. The{" "}
        <Link href="/dashboard/tools/suppliers" className={LINK}>
          Wholesale Suppliers
        </Link>{" "}
        tool lists online wholesalers by category (pet, home, toys, beauty and
        more), B2B marketplaces, directories and overseas suppliers. Before you
        order from any of them, ask in writing whether you can resell their
        products on Amazon UK, and check the brand in Seller Central in case it
        needs approval. Overseas suppliers are best left until a product is
        proven and you can meet their minimum orders.
      </>
    ),
  },
  {
    id: "jargon",
    title: "I don't understand some of the terms. Where can I look them up?",
    body: (
      <>
        Open the{" "}
        <Link href="/dashboard/tools/dictionary" className={LINK}>
          Jargon Dictionary
        </Link>{" "}
        tool. It explains every acronym and bit of jargon used across the
        course (FBA, ASIN, FNSKU, Buy Box, GTIN exemption, and many more) in
        plain English, and it&rsquo;s fully searchable.
      </>
    ),
  },
  {
    id: "progress",
    title: "How do I track my progress?",
    body: (
      <>
        At the end of each lesson, tap Complete lesson. Your dashboard shows
        how many modules you&rsquo;ve completed and the next lesson to continue
        with, and the Modules page highlights completed modules once you pass
        their exam.
      </>
    ),
  },
  {
    id: "timeline",
    title: "How long until I make my first sale?",
    body: (
      <>
        It depends on how quickly you work through validation, sourcing, and
        getting your first listing live, plus Amazon&rsquo;s account
        verification (most identity checks finish within three working days,
        but it takes longer if Amazon asks for a video call or posts you a
        code). Many students get a first
        product live within a few weeks of starting. The course is designed to
        be worked through at your own pace. Steady progress beats rushing.
      </>
    ),
  },
  {
    id: "outside-uk",
    title: "Can I follow this if I'm not in the UK?",
    body: (
      <>
        The strategy applies broadly, but the course is written around the UK
        marketplace (Amazon.co.uk), UK company and trade mark registration, and
        UK suppliers and carriers. If you&rsquo;re elsewhere, the principles still
        hold, but some specifics (taxes, registration, suppliers) will differ.
        Message Jakub on WhatsApp if you want to talk through your situation.
      </>
    ),
  },
];

export default async function HelpPage() {
  // Signed-in members only (redirects otherwise).
  await getCurrentStudent();

  return (
    <>
      <div className="mx-auto max-w-[1040px] space-y-8 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <PageHeader eyebrow="Help" title="How can we help?" description="Message Jakub directly, search the course, or browse the questions members ask most." />

        <div className="dash-rise grid gap-3 md:grid-cols-[1.4fr_1fr]" style={{ ["--i" as string]: 1 }}>
          <section className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-8">
            <div aria-hidden className="dash-grid-dark absolute inset-0 opacity-70" />
            <div aria-hidden className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full" style={{ background: "radial-gradient(circle, rgba(37,211,102,0.3), transparent 65%)" }} />
            <div className="relative">
              <p className="font-mono text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[#5ee08f]">
                <span aria-hidden>● </span>Direct line
              </p>
              <h2 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Need a hand? Message Jakub.</h2>
              <p className="mt-2 max-w-[460px] text-[0.95rem] leading-relaxed text-white/65">
                A question about a product, a listing, your account or your next step - send the lesson you&rsquo;re on and you&rsquo;ll usually
                hear back the same day.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-[0.95rem] font-semibold text-ink shadow-[0_10px_24px_-12px_rgba(37,211,102,0.9)] transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-[#1da851]"
              >
                <WhatsAppIcon size={18} /> Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="mt-3 font-mono text-[0.75rem] uppercase tracking-[0.1em] text-white/70">{WHATSAPP_DISPLAY}</p>
            </div>
          </section>

          <div className="grid gap-3">
            <OpenSearch className="spot lift group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 text-left">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-alt text-[1.25rem]" aria-hidden>🔎</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[1rem] font-semibold text-ink">Search the course</span>
                <span className="block text-[0.82rem] text-ink-muted">Lessons, terms, suppliers · ⌘K</span>
              </span>
              <span aria-hidden className="nudge text-ink-subtle">→</span>
            </OpenSearch>
            {[
              { href: "/dashboard/tools/dictionary", emoji: "📖", title: "Jargon dictionary", body: "Every term in plain English" },
              { href: "/dashboard/modules", emoji: "📘", title: "Your modules", body: "Pick up where you left off" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="spot lift group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-alt text-[1.25rem]" aria-hidden>{l.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[1rem] font-semibold text-ink">{l.title}</span>
                  <span className="block text-[0.82rem] text-ink-muted">{l.body}</span>
                </span>
                <span aria-hidden className="nudge text-ink-subtle">→</span>
              </Link>
            ))}
          </div>
        </div>

        <section className="dash-rise" style={{ ["--i" as string]: 2 }} aria-labelledby="faq">
          <h2 id="faq" className="font-display text-[1.5rem] font-medium tracking-[-0.025em] text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--shadow-soft)]">
            <Accordion items={faqs} />
          </div>
        </section>
      </div>
    </>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.768-.978zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}
