import { Reveal } from "@/components/portfolio/Reveal";
import { provenAtScale } from "@/data/pitch";

export function ProvenAtScale() {
  return (
    <section
      id="proven"
      className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#FDDBCE] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {provenAtScale.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                Real launches, real numbers.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-8 border-t border-ink/10 pt-10 md:grid-cols-2 md:gap-12">
              {provenAtScale.stats.map((s, i) => (
                <Reveal key={s.label} delay={0.06 * i}>
                  <article className="relative pl-6 before:absolute before:left-0 before:top-1 before:h-[calc(100%-4px)] before:w-px before:bg-[#037BB5]/50">
                    <p className="text-sm font-medium uppercase tracking-[0.12em] text-ink-muted">
                      {s.label}
                    </p>
                    <p className="mt-2 font-serif text-4xl font-semibold tracking-[-0.015em] text-ink sm:text-5xl">
                      {s.value}
                    </p>
                    <p className="pitch-p mt-3 text-ink-muted">{s.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.12}>
              <p className="pitch-p mt-12 max-w-3xl border-t border-ink/10 pt-10 text-ink-muted">
                {provenAtScale.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
