import { SITE_LANG, SITE_NAME, SITE_URL, absoluteUrl } from "../lib/blog-config";
import { modules } from "./curriculum";
import { faqs } from "./faq";

// The home page's structured data: who runs the site, the site itself, the course
// and mentorship sold on it, and the questions answered on the page. Facts from
// the page only: no price (none is published), no ratings, no reviews. The blog
// posts' structured data points back at the organisation by its id.
export function HomeJsonLd() {
  const org = `${SITE_URL}/#organization`;
  const graph = [
    {
      "@type": "Organization",
      "@id": org,
      name: SITE_NAME,
      alternateName: "EliteFBA",
      legalName: "JMW Holdings Group Limited",
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "EliteFBA",
      url: SITE_URL,
      inLanguage: SITE_LANG,
      publisher: { "@id": org },
    },
    {
      "@type": "Course",
      "@id": `${SITE_URL}/#course`,
      name: "The Elite FBA Mentorship",
      description:
        "Direct 1-to-1 mentorship from a full-time Amazon seller: full access to the 9-module Elite FBA course, weekly 1-to-1 calls with Jakub, direct messaging, live launches and listing teardowns, and every SOP, script and template he uses.",
      url: absoluteUrl("/#mentorship"),
      inLanguage: SITE_LANG,
      educationalLevel: "Beginner",
      provider: { "@id": org },
      syllabusSections: modules.map((m) => ({ "@type": "Syllabus", name: m.title, description: m.meta })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.title,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
