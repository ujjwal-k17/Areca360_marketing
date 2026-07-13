import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Tile = {
  n: string;
  tag: string;
  title: string;
  body: ReactNode;
};

const TILES: Tile[] = [
  {
    n: "01",
    tag: "Builder",
    title: "Claude as the builder",
    body: (
      <>
        The entire platform — ERP and credit engine — is engineered, debugged
        and extended with Claude Code. The loop that builds the product and the
        loop that operates it are both Claude.
      </>
    ),
  },
  {
    n: "02",
    tag: "Runtime",
    title: "Claude in the runtime",
    body: (
      <>
        Haiku 4.5 and Sonnet 4.6 parse every supplier document in production —
        invoices, credit/debit notes, mill test certificates — on a schedule,
        unattended.
      </>
    ),
  },
  {
    n: "03",
    tag: "Routing",
    title: "Two-tier model routing",
    body: (
      <>
        Haiku pre-classifies cheap and fast; extraction escalates to Sonnet only
        for the hard documents — credit notes past 100 line items. Cost matched
        to difficulty, not &ldquo;biggest model for everything.&rdquo;
      </>
    ),
  },
  {
    n: "04",
    tag: "Guardrails",
    title: "Claude behind guardrails",
    body: (
      <>
        Every extraction is re-derived against a hard identity — qty × rate =
        taxable value — and errors are typed: misread field, dropped line,
        missing document. AI plus deterministic verification.
      </>
    ),
  },
  {
    n: "05",
    tag: "Agent surface (internal)",
    title: "Claude as the team's interface",
    body: (
      <>
        Anyone on the team asks the live business in plain language — stock,
        ageing, open orders — instead of digging through screens or pinging the
        back office. Answered over MCP as the signed-in user, under row-level
        security.
      </>
    ),
  },
];

export default function ClaudeInventory() {
  return (
    <section
      id="inventory"
      className="scroll-mt-14 border-t border-hairline bg-paper"
    >
      <div className="shell py-12 md:py-16">
        <Reveal>
          <div className="flex items-center gap-3 text-steel">
            <Crosshair size={10} className="shrink-0 text-ember" />
            <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
              Where Claude sits in this system
            </span>
            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-5 max-w-3xl font-body text-base leading-relaxed text-ink/80 md:text-lg">
            Claude is not a feature bolted on — it is the{" "}
            <span className="font-medium text-ink">build tool</span>, the{" "}
            <span className="font-medium text-ink">intelligence layer</span>, and
            the <span className="font-medium text-ink">agent surface</span> into
            the business. Five distinct, engineered uses:
          </p>
        </Reveal>

        <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
          {TILES.map((t, i) => (
            <Reveal key={t.n} className="bg-card" delay={0.05 + Math.min(i, 4) * 0.04}>
              <div className="flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-indigo">{t.n}</span>
                  <span className="font-mono text-[0.5625rem] uppercase tracking-micro text-steel">
                    {t.tag}
                  </span>
                </div>
                <h3 className="mt-3 font-body text-[0.9375rem] font-semibold leading-snug text-ink">
                  {t.title}
                </h3>
                <p className="mt-2 font-body text-[0.8125rem] leading-relaxed text-ink/70">
                  {t.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
