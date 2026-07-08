import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

const IDENTITY_NOTE =
  "The legal and trade name, the entity's registrations and identifiers, its home state and structure, registered address, age and sector — resolved and cross-checked before anything is scored.";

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
          <SectionLabel index="03">Inside CreditSense</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            The credit brain — built separately,{" "}
            <span className="text-indigo">integrating in</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/70">
            CreditSense is part of Areca 360 — engineered as its own system so
            the credit engine could be built deep and rigorous, and now being
            integrated into the platform. Like the rest of the build, it&apos;s
            developed with Claude Code. The division of labour is deliberate:
            Claude does the reading, a deterministic engine does the number.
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

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* Division of labour */}
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col border border-hairline bg-card p-6">
              <p className="microlabel">Division of labour</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink">
                The scorer is not an LLM
              </h3>
              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Deterministic by construction
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    The scoring engine is a fixed, published rubric — no ML and
                    no LLM anywhere in the scoring path.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Claude works upstream, as extraction
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Claude Haiku reads messy search and web results and turns
                    them into clean structured fields — an adverse-media hit, a
                    rating pulled off an agency page — plus name-match
                    filtering and the narrative comfort / discomfort text.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Never the number
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Claude produces some of the data points in the catalog
                    below — it never decides the score. Every verdict stays
                    explainable and defensible.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Regression-pinned personas
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Five synthetic companies — from a clean A to a hard-stop
                    insolvency — form a permanent regression suite. Every code
                    change must reproduce their grades exactly; drift on any
                    persona fails the build. The scoring engine is tested like
                    flight software, not tuned like a demo.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* What the engine does */}
          <Reveal delay={0.15} className="h-full">
            <div className="flex h-full flex-col border border-hairline bg-card p-6">
              <p className="microlabel">What the engine does</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink">
                The engine decides
              </h3>
              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Honest by construction
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Missing data is labelled &ldquo;Not available&rdquo;, never
                    estimated to look complete. Confidence ships beside the
                    grade — below a threshold, the verdict is withheld rather
                    than guessed.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Entity-aware
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    A company, LLP, partnership or proprietorship is judged on
                    the rubric that applies to it — a partnership is never
                    docked for lacking a company-only filing.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Per-tenant policy
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Every weight, grade band and limit factor is configuration
                    — each tenant encodes its own credit policy, and changes
                    apply only to future assessments.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Claude reads the open web, deterministically checked
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Adverse media, agency ratings, insolvency mentions, sanctions
                    screening — Claude Haiku turns messy indexed-web results into
                    structured findings with name-match filtering, under a strict
                    null-plus-reason discipline: if it isn&apos;t in the source,
                    it returns nothing. Extraction is Claude&apos;s job; judgment
                    never is.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Data catalog — everything the engine captures and scores on. */}
        <Reveal delay={0.1}>
          <div className="mt-14">
            <p className="microlabel">The data catalog</p>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink md:text-4xl">
              What the engine scores on
            </h3>
            <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-ink/70">
              Identity is resolved first, then every captured data point is
              scored on a published band — grouped in seven weighted pillars.
            </p>
          </div>
        </Reveal>

        {/* Identity strip — resolved, not scored. */}
        <Reveal delay={0.1}>
          <div className="mt-6 border border-hairline bg-card px-5 py-4">
            <p className="microlabel text-ink">
              Identity · resolved first, not scored
            </p>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink/70">
              {IDENTITY_NOTE}
            </p>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOG.map((g, i) => (
            <Reveal key={g.title} delay={0.05 + (i % 3) * 0.05} className="h-full">
              <div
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
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-5 flex items-start gap-2 font-mono text-[0.6875rem] leading-relaxed tracking-wide text-steel">
            <Crosshair size={10} className="mt-0.5 shrink-0 text-ember" />
            <span>
              Every data point carries its source and retrieval timestamp, and
              scores on a published band — the &ldquo;why&rdquo; behind any
              grade is fully traceable.
            </span>
          </p>
        </Reveal>

        {/* Outputs strip */}
        <Reveal delay={0.1}>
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
        </Reveal>
      </div>
    </section>
  );
}
