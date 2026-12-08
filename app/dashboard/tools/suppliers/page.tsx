import type { Metadata } from "next";
import { BackToTop } from "../../_components/back-to-top";
import { LinkDirectory, type DirectoryItem } from "../../_components/link-directory";
import { PageHeader } from "../../_components/ui/page-header";
import { getCurrentStudent } from "../../_lib/get-student";
import suppliers from "../../_lib/suppliers.json";

export const metadata: Metadata = {
  title: "Wholesale Suppliers - EliteFBA",
  description:
    "Online wholesale suppliers and marketplaces: general directories, UK wholesalers, liquidation stock, and overseas/Chinese suppliers.",
};

export default async function SuppliersPage() {
  // Signed-in members only (redirects otherwise).
  await getCurrentStudent();

  return (
    <>
      <div className="mx-auto max-w-[1240px] space-y-6 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <PageHeader
          eyebrow={`Toolkit · ${suppliers.length} suppliers`}
          title="Wholesale suppliers"
          description="B2B marketplaces, directories, UK wholesalers by category, liquidation stock and overseas suppliers. Links open in a new tab. Supplier details checked November 2026."
        />
        <aside className="dash-rise flex gap-4 rounded-2xl border border-accent/25 bg-accent-soft/60 p-5" style={{ ["--i" as string]: 1 }}>
          <span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[1.2rem] shadow-sm">
            💡
          </span>
          <p className="text-[0.92rem] leading-relaxed text-ink">
            <b>The lean way:</b> validate a product with a small batch of retail-bought test stock first, then move to wholesale once it sells.
            Overseas suppliers are best left until a product is proven and you can meet their minimum orders.
          </p>
        </aside>
        <section aria-labelledby="before-order-h" className="dash-rise rounded-2xl border border-line bg-surface p-5 sm:p-6" style={{ ["--i" as string]: 2 }}>
          <h2 id="before-order-h" className="font-display text-[1.125rem] font-semibold text-ink">
            Before you order from a new supplier
          </h2>
          <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-muted">
            A supplier being on this list doesn&rsquo;t mean you can sell its stock on Amazon. Run these four checks first.
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-[0.92rem] leading-relaxed text-ink marker:font-semibold">
            <li>
              <b>Ask in writing:</b> &ldquo;Can I resell your products on Amazon UK?&rdquo; Keep the reply. Some marketplaces and brands don&rsquo;t
              allow it.
            </li>
            <li>
              <b>Check the brand in Seller Central:</b> search for it under Add a Product. A message that you need approval, or an Apply to sell
              button, means you can&rsquo;t sell it yet.
            </li>
            <li>
              <b>Check the supplier itself:</b> look it up on Companies House and check its VAT number on GOV.UK. Confirm its bank details by
              phone before you pay, start with a small order and pay by card where you can.
            </li>
            <li>
              <b>Get a proper invoice:</b> a final VAT invoice (not just a proforma) in the exact name and address on your Amazon account, listing
              each product and quantity. Keep it: Amazon can ask for invoices, and shop receipts won&rsquo;t get you approved for restricted
              brands.
            </li>
          </ol>
        </section>
        <LinkDirectory items={suppliers as DirectoryItem[]} noun="supplier" placeholder="Search a supplier or marketplace…" />
      </div>
      <BackToTop />
    </>
  );
}
