"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Ascolto e direzione",
    desc: "Ascoltiamo il materiale, fissiamo riferimenti e obiettivi e individuiamo il passo giusto per il progetto.",
  },
  {
    num: "02",
    title: "Produzione e cura sonora",
    desc: "Costruiamo il suono con scelte condivise, revisioni chiare e attenzione alla performance.",
  },
  {
    num: "03",
    title: "Uscita e crescita",
    desc: "Prepariamo distribuzione e materiali, così la release arriva al pubblico con una direzione precisa.",
  },
];

export function MethodSteps() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 72%", "end 48%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(2, Math.floor(value * 3)));
  });

  return (
    <div ref={ref} className="relative">
      <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-ink/10 md:block" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-sea"
          style={{ scaleX: reduce ? 1 : progress }}
        />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <motion.article
            key={step.num}
            animate={reduce ? undefined : {
              y: active === index ? -5 : 0,
              borderColor: active === index ? "rgba(44,107,124,0.3)" : "rgba(22,20,18,0.07)",
              boxShadow: active === index
                ? "0 16px 38px rgba(44,107,124,0.09)"
                : "0 0 0 rgba(44,107,124,0)",
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full rounded-[28px] border bg-[#F6F0E6] p-7 sm:p-8"
          >
            <div className="mb-10 flex items-start justify-between gap-4">
              <span className={`font-serif text-[64px] leading-none tracking-[-0.04em] transition-colors duration-300 ${active === index ? "text-sea/35" : "text-ink/[0.08]"}`}>
                {step.num}
              </span>
              <span className={`mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${active === index ? "bg-sea text-paper" : "bg-sea/10 text-sea"}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
            <p className="meta mb-3 text-sea/80">Passo {step.num}</p>
            <h3 className="mb-4 font-serif text-[34px] leading-[0.95] tracking-[-0.02em] text-ink">{step.title}</h3>
            <p className="text-[15px] leading-7 text-ink/65">{step.desc}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
