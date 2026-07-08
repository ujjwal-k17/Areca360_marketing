import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

const PILLARS = [
  "Compliance",
  "Financials",
  "Legal",
  "Promoter",
  "Reputation",
  "Stability",
  "Payment",
];

const HARD_STOPS = [
  "Cancelled GST registration",
  "Admitted insolvency",
  "Sanctions-list hit",
  "Promoter identity mismatch",
];

const OUTPUTS = [
  { k: "Grade", v: "A – E" },
  { k: "Verdict", v: "extend · conditions · advance-only · decline" },
  { k: "Limit & terms", v: "conservative, suggested" },
  { k: "Confidence", v: "how much is verified" },
  { k: "Evidence", v: "fully-sourced trail" },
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
          {/* What Claude does */}
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col border border-hairline bg-card p-6">
              <p className="microlabel">What Claude does</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink">
                Claude reads
              </h3>
              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Courts &amp; insolvency — IBBI · NCLT
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Search results from the IBBI and NCLT sites, read to answer
                    one question: is there a CIRP admission order or an IBC §9
                    petition against this exact company — not a namesake?
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Adverse media — news search
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    News hits on the company — fraud, default, insolvency,
                    raids, cheque bounce. Claude counts only actual reporting
                    of wrongdoing, discarding namesakes, the company&apos;s own
                    marketing and boilerplate mentions. Promoter-level press is
                    next in the pipeline.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Reputation — Google review texts
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Actual review texts, read for payment-complaint themes —
                    distinct reviews saying the business doesn&apos;t pay, or
                    delays, its vendors, suppliers or staff.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Rating agencies — CRISIL · ICRA · CARE · India Ratings
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Agency pages, read for the counterparty&apos;s current
                    credit rating and the &ldquo;Issuer Not Cooperating&rdquo;
                    flag.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Never the number
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Structured feeds stay deterministic: GSTN and MCA data
                    arrive over APIs, and UN / OFAC sanctions screening is
                    conservative list-matching — no LLM anywhere near it.
                    Claude&apos;s reading enters the engine as sourced
                    evidence; the score itself is never generated.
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
                    A fixed, published rubric — seven pillars
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PILLARS.map((p) => (
                      <span key={p} className="tag">
                        {p}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[0.625rem] leading-relaxed tracking-wide text-steel">
                    Payment is gated — it only enters the score when real
                    payment evidence exists, so missing data never masquerades
                    as a negative signal.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Hard stops
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {HARD_STOPS.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 font-body text-sm text-ink/70"
                      >
                        <Crosshair size={8} className="shrink-0 text-ember" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink/70">
                    Any of these forces an automatic decline — a deal-breaker
                    can never be averaged out by an otherwise-healthy score.
                  </p>
                </div>
                <div>
                  <h4 className="font-body text-base font-semibold text-ink">
                    Honest, entity-aware, per-tenant
                  </h4>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/70">
                    Missing data is labelled &ldquo;Not available&rdquo;, never
                    estimated; below a confidence threshold the grade is
                    withheld. A company, LLP, partnership or proprietorship is
                    judged on the rubric that applies to it. And every weight,
                    grade band and limit factor is configuration — each tenant
                    encodes its own credit policy.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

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
              {OUTPUTS.map((o, i) => (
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
