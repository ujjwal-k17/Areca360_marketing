import CoilRing from "./CoilRing";
import Crosshair from "./Crosshair";

const CREDITS = [
  "Ujjwal Kejriwal",
  "Areca Steel",
  "Onevia",
  "CreditSense",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 hidden w-[420px] opacity-[0.35] md:block"
      >
        <CoilRing rings={10} className="h-full w-full" />
      </div>

      <div className="shell relative py-16 md:py-20">
        <p className="max-w-3xl font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-ink md:text-5xl">
          One layer, one platform — a document-brain and a credit-brain, both in{" "}
          <span className="text-indigo">Claude&apos;s</span> hands.
        </p>

        <div className="mt-10 flex flex-col gap-6 border-t border-hairline pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="microlabel text-ink">Applicant</span>
            {CREDITS.map((c) => (
              <span key={c} className="flex items-center gap-3">
                <span className="font-mono text-[0.6875rem] tracking-wide text-steel">
                  {c}
                </span>
                <Crosshair size={7} className="text-hairline" />
              </span>
            ))}
          </div>

          <a
            href="https://360.arecasteel.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start font-mono text-[0.6875rem] uppercase tracking-micro text-ink transition-colors hover:text-indigo md:self-auto"
          >
            360.arecasteel.com
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </div>

        <p className="mt-6 font-mono text-[0.5625rem] leading-relaxed tracking-wide text-steel">
          All inventory, dispatch, credit and financial figures shown on this
          page are illustrative and masked — not real business data. The
          CreditSense ↔ Areca 360 credit integration is in progress.
        </p>
      </div>
    </footer>
  );
}
