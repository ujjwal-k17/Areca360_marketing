import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Beat = {
  t: string;
  title: string;
  body: ReactNode;
  point?: boolean;
};

const BEATS: Beat[] = [
  {
    t: "0:00",
    title: "A supplier email lands",
    body: (
      <>
        A real (masked) mill invoice arrives in Gmail. Nobody touches it.
      </>
    ),
  },
  {
    t: "1:30",
    title: "Claude reads it",
    body: (
      <>
        The document is classified, parsed into typed line items, and
        reconciled — qty × rate re-derived, one deliberate error caught and
        classified, live.
      </>
    ),
  },
  {
    t: "3:30",
    title: "Ask the business a question",
    body: (
      <>
        From a stock Claude client, over MCP: &ldquo;What&apos;s open stock and
        ageing for this customer?&rdquo; The ERP answers in natural language,
        under the signed-in user&apos;s row-level security.
      </>
    ),
  },
  {
    t: "5:00",
    title: "Underwrite a buyer",
    body: (
      <>
        A GSTIN goes into CreditSense. Ten sources tick live on screen; the
        deterministic engine returns a grade, verdict, suggested limit and
        confidence — with every input traceable, and &ldquo;Not available&rdquo;
        where the data honestly ran out.
      </>
    ),
  },
  {
    t: "7:00",
    title: "The point",
    point: true,
    body: (
      <>
        One Claude layer: reads the paper, answers the questions, prices the
        risk — inside a real steel business. Built with Claude Code by a
        one-person team.
      </>
    ),
  },
];

export default function EightMinuteDemo() {
  return (
    <section id="demo" className="scroll-mt-14 border-t border-hairline bg-paper">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <SectionLabel index="06">On stage</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            What the room sees in <span className="text-indigo">eight minutes</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/70">
            A single live run, start to finish — the document brain, the agent
            surface and the credit brain, in one continuous eight-minute demo.
          </p>
        </Reveal>

        <div className="mt-12">
          {BEATS.map((b, i) => (
            <Reveal key={b.t} delay={0.05 + Math.min(i, 4) * 0.04}>
              <div className="group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-8">
                {/* Timestamp + rail */}
                <div className="relative flex flex-col items-start">
                  <span
                    className={`font-mono text-sm tabular-nums ${
                      b.point ? "text-indigo" : "text-ink"
                    }`}
                  >
                    {b.t}
                  </span>
                  {/* Vertical connector — hidden on the last beat. */}
                  {i < BEATS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-2 w-px flex-1 bg-hairline"
                    />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`min-w-0 pb-10 ${
                    b.point ? "border-l-2 border-indigo bg-indigo/[0.04] pl-4" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Crosshair
                      size={9}
                      className={b.point ? "text-indigo" : "text-ember"}
                    />
                    <h3 className="font-display text-xl font-bold uppercase leading-none tracking-tight text-ink md:text-2xl">
                      {b.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-ink/70 md:text-[0.9375rem]">
                    {b.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
