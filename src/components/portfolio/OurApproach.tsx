import { Reveal } from "@/components/portfolio/Reveal";
import { ourApproach } from "@/data/pitch";

export function OurApproach() {
  return (
    <section
      id={ourApproach.id}
      className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#DBE5F0] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {ourApproach.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {ourApproach.headline}
              </h2>
            </Reveal>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:gap-12">
              {ourApproach.steps.map((step, i) => (
                <Reveal key={step.n} delay={0.06 * i}>
                  <li className="flex gap-5">
                    <span className="font-serif text-2xl font-semibold tabular-nums tracking-[-0.015em] text-[#037BB5]">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold tracking-[-0.015em] text-ink">
                        {step.title}
                      </h3>
                      <p className="pitch-p mt-2 text-ink-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
