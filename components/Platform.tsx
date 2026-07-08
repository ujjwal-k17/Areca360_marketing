import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

const NODES = [
  {
    kicker: "Run",
    title: "Areca 360",
    body: "The operating system — documents, inventory and agents that run a real steel service centre.",
    tag: "Operations",
    tone: "ink" as const,
  },
  {
    kicker: "Underwrite",
    title: "CreditSense",
    body: "Part of Areca 360, engineered as its own system — it reads the counterparties flowing through the business and underwrites the credit they ask for.",
    tag: "Credit · integrating",
    tone: "ember" as const,
  },
  {
    kicker: "Become",
    title: "One platform",
    body: "A single system of record where running the business and pricing its credit are the same motion.",
    tag: "System of record",
    tone: "indigo" as const,
  },
];

const BUILT = [
  { k: "Engineered with", v: "Claude Code" },
  { k: "Models in production", v: "Haiku 4.5 · Sonnet 4.6" },
  { k: "Agent surface", v: "MCP · OAuth · RLS" },
  { k: "ERP stack", v: "React · Supabase · edge functions · Tally sync" },
  { k: "Credit stack", v: "Next.js · FastAPI · Postgres · deterministic scorer" },
];

function toneClasses(tone: "ink" | "ember" | "indigo") {
  if (tone === "ember") return "text-ember";
  if (tone === "indigo") return "text-indigo";
  return "text-ink";
}

export default function Platform() {
  return (
    <section id="platform" className="scroll-mt-14 border-t border-hairline">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="08">The platform</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            Run the business, then underwrite the credit that flows through it
          </h2>
        </Reveal>

        {/* Three-node flow: Areca 360 → CreditSense → One platform. */}
        <div className="mt-12 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {NODES.map((node, i) => (
            <div key={node.title} className="contents">
              <Reveal delay={0.1 + i * 0.05} className="h-full">
                <div className="flex h-full flex-col border border-hairline bg-card p-6">
                  <p className="microlabel">{node.kicker}</p>
                  <h3
                    className={`mt-2 font-display text-3xl font-bold uppercase leading-none tracking-tight md:text-4xl ${toneClasses(
                      node.tone,
                    )}`}
                  >
                    {node.title}
                  </h3>
                  <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-ink/70">
                    {node.body}
                  </p>
                  <div className="mt-4">
                    <span className="tag">{node.tag}</span>
                  </div>
                </div>
              </Reveal>
              {i < NODES.length - 1 && (
                <div
                  className="flex items-center justify-center py-2 lg:py-0"
                  aria-hidden="true"
                >
                  <span className="font-mono text-2xl text-steel lg:rotate-0">
                    <span className="hidden lg:inline">→</span>
                    <span className="lg:hidden">↓</span>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Why steel, why India, why now — the market frame. */}
        <Reveal delay={0.1}>
          <div className="mt-12 border-l-2 border-indigo pl-5 md:pl-6">
            <p className="microlabel text-ink">Why steel, why India, why now</p>
            <p className="mt-3 max-w-3xl font-body text-base leading-relaxed text-ink/80 md:text-lg">
              India&apos;s steel flows through thousands of MSME service centres
              and traders that still run on paper, phone calls and courage —
              trade credit is extended on reputation and a prayer. Areca 360 was
              built inside one of these businesses, by its operator, which is
              exactly why it fits. The document brain removes the paper; the
              credit brain prices the risk the paper was hiding. One proven
              single-tenant deployment is the wedge; the platform is the play.
            </p>
          </div>
        </Reveal>

        {/* How-it's-built panel. */}
        <Reveal delay={0.1}>
          <div className="mt-12 border border-navy bg-navy text-paper">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <Crosshair size={10} className="text-ember" />
              <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/60">
                How it&apos;s built
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {BUILT.map((m) => (
                <div key={m.k} className="bg-navy px-5 py-5">
                  <dt className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                    {m.k}
                  </dt>
                  <dd className="mt-2 font-mono text-base leading-snug text-paper md:text-lg">
                    {m.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
