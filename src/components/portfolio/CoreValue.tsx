import { Reveal } from "@/components/portfolio/Reveal";
import { coreValue } from "@/data/pitch";

export function CoreValue() {
  return (
    <section
      id="about"
      className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#EAE4DC] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {coreValue.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {coreValue.headline}
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
              {coreValue.bullets.map((b, i) => (
                <Reveal key={b.title} delay={0.07 * (i + 1)}>
                  <article className="h-full rounded-[24px] border-2 border-white bg-white/80 p-8 shadow-[0_4px_22px_rgba(116,130,151,0.12)]">
                    <h3 className="font-serif text-xl font-semibold tracking-[-0.015em] text-ink">
                      {b.title}
                    </h3>
                    <p className="pitch-p mt-3 text-ink-muted">{b.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
