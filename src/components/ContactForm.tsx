"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Mode = "demo" | "production";

const requestChips: Record<Mode, string[]> = {
  demo: ["Singolo", "EP", "Progetto completo", "Voce & Strumenti"],
  production: ["Voce", "Produzione", "Mix & Master", "Singolo", "EP"],
};

const modeContent: Record<
  Mode,
  { eyebrow: string; title: string; description: string }
> = {
  demo: {
    eyebrow: "CATALOGO & LABEL",
    title: "Proponi la tua musica.",
    description:
      "Cerchi un’etichetta indipendente che segua l’uscita invece della solita distribuzione automatica? Mandaci un link privato e raccontaci il progetto.",
  },
  production: {
    eyebrow: "SU RICHIESTA",
    title: "Lavoriamo al tuo suono.",
    description:
      "Affianchiamo progetti selezionati su produzione, ripresa vocale, mix e master. Raccontaci a che punto è il brano e valutiamo insieme come procedere.",
  },
};

const VU_SEGMENTS = 8;

export function ContactForm() {
  const [mode, setMode] = useState<Mode>("demo");
  const [mailtoUrl, setMailtoUrl] = useState("");
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [vuLevel, setVuLevel] = useState(0);
  const [peakLevel, setPeakLevel] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [signalReady, setSignalReady] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const decayTimerRef = useRef<number | null>(null);
  const peakTimerRef = useRef<number | null>(null);
  const lastKeyTimeRef = useRef(0);
  const reduce = useReducedMotion();

  const stopMeterTimers = () => {
    if (decayTimerRef.current !== null) {
      window.clearInterval(decayTimerRef.current);
      decayTimerRef.current = null;
    }
    if (peakTimerRef.current !== null) {
      window.clearTimeout(peakTimerRef.current);
      peakTimerRef.current = null;
    }
  };

  useEffect(() => {
    const requestDemo = () => {
      setMode("demo");
      setMailtoUrl("");
      setSelectedChips([]);
      stopMeterTimers();
      setVuLevel(0);
      setPeakLevel(0);
      setIsTyping(false);
      setSignalReady(false);
      setHasContent(false);
    };
    window.addEventListener("lakea:request-demo", requestDemo);
    return () => {
      window.removeEventListener("lakea:request-demo", requestDemo);
      stopMeterTimers();
    };
  }, []);

  const readFormSignalState = () => {
    const form = formRef.current;
    if (!form) return { anyFilled: false, ready: false, floor: 0 };
    const fields = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea"),
    );
    const anyFilled = fields.some((field) => field.value.trim().length > 0);
    const requiredFields = fields.filter((field) => field.required);
    const ready =
      requiredFields.length > 0 &&
      requiredFields.every((field) => field.value.trim().length > 0);
    const floor = ready ? 2 : anyFilled ? 1 : 0;
    return { anyFilled, ready, floor };
  };

  const triggerSignalMeter = (keyCodeHint = 0) => {
    const { anyFilled, ready, floor } = readFormSignalState();
    setHasContent(anyFilled);
    setSignalReady(ready);

    if (reduce) {
      setVuLevel(floor);
      setPeakLevel(floor);
      setIsTyping(false);
      return;
    }

    const now = performance.now();
    const interval = now - lastKeyTimeRef.current;
    lastKeyTimeRef.current = now;
    const cadenceBoost = interval > 0 && interval < 130 ? 2 : interval < 260 ? 1 : 0;
    const patternOffset = keyCodeHint % 2;
    const targetLevel = Math.min(VU_SEGMENTS, Math.max(4, 5 + cadenceBoost + patternOffset));

    setIsTyping(true);
    setVuLevel(targetLevel);
    setPeakLevel((prev) => Math.max(prev, targetLevel));

    if (decayTimerRef.current !== null) {
      window.clearInterval(decayTimerRef.current);
    }
    decayTimerRef.current = window.setInterval(() => {
      const latest = readFormSignalState();
      setVuLevel((current) => {
        if (current <= latest.floor) {
          if (decayTimerRef.current !== null) {
            window.clearInterval(decayTimerRef.current);
            decayTimerRef.current = null;
          }
          setIsTyping(false);
          return latest.floor;
        }
        return current - 1;
      });
    }, 85);

    if (peakTimerRef.current !== null) {
      window.clearTimeout(peakTimerRef.current);
    }
    peakTimerRef.current = window.setTimeout(() => {
      const latest = readFormSignalState();
      setPeakLevel(latest.floor);
      peakTimerRef.current = null;
    }, 380);
  };

  const handleFormKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (
      event.key === "Tab" ||
      event.key === "Shift" ||
      event.key === "Control" ||
      event.key === "Alt" ||
      event.key === "Meta"
    ) {
      return;
    }
    const code = event.key.length > 0 ? event.key.charCodeAt(0) : 0;
    window.setTimeout(() => triggerSignalMeter(code), 0);
  };

  const handleFormInput = () => {
    const { anyFilled, ready, floor } = readFormSignalState();
    setHasContent(anyFilled);
    setSignalReady(ready);
    if (!isTyping) {
      setVuLevel((current) => Math.max(current, floor));
      setPeakLevel((current) => Math.max(current, floor));
    }
  };

  const changeMode = (nextMode: Mode) => {
    setMode(nextMode);
    setMailtoUrl("");
    setSelectedChips([]);
    stopMeterTimers();
    setVuLevel(0);
    setPeakLevel(0);
    setIsTyping(false);
    setSignalReady(false);
    setHasContent(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    const name = value("name");
    const isDemo = mode === "demo";
    const subject = isDemo
      ? `Proposta demo — ${name}`
      : `Richiesta produzione e mix — ${name}`;
    const details = [
      `Tipo di richiesta: ${isDemo ? "Invio demo" : "Produzione & Mix"}`,
      `Nome artista / progetto: ${name}`,
      `Email: ${value("email")}`,
      ...(isDemo
        ? [
            `Link privato: ${value("demo")}`,
            `Genere / riferimenti: ${value("genre")}`,
          ]
        : [
            `Ambito richiesto: ${value("service")}`,
            `Tempistiche indicative: ${value("period")}`,
          ]),
      ...(selectedChips.length
        ? [`Interessi: ${selectedChips.join(", ")}`]
        : []),
      `Messaggio: ${value("message")}`,
    ].join("\n");
    const url = `mailto:info.lakearecords@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;

    setMailtoUrl(url);
    window.location.href = url;
  };

  const content = modeContent[mode];

  return (
    <div className="contact-form relative rounded-[32px] border border-[rgba(245,239,230,0.08)] bg-[#1B1917] p-6 text-paper shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:p-8 lg:p-10">
      <div
        className="absolute right-5 top-5 z-20 flex rounded-full border border-[rgba(245,239,230,0.18)] bg-[#161412]/60 p-1 sm:right-7 sm:top-7"
        role="tablist"
        aria-label="Selettore rapido tipo di richiesta"
      >
        {(
          [
            ["demo", "A", "Invia una demo"],
            ["production", "B", "Produzione & Mix"],
          ] as const
        ).map(([tabMode, letter, label]) => (
          <button
            key={tabMode}
            type="button"
            role="tab"
            aria-label={label}
            title={label}
            aria-selected={mode === tabMode}
            onClick={() => changeMode(tabMode)}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
              mode === tabMode
                ? "bg-[#F5EFE6] text-[#161412]"
                : "text-paper/55 hover:text-paper"
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      <div className="mb-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
          >
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper/50">
              {content.eyebrow}
            </p>
            <h3 className="font-serif text-[36px] leading-[1.08] tracking-[-0.02em] text-paper sm:text-[42px]">
              {content.title}
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-paper/65">
              {content.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="mb-10 flex flex-wrap items-center gap-3"
        role="tablist"
        aria-label="Tipo di richiesta"
      >
        {(
          [
            ["demo", "Invia una demo"],
            ["production", "Produzione & Mix"],
          ] as const
        ).map(([tabMode, label]) => (
          <motion.button
            key={tabMode}
            type="button"
            layout
            role="tab"
            aria-selected={mode === tabMode}
            onClick={() => changeMode(tabMode)}
            className={`relative whitespace-nowrap rounded-full border px-5 py-3.5 text-[13px] font-medium transition-colors duration-300 sm:px-6 ${
              mode === tabMode
                ? "border-[#F5EFE6] text-[#161412]"
                : "border-[rgba(245,239,230,0.25)] bg-transparent text-paper/75 hover:border-[rgba(245,239,230,0.45)] hover:text-paper"
            }`}
          >
            <AnimatePresence initial={false}>
              {mode === tabMode && (
                <motion.span
                  layoutId="contact-mode-pill"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 rounded-full bg-[#F5EFE6] shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
                  transition={{ duration: reduce ? 0 : 0.3 }}
                />
              )}
            </AnimatePresence>
            <span className="relative z-10">{label}</span>
          </motion.button>
        ))}
      </div>

      <div className="mb-8">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-paper/45">
          {mode === "demo" ? "Che progetto ci mandi?" : "Che cosa ti serve?"}
        </p>
        <div className="flex flex-wrap gap-2">
          {requestChips[mode].map((chip) => {
            const selected = selectedChips.includes(chip);
            return (
              <motion.button
                key={chip}
                type="button"
                layout
                aria-pressed={selected}
                onClick={() => {
                  setSelectedChips((current) =>
                    selected
                      ? current.filter((item) => item !== chip)
                      : [...current, chip],
                  );
                }}
                className={`relative overflow-hidden rounded-full border px-4 py-2 text-[12px] transition-colors ${
                  selected
                    ? "border-[#8ECAD2] text-[#161412]"
                    : "border-white/20 text-paper/65 hover:border-white/40 hover:text-paper"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`request-chip-${chip}`}
                    className="absolute inset-0 rounded-full bg-[#8ECAD2]"
                    transition={{ duration: reduce ? 0 : 0.24 }}
                  />
                )}
                <span className="relative z-10">{chip}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        onKeyDown={handleFormKeyDown}
        onInput={handleFormInput}
        className="space-y-6"
      >
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#161412]/75 px-3.5 py-2.5"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2 w-2 rounded-full transition-all duration-150 ${
                isTyping
                  ? "bg-[#4FA3B8] shadow-[0_0_8px_rgba(79,163,184,0.95)]"
                  : signalReady
                    ? "bg-[#4FA3B8] shadow-[0_0_6px_rgba(79,163,184,0.65)]"
                    : hasContent
                      ? "bg-[#2C6B7C]"
                      : "bg-paper/20"
              }`}
            />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/55">
              INPUT SIGNAL
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8ECAD2]/80">
              {isTyping
                ? "RECEIVING"
                : signalReady
                  ? "READY"
                  : hasContent
                    ? "SIGNAL"
                    : "STANDBY"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[8.5px] tracking-[0.08em] text-paper/35 sm:inline">
              -24
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: VU_SEGMENTS }, (_, idx) => {
                const segmentIndex = idx + 1;
                const isLit = vuLevel >= segmentIndex;
                const isPeak = peakLevel === segmentIndex && peakLevel > vuLevel;
                const activeColor =
                  segmentIndex >= 7
                    ? "bg-[#F5EFE6] shadow-[0_0_6px_rgba(245,239,230,0.65)]"
                    : segmentIndex >= 4
                      ? "bg-[#4FA3B8] shadow-[0_0_6px_rgba(79,163,184,0.65)]"
                      : "bg-[#2C6B7C]";

                return (
                  <span
                    key={segmentIndex}
                    className={`h-3 w-1.5 rounded-[2px] transition-colors duration-75 ${
                      isLit || isPeak ? activeColor : "bg-white/10"
                    }`}
                  />
                );
              })}
            </div>
            <span className="hidden font-mono text-[8.5px] tracking-[0.08em] text-paper/35 sm:inline">
              0 dB
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0 : 0.24 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                  Nome artista / progetto
                </span>
                <input
                  className="field-input"
                  name="name"
                  required
                  placeholder="Artista o nome del progetto"
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                  Email
                </span>
                <input
                  className="field-input"
                  name="email"
                  type="email"
                  required
                  placeholder="nome@email.com"
                  autoComplete="email"
                />
              </label>
            </div>

            {mode === "demo" ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                    Link privato (SoundCloud, Drive, Dropbox)
                  </span>
                  <input
                    className="field-input"
                    name="demo"
                    type="url"
                    required
                    placeholder="https://"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                    Genere / Riferimenti
                  </span>
                  <input
                    className="field-input"
                    name="genre"
                    placeholder="Es. indie pop, R&B, elettronica"
                  />
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                    Ambito richiesto
                  </span>
                  <div className="relative">
                    <select
                      name="service"
                      className="field-input cursor-pointer appearance-none pr-8"
                      defaultValue="Produzione completa"
                    >
                      <option className="bg-[#1B1917] text-paper">Produzione completa</option>
                      <option className="bg-[#1B1917] text-paper">Mix &amp; Master</option>
                      <option className="bg-[#1B1917] text-paper">Produzione + Mix &amp; Master</option>
                      <option className="bg-[#1B1917] text-paper">Ripresa vocale e finitura</option>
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
                  <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                    Tempistiche indicative
                  </span>
                  <input
                    className="field-input"
                    name="period"
                    placeholder="Es. primavera 2027"
                  />
                </label>
              </div>
            )}

            <label className="block">
              <span className="mb-2 block text-[12px] font-medium tracking-[0.04em] text-paper/55">
                {mode === "demo"
                  ? "Raccontaci il progetto"
                  : "Raccontaci del progetto"}
              </span>
              <textarea
                className="field-input min-h-[120px] resize-y py-4"
                name="message"
                rows={4}
                placeholder={
                  mode === "demo"
                    ? "Raccontaci il brano e la direzione che immagini..."
                    : "A che punto è il progetto e che suono stai cercando..."
                }
              />
            </label>

            <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xs text-[12px] leading-relaxed text-paper/40">
                Ascoltiamo ogni proposta personalmente e rispondiamo solo se
                possiamo dare un contributo reale.
              </p>
              <button
                type="submit"
                className="inline-flex self-start items-center gap-3 rounded-full bg-[#F5EFE6] px-7 py-3.5 text-[14px] font-semibold text-[#161412] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-px hover:bg-white sm:self-auto"
              >
                {mode === "demo" ? "Invia demo →" : "Invia richiesta →"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
        {mailtoUrl && (
          <p className="text-[13px] leading-relaxed text-paper/65" role="status">
            Se non si è aperto il programma email,{" "}
            <a
              href={mailtoUrl}
              className="text-paper underline underline-offset-4 hover:text-sea-light"
            >
              clicca qui per aprire il messaggio
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
}
