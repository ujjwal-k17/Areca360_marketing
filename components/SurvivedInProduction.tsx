import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Incident = {
  n: string;
  title: string;
  problem: ReactNode;
  response: ReactNode;
};

const INCIDENTS: Incident[] = [
  {
    n: "01",
    title: "The token drain",
    problem: (
      <>
        A handful of permanently-failing documents were retried on every sweep —
        each retry a full model call — until the monthly API budget was gone.
      </>
    ),
    response: (
      <>
        Per-document attempt caps (a hard error state after 3 tries), batch
        limits with a soft time budget, and sweep-cadence controls. Runaway spend
        is now structurally impossible.
      </>
    ),
  },
  {
    n: "02",
    title: "The key rotation",
    problem: (
      <>
        A platform-side key invalidation broke authentication across the
        frontend, edge functions and database cron jobs — three separate places
        the old key lived.
      </>
    ),
    response: (
      <>
        Secrets moved to a vault and read at call time, never hardcoded. One
        rotation point instead of three failure points.
      </>
    ),
  },
  {
    n: "03",
    title: "The stale cache",
    problem: (
      <>
        A retired service worker kept serving users an old app shell, silently
        bypassing correct HTTP headers.
      </>
    ),
    response: (
      <>
        Self-healing cleanup on load plus a live version-check with a reload
        prompt. Deploys now reach every user without support calls.
      </>
    ),
  },
];

export default function SurvivedInProduction() {
  return (
    <section
      id="production"
      className="scroll-mt-14 border-t border-navy bg-navy text-paper"
    >
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="05" tone="light">
            Production scars
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-paper md:text-6xl">
            What running AI in production actually teaches you
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-white/70">
            Anyone can demo a parser. Operating one — unattended, on a schedule,
            against a monthly token budget — is a different discipline. Three
            incidents this system survived, and what got engineered because of
            them:
          </p>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 md:grid-cols-3">
          {INCIDENTS.map((inc, i) => (
            <Reveal key={inc.n} className="bg-navy" delay={0.1 + i * 0.05}>
              <div className="flex h-full flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[0.625rem] uppercase tracking-micro text-ember">
                    Incident {inc.n}
                  </span>
                  <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-none tracking-tight text-paper">
                  {inc.title}
                </h3>
                <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                  {inc.problem}
                </p>
                <div className="mt-auto border-l-2 border-green pl-3 pt-5">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-micro text-green">
                    → Engineered response
                  </p>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-paper/90">
                    {inc.response}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 flex items-start gap-2.5 border-t border-white/10 pt-6 font-body text-sm leading-relaxed text-white/70 md:text-base">
            <Crosshair size={12} className="mt-1 shrink-0 text-ember" />
            <span>
              This is what &ldquo;AI in production&rdquo; means at a real
              company: caps, vaults, reconciliation, retries — the unglamorous
              engineering that turns a model into infrastructure. All of it
              debugged and hardened with{" "}
              <span className="text-paper">Claude Code</span>.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
