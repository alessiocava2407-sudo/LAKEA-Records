"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type ReleaseStatus = "presave" | "released";

type CatalogRelease = {
  catalogNumber: string;
  title: string;
  releaseDate: string;
  status: ReleaseStatus;
  specs: string;
  smartLink: string;
  coverUrl: string | null;
};

type ArtistChannel = {
  moniker: string;
  role: string;
  name: string;
};

export const CATALOG_RELEASES: CatalogRelease[] = [
  {
    catalogNumber: "LKA-001",
    title: "sabbia",
    releaseDate: "18.12.2026",
    status: "presave",
    specs: "STEREO MASTER // 24-BIT // CATANIA, IT",
    smartLink: "https://example.com/sabbia-presave",
    coverUrl: null,
  },
];

const artistChannels: ArtistChannel[] = [
  { moniker: "∆LE", role: "Prod, Mix & Master", name: "Alessio Cavallaro" },
  { moniker: "seppia", role: "Co-Prod & Keys/Synth", name: "Giuseppe Fragalà" },
  { moniker: "søfka", role: "Vocals (Hook)", name: "Sofia Grillo" },
  { moniker: "Ledian", role: "Vocals & Lyrics", name: "Daniele Privitera" },
  { moniker: "Filo", role: "Vocals & Lyrics", name: "Filippo Caruso" },
];

const tapeRotations = [-1.6, 1.2, -0.8, 1.8, -1.1];

function ConsoleTapeTag({
  artist,
  rotation,
}: {
  artist: ArtistChannel;
  rotation: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, y: 7, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: rotation }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 5, scale: 0.97 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="font-console-tape pointer-events-none absolute left-1/2 top-0 z-10 w-max max-w-[calc(100vw-3rem)] -translate-x-1/2 px-4 py-1.5 text-center text-[#161412]"
      style={{
        clipPath:
          "polygon(0 5%, 8% 0, 17% 4%, 27% 0, 37% 4%, 47% 0, 57% 4%, 67% 0, 77% 4%, 87% 0, 100% 5%, 98% 95%, 89% 100%, 79% 96%, 69% 100%, 59% 96%, 49% 100%, 39% 96%, 29% 100%, 19% 96%, 9% 100%, 2% 95%)",
        background: "linear-gradient(115deg, #FBF8F1, #EFE6D5)",
        boxShadow: "0 3px 8px rgba(22, 20, 18, 0.14)",
      }}
    >
      <span className="block text-[17px] leading-[1.05]">{artist.role}</span>
      <span className="block text-[14px] leading-[1.1]">{artist.name}</span>
    </motion.span>
  );
}

function CoverArtwork({ coverUrl, title }: { coverUrl: string | null; title: string }) {
  if (coverUrl) {
    return (
      // The catalog image path is data-driven when an actual cover is added.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={coverUrl}
        alt={`Copertina di ${title}`}
        className="aspect-square w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Artwork provvisorio per ${title}: paesaggio astratto color sabbia`}
      className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#D9C6A7]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 68% 28%, rgba(245,239,230,.9) 0 7%, transparent 7.5%), radial-gradient(ellipse at 52% 70%, rgba(44,107,124,.68) 0 2%, transparent 2.5%), linear-gradient(160deg, #EAE0D2 0%, #C8B28E 52%, #8C7358 100%)",
      }}
    >
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-20 240C65 194 124 220 205 198c75-21 139-22 221-62" stroke="#F5EFE6" strokeOpacity=".78" strokeWidth="2" />
        <path d="M-20 264C65 218 124 244 205 222c75-21 139-22 221-62" stroke="#F5EFE6" strokeOpacity=".54" strokeWidth="1.5" />
        <path d="M-20 290C65 244 124 270 205 248c75-21 139-22 221-62" stroke="#161412" strokeOpacity=".28" strokeWidth="1" />
        <path d="M-20 318C65 272 124 298 205 276c75-21 139-22 221-62" stroke="#F5EFE6" strokeOpacity=".34" strokeWidth="1" />
        <circle cx="278" cy="112" r="44" stroke="#F5EFE6" strokeOpacity=".58" />
        <circle cx="278" cy="112" r="52" stroke="#F5EFE6" strokeOpacity=".3" strokeDasharray="1 5" />
      </svg>
      <span className="relative mt-[58%] font-serif text-[clamp(2rem,7vw,3.8rem)] italic tracking-[-0.06em] text-[#F5EFE6] drop-shadow-sm">
        sabbia
      </span>
      <span className="absolute bottom-4 left-4 font-mono text-[8px] uppercase tracking-[0.18em] text-[#161412]/60">
        artwork in preparazione
      </span>
    </div>
  );
}

function Screw({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-10 h-3 w-3 rounded-full border border-[#161412]/20 bg-[#F5EFE6] shadow-[inset_0_1px_1px_rgba(22,20,18,0.12)] ${className}`}
    >
      <span className="absolute left-[2px] top-[5px] h-px w-[6px] rotate-[-38deg] bg-[#161412]/45" />
    </span>
  );
}

export function CatalogSection() {
  const [activeArtist, setActiveArtist] = useState<number | null>(null);
  const release = CATALOG_RELEASES[0];
  const hasSmartLink = !release.smartLink.includes("example.com");
  const isReleased = release.status === "released";

  return (
    <section id="produzioni" className="relative overflow-hidden bg-[#F5EFE6] text-[#161412]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 lg:pr-20">
        <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-5 text-[#2C6B7C]">Label / Release 001</p>
            <h2 className="serif-title text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02]">
              Il nostro <em className="italic text-[#2C6B7C]">catalogo.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-7 text-[#161412]/60">
            Dischi curati da vicino, dal primo ascolto alla stampa finale.
          </p>
        </div>

        <article className="relative rounded-[22px] border border-[#161412]/[0.15] bg-[#EAE0D2] p-4 shadow-[0_16px_45px_rgba(22,20,18,0.08)] sm:rounded-[28px] sm:p-7 lg:p-9">
          <Screw className="left-3 top-3 sm:left-4 sm:top-4" />
          <Screw className="right-3 top-3 sm:right-4 sm:top-4" />
          <Screw className="bottom-3 left-3 sm:bottom-4 sm:left-4" />
          <Screw className="bottom-3 right-3 sm:bottom-4 sm:right-4" />

          <div className="grid gap-6 pt-3 sm:gap-8 lg:grid-cols-[minmax(230px,0.8fr)_1.2fr] lg:gap-10">
            <div className="overflow-hidden rounded-[14px] border border-[#161412]/15 bg-[#D9C6A7] shadow-[0_5px_15px_rgba(22,20,18,0.12)]">
              <CoverArtwork coverUrl={release.coverUrl} title={release.title} />
            </div>

            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#161412]/15 pb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#161412]/15 bg-[#F5EFE6]/55 px-3 py-1.5 font-mono text-[10px] tracking-[0.08em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2C6B7C]" />
                  {release.catalogNumber}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#161412]/55">
                  {isReleased ? "Out now" : "In arrivo"}
                </span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 py-6 sm:py-8">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#161412]/55">
                    Singolo di debutto
                  </p>
                  <h3 className="font-serif text-[clamp(3.2rem,7vw,5.5rem)] leading-[0.88] tracking-[-0.06em]">
                    {release.title}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412]/45">
                    Release date
                  </p>
                  <p className="font-mono text-[13px] tabular-nums">{release.releaseDate}</p>
                </div>
              </div>

              <div className="mb-6 flex flex-col gap-3 rounded-[10px] border border-[#161412]/10 bg-[#F5EFE6]/45 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412]/50">
                    Signal
                  </span>
                  <div className="flex h-4 items-end gap-[3px]" aria-hidden="true">
                    {[8, 11, 14, 10, 15, 12, 8, 13, 16, 11, 7, 12, 9, 14, 10, 6].map(
                      (height, index) => (
                        <span
                          key={index}
                          className={`w-[3px] rounded-[1px] ${
                            index > 12 ? "bg-[#4FA3B8]" : "bg-[#2C6B7C]"
                          }`}
                          style={{ height: `${height}px`, opacity: 0.55 + (index % 4) * 0.12 }}
                        />
                      ),
                    )}
                  </div>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#2C6B7C]">
                  -3.2 dBFS
                </span>
              </div>

              <p className="font-mono text-[9px] leading-5 tracking-[0.045em] text-[#161412]/55">
                {release.specs}
              </p>

              <button
                type="button"
                disabled={!hasSmartLink}
                title={hasSmartLink ? undefined : "Il link pre-save sarà disponibile a breve"}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-[5px] bg-[#161412] px-6 py-3 text-[13px] font-semibold text-[#F5EFE6] transition-colors hover:bg-[#2C6B7C] disabled:cursor-not-allowed disabled:opacity-90"
              >
                {isReleased ? "ascolta ora" : "pre-save su spotify"}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              {!hasSmartLink && (
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#161412]/45">
                  Link smart in arrivo
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-[#161412]/15 pt-6 sm:mt-10 sm:pt-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#2C6B7C]">
                  Console track sheet
                </p>
                <h4 className="mt-1 font-serif text-[25px] leading-tight sm:text-[30px]">
                  Chi c&apos;è sul disco
                </h4>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#161412]/45">
                Channel strip / 01—08
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {artistChannels.map((artist, index) => (
                <div key={artist.moniker} className="relative pt-5">
                  <button
                    type="button"
                    aria-label={`${artist.moniker}, ${artist.role}, ${artist.name}`}
                    aria-expanded={activeArtist === index}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActiveArtist(index);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse" && activeArtist === index) {
                        setActiveArtist(null);
                      }
                    }}
                    onFocus={() => setActiveArtist(index)}
                    onBlur={() => {
                      if (activeArtist === index) setActiveArtist(null);
                    }}
                    onClick={() => setActiveArtist(index)}
                    className="relative flex min-h-[92px] w-full flex-col justify-between rounded-[8px] border border-[#161412]/12 bg-[#F5EFE6]/65 px-4 py-3 text-left transition-colors hover:border-[#2C6B7C]/40 hover:bg-[#F5EFE6]"
                  >
                    <span className="flex items-center justify-between font-mono text-[9px] tracking-[0.08em] text-[#161412]/45">
                      <span>CH {String(index + 1).padStart(2, "0")}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4FA3B8]" />
                    </span>
                    <span className="mt-3 font-serif text-[21px] leading-none">{artist.moniker}</span>
                    <AnimatePresence>
                      {activeArtist === index && (
                        <ConsoleTapeTag artist={artist} rotation={tapeRotations[index]} />
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
