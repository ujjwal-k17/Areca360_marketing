import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Point = { lead: string; rest: string };

const POINTS: Point[] = [
  {
    lead: "Document to data, zero keying.",
    rest: "Every invoice, CN/DN and MTC becomes structured, sourced line items — each figure traceable to the page and box it was read from. The manual layer around the ERP becomes a data asset.",
  },
  {
    lead: "The arithmetic checks itself.",
    rest: "Qty × rate = taxable value is re-derived on every extraction. A mismatch is caught and typed — misread field, dropped line, missing document — before it reaches the books.",
  },
  {
    lead: "Reconciliation is continuous, not a scramble.",
    rest: "Operations and the ledger stay in step daily, so ageing and DSO are visible while they can still be acted on.",
  },
  {
    lead: "Risk is priced before credit ships.",
    rest: "The layer that reads the counterparty's documents will underwrite the credit they ask for — a traceable verdict in place of a prayer.",
  },
];

export default function WhatChanges() {
  return (
    <section id="value" className="scroll-mt-14 border-t border-hairline">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-steel">
            <Crosshair size={10} className="shrink-0 text-ember" />
            <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
              The value
            </span>
            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            What changes when{" "}
            <span className="text-indigo">Claude runs it</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.lead} delay={0.05 + (i % 2) * 0.05} className="h-full">
              <div className="flex h-full flex-col border border-hairline bg-card p-5">
                <p className="font-body text-sm leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink">{p.lead}</span>{" "}
                  {p.rest}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
