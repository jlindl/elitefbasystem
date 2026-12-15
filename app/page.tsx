import { About } from "./components/about";
import { Community } from "./components/community";
import { Curriculum } from "./components/curriculum";
import { FbaExplainer } from "./components/fba-explainer";
import { Faq } from "./components/faq";
import { FinalCta } from "./components/final-cta";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { Mentorship } from "./components/mentorship";
import { Nav } from "./components/nav";
import { Pillars } from "./components/pillars";
import { Pricing } from "./components/pricing";
import { Problem } from "./components/problem";
import { SocialProof } from "./components/social-proof";
import { WhoFor } from "./components/who-for";
import { HomeJsonLd } from "./components/home-json-ld";
import type { Metadata } from "next";

// Self-referencing canonical (14 Nov 2026): without it Google treated
// https://elitefba.co.uk/ as the main version and left the home page unindexed.
export const metadata: Metadata = {
  // Leads with the brand: "fba elite" and "elitefba" searches showed the home page around
  // position 7 under a title that never named Elite FBA (Dec 2026).
  title: { absolute: "Elite FBA | 1-to-1 Amazon FBA Mentorship and Course (UK)" },
  // Names the course as well as the mentorship (the layout's default never did).
  description:
    "Elite FBA: 1-to-1 Amazon FBA mentorship and a 9-module course from a full-time Amazon seller. Weekly calls with Jakub, every SOP he uses, limited spots.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <FbaExplainer />
        <Problem />
        <Pillars />
        <Curriculum />
        <Mentorship />
        <Community />
        <About />
        <WhoFor />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
