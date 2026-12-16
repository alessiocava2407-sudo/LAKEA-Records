"use client";

import { useEffect, useState } from "react";
import { LakeaIsland } from "./Logo";
const links = [
  { href: "#produzioni", label: "Produzioni" },
  { href: "#catalogo", label: "Catalogo" },
  { href: "#studio", label: "Studio" },
  { href: "#metodo", label: "Metodo" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 860) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4">
      <nav
        className={`mx-auto max-w-[1400px] rounded-full border transition-all duration-500 ${
          scrolled || open
            ? "bg-[#F5EFE6]/92 backdrop-blur-md border-[rgba(22,20,18,0.08)] shadow-[0_8px_30px_rgba(22,20,18,0.06)]"
            : "bg-[#F5EFE6]/70 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="grid h-[64px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <a href="#top" className="flex items-center text-ink" aria-label="LAKEA home">
            <LakeaIsland className="w-11 h-auto text-[#161412] opacity-100" stroke="currentColor" strokeWidth="2.2" />
          </a>

          <div className="hidden md:flex items-center justify-center gap-8 text-ink/75">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[14px] font-medium tracking-[0.01em] hover:text-sea transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3">
            <a
              href="#contatti"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-sea px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#205C70] hover:-translate-y-px shadow-[0_6px_18px_rgba(44,107,124,0.22)]"
            >
              Contattaci
            </a>

            <button
              className="md:hidden inline-flex flex-col justify-center items-center gap-[5px] w-10 h-10 text-ink rounded-full hover:bg-ink/5 transition-colors"
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        <div
          id="mobile-nav"
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-6 pb-6 pt-2 flex flex-col gap-1 text-ink/85 border-t border-[rgba(22,20,18,0.06)]">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium hover:text-sea transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contatti"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-sea px-5 py-3 text-[14px] font-semibold text-white"
            >
              Contattaci
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
