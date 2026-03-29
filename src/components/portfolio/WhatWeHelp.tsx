import { Reveal } from "@/components/portfolio/Reveal";
import { whatWeHelp } from "@/data/pitch";

export function WhatWeHelp() {
  return (
    <section className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#D7CEF0] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {whatWeHelp.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {whatWeHelp.headline}
              </h2>
            </Reveal>
            <ul className="mt-12 max-w-3xl space-y-4">
              {whatWeHelp.items.map((item, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <li className="flex gap-3 pitch-p text-ink-muted">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#037BB5]"
                      aria-hidden
                    />
                    <span>{item}</span>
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
