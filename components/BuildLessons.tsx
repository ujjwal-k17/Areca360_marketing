import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

type Lesson = { lead: string; rest: string };

const LESSONS: Lesson[] = [
  {
    lead: "Match the model to the difficulty, not the ego.",
    rest: "Haiku classifies everything cheaply; Sonnet is spent only on the documents that actually need it. “Biggest model for everything” is how AI projects die on cost.",
  },
  {
    lead: "AI proposes, arithmetic disposes.",
    rest: "Probabilistic extraction is wrapped in deterministic checks. The model's confidence doesn't post to your books — a re-derived qty × rate does.",
  },
  {
    lead: "Type your errors.",
    rest: "“Failed” is useless. “Misread field / dropped line / missing document” tells you what to fix and lets the system route the exception.",
  },
  {
    lead: "Null-plus-reason beats a confident guess.",
    rest: "A system that says “Not available” is trusted; one that fabricates to look complete is used once.",
  },
  {
    lead: "Pin the engine like flight software.",
    rest: "Five synthetic personas form a permanent regression suite — any change that drifts a grade fails the build.",
  },
  {
    lead: "Build and operate loop, same tool.",
    rest: "The product is built with Claude Code and run on Claude in production.",
  },
  {
    lead: "Depth in one real business before breadth across many.",
    rest: "Built inside a working service centre, by its operator — single-tenant proof is the wedge; the platform is the play.",
  },
];

export default function BuildLessons() {
  return (
    <section id="lessons" className="scroll-mt-14 border-t border-hairline bg-paper">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-steel">
            <Crosshair size={10} className="shrink-0 text-ember" />
            <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
              Build lessons
            </span>
            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
            What building this{" "}
            <span className="text-indigo">taught us</span>
          </h2>
        </Reveal>

        <div className="mt-10">
          {LESSONS.map((l, i) => (
            <Reveal key={l.lead} delay={0.05 + Math.min(i, 3) * 0.04}>
              <div className="grid gap-2 border-t border-hairline py-6 md:grid-cols-[4rem_minmax(0,1fr)] md:gap-6">
                <span className="font-mono text-sm leading-6 text-indigo">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="max-w-3xl font-body text-base leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink">{l.lead}</span>{" "}
                  {l.rest}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-hairline" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
