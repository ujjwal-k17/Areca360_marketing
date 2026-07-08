import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

function Code({ children }: { children: ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-sm bg-ink/[0.06] px-1 py-px font-mono text-[0.8125em] text-ink">
      {children}
    </span>
  );
}

type Build = {
  n: string;
  title: string;
  body: ReactNode;
  tag: string;
  flagship?: boolean;
};

const BUILDS: Build[] = [
  {
    n: "01",
    title: "AI document intelligence",
    flagship: true,
    body: (
      <>
        Unstructured mill PDFs become clean, structured, reconciled data — no
        human keying. Supplier emails auto-sync from Gmail; every invoice,
        credit/debit note and mill test certificate is parsed by Claude into
        typed rows in the database. The industry&apos;s paper problem, turned
        into a data asset.
      </>
    ),
    tag: "Gmail → Claude → typed rows",
  },
  {
    n: "02",
    title: "Two-tier model routing",
    body: (
      <>
        A multi-stage pipeline, not a single prompt. Claude Haiku 4.5
        pre-classifies every document — cheap and fast. Extraction then routes
        by type, escalating to Claude Sonnet 4.6 for the hard ones:
        credit/debit notes running past 100 line items. Two models, matched to
        cost versus difficulty — not &ldquo;send everything to the biggest
        model.&rdquo;
      </>
    ),
    tag: "Haiku 4.5 · Sonnet 4.6",
  },
  {
    n: "03",
    title: "Domain rules + arithmetic self-verification",
    body: (
      <>
        The parser encodes steel-document rules — read{" "}
        <Code>Quantity-TO</Code> tonnes, not <Code>Quantity-NO</Code> piece
        counts; check column order; normalise formats — then reconciles
        Claude&apos;s output against a hard identity:{" "}
        <Code>qty × rate = taxable value</Code>. Extraction errors are caught
        and classified — misread field, dropped line, or missing document. AI
        plus deterministic guardrails, so the numbers are trustworthy rather
        than &ldquo;whatever the model said.&rdquo;
      </>
    ),
    tag: "AI + guardrails",
  },
  {
    n: "04",
    title: "Agent-native — the ERP is callable by AI assistants",
    body: (
      <>
        An OAuth-protected MCP server exposes live business tools —{" "}
        <Code>inventory_summary</Code>, <Code>list_open_orders</Code> — so
        external AI agents (Claude, ChatGPT) query the actual business as the
        signed-in user, under row-level security. The ERP isn&apos;t just
        AI-assisted; it&apos;s an AI-queryable data source, positioned for the
        agentic shift.
      </>
    ),
    tag: "MCP · OAuth · RLS",
  },
  {
    n: "05",
    title: "In-app conversational AI",
    body: (
      <>
        An inventory-chat function brings natural-language Q&amp;A directly
        onto live inventory data — ask about stock, grades and ageing the way
        you&apos;d ask a colleague.
      </>
    ),
    tag: "Inventory chat",
  },
  {
    n: "06",
    title: "Production-grade AI-ops discipline",
    body: (
      <>
        What separates this from a demo: the AI runs on a schedule, at scale,
        with the failure modes actually handled — per-document attempt caps
        against runaway token spend, arithmetic reconciliation for accuracy,
        model routing for cost, and queue-and-retry design for resilience. AI
        used as dependable infrastructure.
      </>
    ),
    tag: "Capped · reconciled · retried",
  },
  {
    n: "07",
    title: "AI-built and AI-maintained",
    body: (
      <>
        The application itself is majorly built with Claude Code — engineered,
        debugged and extended by Claude. The loop that builds the product and
        the loop that operates it are both AI-driven, end to end.
      </>
    ),
    tag: "Claude Code",
  },
];

export default function Areca360Deep() {
  return (
    <section id="areca360" className="scroll-mt-14 border-t border-hairline">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="02">Inside Areca 360</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            Seven AI builds inside <span className="text-indigo">the ERP</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/70">
            Not a wrapper around one prompt — seven engineered AI systems, each
            doing a real job inside a running steel service centre.
          </p>
        </Reveal>

        <div className="mt-12">
          {BUILDS.map((b, i) => (
            <Reveal key={b.n} delay={0.05 + Math.min(i, 3) * 0.04}>
              <div className="group grid gap-3 border-t border-hairline py-7 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:gap-6">
                <span className="font-mono text-sm leading-6 text-indigo">
                  {b.n}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-bold uppercase leading-none tracking-tight text-ink md:text-2xl">
                      {b.title}
                    </h3>
                    {b.flagship && (
                      <span className="inline-flex items-center gap-1.5 border border-ember/50 bg-ember/10 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-micro text-ember">
                        <Crosshair size={7} className="text-ember" />
                        Flagship
                      </span>
                    )}
                  </div>
                  <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-ink/70">
                    {b.body}
                  </p>
                </div>
                <div className="md:pt-1">
                  <span className="tag">{b.tag}</span>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-hairline" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
