"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PortableCdPlayer } from "@/components/PortableCdPlayer";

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

export function CatalogSection() {
  const [activeCatalogNumber, setActiveCatalogNumber] = useState(
    CATALOG_RELEASES[0]?.catalogNumber ?? "",
  );
  const [lidOpen, setLidOpen] = useState(true);
  const [activeArtist, setActiveArtist] = useState<number | null>(null);
  const releaseTimerRef = useRef<number | null>(null);
  const activeRelease =
    CATALOG_RELEASES.find((release) => release.catalogNumber === activeCatalogNumber) ??
    CATALOG_RELEASES[0];

  useEffect(
    () => () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
      }
    },
    [],
  );

  if (!activeRelease) return null;

  const hasSmartLink = !activeRelease.smartLink.includes("example.com");
  const isReleased = activeRelease.status === "released";

  const selectRelease = (release: CatalogRelease) => {
    if (release.catalogNumber === activeRelease.catalogNumber) return;
    if (releaseTimerRef.current !== null) {
      window.clearTimeout(releaseTimerRef.current);
    }
    setLidOpen(false);
    releaseTimerRef.current = window.setTimeout(() => {
      setActiveCatalogNumber(release.catalogNumber);
      setActiveArtist(null);
      setLidOpen(true);
      releaseTimerRef.current = null;
    }, 360);
  };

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

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <PortableCdPlayer
              discTitle={activeRelease.title}
              lidOpen={lidOpen}
              onLidOpenChange={setLidOpen}
              playbackEnabled={isReleased}
              availableFrom={activeRelease.releaseDate.split(".").slice(0, 2).join("/")}
            />
            <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.11em] text-[#161412]/50">
              CLICCA SUL DISCO PER AVVIARE · TRASCINA IL VOLUME
            </p>
          </div>

          <div className="min-w-0">
            <div className="border-b border-[#161412]/15 pb-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#161412]/15 bg-[#EAE0D2] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2C6B7C]" />
                  {activeRelease.catalogNumber}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#2C6B7C]">
                  {isReleased ? "OUT" : "PRE-SAVE"}{" // "}{activeRelease.releaseDate}
                </span>
              </div>
              <h3 className="font-serif text-[clamp(3.2rem,7vw,5.5rem)] leading-[0.88] tracking-[-0.06em]">
                {activeRelease.title}
              </h3>
              <p className="mt-4 font-mono text-[9px] leading-5 tracking-[0.05em] text-[#161412]/55">
                {activeRelease.specs}
              </p>
            </div>

            <div className="relative mt-5 border-b border-[#161412]/15 pb-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#2C6B7C]">
                Crediti / Console channels
              </p>
              <div className="mt-2 flex flex-wrap gap-x-2 gap-y-0">
                {activeRelease.artists.map((artist, index) => (
                  <div key={artist.moniker} className="relative pt-10">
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
                      className="rounded-full border border-[#161412]/15 bg-[#EAE0D2] px-3 py-1.5 text-[11px] font-medium transition-colors hover:border-[#2C6B7C]/45 hover:text-[#2C6B7C]"
                    >
                      {artist.moniker}
                      <AnimatePresence>
                        {activeArtist === index && (
                          <ConsoleTapeTag
                            artist={artist}
                            rotation={tapeRotations[index % tapeRotations.length]}
                          />
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              {hasSmartLink ? (
                <a
                  href={activeRelease.smartLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-[#161412] px-6 py-3 text-[13px] font-semibold text-[#F5EFE6] transition-colors hover:bg-[#2C6B7C]"
                >
                  {isReleased ? "ascolta ora" : "pre-save"}
                  <span aria-hidden="true">→</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-3 rounded-[5px] bg-[#161412] px-6 py-3 text-[13px] font-semibold text-[#F5EFE6] opacity-70"
                >
                  {isReleased ? "ascolta ora" : "pre-save"}
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>

            <div className="mt-7 border-t border-[#161412]/15 pt-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412]/60">
                  Seleziona disco // Archivio
                </p>
                <span className="font-mono text-[8px] text-[#161412]/40">
                  {String(CATALOG_RELEASES.length).padStart(2, "0")} RELEASE
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CATALOG_RELEASES.map((release) => {
                  const selected = release.catalogNumber === activeRelease.catalogNumber;

                  return (
                    <button
                      key={release.catalogNumber}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectRelease(release)}
                      className={`flex items-center gap-2 rounded-[8px] border p-2 text-left transition-colors ${
                        selected
                          ? "border-[#2C6B7C]/55 bg-[#EAE0D2]"
                          : "border-[#161412]/12 bg-[#EAE0D2]/50 hover:border-[#2C6B7C]/35"
                      }`}
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[4px] border border-[#161412]/15 bg-[#D9C6A7]">
                        {release.coverUrl ? (
                          <Image
                            src={release.coverUrl}
                            alt={`Copertina di ${release.title}`}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="absolute inset-0 bg-[linear-gradient(145deg,#EAE0D2,#B88454)]" />
                        )}
                      </span>
                      <span className="min-w-[88px]">
                        <span className="block font-mono text-[8px] tracking-[0.05em] text-[#161412]/55">
                          {release.catalogNumber}
                        </span>
                        <span className="block font-serif text-[15px] leading-tight">
                          {release.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled
                  className="flex cursor-not-allowed items-center gap-2 rounded-[8px] border border-dashed border-[#161412]/20 bg-[#EAE0D2]/35 p-2 text-left opacity-55"
                  aria-label="LKA-002 in produzione"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-dashed border-[#161412]/20 font-mono text-[8px] text-[#161412]/45">
                    LKA
                  </span>
                  <span className="min-w-[88px]">
                    <span className="block font-mono text-[8px] tracking-[0.05em] text-[#161412]/55">
                      LKA-002
                    </span>
                    <span className="block font-mono text-[8px] leading-tight text-[#161412]/60">
                      IN PRODUZIONE
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
