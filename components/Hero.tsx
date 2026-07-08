import CoilRing from "./CoilRing";
import Reveal from "./Reveal";

const SPEC = [
  { k: "Status", v: "Live · single-tenant" },
  { k: "Stack", v: "React · Supabase · Claude" },
  { k: "AI surfaces", v: "Gmail · parse · MCP · credit" },
  { k: "Record", v: "verified" },
];

export default function Hero() {
  return (
    <section id="main" className="relative overflow-hidden">
      {/* Ambient coil motif bleeding off the right edge — the page's signature graphic. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 hidden w-[560px] opacity-[0.5] lg:block xl:-right-10"
      >
        <CoilRing rings={12} spin className="h-full w-full" />
      </div>

      <div className="shell relative pb-14 pt-16 md:pb-20 md:pt-24">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-green/40 bg-green/10 px-3 py-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green" />
              </span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-micro text-green">
                Live in production
              </span>
            </span>
            <span className="font-mono text-[0.6875rem] tracking-wide text-steel">
              a real steel service centre, today
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 font-display font-bold uppercase leading-[0.82] tracking-tight">
            <span className="block text-[clamp(3.75rem,15vw,12rem)] text-ink">
              Areca <span className="text-indigo">360</span>
            </span>
          </h1>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
          <Reveal delay={0.1}>
            <p className="max-w-2xl font-body text-lg leading-relaxed text-ink/85 md:text-xl">
              An AI-native operating system for steel trading &amp; processing —
              one <span className="font-medium text-ink">Claude</span> layer
              powers its documents, its agents, and its credit decisions.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href="https://360.arecasteel.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-micro text-paper transition-colors hover:border-indigo hover:bg-indigo"
              >
                See it live
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                <span className="text-paper/70">360.arecasteel.com</span>
              </a>
              <a
                href="#layer"
                className="inline-flex items-center gap-2 border border-hairline px-4 py-2.5 font-mono text-xs uppercase tracking-micro text-ink transition-colors hover:border-ink"
              >
                The Claude layer
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Dark mono spec strip. */}
        <Reveal delay={0.2}>
          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-sm border border-navy bg-navy text-paper md:grid-cols-4">
            {SPEC.map((s, i) => (
              <div
                key={s.k}
                className={`px-4 py-3.5 ${
                  i !== 0 ? "border-t border-white/10 md:border-l md:border-t-0" : ""
                } ${i === 2 ? "border-t border-white/10 md:border-t-0" : ""}`}
              >
                <dt className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                  {s.k}
                </dt>
                <dd className="mt-1.5 font-mono text-[0.8125rem] leading-tight text-paper">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
