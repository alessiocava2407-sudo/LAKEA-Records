"use client";

import { useRef } from "react";
import { LakeaIsland, LakeaWordmark } from "./Logo";

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      width="20"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10.5 9.2 15.5 12l-5 2.8z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const privacyDialog = useRef<HTMLDialogElement>(null);

  return (
    <footer className="relative overflow-hidden bg-[#161412] text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-36 z-0 w-[560px]"
      >
        <LakeaIsland
          className="h-auto w-full text-paper opacity-[0.04]"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="mb-5 flex items-center gap-3">
              <LakeaWordmark className="h-auto w-full max-w-[280px] text-[#F5EFE6]" />
            </div>
            <p className="max-w-xs text-[15px] leading-7 text-paper/60">
              Etichetta indipendente con base a Catania.
              Produciamo e pubblichiamo musica selezionata, con attenzione al
              suono e all’identità di ogni uscita.
            </p>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper/40">
              Esplora
            </p>
            <ul className="space-y-3 text-[14px] text-paper/72">
              <li><a className="transition-colors hover:text-[#8ECAD2]" href="#produzioni">Produzioni</a></li>
              <li><a className="transition-colors hover:text-[#8ECAD2]" href="#catalogo">Catalogo</a></li>
              <li><a className="transition-colors hover:text-[#8ECAD2]" href="#studio">Studio</a></li>
              <li><a className="transition-colors hover:text-[#8ECAD2]" href="#metodo">Metodo</a></li>
              <li><a className="transition-colors hover:text-[#8ECAD2]" href="#contatti">Contatti</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper/40">
              Contatti
            </p>
            <ul className="space-y-3 text-[14px] text-paper/72">
              <li className="flex items-center gap-4">
                <a
                  aria-label="Instagram"
                  className="inline-flex transition-colors hover:text-[#8ECAD2]"
                  href="https://instagram.com/lakea_records"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                </a>
                <a
                  aria-label="YouTube"
                  className="inline-flex transition-colors hover:text-[#8ECAD2]"
                  href="https://youtube.com/@lakearecords?si=tJ9YBfMPMX7OdHh8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon />
                </a>
              </li>
              <li className="text-paper/55">Catania, Sicilia</li>
              <li className="text-paper/55">Demo e richieste dal modulo</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper/40">
              Nota
            </p>
            <p className="text-[14px] leading-7 text-paper/50">
              Dal mare alla traccia
              <br />© 2026 LAKEA Records · Progetto artistico indipendente
            </p>
            <p className="mt-4 text-[12px] leading-5 text-paper/45">
              Direzione artistica:
              <span className="mt-1 block">
                <span className="group relative block w-fit">
                  <button type="button" aria-describedby="profile-alessio" className="transition-colors hover:text-paper">
                    Alessio Cavallaro (∆LE)
                  </button>
                  <span
                    id="profile-alessio"
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-[220px] rounded-xl border border-paper/10 bg-[#2A2723] px-4 py-3 text-[12px] leading-5 text-paper/80 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  >
                    Producer
                  </span>
                </span>
                <span className="group relative block w-fit">
                  <button type="button" aria-describedby="profile-giuseppe" className="transition-colors hover:text-paper">
                    Giuseppe Fragalà (seppia)
                  </button>
                  <span
                    id="profile-giuseppe"
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-[220px] rounded-xl border border-paper/10 bg-[#2A2723] px-4 py-3 text-[12px] leading-5 text-paper/80 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  >
                    Cantante e producer
                  </span>
                </span>
                <span className="group relative block w-fit">
                  <button type="button" aria-describedby="profile-ledian" className="transition-colors hover:text-paper">
                    Daniele Privitera (Ledian)
                  </button>
                  <span
                    id="profile-ledian"
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-[220px] rounded-xl border border-paper/10 bg-[#2A2723] px-4 py-3 text-[12px] leading-5 text-paper/80 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  >
                    Cantante e autore dei testi
                  </span>
                </span>
                <span className="group relative block w-fit">
                  <button type="button" aria-describedby="profile-filo" className="transition-colors hover:text-paper">
                    Filippo Caruso (Filo).
                  </button>
                  <span
                    id="profile-filo"
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-[220px] rounded-xl border border-paper/10 bg-[#2A2723] px-4 py-3 text-[12px] leading-5 text-paper/80 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  >
                    Cantante e autore dei testi
                  </span>
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] tracking-[0.06em] text-paper/35">
            Fatto con cura, in Sicilia
          </p>
          <button
            type="button"
            onClick={() => privacyDialog.current?.showModal()}
            className="text-[12px] text-paper/45 underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper"
          >
            Privacy Policy
          </button>
          <p className="meta text-paper/30">Catania, IT</p>
        </div>
      </div>

      <dialog
        ref={privacyDialog}
        aria-labelledby="privacy-policy-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="m-auto max-h-[85vh] w-[min(90vw,540px)] max-w-none overflow-y-auto rounded-[24px] border border-black/10 bg-[#F5EFE6] p-7 text-[#161412] shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop:bg-[#161412]/60 sm:p-9"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2C6B7C]">
              LAKEA Records
            </p>
            <h2
              id="privacy-policy-title"
              className="font-serif text-[32px] leading-tight"
            >
              Privacy Policy
            </h2>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Chiudi informativa privacy"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-xl text-[#161412]/65 transition-colors hover:bg-black/5 hover:text-[#161412]"
            >
              ×
            </button>
          </form>
        </div>
        <p className="mt-5 text-[15px] leading-7 text-[#161412]/75">
          I dati inseriti nel modulo — nome, email e link audio — sono trattati
          dal collettivo LAKEA Records esclusivamente per ascoltare le proposte
          ricevute e rispondere alle richieste. Non vengono ceduti a terzi né
          utilizzati per l’invio di newsletter.
        </p>
        <p className="mt-5 border-t border-[#161412]/10 pt-5 text-[14px] leading-6 text-[#161412]/70">
          Direzione artistica: Alessio Cavallaro (∆LE), Giuseppe Fragalà (seppia), Daniele Privitera (Ledian), Filippo Caruso (Filo).
        </p>
      </dialog>
    </footer>
  );
}
