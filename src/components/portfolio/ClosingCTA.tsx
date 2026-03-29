import { Reveal } from "@/components/portfolio/Reveal";
import { closingCta } from "@/data/pitch";

export function ClosingCTA() {
  return (
    <section className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#DCEEEF] px-6 py-16 text-center sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {closingCta.headline}
              </h2>
              <p className="pitch-p mx-auto mt-4 max-w-xl text-ink-muted">
                {closingCta.sub}
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={closingCta.ctaPrimaryHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#181D1F] px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#232930] active:bg-[#3A4248]"
                >
                  {closingCta.ctaPrimary}
                </a>
                <a
                  href={closingCta.ctaSecondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-white/90 px-8 py-3.5 text-sm font-semibold text-ink shadow-[0_4px_22px_rgba(116,130,151,0.1)] transition hover:border-accent/35 hover:text-accent"
                >
                  {closingCta.ctaSecondary}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
