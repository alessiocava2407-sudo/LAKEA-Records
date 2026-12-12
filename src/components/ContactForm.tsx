"use client";

import { useEffect, useState } from "react";

type Mode = "studio" | "demo";

export function ContactForm() {
  const [mode, setMode] = useState<Mode>("studio");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const requestDemo = () => {
      setMode("demo");
      setSent(false);
      setError("");
    };
    window.addEventListener("lakea:request-demo", requestDemo);
    return () => window.removeEventListener("lakea:request-demo", requestDemo);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, mode }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Invio non riuscito.");
      }

      form.reset();
      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Invio non riuscito.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-form bg-[#1B1917] text-paper p-6 sm:p-8 lg:p-10 rounded-[32px] border border-[rgba(245,239,230,0.08)] shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
      <div className="mb-8">
        <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-paper/50 mb-3">Scrivici</p>
        <h3 className="font-serif text-[36px] sm:text-[42px] leading-[0.95] tracking-[-0.02em] text-paper">
          {mode === "studio" ? "Prenota una sessione." : "Inviaci la tua demo."}
        </h3>
        <p className="mt-4 text-[15px] leading-7 text-paper/65 max-w-md">
          {mode === "studio"
            ? "Raccontaci cosa vuoi registrare e troviamo insieme il momento giusto."
            : "Mandaci il tuo brano e una piccola presentazione: lo ascolteremo con attenzione."}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-10" role="tablist" aria-label="Tipo di richiesta">
        <button
          role="tab"
          aria-selected={mode === "studio"}
          onClick={() => { setMode("studio"); setSent(false); setError(""); }}
          className={`px-5 sm:px-6 py-3.5 rounded-full text-[13px] font-medium border transition-all duration-300 whitespace-nowrap ${
            mode === "studio"
              ? "bg-[#F5EFE6] text-[#161412] border-[#F5EFE6] shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
              : "bg-transparent text-paper/75 border-[rgba(245,239,230,0.25)] hover:text-paper hover:border-[rgba(245,239,230,0.45)]"
          }`}
        >
          Prenota una sessione
        </button>
        <button
          role="tab"
          aria-selected={mode === "demo"}
          onClick={() => { setMode("demo"); setSent(false); setError(""); }}
          className={`px-5 sm:px-6 py-3.5 rounded-full text-[13px] font-medium border transition-all duration-300 whitespace-nowrap ${
            mode === "demo"
              ? "bg-[#F5EFE6] text-[#161412] border-[#F5EFE6] shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
              : "bg-transparent text-paper/75 border-[rgba(245,239,230,0.25)] hover:text-paper hover:border-[rgba(245,239,230,0.45)]"
          }`}
        >
          Invia una demo
        </button>
      </div>

      {sent ? (
        <div className="py-14 px-6 text-center rounded-[24px] bg-[#23201D] border border-[rgba(245,239,230,0.08)]">
          <p className="font-serif text-[32px] text-paper mb-3">Grazie per il messaggio.</p>
          <p className="text-[15px] leading-7 text-paper/60 max-w-sm mx-auto">
            Il tuo messaggio è stato inviato con cura. Ti risponderemo personalmente.
          </p>
          <button
            onClick={() => setSent(false)}
            className="mt-8 inline-flex items-center rounded-full border border-[rgba(245,239,230,0.2)] px-5 py-2.5 text-[13px] font-medium text-paper/80 hover:border-sea-light hover:text-sea-light transition-colors"
          >
            Scrivi un altro messaggio
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <label className="block">
              <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">
                {mode === "studio" ? "Nome e cognome" : "Nome artista / progetto"}
              </span>
              <input className="field-input" name="name" required placeholder={mode === "studio" ? "Il tuo nome" : "Artista o nome del progetto"} autoComplete="name" />
            </label>
            <label className="block">
              <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">Email</span>
              <input className="field-input" name="email" type="email" required placeholder="nome@email.com" autoComplete="email" />
            </label>
          </div>

          {mode === "studio" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">Di cosa hai bisogno</span>
                <div className="relative">
                  <select name="service" className="field-input appearance-none pr-8 cursor-pointer" defaultValue="recording">
                    <option value="recording" className="bg-[#1B1917] text-paper">Registrazione</option>
                    <option value="mix" className="bg-[#1B1917] text-paper">Mix</option>
                    <option value="master" className="bg-[#1B1917] text-paper">Master</option>
                    <option value="full" className="bg-[#1B1917] text-paper">Produzione completa</option>
                  </select>
                  <svg
                    className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-paper/35"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="m7 9 5 5 5-5" />
                  </svg>
                </div>
              </label>
              <label className="block">
                <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">Periodo indicativo</span>
                <input className="field-input" name="period" placeholder="Es. gennaio 2027" />
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">Link privato (SoundCloud, Drive, Dropbox)</span>
                <input className="field-input" name="demo" required placeholder="SoundCloud, Drive, Dropbox..." />
              </label>
              <label className="block">
                <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">Genere / Riferimenti</span>
                <input className="field-input" name="genre" placeholder="Es. indie pop, R&B, elettronica" />
              </label>
            </div>
          )}

          <label className="block">
            <span className="block text-[12px] font-medium tracking-[0.04em] text-paper/55 mb-2">
              {mode === "studio" ? "Raccontaci il progetto" : "Parlaci del brano o del progetto"}
            </span>
            <textarea
              className="field-input min-h-[120px] resize-y py-4"
              name="message"
              rows={4}
              placeholder={mode === "studio" ? "Cosa vuoi registrare, che suono cerchi, quali tempistiche hai..." : "Chi sei, cosa stai cercando, che direzione vuoi dare alla tua musica..."}
            />
          </label>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pt-4">
            <p className="text-[12px] leading-relaxed text-paper/40 max-w-xs">
              Ti rispondiamo personalmente, senza copie incolla e senza giri inutili.
            </p>
            {error && (
              <p className="text-[13px] leading-relaxed text-[#FFB7A6] sm:ml-auto" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="self-start sm:self-auto inline-flex items-center gap-3 rounded-full bg-[#F5EFE6] px-7 py-3.5 text-[14px] font-semibold text-[#161412] transition-all duration-300 hover:bg-white hover:-translate-y-px shadow-[0_10px_24px_rgba(0,0,0,0.18)] disabled:cursor-wait disabled:opacity-60"
            >
              {submitting
                ? "Invio in corso..."
                : mode === "studio"
                  ? "Richiedi disponibilità"
                  : "Invia demo"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
