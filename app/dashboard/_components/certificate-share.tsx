"use client";

import { useState } from "react";

/**
 * Sharing tools on a public certificate page, made for phones: the native share sheet (which offers
 * Instagram, WhatsApp, Messages and the rest, with the certificate image attached), saving the image,
 * and one-tap links for LinkedIn, Facebook, X and WhatsApp.
 */
export function CertificateShare({ url, imageUrl, fileName, shareText }: { url: string; imageUrl: string; fileName: string; shareText: string }) {
  const [status, setStatus] = useState("");
  const enc = encodeURIComponent;

  async function nativeShare() {
    try {
      const blob = await (await fetch(imageUrl)).blob();
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${shareText} ${url}`, title: "My Elite FBA certificate" });
        return;
      }
      if (navigator.share) {
        await navigator.share({ text: shareText, url, title: "My Elite FBA certificate" });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setStatus("Link copied. Paste it wherever you want to share it.");
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setStatus("Sharing didn't open on this device. Use Save image or the buttons below.");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      setStatus("Couldn't copy. Press and hold the address bar to copy the link.");
    }
  }

  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${enc(shareText)}&url=${enc(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${shareText} ${url}`)}` },
  ];

  return (
    <section aria-labelledby="share-heading" className="rounded-3xl border border-black/10 bg-white p-6 sm:p-7">
      <h2 id="share-heading" className="font-display text-[1.25rem] font-semibold text-ink">
        Share your achievement
      </h2>
      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-muted">
        Post it to your Instagram story, LinkedIn or anywhere else. The link proves it&rsquo;s genuine to anyone who opens it.
      </p>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <button type="button" onClick={nativeShare} className="btn btn-primary btn-aa justify-center">
          Share
        </button>
        <a href={`${imageUrl}?download=1`} download={fileName} className="btn btn-secondary justify-center">
          Save image
        </a>
      </div>
      <ul role="list" className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full justify-center">
              {l.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} className="btn btn-secondary w-full justify-center">
            Copy link
          </button>
        </li>
      </ul>
      <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-muted">
        Instagram: tap <strong className="font-semibold text-ink">Save image</strong>, then add it to your story or a post from your photos.
      </p>
      <p role="status" className="mt-2 min-h-[1.25rem] text-[0.875rem] font-medium text-emerald-800">
        {status}
      </p>
    </section>
  );
}
