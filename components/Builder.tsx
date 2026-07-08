import Reveal from "./Reveal";
import Crosshair from "./Crosshair";

const CREDENTIALS = ["B.Com · SRCC", "MBA · ISB", "ex-Bain & Company"];

export default function Builder() {
  return (
    <section id="builder" className="scroll-mt-14 border-t border-hairline bg-paper">
      <div className="shell py-16 md:py-20">
        <Reveal>
          <div className="flex items-center gap-3 text-steel">
            <Crosshair size={10} className="shrink-0 text-ember" />
            <span className="font-mono text-[0.6875rem] leading-none tracking-micro uppercase">
              The builder
            </span>
            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 border border-hairline bg-card p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
              <div className="md:w-56 md:shrink-0">
                <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-ink md:text-4xl">
                  Ujjwal Kejriwal
                </h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {CREDENTIALS.map((c) => (
                    <span key={c} className="tag">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <p className="max-w-2xl font-body text-base leading-relaxed text-ink/80">
                Operator of{" "}
                <span className="font-medium text-ink">Areca Steel</span>, a steel
                service centre in Ghaziabad — the live deployment on this page.
                Building{" "}
                <span className="font-medium text-ink">Onevia</span>: AI-native
                software for India&apos;s industrial MSMEs, starting with the
                industry he runs. The rare combination the problem demands: the
                person who owns the P&amp;L is the person writing the prompts.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
