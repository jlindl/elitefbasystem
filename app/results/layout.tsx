import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Results: my Amazon FBA numbers | Elite FBA",
  description:
    "Jakub's results from selling on Amazon FBA, shown in his own numbers.",
  alternates: { canonical: "/results" },
};

export default function ResultsLayout({ children }: { children: ReactNode }) {
  return children;
}
