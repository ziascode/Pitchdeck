"use client";

import { HeroSky } from "@/components/portfolio/HeroSky";
import { Reveal } from "@/components/portfolio/Reveal";
import { hero } from "@/data/pitch";
import { useMotionValue, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <section
          id="top"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="relative flex min-h-[min(92vh,880px)] flex-col justify-center overflow-hidden rounded-[32px] bg-gradient-to-b from-[#15aeea] to-[#73cef2] max-md:rounded-[20px]"
        >
          <HeroSky mx={mx} my={my} />
          <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center px-5 py-28 text-center sm:px-8 sm:py-32 md:py-36">
            <Reveal>
              <p className="mb-3 font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {hero.eyebrow}
              </p>
              <h1 className="hero-title-gradient max-w-4xl font-serif text-[clamp(40px,12vw,72px)] font-semibold leading-[1.1] tracking-[-0.015em] max-md:leading-[1.15] sm:text-[clamp(48px,8vw,96px)] sm:leading-[1.08]">
                {hero.headline}
              </h1>
              <p className="pitch-p mx-auto mt-6 max-w-2xl text-pretty text-[#181D1F]/88">
                {hero.sub}
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={hero.ctaPrimaryHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#181D1F] px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#232930] active:bg-[#3A4248]"
                >
                  {hero.ctaPrimary}
                </a>
                <a
                  href={hero.ctaSecondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/55 bg-white/15 px-8 py-3.5 text-sm font-semibold text-[#181D1F] backdrop-blur-sm transition hover:border-white/80 hover:bg-white/25"
                >
                  {hero.ctaSecondary}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
