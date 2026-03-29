"use client";

import Image from "next/image";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const SKY_SRC =
  "https://palevioletred-quetzal-629835.hostingersite.com/wp-content/uploads/2026/03/sky.avif";

type HeroSkyProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
};

export function HeroSky({ mx, my }: HeroSkyProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const parallaxY = useTransform(scrollY, [0, 700], reduce ? [0, 0] : [0, 120]);
  const bgScale = useTransform(scrollY, [0, 600], reduce ? [1, 1] : [1, 1.06]);

  const hoverX = useSpring(
    useTransform(mx, [-0.5, 0.5], reduce ? [0, 0] : [-10, 10]),
    { stiffness: 140, damping: 26 },
  );
  const hoverY = useSpring(
    useTransform(my, [-0.5, 0.5], reduce ? [0, 0] : [-8, 8]),
    { stiffness: 140, damping: 26 },
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 -top-[8%] h-[110%]"
        style={{ y: parallaxY, scale: bgScale }}
      >
        <motion.div
          className="relative h-full w-full"
          style={{ x: hoverX, y: hoverY }}
        >
          <Image
            src={SKY_SRC}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%] scale-105"
          />
          {/* Blend photo into Reasonal cyan gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#15aeea]/55 via-[#5ec8ef]/35 to-[#73cef2]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#73cef2]/50 via-transparent to-[#15aeea]/25" />
        </motion.div>
      </motion.div>
    </div>
  );
}
