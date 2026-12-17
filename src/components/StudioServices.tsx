"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const services = [
  {
    num: "01",
    stage: "MIC IN // PREAMP",
    title: "Registrazione",
    desc: "Voci, strumenti e take dal vivo: scegliamo microfoni e ambiente in funzione della performance, non il contrario.",
    note: "Ripresa e vocal production",
    details: ["Preparazione della sala e scelta microfonica", "Take guidati e comping delle performance", "Esportazione ordinata delle tracce"],
  },
  {
    num: "02",
    stage: "MIX BUS",
    title: "Mix",
    desc: "Costruiamo profondità e movimento, tenendo insieme ogni elemento senza perdere l’intenzione della traccia.",
    note: "Equilibrio e dinamica",
    details: ["Pulizia e bilanciamento delle tracce", "Revisioni condivise su riferimenti chiari", "Mix finale in formati concordati"],
  },
  {
    num: "03",
    stage: "MASTER OUT",
    title: "Master",
    desc: "Finitura e controllo: il brano mantiene impatto e dettaglio tra cuffie, streaming e impianti più grandi.",
    note: "Pronto per la release",
    details: ["Controllo tecnico del mix ricevuto", "Finitura di loudness, tono e dinamica", "Master per streaming e distribuzione"],
  },
  {
    num: "04",
    stage: "RELEASE // LABEL",
    title: "Sviluppo e uscita",
    desc: "Definiamo identità, materiali e calendario, poi accompagniamo la musica fino alla pubblicazione.",
    note: "Direzione e distribuzione",
    details: ["Definizione di identità e materiali", "Pianificazione di calendario e contenuti", "Preparazione e consegna della release"],
  },
];

export function StudioServices() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const activeStageIndex = services.findIndex((s) => s.num === expanded);

  return (
    <div className="space-y-6">
      {/* Signal Flow / Patchbay Bar */}
      <div
        aria-label="Flusso di lavoro in studio"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#161412]/10 bg-[#EAE0D2]/60 px-4 py-3 sm:px-5"
      >
        <div className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              expanded ? "bg-[#4FA3B8] shadow-[0_0_6px_rgba(79,163,184,0.85)]" : "bg-[#161412]/30"
            }`}
          />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#161412]/55">
            SIGNAL FLOW
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {services.map((service, index) => {
            const isCurrent = expanded === service.num;
            const isInChain = activeStageIndex >= index;

            return (
              <div key={service.num} className="flex items-center gap-1.5 sm:gap-2">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`hidden h-px w-4 transition-colors duration-300 sm:block lg:w-7 ${
                      isInChain ? "bg-[#2C6B7C]" : "bg-[#161412]/15"
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setExpanded(isCurrent ? null : service.num)}
                  aria-pressed={isCurrent}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9.5px] tracking-[0.08em] transition-all duration-200 ${
                    isCurrent
                      ? "border-[#2C6B7C] bg-[#161412] text-[#F5EFE6]"
                      : isInChain
                        ? "border-[#2C6B7C]/40 bg-[#F5EFE6] text-[#2C6B7C]"
                        : "border-[#161412]/12 bg-[#F5EFE6]/70 text-[#161412]/55 hover:border-[#2C6B7C]/35 hover:text-[#161412]"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full ${
                      isCurrent
                        ? "bg-[#4FA3B8]"
                        : isInChain
                          ? "bg-[#2C6B7C]"
                          : "bg-[#161412]/25"
                    }`}
                  />
                  <span>{service.num}</span>
                  <span className="hidden md:inline text-[8.5px] opacity-75">
                    {service.stage}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {services.map((service) => {
        const isExpanded = expanded === service.num;
        const panelId = `studio-service-${service.num}`;

        return (
          <motion.article
            key={service.num}
            layout={!reduce}
            className={`relative h-full overflow-hidden rounded-[26px] border p-6 sm:p-7 transition-colors duration-300 ${
              isExpanded
                ? "border-[#2C6B7C]/35 bg-[#F8F3EB] shadow-[0_16px_40px_rgba(22,20,18,0.08)]"
                : "border-[rgba(22,20,18,0.08)] bg-[#FBF7F1] hover:border-[#2C6B7C]/25"
            }`}
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={() => setExpanded(isExpanded ? null : service.num)}
              className="w-full text-left"
            >
              <span className="mb-8 flex items-center justify-between gap-4">
                <span className="meta text-sea/80">{service.num}</span>
                <span className="text-right text-[11px] leading-5 text-ink/45">{service.note}</span>
              </span>
              <span className="mb-4 block font-serif text-[32px] leading-none tracking-[-0.02em] text-ink">
                {service.title}
              </span>
              <span className="block text-[14px] leading-6 text-ink/65">{service.desc}</span>
              <span className="mt-7 flex items-center justify-between border-t border-ink/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-sea">
                {isExpanded ? "Riduci dettagli" : "Dettagli operativi"}
                <motion.span
                  animate={{ rotate: isExpanded ? 45 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className="text-[20px] leading-none"
                  aria-hidden="true"
                >
                  +
                </motion.span>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={panelId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-3 pt-5">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex gap-2 text-[13px] leading-5 text-ink/70">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sea" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
      </div>
    </div>
  );
}
