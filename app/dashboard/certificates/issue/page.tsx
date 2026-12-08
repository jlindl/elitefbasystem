import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IssueCertificateForm } from "../../_components/issue-certificate-form";
import { ukDay } from "../../_lib/certificate-defs";
import { canIssueCertificates } from "../../_lib/certificate-issuers";
import { getCurrentStudent } from "../../_lib/get-student";

export const metadata: Metadata = {
  title: "Issue a certificate - EliteFBA",
  robots: { index: false, follow: false },
};

export default async function IssueCertificatePage() {
  // Signed-in members only (redirects otherwise).
  await getCurrentStudent();
  // Members never see this page; it simply doesn't exist for them.
  if (!(await canIssueCertificates())) notFound();

  return (
    <>
      <div className="mx-auto max-w-[1120px] space-y-8 px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <header>
          <p className="text-[0.9375rem] font-semibold text-orange-800">For Jakub</p>
          <h1 className="mt-1 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.5rem]">
            Award a First Sale certificate
          </h1>
          <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-muted">
            When a member makes their first sale, create their certificate here and send it straight to their phone.
          </p>
        </header>
        <IssueCertificateForm today={ukDay(new Date())} />
      </div>
    </>
  );
}
