"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { LakeaIcon } from "./Logo";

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
  const [selected, setSelected] = useState(productions[0].code);
  const active = productions.find((production) => production.code === selected) ?? productions[0];
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <p className="meta mb-4 text-paper/35">INDICE DELLE PRODUZIONI</p>
        <div className="space-y-2">
          {productions.map((production, index) => {
            const isSelected = production.code === selected;

            return (
              <motion.button
                key={production.code}
                type="button"
                onMouseEnter={() => setSelected(production.code)}
                onFocus={() => setSelected(production.code)}
                onClick={() => setSelected(production.code)}
                aria-pressed={isSelected}
                className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-5 py-5 text-left transition-colors duration-300 sm:px-6 ${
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
                <span className={`meta inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isSelected ? "border-[#4FA3B8]/50 text-[#8ECAD2]" : "border-white/15 text-paper/35"
                }`}>
                  0{index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="meta block text-[11px] text-[#8ECAD2]/75">{production.code}</span>
                  <span className="mt-1 block font-serif text-[24px] leading-tight text-paper sm:text-[28px]">{production.title}</span>
                  <span className="mt-1 block text-[13px] leading-5 text-paper/48">{production.description}</span>
                </span>
                <svg className={`h-4 w-4 shrink-0 transition-all duration-300 ${isSelected ? "translate-x-0 text-[#8ECAD2] opacity-100" : "-translate-x-1 text-paper/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="relative min-h-[330px] overflow-hidden rounded-[26px] border border-[#4FA3B8]/20 bg-[#1E1C1A] p-7 sm:p-9 lg:col-span-7">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2C6B7C]/25 blur-[90px]"
          animate={reduce ? undefined : { scale: [0.9, 1.08, 0.9], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-5">
            <p className="eyebrow text-[#BFDDE1]/65">Scheda di produzione</p>
            <span className="meta text-[#8ECAD2]">{active.code}</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.code}
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <h3 className="font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[0.95] text-paper">{active.title}</h3>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="meta mb-2 text-[#8ECAD2]">FUOCO SONORO</p>
                  <p className="text-[14px] leading-6 text-paper/70">{active.focus}</p>
                </div>
                <div>
                  <p className="meta mb-2 text-[#8ECAD2]">APPROCCIO IN STUDIO</p>
                  <p className="text-[14px] leading-6 text-paper/70">{active.approach}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4FA3B8]" />
            <span className="meta text-paper/45">STATO</span>
            <span className="text-[13px] text-paper/75">{active.status}</span>
          </div>
        </div>
      </div>

      <aside className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#8ECAD2]/20 bg-[#2C6B7C]/12 p-6 sm:flex-row sm:items-center sm:p-7 lg:col-span-12">
        <div className="flex items-start gap-5">
          <LakeaIcon className="mt-1 w-10 shrink-0 text-[#F5EFE6] opacity-90" />
          <div>
            <p className="meta text-[#8ECAD2]">CATALOGO IN APERTURA · NUOVE USCITE 2026/2027</p>
            <p className="mt-2 max-w-2xl text-[14px] leading-6 text-paper/65">
              La prossima produzione potrebbe partire dalla tua demo.
            </p>
          </div>
        </div>
        {catalogBadge}
      </aside>
    </div>
  );
}
