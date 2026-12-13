"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function ManifestoParallax() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const x = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="warm-glow bg-[#2C6B7C]/10 right-[8%] top-10 h-[360px] w-[360px]"
        style={reduce ? undefined : { x, y }}
      />
    </div>
  );
}
