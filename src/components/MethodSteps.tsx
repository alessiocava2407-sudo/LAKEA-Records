"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { MotionValue } from "motion/react";
import { createContext, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";

const steps = [
  {
    channel: "CH 01",
    label: "INPUT // ASCOLTO",
    title: "Ascolto e direzione",
    desc: "Ascoltiamo il materiale, fissiamo riferimenti e obiettivi e individuiamo il passo giusto per il progetto.",
  },
  {
    channel: "CH 02",
    label: "PROCESS // SUONO",
    title: "Produzione e cura sonora",
    desc: "Costruiamo il suono con scelte condivise, revisioni chiare e attenzione alla performance.",
  },
  {
    channel: "CH 03",
    label: "MASTER OUT // USCITA",
    title: "Uscita e crescita",
    desc: "Prepariamo distribuzione e materiali, così la release arriva al pubblico con una direzione precisa.",
  },
];

type MethodScrollProgress = {
  sticky: MotionValue<number>;
  natural: MotionValue<number>;
};

const MethodScrollContext = createContext<MethodScrollProgress | null>(null);

export function MethodScrollSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress: sticky } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: natural } = useScroll({
    target: ref,
    offset: ["start 72%", "end 48%"],
  });

  return (
    <MethodScrollContext.Provider value={{ sticky, natural }}>
      <section
        id="metodo"
        ref={ref}
        className="relative overflow-clip bg-[#EAE0D2] text-ink lg:h-[185vh]"
      >
        <div
          className="warm-glow bottom-0 left-[10%] h-[340px] w-[340px] bg-[#2C6B7C]/8"
          aria-hidden="true"
        />
        <div className="relative lg:sticky lg:top-0 lg:flex lg:h-screen lg:min-h-screen lg:items-center">
          <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:pb-5 lg:pr-20 lg:pt-24">
            {children}
          </div>
        </div>
      </section>
    </MethodScrollContext.Provider>
  );
}

export function MethodSteps() {
  const context = useContext(MethodScrollContext);
  const fallbackProgress = useMotionValue(0);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const stickyScrollProgress = context?.sticky ?? fallbackProgress;
  const naturalScrollProgress = context?.natural ?? fallbackProgress;
  const stickyProgress = useSpring(stickyScrollProgress, {
    stiffness: 90,
    damping: 24,
  });
  const naturalProgress = useSpring(naturalScrollProgress, {
    stiffness: 90,
    damping: 24,
  });

  useMotionValueEvent(stickyScrollProgress, "change", (value) => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const nextActive = Math.min(2, Math.floor(value * steps.length));
    setActive((current) => (current === nextActive ? current : nextActive));
  });

  useMotionValueEvent(naturalScrollProgress, "change", (value) => {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const nextActive = Math.min(2, Math.floor(value * steps.length));
    setActive((current) => (current === nextActive ? current : nextActive));
  });

  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-ink/10 md:block lg:hidden" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-sea"
          style={{ scaleX: reduce ? 1 : naturalProgress }}
        />
      </div>
      <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-ink/10 lg:block" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-sea"
          style={{ scaleX: reduce ? 1 : stickyProgress }}
        />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <motion.article
            key={step.channel}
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
            <div className="mb-10 flex items-center justify-between gap-4 lg:mb-6">
              <span className={`whitespace-nowrap font-mono text-xl font-medium leading-none tracking-[0.18em] transition-colors duration-300 sm:text-2xl ${active === index ? "text-sea" : "text-ink/25"}`}>
                {step.channel}
              </span>
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${active === index ? "bg-sea text-paper" : "bg-sea/10 text-sea"}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
            <p className="meta mb-3 whitespace-nowrap text-sea/80">{step.label}</p>
            <h3 className="mb-4 font-serif text-[34px] leading-[0.95] tracking-[-0.02em] text-ink">{step.title}</h3>
            <p className="text-[15px] leading-7 text-ink/65">{step.desc}</p>
          </motion.article>
        ))}
        </div>
    </div>
  );
}
