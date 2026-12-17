"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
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

const STEP_ANGLES = [-45, 0, 45] as const;

function SteppedKnob({
  activeIndex,
  activeLabel,
  onPreviewStep,
  onSelectStep,
  reduceMotion,
}: {
  activeIndex: number;
  activeLabel: string;
  onPreviewStep: (index: number) => void;
  onSelectStep: (index: number) => void;
  reduceMotion: boolean;
}) {
  const angle = STEP_ANGLES[activeIndex] ?? 0;
  const cx = 32;
  const cy = 36;
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    x: number;
    y: number;
    startIndex: number;
    currentIndex: number;
    moved: boolean;
  } | null>(null);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      startIndex: activeIndex,
      currentIndex: activeIndex,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state) return;

    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) > 4) {
      state.moved = true;
    }

    const delta = dx - dy;
    const stepDelta = Math.round(delta / 22);
    const nextIndex = Math.max(
      0,
      Math.min(STEP_ANGLES.length - 1, state.startIndex + stepDelta),
    );
    if (nextIndex !== state.currentIndex) {
      state.currentIndex = nextIndex;
      onPreviewStep(nextIndex);
    }
  };

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state) return;
    dragRef.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!state.moved) {
      onSelectStep((activeIndex + 1) % STEP_ANGLES.length);
    } else {
      onSelectStep(state.currentIndex);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onSelectStep(Math.min(STEP_ANGLES.length - 1, activeIndex + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onSelectStep(Math.max(0, activeIndex - 1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectStep((activeIndex + 1) % STEP_ANGLES.length);
    }
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      title="Trascina o clicca per selezionare la direzione sonora"
      aria-label="Seleziona direzione sonora (steppato)"
      aria-valuemin={1}
      aria-valuemax={STEP_ANGLES.length}
      aria-valuenow={activeIndex + 1}
      aria-valuetext={activeLabel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
      className={`group relative flex h-[58px] w-[64px] touch-none select-none items-center justify-center rounded-xl border border-transparent transition-colors duration-200 hover:border-[#4FA3B8]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4FA3B8] ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <svg
        width="64"
        height="58"
        viewBox="0 0 64 58"
        className="pointer-events-none block overflow-visible"
        aria-hidden="true"
      >
        <path
          d={`M ${(cx + 22.5 * Math.cos(((-45 - 90) * Math.PI) / 180)).toFixed(2)} ${(cy + 22.5 * Math.sin(((-45 - 90) * Math.PI) / 180)).toFixed(2)} A 22.5 22.5 0 0 1 ${(cx + 22.5 * Math.cos(((45 - 90) * Math.PI) / 180)).toFixed(2)} ${(cy + 22.5 * Math.sin(((45 - 90) * Math.PI) / 180)).toFixed(2)}`}
          fill="none"
          stroke="rgba(245, 239, 230, 0.14)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {STEP_ANGLES.map((stepDeg, idx) => {
          const rad = ((stepDeg - 90) * Math.PI) / 180;
          const active = idx === activeIndex;
          const x1 = (cx + 20.5 * Math.cos(rad)).toFixed(2);
          const y1 = (cy + 20.5 * Math.sin(rad)).toFixed(2);
          const x2 = (cx + 23.5 * Math.cos(rad)).toFixed(2);
          const y2 = (cy + 23.5 * Math.sin(rad)).toFixed(2);
          const dx = (cx + 28 * Math.cos(rad)).toFixed(2);
          const dy = (cy + 28 * Math.sin(rad)).toFixed(2);

          return (
            <g key={stepDeg}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={active ? "#4FA3B8" : "rgba(245, 239, 230, 0.25)"}
                strokeWidth={active ? "1.5" : "1"}
                strokeLinecap="round"
              />
              <circle
                cx={dx}
                cy={dy}
                r={active ? 2.8 : 2.1}
                fill={active ? "#4FA3B8" : "rgba(245, 239, 230, 0.28)"}
                style={{
                  filter: active
                    ? "drop-shadow(0 0 5px rgba(79, 163, 184, 0.85))"
                    : undefined,
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Recessed bezel + rotating knurled knob */}
      <div
        className={`pointer-events-none absolute flex h-[38px] w-[38px] items-center justify-center rounded-full border bg-[#110F0E] transition-colors duration-200 ${
          dragging
            ? "border-[#4FA3B8]/60 shadow-[0_0_14px_rgba(79,163,184,0.24)]"
            : "border-white/10 group-hover:border-[#4FA3B8]/45 group-hover:shadow-[0_0_12px_rgba(79,163,184,0.18)]"
        }`}
        style={{ left: cx - 19, top: cy - 19 }}
      >
        <motion.div
          animate={{ rotate: angle }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 28, mass: 0.7 }
          }
          className="relative h-[32px] w-[32px] rounded-full border border-white/10 shadow-[0_5px_12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(245,239,230,0.12)]"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(245,239,230,0.11) 0deg 3deg, rgba(0,0,0,0.4) 3deg 6deg)",
          }}
        >
          <span
            className="absolute inset-[2.5px] rounded-full border border-white/10"
            style={{
              background:
                "radial-gradient(circle at 35% 28%, #2C2824 0%, #1B1816 58%, #12100E 100%)",
            }}
          />
          <span
            className="absolute left-1/2 top-[3px] h-[9px] w-[2px] -translate-x-1/2 rounded-full bg-[#4FA3B8]"
            style={{
              boxShadow: "0 0 6px rgba(79, 163, 184, 0.8), 0 0 1px #F5EFE6",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export function ProductionShowcase({ catalogBadge }: { catalogBadge: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const isDraggingKnobRef = useRef(false);
  const isSnappingRef = useRef(false);
  const snappingTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });
  const active = productions[activeIndex];

  useEffect(
    () => () => {
      if (snappingTimerRef.current !== null) {
        window.clearTimeout(snappingTimerRef.current);
      }
    },
    [],
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (isDraggingKnobRef.current || isSnappingRef.current) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const nextIndex = Math.min(
      productions.length - 1,
      Math.floor(progress * productions.length),
    );
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  const previewProduction = (index: number) => {
    isDraggingKnobRef.current = true;
    setActiveIndex(index);
  };

  const selectProduction = (index: number) => {
    isDraggingKnobRef.current = false;
    setActiveIndex(index);

    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const runway = runwayRef.current;
    if (!runway) return;

    isSnappingRef.current = true;
    if (snappingTimerRef.current !== null) {
      window.clearTimeout(snappingTimerRef.current);
    }
    snappingTimerRef.current = window.setTimeout(() => {
      isSnappingRef.current = false;
      snappingTimerRef.current = null;
    }, 550);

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
      className="relative overflow-clip bg-[#161412] text-paper"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 38% 34% at 4% 12%, rgba(44, 107, 124, 0.32) 0%, rgba(44, 107, 124, 0.18) 38%, rgba(44, 107, 124, 0) 78%), radial-gradient(ellipse 30% 28% at 96% 84%, rgba(79, 163, 184, 0.16) 0%, rgba(79, 163, 184, 0.08) 38%, rgba(79, 163, 184, 0) 78%)",
      }}
    >
      <div ref={runwayRef} className="relative lg:min-h-[185vh]">
        <div className="relative lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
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
                <span className="meta tabular-nums text-paper/30">
                  0{activeIndex + 1} / 03
                </span>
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
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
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
                  </motion.div>
                </AnimatePresence>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4FA3B8]" />
                    <span className="meta shrink-0 text-paper/45">STATO</span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={active.code}
                        initial={reduce ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{
                          duration: reduce ? 0 : 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="truncate text-[13px] text-paper/75"
                      >
                        {active.status}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="shrink-0">
                    <SteppedKnob
                      activeIndex={activeIndex}
                      activeLabel={active.title}
                      onPreviewStep={previewProduction}
                      onSelectStep={selectProduction}
                      reduceMotion={reduce ?? false}
                    />
                  </div>
                </div>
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
