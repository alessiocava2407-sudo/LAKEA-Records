"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { FadeIn, Reveal } from "./Reveal";
import { LakeaIsland } from "./Logo";

const productions = [
  {
    code: "LKR-01",
    title: "Voce & Acustica",
    description: "Ripresa ravvicinata, calore valvolare, dinamica naturale",
    focus: "Una voce presente, strumenti essenziali e dinamica lasciata respirare.",
    approach: "Ascolto della performance, scelta dello spazio e ripresa ravvicinata.",
    status: "Produzione in studio",
  },
  {
    code: "LKR-02",
    title: "Alt-Pop & Indie",
    description: "Strati ritmici, chitarre, profondità stereo",
    focus: "Strati ritmici e chitarre costruiti per dare profondità senza appesantire.",
    approach: "Arrangiamento per livelli, lavorando su movimento e immagine stereo.",
    status: "Ricerca sonora",
  },
  {
    code: "LKR-03",
    title: "Elettronica & Urban",
    description: "Basse scolpite, impatto, dettaglio sulle alte",
    focus: "Basse definite, impatto controllato e dettaglio sulle alte frequenze.",
    approach: "Produzione e mix sviluppati insieme, con attenzione alla traduzione.",
    status: "Sviluppo produzione",
  },
];

export function ProductionShowcase({ catalogBadge }: { catalogBadge: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });
  const active = productions[activeIndex];

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const nextIndex = Math.min(
      productions.length - 1,
      Math.floor(progress * productions.length),
    );
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  const selectProduction = (index: number) => {
    setActiveIndex(index);

    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const runway = runwayRef.current;
    if (!runway) return;

    const progress = (index + 0.5) / productions.length;
    const scrollDistance = Math.max(runway.offsetHeight - window.innerHeight, 0);
    const target =
      runway.getBoundingClientRect().top + window.scrollY + progress * scrollDistance;

    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="produzioni"
      ref={sectionRef}
      className="relative bg-[#161412] text-paper"
    >
      <div ref={runwayRef} className="relative lg:h-[185vh]">
        <div className="relative lg:sticky lg:top-0 lg:flex lg:h-screen lg:min-h-screen lg:items-center">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="warm-glow bg-[#2C6B7C]/20 h-[480px] w-[480px] -left-20 -top-20" />
          <div className="warm-glow bg-[#4FA3B8]/10 bottom-0 right-[5%] h-[380px] w-[380px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:pb-3 lg:pr-20 lg:pt-18">
          <div className="mb-8 max-w-3xl sm:mb-10 lg:mb-4">
            <p className="eyebrow mb-4 text-paper/55">Il suono / Produzioni</p>
            <Reveal
              as="h2"
              className="serif-title leading-[1.08] text-[clamp(2.8rem,5vw,4.5rem)] text-paper"
            >
              <span className="block">Il suono prima di</span>
              <span className="block">
                <em className="italic text-[#4FA3B8]">tutto.</em>
              </span>
            </Reveal>
            <FadeIn delay={0.12} className="mt-4 max-w-xl">
              <p className="text-[16px] leading-7 text-paper/65 sm:text-[18px]">
                Tre direzioni sonore nate tra le nostre stanze.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="meta text-paper/45">INDICE DELLE PRODUZIONI</p>
                <span className="meta text-paper/30">0{activeIndex + 1} / 03</span>
              </div>
              <div className="mb-4 hidden h-px overflow-hidden bg-white/10 lg:block">
                <motion.div
                  className="h-full origin-left bg-[#4FA3B8]"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
              <div className="space-y-2">
                {productions.map((production, index) => {
                  const isSelected = index === activeIndex;

                  return (
                    <motion.button
                      key={production.code}
                      type="button"
                      onClick={() => selectProduction(index)}
                      aria-pressed={isSelected}
                      className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors duration-300 sm:px-6 sm:py-5 lg:py-2.5 ${
                        isSelected
                          ? "border-[#4FA3B8]/45 bg-white/[0.075]"
                          : "border-white/10 bg-white/[0.025] hover:bg-white/[0.05]"
                      }`}
                      whileHover={reduce ? undefined : { x: 4 }}
                      transition={{ duration: 0.25 }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="production-active-marker"
                          className="absolute inset-y-4 left-0 w-[2px] rounded-full bg-[#4FA3B8]"
                        />
                      )}
                      <span
                        className={`meta inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? "border-[#4FA3B8]/50 text-[#4FA3B8]"
                            : "border-white/15 text-paper/35"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="meta block text-[11px] text-[#4FA3B8]/75">
                          {production.code}
                        </span>
                        <span className="mt-1 block font-serif text-[24px] leading-tight text-paper sm:text-[28px]">
                          {production.title}
                        </span>
                        <span className="mt-1 block text-[13px] leading-5 text-paper/48 lg:line-clamp-1">
                          {production.description}
                        </span>
                      </span>
                      <svg
                        className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                          isSelected
                            ? "translate-x-0 text-[#4FA3B8] opacity-100"
                            : "-translate-x-1 text-paper/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="relative min-h-[330px] overflow-hidden rounded-[26px] border border-[#4FA3B8]/20 bg-[#2C6B7C]/10 p-6 sm:p-8 lg:min-h-[350px]">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2C6B7C]/25 blur-[90px]"
                animate={
                  reduce
                    ? undefined
                    : { scale: [0.9, 1.08, 0.9], opacity: [0.45, 0.8, 0.45] }
                }
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative z-10 flex h-full flex-col">
                <p className="eyebrow text-[#F5EFE6]/65">Scheda di produzione</p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.code}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: reduce ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-1 flex-col"
                  >
                    <div className="mt-5 flex items-start justify-between gap-5">
                      <h3 className="font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[0.95] text-paper">
                        {active.title}
                      </h3>
                      <span className="meta shrink-0 text-[#4FA3B8]">
                        {active.code}
                      </span>
                    </div>
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <div>
                        <p className="meta mb-2 text-[#4FA3B8]">FOCUS SONORO</p>
                        <p className="text-[14px] leading-6 text-paper/70">
                          {active.focus}
                        </p>
                      </div>
                      <div>
                        <p className="meta mb-2 text-[#4FA3B8]">
                          APPROCCIO IN STUDIO
                        </p>
                        <p className="text-[14px] leading-6 text-paper/70">
                          {active.approach}
                        </p>
                      </div>
                    </div>
                    <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4FA3B8]" />
                      <span className="meta text-paper/45">STATO</span>
                      <span className="text-[13px] text-paper/75">
                        {active.status}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <aside className="flex flex-col justify-between gap-5 rounded-[24px] border border-[#4FA3B8]/20 bg-[#2C6B7C]/12 p-5 sm:flex-row sm:items-center sm:p-6 lg:col-span-2 lg:p-4">
              <div className="flex items-start gap-5">
                <LakeaIsland className="mt-1 w-10 shrink-0 text-[#F5EFE6] opacity-90" />
                <div>
                  <p className="meta text-[#4FA3B8]">
                    CATALOGO IN APERTURA · NUOVE USCITE 2026/2027
                  </p>
                  <p className="mt-2 max-w-2xl text-[14px] leading-6 text-paper/65">
                    La prossima produzione potrebbe partire dalla tua demo.
                  </p>
                </div>
              </div>
              {catalogBadge}
            </aside>
          </div>
        </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-16 lg:h-[12vh]" />
    </section>
  );
}
