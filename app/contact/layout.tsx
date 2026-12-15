import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Elite FBA: questions about the mentorship",
  description:
    "Ask Jakub a question about the Elite FBA mentorship or the 9-module Amazon FBA course. Send a message below and get a straight answer before you apply.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
