"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type ArtistChannel = {
  moniker: string;
  role: string;
  name: string;
};

type ReleaseStatus = "presave" | "released";

type CatalogRelease = {
  catalogNumber: string;
  title: string;
  releaseDate: string;
  status: ReleaseStatus;
  specs: string;
  smartLink: string;
  coverUrl: string | null;
  artists: ArtistChannel[];
};

const artistChannels: ArtistChannel[] = [
  { moniker: "∆LE", role: "Prod, Mix & Master", name: "Alessio Cavallaro" },
  { moniker: "seppia", role: "Co-Prod & Keys/Synth", name: "Giuseppe Fragalà" },
  { moniker: "søfka", role: "Vocals", name: "Sofia Grillo" },
  { moniker: "Ledian", role: "Vocals & Lyrics", name: "Daniele Privitera" },
  { moniker: "Filo", role: "Vocals & Lyrics", name: "Filippo Caruso" },
];

export const CATALOG_RELEASES: CatalogRelease[] = [
  {
    catalogNumber: "LKA-001",
    title: "sabbia",
    releaseDate: "18.12.2026",
    status: "presave",
    specs: "STEREO MASTER // 24-BIT // CATANIA, IT",
    smartLink: "https://too.fm/oqqeqrd",
    coverUrl: "/images/chladni_new.webp",
    artists: artistChannels,
  },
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
      className="absolute inset-0 flex items-center justify-center bg-[#D9C6A7]"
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
        {title}
      </span>
      <span className="absolute bottom-4 left-4 font-mono text-[8px] uppercase tracking-[0.18em] text-[#161412]/60">
        artwork in preparazione
      </span>
    </div>
  );
}

function ReleaseCard({ release }: { release: CatalogRelease }) {
  const [activeArtist, setActiveArtist] = useState<number | null>(null);
  const hasSmartLink = !release.smartLink.includes("example.com");
  const isReleased = release.status === "released";

  return (
    <article className="w-full max-w-[420px] rounded-[18px] border border-[#161412]/[0.15] bg-[#EAE0D2] p-3.5 shadow-[0_12px_34px_rgba(22,20,18,0.08)] sm:p-4">
      <div className="relative aspect-square overflow-hidden rounded-[12px] border border-[#161412]/15 bg-[#D9C6A7]">
        <CoverArtwork coverUrl={release.coverUrl} title={release.title} />
        <div className="absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2">
          <span className="rounded-full border border-[#F5EFE6]/45 bg-[#161412]/75 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.08em] text-[#F5EFE6] backdrop-blur-sm">
            {release.catalogNumber}
          </span>
          <span className="rounded-full border border-[#F5EFE6]/45 bg-[#F5EFE6]/90 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.04em] text-[#161412] backdrop-blur-sm">
            {isReleased ? "OUT" : "PRE-SAVE"} {release.releaseDate}
          </span>
        </div>
      </div>

      <div className="px-1 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-serif text-[clamp(2.5rem,9vw,3.5rem)] leading-[0.9] tracking-[-0.055em]">
            {release.title}
          </h3>
          {hasSmartLink ? (
            <a
              href={release.smartLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] bg-[#161412] px-3 py-2 text-[10px] font-semibold text-[#F5EFE6] transition-colors hover:bg-[#2C6B7C]"
            >
              {isReleased ? "ascolta ora" : "pre-save su spotify"}
              <span aria-hidden="true">→</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Il link pre-save sarà disponibile a breve"
              className="inline-flex min-h-10 cursor-not-allowed items-center justify-center gap-2 rounded-[5px] bg-[#161412] px-3 py-2 text-[10px] font-semibold text-[#F5EFE6]"
            >
              {isReleased ? "ascolta ora" : "pre-save su spotify"}
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>

        <p className="mt-2 font-mono text-[8px] leading-4 tracking-[0.035em] text-[#161412]/55">
          {release.specs}
        </p>
        {!hasSmartLink && (
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-[#161412]/45">
            Link smart in arrivo
          </p>
        )}

        <div className="mt-3 border-t border-[#161412]/15 pt-2">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#2C6B7C]">
            Crediti
          </p>
          <div className="mt-1 flex flex-wrap gap-x-1 gap-y-0">
            {release.artists.map((artist, index) => (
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
                  className="rounded-full border border-[#161412]/15 bg-[#F5EFE6]/70 px-2.5 py-1 text-[10px] font-medium transition-colors hover:border-[#2C6B7C]/45 hover:text-[#2C6B7C]"
                >
                  {artist.moniker}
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
      </div>
    </article>
  );
}

export function CatalogSection() {
  return (
    <section id="produzioni" className="relative bg-[#F5EFE6] text-[#161412]">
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

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATALOG_RELEASES.map((release) => (
            <ReleaseCard key={release.catalogNumber} release={release} />
          ))}
        </div>
      </div>
    </section>
  );
}
