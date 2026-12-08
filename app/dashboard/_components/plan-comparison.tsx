"use client";

import { useState } from "react";

/** Text sizes that follow the member's reading-size setting. */
const T = {
  label: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  small: "text-[length:calc(0.85rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
  plan: "text-[length:calc(1.125rem*var(--lesson-scale,1))] md:text-[length:calc(1.25rem*var(--lesson-scale,1))]",
};

type Row = { label: string; individual: string; professional: string };

const ROWS: Row[] = [
  {
    label: "Monthly fee",
    individual: "£0 (you pay £0.75 plus VAT per item sold instead)",
    professional: "£25 a month plus VAT (about £30 if you're not VAT-registered)",
  },
  {
    label: "Per-item fee",
    individual: "£0.75 plus VAT taken from every sale",
    professional: "None (referral and FBA fees still apply on both plans)",
  },
  {
    label: "Cheaper when you sell",
    individual: "Up to 33 units a month",
    professional: "34 units a month or more",
  },
  {
    label: "New-seller incentives",
    individual: "Not available",
    professional: "Available, for example an £80 Partnered Carrier credit for your first shipments",
  },
  {
    label: "Bulk listing tools",
    individual: "No bulk uploads or inventory files",
    professional: "Bulk listing tools and reports",
  },
  {
    label: "Restricted categories",
    individual: "Can't sell in restricted categories",
    professional: "Can apply for approval in restricted categories",
  },
  {
    label: "Advertising (Sponsored Products)",
    individual: "Not available",
    professional: "Available",
  },
  {
    label: "Switching plans",
    individual: "Yes. An upgrade may be reviewed first",
    professional: "Yes, once you've left any Professional-only services",
  },
];

type Mode = "individual" | "professional";

const OPERATOR_MOVE =
  "Open your account on the Individual plan (no monthly fee) while you learn. Switch to Professional at the end of Module 4, before you create your first shipment, so any review of the upgrade has time to finish and your first shipment can use Amazon's £80 new-seller Partnered Carrier credit. To upgrade, go to Settings > Account Info > Your Services > Manage.";

const CHECKED =
  "Fees checked: November 2026, Amazon UK pricing page. Amazon updates its fees, so check sell.amazon.co.uk/pricing before you decide.";

export function PlanComparison() {
  const [mode, setMode] = useState<Mode>("professional");

  const cellClass = (m: Mode) =>
    `block px-4 py-2 md:py-4 md:border-l border-line ${T.small} leading-snug ${
      mode === m
        ? m === "individual"
          ? "bg-blue-50/70 text-blue-900 font-medium"
          : "bg-emerald-50/70 text-emerald-900 font-medium"
        : "text-ink-muted"
    }`;

  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-surface overflow-hidden">
      <div role="group" aria-label="Highlight a plan" className="grid grid-cols-2 border-b-2 border-line">
        <button
          type="button"
          aria-pressed={mode === "individual"}
          onClick={() => setMode("individual")}
          className={`p-5 text-left transition-colors duration-200 border-r-2 ${
            mode === "individual" ? "bg-blue-50 border-blue-300" : "bg-surface hover:bg-surface-alt border-line"
          }`}
        >
          <span
            className={`block font-mono ${T.label} tracking-[0.14em] uppercase ${
              mode === "individual" ? "text-blue-700" : "text-ink-subtle"
            }`}
          >
            Plan A
          </span>
          <span
            className={`mt-1 block font-display ${T.plan} font-bold leading-tight ${
              mode === "individual" ? "text-blue-900" : "text-ink"
            }`}
          >
            Individual
          </span>
          <span className={`mt-1 block ${T.small} text-ink-muted`}>No monthly fee, then £0.75 plus VAT per sale</span>
          <span
            className={`mt-2 inline-flex items-center gap-1 rounded-full bg-blue-700 px-2 py-0.5 font-semibold text-white ${T.label} ${
              mode === "individual" ? "" : "invisible"
            }`}
          >
            <span aria-hidden>✓</span> Highlighted
          </span>
        </button>
        <button
          type="button"
          aria-pressed={mode === "professional"}
          onClick={() => setMode("professional")}
          className={`p-5 text-left transition-colors duration-200 ${
            mode === "professional" ? "bg-emerald-50" : "bg-surface hover:bg-surface-alt"
          }`}
        >
          <span className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono ${T.label} tracking-[0.14em] uppercase ${
                mode === "professional" ? "text-emerald-700" : "text-ink-subtle"
              }`}
            >
              Plan B
            </span>
            <span
              className={`inline-flex h-5 px-2 items-center rounded-full bg-emerald-700 text-white font-mono ${T.label} font-bold tracking-[0.1em] uppercase`}
            >
              Operator Pick
            </span>
          </span>
          <span
            className={`mt-1 block font-display ${T.plan} font-bold leading-tight ${
              mode === "professional" ? "text-emerald-900" : "text-ink"
            }`}
          >
            Professional
          </span>
          <span className={`mt-1 block ${T.small} text-ink-muted`}>
            {"£25 a month plus VAT (about £30 if you're not VAT-registered)"}
          </span>
          <span
            className={`mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-0.5 font-semibold text-white ${T.label} ${
              mode === "professional" ? "" : "invisible"
            }`}
          >
            <span aria-hidden>✓</span> Highlighted
          </span>
        </button>
      </div>

      <div role="table" aria-label="Individual and Professional plans compared">
        <div role="rowgroup" className="hidden md:block">
          <div role="row" className="grid grid-cols-[1.1fr_1fr_1fr] bg-slate-50 border-b-2 border-line">
            <span role="columnheader" className={`px-4 py-3 font-mono ${T.label} tracking-[0.14em] uppercase text-ink-subtle`}>
              Feature
            </span>
            <span
              role="columnheader"
              className={`px-4 py-3 font-mono ${T.label} tracking-[0.14em] uppercase text-blue-700 border-l border-line`}
            >
              Individual
            </span>
            <span
              role="columnheader"
              className={`px-4 py-3 font-mono ${T.label} tracking-[0.14em] uppercase text-emerald-700 border-l border-line`}
            >
              Professional
            </span>
          </div>
        </div>

        <div role="rowgroup">
          {ROWS.map((row, i) => (
            <div
              role="row"
              key={row.label}
              className={`grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1fr] pb-2 md:pb-0 ${
                i % 2 === 0 ? "bg-white" : "bg-slate-50/40"
              } ${i < ROWS.length - 1 ? "border-b border-line" : ""}`}
            >
              <span
                role="rowheader"
                className={`flex items-center px-4 pt-3 pb-1 md:py-4 font-display font-semibold text-ink ${T.body}`}
              >
                {row.label}
              </span>
              <span role="cell" className={cellClass("individual")}>
                <span className={`md:hidden block font-mono ${T.label} tracking-[0.12em] uppercase text-blue-700`}>
                  Individual
                </span>
                <span className="block">{row.individual}</span>
              </span>
              <span role="cell" className={cellClass("professional")}>
                <span className={`md:hidden block font-mono ${T.label} tracking-[0.12em] uppercase text-emerald-700`}>
                  Professional
                </span>
                <span className="block">{row.professional}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 py-4 bg-gradient-to-r from-amber-50 to-amber-50/40 border-t-2 border-amber-200">
        <div className="flex items-start gap-3">
          <span aria-hidden className="text-2xl flex-shrink-0 leading-none">
            🎯
          </span>
          <div>
            <h4 className={`font-display font-bold text-amber-900 ${T.body}`}>The Operator Move</h4>
            <p className={`${T.small} text-amber-900/90 leading-relaxed mt-1`}>{OPERATOR_MOVE}</p>
          </div>
        </div>
      </div>
      <p className={`px-5 py-3 border-t border-line ${T.label} text-ink-subtle`}>{CHECKED}</p>
    </div>
  );
}
