import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Results: my Amazon FBA numbers | Elite FBA",
  description:
    "Jakub's own Amazon FBA numbers: the first £600 day, then the £3k weeks and £10k months that took him from a 9-5 to selling on Amazon full-time.",
  alternates: { canonical: "/results" },
};

export default function ResultsLayout({ children }: { children: ReactNode }) {
  return children;
}
