import { Reveal } from "@/components/portfolio/Reveal";
import { outcomes } from "@/data/pitch";

export function OutcomeSection() {
  return (
    <section className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#F6E7CF] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {outcomes.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {outcomes.headline}
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {outcomes.items.map((item, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <li className="rounded-[24px] border-2 border-white bg-white/85 px-6 py-5 pitch-p text-ink-muted shadow-[0_4px_22px_rgba(116,130,151,0.1)]">
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
