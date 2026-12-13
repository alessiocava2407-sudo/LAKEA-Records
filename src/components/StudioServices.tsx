"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const services = [
  {
    num: "01",
    title: "Registrazione",
    desc: "Voci, strumenti e take dal vivo: scegliamo microfoni e ambiente in funzione della performance, non il contrario.",
    note: "Ripresa e vocal production",
    details: ["Preparazione della sala e scelta microfonica", "Take guidati e comping delle performance", "Esportazione ordinata delle tracce"],
  },
  {
    num: "02",
    title: "Mix",
    desc: "Costruiamo profondità e movimento, tenendo insieme ogni elemento senza perdere l’intenzione della traccia.",
    note: "Equilibrio e dinamica",
    details: ["Pulizia e bilanciamento delle tracce", "Revisioni condivise su riferimenti chiari", "Mix finale in formati concordati"],
  },
  {
    num: "03",
    title: "Master",
    desc: "Finitura e controllo: il brano mantiene impatto e dettaglio tra cuffie, streaming e impianti più grandi.",
    note: "Pronto per la release",
    details: ["Controllo tecnico del mix ricevuto", "Finitura di loudness, tono e dinamica", "Master per streaming e distribuzione"],
  },
  {
    num: "04",
    title: "Sviluppo e uscita",
    desc: "Definiamo identità, materiali e calendario, poi accompagniamo la musica fino alla pubblicazione.",
    note: "Direzione e distribuzione",
    details: ["Definizione di identità e materiali", "Pianificazione di calendario e contenuti", "Preparazione e consegna della release"],
  },
];

export function StudioServices() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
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
  );
}
