import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import IllustrativeNote from "./IllustrativeNote";
import Redaction from "./Redaction";

export default function LiveSystem() {
  return (
    <section className="border-t border-navy bg-navy text-paper">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="04" tone="light">
            The live system
          </SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-paper md:text-6xl">
            Proof it actually runs
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {/* Tile 1 — inventory */}
          <Reveal className="bg-navy" delay={0.1}>
            <div className="flex h-full flex-col p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                Live inventory
              </p>
              <p className="mt-4 font-display text-5xl font-bold leading-none text-paper">
                5<span className="ml-2 align-middle font-mono text-sm font-normal text-white/50">grades</span>
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                Tracked coil → WIP → dispatch, with full genealogy from the
                incoming coil to the piece that leaves the gate.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["coil", "WIP", "dispatch"].map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 border border-white/20 px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-micro text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Tile 2 — Tally sync */}
          <Reveal className="bg-navy" delay={0.15}>
            <div className="flex h-full flex-col p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                Tally sync
              </p>
              <p className="mt-4 font-display text-5xl font-bold leading-none text-paper">
                Daily
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                Books auto-matched against operations every day — the system of
                record and the ledger stay in step without manual reconciliation.
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center gap-2 border border-green/40 bg-green/10 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-micro text-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  auto-matched
                </span>
              </div>
            </div>
          </Reveal>

          {/* Tile 3 — dispatches */}
          <Reveal className="bg-navy" delay={0.2}>
            <div className="flex h-full flex-col p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                Dispatches
              </p>
              <p className="mt-4 flex items-baseline gap-1.5 font-display text-5xl font-bold leading-none text-paper">
                <Redaction width="5rem" tone="light" label="dispatch tonnage masked" />
                <span className="font-mono text-sm font-normal text-white/50">Kg</span>
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                Every dispatch weighed, logged and tied back to its source coil.
                Volumes are masked here — the audit trail behind them is real.
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center gap-2 border border-white/20 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-micro text-white/70">
                  weighed · logged · traced
                </span>
              </div>
            </div>
          </Reveal>

          {/* Tile 4 — edge functions */}
          <Reveal className="bg-navy" delay={0.25}>
            <div className="flex h-full flex-col p-6">
              <p className="font-mono text-[0.625rem] uppercase tracking-micro text-white/45">
                Edge functions
              </p>
              <p className="mt-4 font-display text-5xl font-bold leading-none text-paper">
                26
                <span className="ml-2 align-middle font-mono text-sm font-normal text-white/50">
                  deployed
                </span>
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                Deployed functions run the pipeline — sync, parse, verify, serve
                — on schedules, unattended.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["cron", "vault", "RLS"].map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 border border-white/20 px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-micro text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-5">
            <IllustrativeNote tone="light" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
