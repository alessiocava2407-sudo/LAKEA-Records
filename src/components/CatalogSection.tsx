"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PortableCdPlayer } from "@/components/PortableCdPlayer";

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 translate-y-[0.5px] ${className}`}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 translate-y-[0.5px] ${className}`}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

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
  lyricVideoUrl: string;
  spotifyUrl: string;
  coverUrl: string | null;
  previewUrl: string | null;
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
    status: "released",
    specs: "STEREO MASTER // 24-BIT // CATANIA, IT",
    smartLink: "https://too.fm/oqqeqrd",
    lyricVideoUrl: "https://youtu.be/xUwvlRsDmgM",
    spotifyUrl: "https://open.spotify.com/intl-it/track/6JKf7VEcZH6n6kW5BXDDzf?si=cc7dc681ab7941f8",
    coverUrl: "/images/chladni_new.webp",
    previewUrl: "/audio/sabbia_preview.ogg",
    artists: artistChannels,
  },
];

const tapeRotations = [-1.6, 1.2, -0.8, 1.8, -1.1];
const RELEASE_TIMESTAMP = new Date("2026-12-18T00:00:00+01:00").getTime();

function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return { hours, minutes, seconds, formatted: `${hours}:${minutes}:${seconds}` };
}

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
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [activeCatalogNumber, setActiveCatalogNumber] = useState(
    CATALOG_RELEASES[0]?.catalogNumber ?? "",
  );
  const [lidOpen, setLidOpen] = useState(false);
  const [activeArtist, setActiveArtist] = useState<number | null>(null);
  const [futureTapeVisible, setFutureTapeVisible] = useState(false);
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const [sheetView, setSheetView] = useState<"credits" | "sheet">("credits");
  const reduceMotion = useReducedMotion();
  const releaseTimerRef = useRef<number | null>(null);
  const futureTapeTimerRef = useRef<number | null>(null);
  const playerInView = useInView(playerContainerRef, { amount: 0.2 });
  const activeRelease =
    CATALOG_RELEASES.find((release) => release.catalogNumber === activeCatalogNumber) ??
    CATALOG_RELEASES[0];

  useEffect(() => {
    const timer = window.setTimeout(
      () => setLidOpen(playerInView),
      playerInView ? 180 : 120,
    );
    return () => window.clearTimeout(timer);
  }, [playerInView]);

  useEffect(() => {
    const updateCountdown = () => {
      const diff = Math.max(0, RELEASE_TIMESTAMP - Date.now());
      setRemainingMs(diff);
      if (diff <= 0) {
        window.clearInterval(intervalId);
      }
    };

    const initId = window.setTimeout(updateCountdown, 0);
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearTimeout(initId);
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(
    () => () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
      }
      if (futureTapeTimerRef.current !== null) {
        window.clearTimeout(futureTapeTimerRef.current);
      }
    },
    [],
  );

  if (!activeRelease) return null;

  const isCountdownFinished = remainingMs !== null && remainingMs <= 0;
  const isReleased = activeRelease.status === "released" || isCountdownFinished;
  const releaseLink = isReleased ? activeRelease.spotifyUrl : activeRelease.smartLink;
  const releaseLinkLabel = isReleased ? "ascolta ora" : "pre-save";
  const hasSmartLink = !releaseLink.includes("example.com");
  const countdown = remainingMs !== null && remainingMs > 0 ? formatCountdown(remainingMs) : null;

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

  const showFutureTape = (autoHide = false) => {
    setFutureTapeVisible(true);
    if (futureTapeTimerRef.current !== null) {
      window.clearTimeout(futureTapeTimerRef.current);
      futureTapeTimerRef.current = null;
    }
    if (autoHide) {
      futureTapeTimerRef.current = window.setTimeout(() => {
        setFutureTapeVisible(false);
        futureTapeTimerRef.current = null;
      }, 2200);
    }
  };

  const hideFutureTape = () => {
    setFutureTapeVisible(false);
    if (futureTapeTimerRef.current !== null) {
      window.clearTimeout(futureTapeTimerRef.current);
      futureTapeTimerRef.current = null;
    }
  };

  return (
    <section id="catalogo" className="relative bg-[#F5EFE6] text-[#161412]">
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
          <div ref={playerContainerRef} className="hidden min-w-0 sm:block">
            <PortableCdPlayer
              discTitle={activeRelease.title}
              audioSrc={activeRelease.previewUrl ?? undefined}
              lidOpen={lidOpen}
              onLidOpenChange={setLidOpen}
              playbackEnabled={isReleased}
              availableFrom={activeRelease.releaseDate.split(".").slice(0, 2).join("/")}
              lcdText={!isReleased && countdown ? countdown.formatted : undefined}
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
                  {isReleased ? "OUT NOW" : "PRE-SAVE"}{" // "}{activeRelease.releaseDate}
                </span>
              </div>
              <h3 className="font-serif text-[clamp(3.2rem,7vw,5.5rem)] leading-[0.88] tracking-[-0.06em]">
                {activeRelease.title}
              </h3>
              <p className="mt-4 font-mono text-[9px] leading-5 tracking-[0.05em] text-[#161412]/55">
                {activeRelease.specs}
              </p>
              <div className="mt-3.5 flex min-h-8 items-center">
                {isReleased ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#2C6B7C]/30 bg-[#EAE0D2] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#2C6B7C]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4FA3B8]" />
                    LIVE ON ALL STORES
                  </span>
                ) : (
                  <div
                    aria-label={
                      countdown
                        ? `Uscita tra ${countdown.formatted}`
                        : "Conto alla rovescia per l'uscita"
                    }
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#161412]/15 bg-[#EAE0D2] px-3.5 py-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4FA3B8]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#161412]/50">
                      OUT IN //
                    </span>
                    <span className="font-mono text-[12px] font-medium tracking-[0.08em] text-[#161412] tabular-nums">
                      {countdown ? (
                        <>
                          {countdown.hours}
                          <span className="mx-0.5 text-[#4FA3B8]">:</span>
                          {countdown.minutes}
                          <span className="mx-0.5 text-[#4FA3B8]">:</span>
                          {countdown.seconds}
                        </>
                      ) : (
                        <span className="text-[#161412]/40">
                          --<span className="mx-0.5 text-[#4FA3B8]">:</span>--
                          <span className="mx-0.5 text-[#4FA3B8]">:</span>--
                        </span>
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="relative mt-5 border-b border-[#161412]/15 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#2C6B7C]">
                  {sheetView === "credits" ? "Crediti" : "Session Sheet"}
                </p>
                <div
                  role="tablist"
                  aria-label="Vista dettagli disco"
                  className="inline-flex rounded-full border border-[#161412]/15 bg-[#EAE0D2] p-0.5"
                >
                  {(
                    [
                      ["credits", "Crediti"],
                      ["sheet", "Track Sheet"],
                    ] as const
                  ).map(([tabKey, tabLabel]) => {
                    const activeTab = sheetView === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        role="tab"
                        aria-selected={activeTab}
                        onClick={() => {
                          setSheetView(tabKey);
                          if (tabKey === "sheet") setActiveArtist(null);
                        }}
                        className={`rounded-full px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors ${
                          activeTab
                            ? "bg-[#161412] text-[#F5EFE6]"
                            : "text-[#161412]/55 hover:text-[#161412]"
                        }`}
                      >
                        {tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {sheetView === "credits" ? (
                  <motion.div
                    key="credits-view"
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                    className="mt-2 flex flex-wrap gap-x-2 gap-y-0"
                  >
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
                  </motion.div>
                ) : (
                  <motion.dl
                    key="sheet-view"
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                    className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl border border-[#161412]/12 bg-[#EAE0D2]/55 p-3.5 sm:grid-cols-3"
                  >
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        CAT. NO
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#161412]">
                        {activeRelease.catalogNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        RELEASE
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#161412]">
                        {activeRelease.releaseDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        FORMAT
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#161412]">
                        24-BIT STEREO
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        SESSION
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#161412]">
                        CATANIA, IT
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        STATO
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#2C6B7C]">
                        {isReleased ? "OUT NOW" : "PRE-SAVE"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#161412]/45">
                        LINE-UP
                      </dt>
                      <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#161412]">
                        {String(activeRelease.artists.length).padStart(2, "0")} ARTISTI
                      </dd>
                    </div>
                  </motion.dl>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              {hasSmartLink ? (
                <a
                  href={releaseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#161412] px-6 text-[13px] font-semibold leading-none text-[#F5EFE6] transition-colors duration-200 hover:bg-[#2C6B7C]"
                >
                  {releaseLinkLabel}
                  <ArrowRight />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#161412] px-6 text-[13px] font-semibold leading-none text-[#F5EFE6] opacity-70 transition-colors duration-200"
                >
                  {releaseLinkLabel}
                  <ArrowRight />
                </button>
              )}
              {isReleased && (
                <a
                  href={activeRelease.lyricVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161412] underline decoration-[#161412]/30 underline-offset-4 transition-colors hover:text-[#2C6B7C] hover:decoration-[#2C6B7C]"
                >
                  guarda il lyric video
                  <ArrowUpRight />
                </a>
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
                <div className="relative">
                  <button
                    type="button"
                    aria-disabled="true"
                    aria-label="LKA-002 in produzione. La prossima potrebbe essere la tua!"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") showFutureTape();
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") hideFutureTape();
                    }}
                    onFocus={() => showFutureTape()}
                    onBlur={hideFutureTape}
                    onClick={() => showFutureTape(true)}
                    className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-dashed border-[#161412]/20 bg-[#EAE0D2]/35 p-2 text-left opacity-55"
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
                  <AnimatePresence>
                    {futureTapeVisible && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, y: 6, scale: 0.96, rotate: -1.6 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.6 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="font-console-tape pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-[190px] max-w-[calc(100vw-2rem)] -translate-x-1/2 px-3 py-1.5 text-center text-[17px] leading-[1.05] text-[#161412] md:left-full md:top-1/2 md:ml-3 md:mt-0 md:-translate-y-1/2"
                        style={{
                          clipPath:
                            "polygon(0 5%, 8% 0, 17% 4%, 27% 0, 37% 4%, 47% 0, 57% 4%, 67% 0, 77% 4%, 87% 0, 100% 5%, 98% 95%, 89% 100%, 79% 96%, 69% 100%, 59% 96%, 49% 100%, 39% 96%, 29% 100%, 19% 96%, 9% 100%, 2% 95%)",
                          background: "linear-gradient(115deg, #FBF8F1, #EFE6D5)",
                          boxShadow: "0 3px 8px rgba(22, 20, 18, 0.14)",
                        }}
                      >
                        La prossima potrebbe essere la tua!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
