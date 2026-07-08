import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Capability = {
  title: string;
  body: string;
  tag: string;
};

const DOC_BRAIN: Capability[] = [
  {
    title: "Email auto-triage",
    body: "Gmail fetch pulls invoices, CN/DN and MTCs the moment they land, then sorts them by document type before a human looks.",
    tag: "Gmail",
  },
  {
    title: "Document parsing",
    body: "Every PDF becomes structured, sourced line items — each figure traceable back to the page and box it was read from.",
    tag: "PDF → data",
  },
  {
    title: "Self-check & classify",
    body: "Qty × rate is re-derived and errors are typed: misread field, missing line, or missing document — not just flagged.",
    tag: "Verified",
  },
  {
    title: "Agent-native",
    body: "The live business is queryable in natural language over MCP — ask it about stock, ageing or dispatches directly.",
    tag: "MCP",
  },
];

const CREDIT_BRAIN: Capability[] = [
  {
    title: "Seven-pillar deterministic score",
    body: "Compliance, financials, legal, promoter, reputation, stability, payment behaviour — a fixed, published rubric where every verdict is traceable to its inputs. Never a black box.",
    tag: "7 pillars",
  },
  {
    title: "Hard-stop overrides",
    body: "Cancelled GST, admitted insolvency, a sanctions hit — fatal signals force a decline outright. A deal-breaker can never be averaged out by an otherwise-healthy score.",
    tag: "Fail-safe",
  },
  {
    title: "Confidence-gated honesty",
    body: "Missing data is labelled “Not available”, never estimated to look complete. Confidence ships beside the grade — below threshold, the engine withholds a verdict rather than guess.",
    tag: "Honest mode",
  },
  {
    title: "Entity-aware & tunable",
    body: "A company, LLP, partnership or proprietorship is judged on the rubric that applies to it — and every weight, grade band and limit factor is per-tenant credit policy.",
    tag: "Per-tenant",
  },
];

function CapabilityCard({ cap }: { cap: Capability }) {
  return (
    <div className="group flex h-full flex-col border border-hairline bg-card p-5 transition-colors hover:border-ink/40">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-body text-base font-semibold leading-snug text-ink">
          {cap.title}
        </h4>
        <Crosshair size={9} className="mt-1 shrink-0 text-hairline transition-colors group-hover:text-ember" />
      </div>
      <p className="mt-2.5 font-body text-sm leading-relaxed text-ink/70">
        {cap.body}
      </p>
      <div className="mt-4 pt-1">
        <span className="tag">{cap.tag}</span>
      </div>
    </div>
  );
}

function BrainPanel({
  eyebrow,
  title,
  status,
  statusTone,
  caps,
  columns,
}: {
  eyebrow: string;
  title: string;
  status: string;
  statusTone: "green" | "ember";
  caps: Capability[];
  columns: string;
}) {
  const statusColor =
    statusTone === "green"
      ? "border-green/40 bg-green/10 text-green"
      : "border-ember/50 bg-ember/10 text-ember";
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink pt-4">
        <div>
          <p className="microlabel">{eyebrow}</p>
          <h3 className="mt-1.5 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink md:text-4xl">
            {title}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-micro ${statusColor}`}
        >
          {status}
        </span>
      </div>
      <div className={`mt-5 grid flex-1 gap-3 ${columns}`}>
        {caps.map((cap) => (
          <CapabilityCard key={cap.title} cap={cap} />
        ))}
      </div>
    </div>
  );
}

export default function ClaudeLayer() {
  return (
    <section id="layer" className="scroll-mt-14 border-t border-hairline">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="01">The Claude layer</SectionLabel>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            One intelligence layer, <span className="text-indigo">two brains</span>
          </h2>
        </Reveal>

        {/* CLAUDE spine bar — the single layer that feeds both brains below. */}
        <Reveal delay={0.1}>
          <div id="capabilities" className="mt-10 scroll-mt-14">
            <div className="flex items-center gap-4 border border-navy bg-navy px-5 py-4 text-paper">
              <span className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
                Claude
              </span>
              <span className="h-4 w-px bg-white/20" aria-hidden="true" />
              <span className="font-mono text-[0.6875rem] uppercase tracking-micro text-white/60">
                one intelligence layer
              </span>
              <span className="ml-auto hidden font-mono text-[0.625rem] uppercase tracking-micro text-white/40 sm:inline">
                feeds ↓↓
              </span>
            </div>
            {/* Two feeder lines from the spine into each brain. */}
            <div
              aria-hidden="true"
              className="mx-auto grid max-w-[92%] grid-cols-2"
            >
              <div className="mx-auto h-6 w-px bg-hairline" />
              <div className="mx-auto h-6 w-px bg-hairline" />
            </div>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
          <Reveal delay={0.1}>
            <BrainPanel
              eyebrow="Document & Operations Brain"
              title="Doc brain"
              status="Live"
              statusTone="green"
              caps={DOC_BRAIN}
              columns="sm:grid-cols-2"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <BrainPanel
              eyebrow="Credit & Risk Brain · CreditSense"
              title="Credit brain"
              status="Integrating"
              statusTone="ember"
              caps={CREDIT_BRAIN}
              columns="sm:grid-cols-2"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-start gap-2 font-mono text-[0.6875rem] leading-relaxed tracking-wide text-steel">
            <Crosshair size={10} className="mt-0.5 shrink-0 text-ember" />
            <span>
              CreditSense is part of Areca 360, engineered separately — the
              credit-brain integration is{" "}
              <span className="text-ember">in progress</span>, not yet live.
              Claude powers the reading, not the number — the full engine is
              detailed in{" "}
              <a href="#creditsense" className="text-ink underline decoration-hairline underline-offset-2 transition-colors hover:text-indigo">
                Inside CreditSense
              </a>
              .
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
