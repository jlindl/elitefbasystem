"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { issueFirstSaleCertificate, type IssueResult } from "../_lib/certificate-issue";

const field = "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[1rem] text-ink placeholder:text-ink-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-700";
const label = "text-[0.9375rem] font-semibold text-ink";

function message(r: Extract<IssueResult, { ok: true }>) {
  return `Congratulations on your first sale, ${r.firstName}! 🎉 Here's your Elite FBA First Sale certificate. Open it to save the image or share it on your socials: ${r.url}`;
}

export function IssueCertificateForm({ today }: { today: string }) {
  const [result, action, pending] = useActionState(issueFirstSaleCertificate, null);
  const err = result && !result.ok ? result : null;
  const ok = result?.ok ? result : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <form action={action} className="space-y-5 rounded-3xl border border-line bg-surface p-5 sm:p-6" noValidate>
        <div className="space-y-2">
          <label htmlFor="cert-name" className={label}>Member&rsquo;s full name</label>
          <input id="cert-name" name="name" required autoComplete="off" className={field} placeholder="As it should appear on the certificate"
            aria-invalid={err?.field === "name" || undefined} aria-describedby={err?.field === "name" ? "issue-error" : undefined} />
        </div>
        <div className="space-y-2">
          <label htmlFor="cert-day" className={label}>Date of their first sale</label>
          <input id="cert-day" name="day" type="date" required defaultValue={today} max={today} className={field}
            aria-invalid={err?.field === "day" || undefined} aria-describedby={err?.field === "day" ? "issue-error" : undefined} />
        </div>
        <div className="space-y-2">
          <label htmlFor="cert-phone" className={label}>
            Their mobile number <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input id="cert-phone" name="phone" type="tel" inputMode="tel" autoComplete="off" className={field} placeholder="07700 900123"
            aria-invalid={err?.field === "phone" || undefined} aria-describedby={err?.field === "phone" ? "issue-error" : "phone-hint"} />
          <p id="phone-hint" className="text-[0.875rem] text-ink-muted">With a number, the WhatsApp and text buttons open a chat with them directly. Not saved anywhere.</p>
        </div>
        {err && (
          <p id="issue-error" role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-[0.9375rem] font-medium text-rose-800">
            {err.error}
          </p>
        )}
        <button type="submit" className="btn btn-primary btn-aa w-full" disabled={pending}>
          {pending ? "Creating certificate…" : "Create certificate"}
        </button>
      </form>

      <section aria-labelledby="issued-heading" className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        {ok ? (
          <IssuedPanel key={`${ok.certId}-${ok.phone ?? ""}`} ok={ok} />
        ) : (
          <>
            <h2 id="issued-heading" className="font-display text-[1.375rem] font-semibold text-ink">How it works</h2>
            <ol className="mt-3 space-y-2.5 text-[1rem] leading-relaxed text-ink-muted">
              <li>1. Check the member&rsquo;s first sale (a screenshot of the order is enough).</li>
              <li>2. Enter their name exactly as they want it printed, and the date.</li>
              <li>3. Send it to their phone. The link opens their certificate with buttons to save the image and share it on Instagram, LinkedIn, Facebook, X or WhatsApp.</li>
            </ol>
            <p className="mt-4 text-[0.9375rem] text-ink-muted">
              Every certificate is digitally signed: anyone who opens the link sees it&rsquo;s genuine, and it can&rsquo;t be edited.
            </p>
          </>
        )}
      </section>
    </div>
  );
}

function IssuedPanel({ ok }: { ok: Extract<IssueResult, { ok: true }> }) {
  const [text, setText] = useState(() => message(ok));
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <h2 id="issued-heading" ref={heading} tabIndex={-1} className="font-display text-[1.375rem] font-semibold text-ink outline-none">
        Ready to send to {ok.firstName}
      </h2>
      <p className="mt-1 text-[0.9375rem] text-ink-muted">Certificate {ok.certId}</p>
      {/* eslint-disable-next-line @next/next/no-img-element -- generated certificate image */}
      <img src={ok.imageUrl} alt={`First Sale certificate for ${ok.name}`} className="mt-4 w-full rounded-xl ring-1 ring-black/10" />
      <label htmlFor="cert-message" className={`${label} mt-5 block`}>Message</label>
      <textarea id="cert-message" value={text} onChange={(e) => setText(e.target.value)} rows={4} className={`${field} mt-2 resize-y`} />
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <a className="btn btn-primary btn-aa justify-center" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${ok.phone ?? ""}?text=${encodeURIComponent(text)}`}>
          Send on WhatsApp
        </a>
        <a className="btn btn-secondary justify-center" href={`sms:${ok.phone ? "+" + ok.phone : ""}?&body=${encodeURIComponent(text)}`}>
          Send as a text message
        </a>
        <button type="button" onClick={copy} className="btn btn-secondary justify-center">
          {copied ? "Copied" : "Copy message"}
        </button>
        <a className="btn btn-secondary justify-center" href={ok.url} target="_blank" rel="noopener noreferrer">
          Open their certificate
        </a>
      </div>
      <p className="sr-only" aria-live="polite">{copied ? "Message copied" : ""}</p>
    </>
  );
}
