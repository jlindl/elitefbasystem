import Script from "next/script";
import { CONSENT_KEY, GA_ID } from "../../lib/gtag";
import { GaLoader } from "./ga-loader";

/**
 * Google Analytics 4 with Consent Mode v2. Everything defaults to "denied"
 * (UK PECR), so no analytics cookies are set until the visitor accepts in the
 * cookie banner. A visitor who accepted before is restored from localStorage
 * before the tag fires, so their first page view is counted normally.
 *
 * Analytics only: the three advertising signals stay "denied" whatever the
 * visitor chooses, because this site runs no ad tags.
 */
export function GoogleAnalytics() {
  if (!GA_ID) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var c = null;
try { c = localStorage.getItem(${JSON.stringify(CONSENT_KEY)}); } catch (e) {}
gtag("consent", "default", {
  analytics_storage: c === "granted" ? "granted" : "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  wait_for_update: 500
});
gtag("js", new Date());
gtag("config", ${JSON.stringify(GA_ID)});
`;

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {init}
      </Script>
      {/* The library itself loads on first interaction (or after 8s). */}
      <GaLoader src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}
