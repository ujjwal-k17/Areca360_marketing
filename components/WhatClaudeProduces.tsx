import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Redaction from "./Redaction";
import IllustrativeNote from "./IllustrativeNote";

const INVOICE_ROWS = [
  { item: "HR Coil 2.5mm", qty: "12.40", rate: "62,500", value: "7,75,000", flag: false },
  { item: "CR Sheet 1.2mm", qty: "8.10", rate: "71,200", value: "5,76,720", flag: false },
  { item: "GP Coil 0.8mm", qty: "5.00", rate: "68,400", value: "3,08,000", flag: true },
  { item: "MS Plate 10mm", qty: "3.25", rate: "58,900", value: "1,91,425", flag: false },
];

const PILLARS: { label: string; pct: number | null }[] = [
  { label: "Compliance", pct: 78 },
  { label: "Financials", pct: 71 },
  { label: "Legal", pct: 85 },
  { label: "Promoter", pct: 74 },
  { label: "Reputation", pct: 80 },
  { label: "Stability", pct: 69 },
  { label: "Payment", pct: null },
];

function ArtifactShell({
  title,
  chips,
  children,
}: {
  title: string;
  chips?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col border border-hairline bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3">
        <p className="microlabel text-ink">{title}</p>
        {chips && (
          <div className="flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span key={c} className="tag">
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">{children}</div>
    </div>
  );
}

function ParsedInvoice() {
  return (
    <ArtifactShell title="Parsed invoice" chips={["Invoice", "CN-DN", "MTC"]}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Parsed invoice line items with quantity times rate re-derived to a value; one row flagged for an arithmetic mismatch.
          </caption>
          <thead>
            <tr className="border-b border-hairline">
              <th scope="col" className="pb-2 font-mono text-[0.5625rem] uppercase tracking-micro text-steel">
                Line item
              </th>
              <th scope="col" className="pb-2 pl-3 text-right font-mono text-[0.5625rem] uppercase tracking-micro text-steel">
                Qty × rate
              </th>
              <th scope="col" className="pb-2 pl-4 text-right font-mono text-[0.5625rem] uppercase tracking-micro text-steel">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {INVOICE_ROWS.map((r) => (
              <tr
                key={r.item}
                className={`border-b border-hairline/70 ${r.flag ? "bg-ember/[0.07]" : ""}`}
              >
                <th scope="row" className="py-2 pr-2 text-left font-body text-[0.8125rem] font-normal text-ink">
                  {r.item}
                  {r.flag && (
                    <span className="ml-1.5 align-middle font-mono text-[0.5625rem] uppercase tracking-micro text-ember">
                      ⚠ flagged
                    </span>
                  )}
                </th>
                <td className="py-2 pl-3 text-right font-mono text-[0.75rem] tabular-nums text-ink/70">
                  {r.qty}×{r.rate}
                </td>
                <td className={`py-2 pl-4 text-right font-mono text-[0.75rem] tabular-nums ${r.flag ? "text-ember" : "text-ink"}`}>
                  ₹{r.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 border-l-2 border-ember bg-ember/[0.06] px-3 py-2">
        <p className="font-mono text-[0.6875rem] leading-relaxed text-ink/80">
          <span className="text-ember">GP Coil 0.8mm</span> — arithmetic mismatch
          → <span className="font-medium text-ink">flagged &amp; classified</span>{" "}
          <span className="text-steel">(misread field)</span>
        </p>
      </div>
      <div className="mt-auto pt-3">
        <IllustrativeNote />
      </div>
    </ArtifactShell>
  );
}

function CreditVerdict() {
  return (
    <ArtifactShell title="Credit verdict" chips={["CreditSense"]}>
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-green bg-green/10">
          <span className="font-display text-3xl font-bold leading-none text-green">
            B
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-body text-sm font-semibold leading-snug text-ink">
            Extend credit — with conditions
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="microlabel">Suggested limit</span>
            <span className="flex items-center gap-1 font-mono text-sm text-ink">
              ₹ <Redaction width="4rem" label="limit masked" />
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="microlabel">Confidence</span>
            <span className="font-mono text-sm tabular-nums text-ink">82%</span>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {PILLARS.map((p) => (
          <div key={p.label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 font-mono text-[0.625rem] uppercase tracking-micro text-steel">
              {p.label}
            </span>
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-hairline/60">
              {p.pct !== null && (
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-navy"
                  style={{ width: `${p.pct}%` }}
                />
              )}
            </span>
            <span className="w-8 shrink-0 text-right font-mono text-[0.6875rem] tabular-nums text-ink/70">
              {p.pct !== null ? p.pct : "n/a"}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[0.5625rem] leading-relaxed tracking-wide text-steel">
        Payment pillar gated — no verified payment evidence yet, so it stays out
        of the score.
      </p>

      <div className="mt-4 border-t border-hairline pt-3">
        <p className="font-mono text-[0.625rem] leading-relaxed text-steel">
          Seven-pillar deterministic rubric · hard-stop overrides ·
          confidence-gated. Claude does the reading, not the number.
        </p>
      </div>
      <div className="mt-auto pt-3">
        <IllustrativeNote />
      </div>
    </ArtifactShell>
  );
}

function McpQuery() {
  return (
    <div className="flex h-full flex-col border border-navy bg-navy">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <p className="font-mono text-[0.6875rem] uppercase tracking-micro text-white/70">
          Live MCP query
        </p>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-green" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 font-mono text-[0.8125rem] leading-relaxed">
        <div className="flex items-start gap-2 text-paper/90">
          <span aria-hidden="true" className="select-none text-indigo">
            ›
          </span>
          <span>
            what&apos;s open stock &amp; ageing for{" "}
            <Redaction width="4rem" tone="light" label="customer redacted" />?
          </span>
        </div>
        <div className="mt-3 flex items-start gap-2">
          <span aria-hidden="true" className="select-none text-green">
            ⟶
          </span>
          <span className="text-paper">
            <span className="text-green">38.4 T</span>
            <span className="text-white/40"> · </span>
            ageing <span className="text-ember">41d</span>
          </span>
        </div>
        <div className="mt-3 border-t border-white/10 pt-3">
          <span className="font-mono text-[0.5625rem] uppercase tracking-micro text-white/40">
            queried over MCP · natural language · customer name redacted
          </span>
        </div>
        <div className="mt-auto pt-4">
          <IllustrativeNote tone="light" />
        </div>
      </div>
    </div>
  );
}

export default function WhatClaudeProduces() {
  return (
    <section id="proof" className="scroll-mt-14 border-t border-hairline bg-paper">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="04">What Claude produces</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            Evidence, not adjectives
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/70">
            The layer&apos;s output is inspectable: a parsed invoice that caught
            its own error, a transparent credit verdict, and a live business you
            can just ask.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl font-body text-base font-medium leading-relaxed text-ink">
            Screenshots can be staged; arithmetic cannot. Every artefact below is
            the system checking itself in public.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Reveal delay={0.1}>
            <ParsedInvoice />
          </Reveal>
          <Reveal delay={0.15}>
            <CreditVerdict />
          </Reveal>
          <Reveal delay={0.2}>
            <McpQuery />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
