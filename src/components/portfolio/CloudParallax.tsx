"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

function CloudBlob({
  className,
  d,
}: {
  className?: string;
  d: string;
}) {
  return (
    <path
      d={d}
      fill="currentColor"
      className={className}
    />
  );
}

export function CloudParallax() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  const y1 = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 180]);
  const y2 = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 110]);
  const y3 = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 70]);
  const y4 = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 40]);
  const scaleBg = useTransform(scrollY, [0, 600], reduce ? [1, 1] : [1, 1.06]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        style={{ y: y1, scale: scaleBg }}
        className="absolute -left-[20%] top-[8%] h-[min(55vw,420px)] w-[min(140vw,900px)] text-white/95 opacity-90"
      >
        <svg
          viewBox="0 0 800 220"
          className="h-full w-full drop-shadow-[0_20px_40px_rgba(100,150,180,0.12)]"
          preserveAspectRatio="none"
        >
          <CloudBlob d="M120 140 Q90 140 75 115 Q55 95 75 70 Q85 45 115 40 Q135 20 170 28 Q200 10 235 30 Q275 15 310 35 Q350 25 385 50 Q420 35 455 55 Q495 40 530 65 Q565 50 600 75 Q640 60 680 90 Q720 80 750 115 Q775 140 740 165 Q710 185 670 180 Q630 195 585 185 Q540 200 495 188 Q450 200 405 185 Q360 198 315 185 Q270 198 225 185 Q180 195 140 180 Q110 175 120 140 Z" />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute -right-[15%] top-[18%] h-[min(42vw,320px)] w-[min(100vw,640px)] text-white/85 opacity-80"
      >
        <svg
          viewBox="0 0 600 200"
          className="h-full w-full drop-shadow-[0_16px_32px_rgba(100,150,180,0.1)]"
          preserveAspectRatio="none"
        >
          <CloudBlob d="M80 130 Q55 125 45 100 Q30 80 50 58 Q62 38 95 42 Q120 22 155 35 Q190 22 225 40 Q265 28 300 48 Q340 38 375 58 Q415 48 450 72 Q490 58 525 82 Q560 72 585 100 Q605 125 575 148 Q545 168 505 162 Q465 175 425 165 Q385 178 345 168 Q305 180 265 170 Q225 182 185 172 Q145 182 110 168 Q85 160 80 130 Z" />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute left-[5%] top-[42%] h-[min(35vw,260px)] w-[min(85vw,520px)] text-white/75 opacity-75"
      >
        <svg
          viewBox="0 0 520 160"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <CloudBlob d="M60 110 Q40 105 32 85 Q22 68 38 52 Q48 36 72 40 Q92 24 118 34 Q145 24 172 38 Q202 30 228 48 Q258 40 285 58 Q315 50 342 70 Q372 62 398 82 Q425 75 448 95 Q468 115 445 132 Q422 148 392 142 Q362 152 332 145 Q302 155 272 148 Q242 158 212 150 Q182 160 152 152 Q122 162 92 152 Q68 145 60 110 Z" />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: y4 }}
        className="absolute bottom-[8%] right-[8%] h-[min(30vw,220px)] w-[min(70vw,440px)] text-white/70 opacity-70"
      >
        <svg
          viewBox="0 0 480 140"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <CloudBlob d="M50 95 Q35 92 28 75 Q20 60 35 48 Q45 35 65 38 Q82 26 105 34 Q128 26 152 36 Q178 30 200 44 Q226 38 248 52 Q274 46 296 62 Q322 56 342 74 Q365 68 382 88 Q398 105 378 118 Q358 130 332 126 Q306 134 280 128 Q254 138 228 130 Q202 140 176 132 Q150 142 124 134 Q98 142 72 132 Q55 125 50 95 Z" />
        </svg>
      </motion.div>
    </div>
  );
}
