"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const PLAYER_SIZE = 520;
const DISC_RADIUS = 112;
const DISC_HOLE_RADIUS = 22;
const DISC_VIEWBOX_SIZE = DISC_RADIUS * 2;
const DISC_RING_PATH = `M 0 -${DISC_RADIUS} A ${DISC_RADIUS} ${DISC_RADIUS} 0 1 0 0 ${DISC_RADIUS} A ${DISC_RADIUS} ${DISC_RADIUS} 0 1 0 0 -${DISC_RADIUS} M 0 -${DISC_HOLE_RADIUS} A ${DISC_HOLE_RADIUS} ${DISC_HOLE_RADIUS} 0 1 1 0 ${DISC_HOLE_RADIUS} A ${DISC_HOLE_RADIUS} ${DISC_HOLE_RADIUS} 0 1 1 0 -${DISC_HOLE_RADIUS} Z`;

export type PortableCdPlayerProps = {
  coverUrl?: string;
  discTitle?: string;
  bodyColor?: string;
  woodColor?: string;
  lidColor?: string;
  accentColor?: string;
  lcdColor?: string;
  backgroundColor?: string;
  brandName?: string;
  modelName?: string;
  size?: number;
  lidOpen?: boolean;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function PortableCdPlayer({
  coverUrl,
  discTitle = "UNTITLED",
  bodyColor = "#161412",
  woodColor = "#B88454",
  lidColor = "#EAE0D2",
  accentColor = "#2C6B7C",
  lcdColor = "#4FA3B8",
  backgroundColor = "transparent",
  brandName = "LAKEA",
  modelName = "LKA-01",
  size = PLAYER_SIZE,
  lidOpen = true,
}: PortableCdPlayerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const volumeDragRef = useRef<{
    startY: number;
    startValue: number;
  } | null>(null);
  const [renderSize, setRenderSize] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLidOpen, setIsLidOpen] = useState(lidOpen);
  const [volume, setVolume] = useState(68);
  const [laserPosition, setLaserPosition] = useState(0);
  const reduceMotion = useReducedMotion();
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 170, damping: 22 });
  const tiltY = useSpring(rawTiltY, { stiffness: 170, damping: 22 });
  const rawId = useId();
  const uid = `lakea-cd-${rawId.replace(/:/g, "")}`;

  useEffect(() => {
    const element = stageRef.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const nextSize = Math.min(size, entry.contentRect.width);
      setRenderSize((current) =>
        current === nextSize ? current : nextSize,
      );
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [size]);

  useEffect(() => {
    setIsLidOpen(lidOpen);
  }, [lidOpen]);

  const handleTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rawTiltX.set((0.5 - y) * 7);
    rawTiltY.set((x - 0.5) * 8);
  };

  const resetTilt = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const updateVolumeFromPointer = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const drag = volumeDragRef.current;
    if (!drag) return;
    setVolume(clamp(drag.startValue + (drag.startY - event.clientY) * 0.45, 0, 100));
  };

  const startVolumeDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    volumeDragRef.current = { startY: event.clientY, startValue: volume };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const stopVolumeDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    volumeDragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const updateVolumeFromWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    setVolume((current) => clamp(current - Math.sign(event.deltaY) * 4, 0, 100));
  };

  const handleVolumeKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    setVolume((current) =>
      clamp(current + (event.key === "ArrowUp" ? 4 : -4), 0, 100),
    );
  };

  return (
    <div
      className="mx-auto w-full"
      style={{ maxWidth: size, backgroundColor }}
    >
      <div
        ref={stageRef}
        className="relative mx-auto w-full"
        style={{
          width: renderSize ? `${renderSize}px` : "100%",
          aspectRatio: "1 / 1",
          perspective: "1100px",
          maxWidth: "100%",
        }}
        onPointerMove={handleTilt}
        onPointerLeave={resetTilt}
      >
        <motion.div
          className="absolute inset-[1%]"
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d",
          }}
        >
          <svg
            viewBox="0 0 520 520"
            className="absolute inset-0 h-full w-full drop-shadow-[0_24px_28px_rgba(22,20,18,0.22)]"
            role="img"
            aria-label={`${brandName} ${modelName} portable CD player`}
          >
            <defs>
              <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#302C28" />
                <stop offset="0.48" stopColor={bodyColor} />
                <stop offset="1" stopColor="#0E0D0C" />
              </linearGradient>
              <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={woodColor} />
                <stop offset="1" stopColor="#805936" />
              </linearGradient>
              <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FBF8F1" />
                <stop offset="0.5" stopColor="#AFA99E" />
                <stop offset="1" stopColor="#F5EFE6" />
              </linearGradient>
              <radialGradient id={`${uid}-mat`}>
                <stop offset="0" stopColor="#36312C" />
                <stop offset="1" stopColor="#171513" />
              </radialGradient>
            </defs>
            <rect
              x="27"
              y="145"
              width="466"
              height="318"
              rx="30"
              fill={`url(#${uid}-body)`}
              stroke="#080706"
              strokeWidth="3"
            />
            <path
              d="M42 451H478L465 474H55Z"
              fill={`url(#${uid}-wood)`}
              stroke="#161412"
              strokeWidth="2"
            />
            <path d="M52 159H468" stroke="#F5EFE6" strokeOpacity=".16" />
            <path d="M39 184H481" stroke="#000" strokeOpacity=".38" />
            <circle cx="260" cy="300" r="127" fill="#100F0E" stroke="#090807" strokeWidth="4" />
            <circle cx="260" cy="300" r="120" fill={`url(#${uid}-mat)`} stroke="#4A4540" strokeOpacity=".72" />
            <circle cx="260" cy="300" r="116" fill="none" stroke="#F5EFE6" strokeOpacity=".08" />
            <circle cx="260" cy="300" r="111" fill="none" stroke="#F5EFE6" strokeOpacity=".06" />

            <rect x="55" y="406" width="102" height="38" rx="6" fill="#080B0B" stroke="#4A4540" />
            <rect x="59" y="410" width="94" height="30" rx="3" fill="#14282A" />
            <text x="66" y="423" fill={lcdColor} fontSize="8" fontFamily="monospace" letterSpacing="1.2">
              {modelName}
            </text>
            <text x="66" y="435" fill="#A8C6C4" fontSize="7" fontFamily="monospace">
              {isPlaying ? "DISC SPINNING" : isLidOpen ? "READY TO PLAY" : "LID CLOSED"}
            </text>

            <text x="177" y="430" fill="#F5EFE6" fillOpacity=".42" fontSize="8" fontFamily="monospace" letterSpacing="1.5">
              {brandName} · PORTABLE DISC SYSTEM
            </text>
            <circle cx="463" cy="176" r="3" fill={isPlaying ? "#4FA3B8" : "#6F6962"} />
            <text x="447" y="193" fill="#F5EFE6" fillOpacity=".46" fontSize="7" fontFamily="monospace" letterSpacing="1">
              POWER
            </text>
            <path d="M45 218H66M454 218H475" stroke={accentColor} strokeOpacity=".8" strokeWidth="2" />
            <path d="M65 448H455" stroke="#F5EFE6" strokeOpacity=".13" />
          </svg>

          <motion.div
            className="absolute left-[7%] top-[7%] z-20 h-[51%] w-[86%] cursor-pointer rounded-[22px] border-[3px] shadow-[0_12px_22px_rgba(0,0,0,0.2)]"
            role="button"
            tabIndex={0}
            aria-label={isLidOpen ? "Chiudi il coperchio" : "Apri il coperchio"}
            onClick={() => setIsLidOpen((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setIsLidOpen((open) => !open);
              }
            }}
            animate={{
              rotateX: isLidOpen ? -62 : 0,
              y: isLidOpen ? -10 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "50% 100%",
              transformStyle: "preserve-3d",
              borderColor: accentColor,
              backgroundColor: lidColor,
            }}
          >
            <div className="absolute inset-[9px] overflow-hidden rounded-[15px] border border-[#161412]/20 bg-[#F5EFE6]/25">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(132deg, rgba(245,239,230,0.42), rgba(44,107,124,0.12) 48%, rgba(22,20,18,0.18))",
                }}
              />
              <div className="absolute inset-x-0 top-[22%] h-px bg-[#F5EFE6]/40" />
              <div className="absolute inset-x-[8%] bottom-[18%] h-px bg-[#161412]/15" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[clamp(10px,2vw,14px)] tracking-[0.32em] text-[#161412]/65">
                {brandName}
              </span>
              <span className="absolute bottom-3 right-4 font-mono text-[8px] tracking-[0.14em] text-[#161412]/50">
                {modelName} · DISC LID
              </span>
              <span className="absolute left-4 top-3 h-1.5 w-1.5 rounded-full bg-[#4FA3B8]/70" />
            </div>
          </motion.div>

          <button
            type="button"
            aria-label={isPlaying ? "Ferma la rotazione del disco" : "Avvia la rotazione del disco"}
            aria-pressed={isPlaying}
            onClick={() => setIsPlaying((playing) => !playing)}
            className="absolute left-[58%] top-[77%] z-30 flex h-[10%] w-[10%] items-center justify-center rounded-full border border-[#F5EFE6]/20 bg-[#25211D] text-[#F5EFE6] shadow-[0_3px_8px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#2C6B7C]"
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="currentColor" aria-hidden="true">
                <path d="M7 5h4v14H7zM14 5h4v14h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-[42%] w-[42%]" fill="currentColor" aria-hidden="true">
                <path d="M7 4.8v14.4L19 12 7 4.8Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            aria-label="Traccia precedente"
            onClick={() => setLaserPosition((position) => Math.max(0, position - 18))}
            className="absolute left-[48%] top-[78%] z-30 flex h-[8%] w-[8%] items-center justify-center rounded-full border border-[#F5EFE6]/15 bg-[#25211D] text-[#F5EFE6]/75 hover:text-[#4FA3B8]"
          >
            <svg viewBox="0 0 24 24" className="h-[38%] w-[38%]" fill="currentColor" aria-hidden="true">
              <path d="M6 5h2v14H6zM19 5v14L9 12l10-7Z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Traccia successiva"
            onClick={() => setLaserPosition((position) => Math.min(100, position + 18))}
            className="absolute left-[69%] top-[78%] z-30 flex h-[8%] w-[8%] items-center justify-center rounded-full border border-[#F5EFE6]/15 bg-[#25211D] text-[#F5EFE6]/75 hover:text-[#4FA3B8]"
          >
            <svg viewBox="0 0 24 24" className="h-[38%] w-[38%]" fill="currentColor" aria-hidden="true">
              <path d="M16 5h2v14h-2zM5 5v14l10-7L5 5Z" />
            </svg>
          </button>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Volume"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(volume)}
            onPointerDown={startVolumeDrag}
            onPointerMove={updateVolumeFromPointer}
            onPointerUp={stopVolumeDrag}
            onPointerCancel={stopVolumeDrag}
            onWheel={updateVolumeFromWheel}
            onKeyDown={handleVolumeKeyDown}
            className="absolute left-[82%] top-[75%] z-30 flex h-[12%] w-[12%] touch-none cursor-ns-resize items-center justify-center rounded-full border-2 border-[#0C0B0A] bg-[#27231F] shadow-[inset_0_2px_4px_rgba(245,239,230,0.08),0_3px_8px_rgba(0,0,0,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4FA3B8]"
            title="Trascina o usa la rotella per regolare il volume visivo"
          >
            <span className="absolute inset-[14%] rounded-full border border-[#F5EFE6]/10 bg-[radial-gradient(circle_at_35%_30%,#3B3630,#171513_70%)]" />
            <span
              className="absolute left-1/2 top-[18%] h-[30%] w-[2px] origin-[50%_110%] bg-[#4FA3B8]"
              style={{ transform: `translateX(-50%) rotate(${-135 + volume * 2.7}deg)` }}
            />
            <span className="absolute bottom-[12%] font-mono text-[7px] tracking-[0.08em] text-[#F5EFE6]/55">
              VOL
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[31%] top-[57%] z-10 h-[2px] w-[38%] rounded-full bg-[#4FA3B8]/50 shadow-[0_0_8px_rgba(79,163,184,0.7)]"
            style={{
              transform: `translateX(${(laserPosition - 50) * 0.16}%)`,
              transition: reduceMotion ? "none" : "transform 300ms ease",
            }}
          />

          <button
            type="button"
            aria-label={`${isPlaying ? "Ferma" : "Avvia"} la rotazione del CD ${discTitle}`}
            aria-pressed={isPlaying}
            onClick={() => setIsPlaying((playing) => !playing)}
            className="absolute left-[28.5%] top-[36.2%] z-20 aspect-square w-[43%] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4FA3B8]"
          >
            <svg
              viewBox={`0 0 ${DISC_VIEWBOX_SIZE} ${DISC_VIEWBOX_SIZE}`}
              className="h-full w-full overflow-visible drop-shadow-[0_3px_7px_rgba(0,0,0,0.5)]"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`${uid}-cover`}
                  patternUnits="userSpaceOnUse"
                  x={-DISC_RADIUS}
                  y={-DISC_RADIUS}
                  width={DISC_RADIUS * 2}
                  height={DISC_RADIUS * 2}
                >
                  {coverUrl && (
                    <image
                      href={coverUrl}
                      width={DISC_RADIUS * 2}
                      height={DISC_RADIUS * 2}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  )}
                </pattern>
                <radialGradient id={`${uid}-disc-base`}>
                  <stop offset="0" stopColor="#8B8378" />
                  <stop offset=".18" stopColor="#322F2B" />
                  <stop offset=".6" stopColor="#1B1917" />
                  <stop offset="1" stopColor="#4A4641" />
                </radialGradient>
                <linearGradient id={`${uid}-holo`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4FA3B8" stopOpacity=".5" />
                  <stop offset=".24" stopColor="#F5EFE6" stopOpacity=".18" />
                  <stop offset=".48" stopColor="#2C6B7C" stopOpacity=".42" />
                  <stop offset=".72" stopColor="#EAE0D2" stopOpacity=".14" />
                  <stop offset="1" stopColor="#4FA3B8" stopOpacity=".38" />
                </linearGradient>
                <linearGradient id={`${uid}-clamp`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F5EFE6" />
                  <stop offset=".5" stopColor="#8F8980" />
                  <stop offset="1" stopColor="#EAE0D2" />
                </linearGradient>
                <path
                  id={`${uid}-disc-text`}
                  d="M 0 91 A 91 91 0 1 1 0 -91 A 91 91 0 1 1 0 91"
                />
              </defs>
              <motion.g
                animate={{ rotate: isPlaying && !reduceMotion ? 360 : 0 }}
                transition={{
                  duration: isPlaying && !reduceMotion ? 2.8 : 0.35,
                  repeat: isPlaying && !reduceMotion ? Infinity : 0,
                  ease: "linear",
                }}
                style={{ transformOrigin: "50% 50%" }}
              >
                <g transform={`translate(${DISC_RADIUS} ${DISC_RADIUS})`}>
                  <path
                    d={DISC_RING_PATH}
                    fill={coverUrl ? `url(#${uid}-cover)` : `url(#${uid}-disc-base)`}
                    fillRule="evenodd"
                    stroke="#F5EFE6"
                    strokeOpacity=".4"
                    strokeWidth=".8"
                  />
                  <circle r="104" fill="none" stroke="#F5EFE6" strokeOpacity=".22" strokeWidth=".7" />
                  <circle r="97" fill="none" stroke="#161412" strokeOpacity=".44" strokeWidth=".7" />
                  <circle r="73" fill="none" stroke="#F5EFE6" strokeOpacity=".14" strokeWidth=".8" />
                  <path
                    d={DISC_RING_PATH}
                    fill={`url(#${uid}-holo)`}
                    fillRule="evenodd"
                    opacity=".48"
                  />
                  <text
                    fill="#F5EFE6"
                    fillOpacity=".86"
                    fontFamily="monospace"
                    fontSize="6.5"
                    letterSpacing="1.4"
                  >
                    <textPath href={`#${uid}-disc-text`} startOffset="2%">
                      {brandName} · {discTitle.toUpperCase()} · STEREO MASTER · 24 BIT ·
                    </textPath>
                  </text>
                  <circle r="22" fill={`url(#${uid}-clamp)`} stroke="#161412" strokeOpacity=".65" strokeWidth="1.2" />
                  <circle r="14" fill="#161412" stroke="#F5EFE6" strokeOpacity=".45" strokeWidth="1" />
                  <circle r="5.5" fill="#080706" stroke="#4FA3B8" strokeOpacity=".75" strokeWidth="1" />
                  <circle r="2" fill="#EAE0D2" />
                </g>
              </motion.g>
            </svg>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
