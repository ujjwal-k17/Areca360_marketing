import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

const IDENTITY_NOTE =
  "The legal and trade name, the entity's registrations and identifiers, its home state and structure, registered address, age and sector — resolved and cross-checked before anything is scored.";

const INTRO =
  "CreditSense reads the counterparties flowing through the business and underwrites the credit they ask for. It is part of Areca 360, engineered as its own system so the engine could be built deep — integration is in progress.";

const HOW_IT_HELPS =
  "It turns “extend credit on reputation” into a graded, defensible call — a letter grade (A–E), a suggested limit, a confidence level, and the green and red flags behind it, each one sourced and timestamped. Something the decision-maker can act on or overrule with full context, never a number to take on faith. It re-runs on a schedule to raise an alert the moment a buyer's grade drops.";

const WHY =
  "MSME steel credit is extended blind. CreditSense makes the same call explainable, entity-aware (a partnership isn't docked for lacking a company-only filing), and tunable per tenant — and because Claude does the reading, fast enough to grade every counterparty, not just the worried ones. The operator still makes the credit call; now they make it with the flags in front of them instead of a hunch.";

type Labour = { lead: string; rest: string };

const DIVISION: Labour[] = [
  {
    lead: "Claude reads; it never scores.",
    rest: "Claude Haiku turns messy web and registry results into clean structured findings — adverse media, agency ratings, insolvency mentions, sanctions hits — with name-match filtering, under a strict rule: if it isn't in the source, it returns nothing.",
  },
  {
    lead: "A deterministic engine grades.",
    rest: "No LLM in the scoring path — a fixed, published rubric of seven weighted pillars where every grade traces to its inputs. Never a black box.",
  },
  {
    lead: "Two hard safeguards.",
    rest: "Fatal signals (dead GST, admitted insolvency, a sanctions hit) force an outright decline — they can't be averaged away. And missing data is labelled “Not available,” never estimated; below a confidence threshold the engine withholds a verdict rather than guess.",
  },
  {
    lead: "The operator decides.",
    rest: "Every grade ships with the green and red flags behind it, sourced and timestamped — so the call can be trusted, audited, or overruled with full context. The engine informs the decision; it never takes it out of your hands.",
  },
];

type CatalogGroup = {
  n: string;
  title: string;
  weight: string;
  note?: string;
  tone?: "ember";
  captures: string;
};

const CATALOG: CatalogGroup[] = [
  {
    n: "⊘",
    title: "Hard stops",
    weight: "Any one → decline",
    tone: "ember",
    captures:
      "The fatal signals — a dead or suspended tax registration, a struck-off entity, admitted insolvency, disqualified or wilful-defaulter directors, an identity that won't reconcile across registries, or personal insolvency of a proprietor or partner. Any single one forces an outright decline.",
  },
  {
    n: "01",
    title: "Compliance",
    weight: "Weight 20",
    captures:
      "Whether the tax registration is alive and filings arrive on time — return discipline over the trailing year, statutory annual filings, and consistency across every registration held under the same PAN.",
  },
  {
    n: "02",
    title: "Financial",
    weight: "Weight 20",
    captures:
      "Capital cushion and debt load, the scale of turnover and which way it is trending, and health ratios computed off the filings — leverage, interest coverage and how far payables are stretched.",
  },
  {
    n: "03",
    title: "Legal",
    weight: "Weight 25",
    captures:
      "Litigation exposure — the active case load, cheque-bounce actions weighted heaviest, insolvency petitions filed by creditors, and formal payment complaints raised against the entity.",
  },
  {
    n: "04",
    title: "Promoter / Ownership",
    weight: "Weight 15",
    captures:
      "Signals on the people behind the entity — adverse media on promoters, directors stretched across too many companies, and any disqualification or wilful-default history.",
  },
  {
    n: "05",
    title: "Reputation",
    weight: "Weight 10",
    captures:
      "Market-facing sentiment — ratings and the volume of reviews, recurring themes of not paying vendors, adverse press, and whether the trading address actually checks out.",
  },
  {
    n: "06",
    title: "Stability",
    weight: "Weight 10",
    captures:
      "How durable the business looks — years in operation, the entity structure, a real web and social presence, a marketplace footprint, and the direction of its workforce.",
  },
  {
    n: "07",
    title: "Payments",
    weight: "Weight 15 · gated",
    note: "Joins the composite only when real payment evidence exists — absence of data never reads as a negative signal.",
    captures:
      "How the buyer actually pays — days beyond terms reported by trade references, whether those suppliers would deal with them again, and self-declared or auditor-confirmed dues owed to smaller vendors.",
  },
  {
    n: "+",
    title: "Evidence-only",
    weight: "Red flags + confidence",
    note: "Drive red flags and confidence today; folding them into pillar math is a queued decision.",
    captures:
      "Auditor and going-concern signals, distress in group companies, provident-fund regularity, external credit ratings and cooperation flags, and sanctions screening.",
  },
];

export default function CreditSenseDeep() {
  return (
    <section id="creditsense" className="scroll-mt-14 border-t border-hairline">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="02">Inside CreditSense</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            The credit brain —{" "}
            <span className="text-indigo">prices the risk the paper was hiding</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/70">
            {INTRO}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="tag">Part of Areca 360</span>
            <span className="tag">Engineered separately</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ember/50 bg-ember/10 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-micro text-ember">
              Integration in progress
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="microlabel">How it helps</p>
              <p className="mt-3 font-body text-base leading-relaxed text-ink/80">
                {HOW_IT_HELPS}
              </p>
              <p className="mt-8 microlabel">Why it&apos;s transformative</p>
              <p className="mt-3 font-body text-base leading-relaxed text-ink/80">
                {WHY}
              </p>
            </div>

            <div className="border border-hairline bg-card p-6">
              <p className="microlabel text-ink">
                The division of labour — the key design choice
              </p>
              <div className="mt-5 space-y-5">
                {DIVISION.map((d) => (
                  <div key={d.lead}>
                    <p className="font-body text-sm leading-relaxed text-ink/70">
                      <span className="font-semibold text-ink">{d.lead}</span>{" "}
                      {d.rest}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Full seven-pillar rubric — collapsed by default, works without JS. */}
        <Reveal delay={0.1}>
          <details className="group mt-12 border-t border-hairline pt-6">
            <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
              <Crosshair size={10} className="shrink-0 text-ember" />
              <span className="font-mono text-[0.6875rem] uppercase tracking-micro text-ink">
                See the full seven-pillar rubric
              </span>
              <span
                aria-hidden="true"
                className="ml-auto font-mono text-xs text-steel transition-transform group-open:rotate-180"
              >
                ▾
              </span>
            </summary>

            <div className="mt-8">
              {/* Identity strip — resolved, not scored. */}
              <div className="border border-hairline bg-card px-5 py-4">
                <p className="microlabel text-ink">
                  Identity · resolved first, not scored
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink/70">
                  {IDENTITY_NOTE}
                </p>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {CATALOG.map((g) => (
                  <div
                    key={g.title}
                    className={`flex h-full flex-col border p-5 ${
                      g.tone === "ember"
                        ? "border-ember/40 bg-ember/[0.04]"
                        : "border-hairline bg-card"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono text-xs ${
                            g.tone === "ember" ? "text-ember" : "text-indigo"
                          }`}
                        >
                          {g.n}
                        </span>
                        <h4 className="font-display text-xl font-bold uppercase leading-none tracking-tight text-ink">
                          {g.title}
                        </h4>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[0.5625rem] uppercase tracking-micro ${
                          g.tone === "ember" ? "text-ember" : "text-steel"
                        }`}
                      >
                        {g.weight}
                      </span>
                    </div>
                    <p className="mt-4 font-body text-sm leading-relaxed text-ink/70">
                      {g.captures}
                    </p>
                    {g.note && (
                      <p className="mt-3 border-t border-hairline pt-2.5 font-mono text-[0.5625rem] leading-relaxed tracking-wide text-steel">
                        {g.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-5 flex items-start gap-2 font-mono text-[0.6875rem] leading-relaxed tracking-wide text-steel">
                <Crosshair size={10} className="mt-0.5 shrink-0 text-ember" />
                <span>
                  Every data point carries its source and retrieval timestamp,
                  and scores on a published band — the &ldquo;why&rdquo; behind
                  any grade is fully traceable.
                </span>
              </p>

              {/* Outputs strip */}
              <div className="mt-10 border border-navy bg-navy text-paper">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                  <Crosshair size={10} className="text-ember" />
                  <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/60">
                    Every assessment returns
                  </p>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { k: "Grade", v: "A – E" },
                    { k: "Verdict", v: "extend · conditions · advance-only · decline" },
                    { k: "Limit & terms", v: "conservative, suggested" },
                    { k: "Confidence", v: "how much is verified" },
                    { k: "Evidence", v: "fully-sourced trail" },
                  ].map((o, i) => (
                    <div
                      key={o.k}
                      className={`px-5 py-4 ${
                        i !== 0
                          ? "border-t border-white/10 lg:border-l lg:border-t-0"
                          : ""
                      }`}
                    >
                      <dt className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                        {o.k}
                      </dt>
                      <dd className="mt-1.5 font-mono text-[0.8125rem] leading-snug text-paper">
                        {o.v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-white/10 px-5 py-3 font-mono text-[0.625rem] leading-relaxed tracking-wide text-white/50">
                  The same engine re-runs on a schedule for ongoing monitoring —
                  raising alerts when a buyer&apos;s grade drops or a new red flag
                  appears.
                </p>
              </div>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  );
}
