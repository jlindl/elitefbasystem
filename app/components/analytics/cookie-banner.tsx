"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CONSENT_KEY, setConsent } from "../../lib/gtag";

// Per page view: the visitor reopened the banner from the footer, or has
// just answered it (which also covers browsers where storage is blocked).
let reopened = false;
let answered = false;

function subscribe(notify: () => void) {
  const onOpen = () => {
    reopened = true;
    notify();
  };
  const onChange = () => {
    answered = true;
    reopened = false;
    notify();
  };
  window.addEventListener("cookie-consent-open", onOpen);
  window.addEventListener("cookie-consent-change", onChange);
  return () => {
    window.removeEventListener("cookie-consent-open", onOpen);
    window.removeEventListener("cookie-consent-change", onChange);
  };
}

function isOpen() {
  if (reopened) return true;
  if (answered) return false;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored !== "granted" && stored !== "denied";
  } catch {
    return true; /* storage blocked: ask every visit */
  }
}

/**
 * Cookie consent banner. Accept and Reject carry equal weight (ICO guidance):
 * same size, same style. Google Analytics cookies are only set after
 * "Accept". The choice is stored in localStorage and can be reopened from the
 * footer via the "cookie-consent-open" event.
 */
export function CookieBanner() {
  // Closed on the server and during hydration, then read from localStorage.
  const open = useSyncExternalStore(subscribe, isOpen, () => false);

  if (!open) return null;

  // setConsent fires "cookie-consent-change", which closes the banner.
  const choose = (choice: "granted" | "denied") => setConsent(choice);

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[90] mx-auto max-w-[30rem] rounded-2xl border border-line bg-surface p-5 text-ink shadow-[var(--shadow-float)] md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="text-[0.9rem] leading-[1.6] text-ink-muted">
        We use cookies to see which pages help people find us. They are only
        set if you accept. See our{" "}
        <Link
          href="/privacy"
          className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="btn btn-secondary btn-sm flex-1"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="btn btn-secondary btn-sm flex-1"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

/** Small footer link that reopens the banner so visitors can change their mind. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("cookie-consent-open"))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
