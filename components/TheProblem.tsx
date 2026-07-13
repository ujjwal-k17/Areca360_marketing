import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Pain = { lead: string; rest: string };

const PAINS: Pain[] = [
  {
    lead: "A misread tonne or rate is keyed straight into the ERP.",
    rest: "Quantity in TO entered as pieces, a rate off by a digit — and it's now in your GST return, your stock valuation, and the customer's bill. The error surfaces weeks later, in a dispute.",
  },
  {
    lead: "One dropped line on a 100-line credit note is under-claimed input tax.",
    rest: "Nobody re-adds a hundred rows by hand before posting. So they don't — and the ITC is left on the table.",
  },
  {
    lead: "Reconciliation is manual, so the ERP lags reality.",
    rest: "Books catch up to operations days behind, and by then DSO has crept and working capital is stuck in coil nobody flagged as ageing.",
  },
  {
    lead: "Credit goes out on reputation and a prayer.",
    rest: "The ERP shows what a customer owes, not whether they'll pay. On 2–4% net margins, a single bad debtor erases months of contribution — and the risk was sitting in documents the ERP never read.",
  },
];

const INTRO =
  "A service centre already runs on an ERP. The problem isn't the absence of a system — it's everything the system can't do for itself. The ERP holds the ledger, but it doesn't read the supplier invoice, reconcile the mill certificate, re-check the credit note, or judge the counterparty, and the gap between what the ERP records and what actually moved is where the money quietly goes:";

const OUTRO =
  "None of this is a people problem, and it's not a missing-software problem — it's the manual layer around the ERP — the reading, the reconciling, the judging — that exceeds what keying by hand can do accurately. Errors there don't stay operational; they land in tax, in margin, and in bad debt.";

export default function TheProblem() {
  return (
    <section id="problem" className="scroll-mt-14 border-t border-hairline bg-paper">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-steel">
            <Crosshair size={10} className="shrink-0 text-ember" />
            <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
              The problem
            </span>
            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            An ERP records the business — the gap between it and reality{" "}
            <span className="text-indigo">leaks into the P&amp;L</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-5 max-w-3xl font-body text-base leading-relaxed text-ink/80 md:text-lg">
            {INTRO}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PAINS.map((p, i) => (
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

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl border-l-2 border-ember pl-5 font-body text-base leading-relaxed text-ink/80">
            {OUTRO}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
