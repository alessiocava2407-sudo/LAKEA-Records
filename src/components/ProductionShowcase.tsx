"use client";

import { LakeaIcon } from "./Logo";

const productions = [
  {
    code: "LKR-01",
    title: "Voce & Acustica",
    description: "Ripresa ravvicinata, calore valvolare, dinamica naturale",
  },
  {
    code: "LKR-02",
    title: "Alt-Pop & Indie",
    description: "Strati ritmici, chitarre, profondità stereo",
  },
  {
    code: "LKR-03",
    title: "Elettronica & Urban",
    description: "Basse scolpite, impatto, dettaglio sulle alte",
  },
];

export function ProductionShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      <div className="lg:col-span-8 space-y-3">
        {productions.map((production) => (
          <article
            key={production.code}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6 transition-colors duration-300 hover:bg-white/[0.06]"
          >
            <div className="flex items-start gap-4 sm:gap-5">
              <span className="meta mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#8ECAD2]">
                {production.code.slice(-2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex items-baseline gap-3">
                    <span className="meta text-[#8ECAD2]">{production.code}</span>
                    <h3 className="font-serif text-[25px] sm:text-[30px] leading-none text-paper">{production.title}</h3>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-paper/35">Produzione</span>
                </div>
                <p className="mt-2 text-[13px] sm:text-[14px] leading-6 text-paper/55">{production.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#8ECAD2]/25 bg-[#2C6B7C]/15 p-6 sm:p-8">
        <div>
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow text-[#BFDDE1]/75">Lakea Records</p>
            <LakeaIcon className="w-10 h-auto shrink-0 text-[#F5EFE6] opacity-90" />
          </div>
          <p className="meta mt-6 text-[#8ECAD2]">CATALOGO IN APERTURA</p>
          <h3 className="mt-3 font-serif text-[34px] leading-[0.95] text-paper">
            Nuove uscite
            <span className="mt-2 block text-[#BFDDE1]">2026/2027</span>
          </h3>
          <p className="mt-5 text-[14px] leading-7 text-paper/60">
            La prossima produzione potrebbe partire dalla tua demo.
          </p>
        </div>
        <a
          href="#contatti"
          onClick={() => window.dispatchEvent(new Event("lakea:request-demo"))}
          className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#F5EFE6] px-5 py-3 text-[13px] font-semibold text-[#161412] transition-colors hover:bg-[#BFDDE1]"
        >
          Invia una demo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </aside>
    </div>
  );
}
