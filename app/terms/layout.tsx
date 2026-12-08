import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms and Conditions | Elite FBA",
  description:
    "The terms that apply to Elite FBA's website and mentorship programmes, run by JMW Holdings Group Limited.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({ children }: { children: ReactNode }) {
  return children;
}
