import { Reveal } from "@/components/portfolio/Reveal";

const pillars = [
  {
    title: "Design that fits the story",
    body: "Layouts, type, and motion that match how you sound—not a template that could be anyone.",
  },
  {
    title: "Built to ship",
    body: "Clean, maintainable front ends. Fast loads, solid structure, and room to grow.",
  },
  {
    title: "Details you notice",
    body: "Spacing, hierarchy, and polish where it matters so the whole experience feels intentional.",
  },
] as const;

export function ValuePillars() {
  return (
    <section
      id="about"
      className="relative border-t border-white/50 bg-surface-elevated/60 py-20 backdrop-blur-[2px] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Why work together
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Websites should feel as considered as the work behind them.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.08 * (i + 1)}>
              <article className="h-full rounded-2xl border border-ink/6 bg-white/70 p-8 shadow-[0_24px_60px_-40px_rgba(21,32,40,0.18)]">
                <h3 className="font-serif text-xl text-ink">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
