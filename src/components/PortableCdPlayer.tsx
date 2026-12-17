// --- Component ---
"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

/* -------------------------------------------------------------------------- */
/*  Portable CD Player                                                         */
/*  A top-loading retro CD player built in real CSS 3D: a matte body with a    */
/*  recessed disc well, a hinged lid, a wooden side block with transport keys, */
/*  a volume dial and a glowing LCD. Playback controls animate the disc and    */
/*  laser sled without producing audio.                                        */
/* -------------------------------------------------------------------------- */

export interface PortableCdPlayerProps {
  /** Main body colour. */
  bodyColor?: string;
  /** Wooden side block. */
  woodColor?: string;
  /** Hinged lid. */
  lidColor?: string;
  /** Play key, model badge and disc print accent. */
  accentColor?: string;
  /** LCD digits. */
  lcdColor?: string;
  /** Ink printed on the disc. */
  discPrintColor?: string;
  /** Background behind the player. Leave it unset to follow the theme (bg-background); "transparent" drops it. */
  backgroundColor?: string;
  /** Wordmark on the lid and disc. */
  brandName?: string;
  /** Model badge on the deck. */
  modelName?: string;
  /** Title printed on the disc. */
  discTitle?: string;
  /** Cover artwork printed across the disc surface. */
  coverUrl?: string;
  /** Audio source for playback (preview/track). */
  audioSrc?: string;
  /** Disc spin speed multiplier (visual only). */
  speed?: number;
  /** Rendered width in px (the player scales to fit smaller screens). */
  size?: number;
  /** Lid position. Changing it animates the hinge. */
  lidOpen?: boolean;
  onLidOpenChange?: (open: boolean) => void;
  /** Show a disc in the well. Without it you see the laser sled. */
  showDisc?: boolean;
  /** Tilt the player slightly towards the pointer. */
  tilt?: boolean;
  /** Start playing on mount (ignored with prefers-reduced-motion). */
  autoPlay?: boolean;
  /** Disable playback until the release is available. */
  playbackEnabled?: boolean;
  /** Date shown on the LCD while playback is unavailable. */
  availableFrom?: string;
  /** Optional text override shown on the LCD when stopped (e.g. live countdown). */
  lcdText?: string;
  /** Called when playback starts or stops. */
  onPlayingChange?: (playing: boolean) => void;
  className?: string;
  /** Rendered under the player. */
  children?: React.ReactNode;
}

type Mode = "stop" | "play" | "pause";
type RGB = [number, number, number];

/* ------------------------------ colour helpers ----------------------------- */

function parseColor(input: string | undefined, fallback: RGB): RGB {
  if (!input) return fallback;
  const c = input.trim();
  const hex = c.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) h = h.split("").map((x) => x + x).join("");
    if (h.length >= 6) {
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
  }
  const rgb = c.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const p = rgb[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    if (p.length >= 3 && p.slice(0, 3).every((n) => Number.isFinite(n))) return [p[0], p[1], p[2]];
  }
  return fallback;
}

function mix(a: RGB, b: RGB, t: number): string {
  const k = Math.min(1, Math.max(0, t));
  const r = a.map((v, i) => Math.round(v + (b[i] - v) * k));
  return `rgb(${r[0]},${r[1]},${r[2]})`;
}

function alpha(a: RGB, o: number): string {
  return `rgba(${a[0]},${a[1]},${a[2]},${o})`;
}

const WHITE: RGB = [255, 255, 255];
const BLACK: RGB = [0, 0, 0];

const clamp = (n: number, lo: number, hi: number) =>
  Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo;

/* ------------------------------ procedural grain --------------------------- */

/** Tileable noise as an SVG data URI: a flat colour whose alpha follows the noise. */
function noiseUri(fx: number, fy: number, seed: number, k: number, b: number, light: boolean, w = 160, h = 480) {
  const c = light ? 1 : 0;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>` +
    `<filter id='n' x='0' y='0' width='100%' height='100%'>` +
    `<feTurbulence type='fractalNoise' baseFrequency='${fx} ${fy}' numOctaves='4' seed='${seed}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 0 ${c} ${k} 0 0 0 ${b}'/>` +
    `</filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/%2523/g, "%23")}")`;
}

// Long grain running along the block (vertical in texture space).
const WOOD_DARK = noiseUri(0.42, 0.005, 7, 1.7, -0.86, false);
const WOOD_LIGHT = noiseUri(1.1, 0.01, 3, 1.1, -0.72, true);
const WOOD_FINE = noiseUri(2.2, 0.03, 13, 0.9, -0.42, false);
// End grain for the cut faces.
const WOOD_END = noiseUri(0.035, 0.09, 11, 1.6, -0.78, false, 200, 200);
// Fine speckle for matte plastic and the lid.
const MATTE = noiseUri(0.95, 0.95, 5, 0.32, -0.14, true, 140, 140);
const MATTE_DARK = noiseUri(0.8, 0.8, 9, 0.22, -0.1, false, 140, 140);

/* --------------------------------- geometry -------------------------------- */

const W = 440; // footprint width
const WB = 344; // matte deck width (wood block takes the rest)
const WW = W - WB;
const D = 400; // footprint depth
const H = 58; // body height

const CX = 172; // disc centre
const CY = 188;
const R_WELL = 150;
const WELL_DEPTH = 14;
const FLOOR_Z = H - WELL_DEPTH;
const R_DISC = 138;
const DISC_Z = H - 5;

const LID_INSET = 6;
const LID_W = WB - LID_INSET * 2;
const LID_L = CY + R_WELL + 12 - LID_INSET; // stops short of the LCD strip
const LID_T = 6;
const LID_OPEN_DEG = 110;

const KEY_X = WB + 38;
const KEY_W = 44;
const KEY_H = 11;
const KNOB = { x: WB + WW / 2, y: 318, r: 23, h: 18 };

const TILT_X = 54;
const TILT_Z = 30;
const BASE_W = 690; // design width the size prop scales from
const STAGE_RATIO = 1.16;
const OFFSET_Y = 127;

const DEG_PER_SEC = 560; // disc spin at speed 1

const TRACKS = [214, 187, 243, 168, 201, 232, 195, 179, 256, 210, 188, 224];
const TOTAL = TRACKS.reduce((a, b) => a + b, 0);
const STARTS = TRACKS.map((_, i) => TRACKS.slice(0, i).reduce((a, b) => a + b, 0));

/* ---------------------------------- pieces --------------------------------- */

const P3D: React.CSSProperties = { position: "absolute", transformStyle: "preserve-3d" };
const ABS: React.CSSProperties = { position: "absolute" };

function circlePath(r: number) {
  return `M 0 ${-r} A ${r} ${r} 0 1 1 0 ${r} A ${r} ${r} 0 1 1 0 ${-r} Z`;
}

function arcPath(r: number, a0: number, a1: number) {
  const p = (a: number) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return `${(r * Math.cos(rad)).toFixed(2)} ${(r * Math.sin(rad)).toFixed(2)}`;
  };
  return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
}

function KeyIcon({ kind, color }: { kind: string; color: string }) {
  const common = { fill: color };
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
      {kind === "eject" && (
        <>
          <path d="M6 1.5 L10.5 7 H1.5 Z" {...common} />
          <rect x="1.5" y="8.5" width="9" height="1.8" {...common} />
        </>
      )}
      {kind === "prev" && (
        <>
          <rect x="1.5" y="2" width="1.6" height="8" {...common} />
          <path d="M7 2 L3.4 6 L7 10 Z M11 2 L7.4 6 L11 10 Z" {...common} />
        </>
      )}
      {kind === "next" && (
        <>
          <path d="M1 2 L4.6 6 L1 10 Z M5 2 L8.6 6 L5 10 Z" {...common} />
          <rect x="8.9" y="2" width="1.6" height="8" {...common} />
        </>
      )}
      {kind === "play" && (
        <>
          <path d="M1 2 L5.5 6 L1 10 Z" {...common} />
          <rect x="7" y="2" width="1.6" height="8" {...common} />
          <rect x="9.8" y="2" width="1.6" height="8" {...common} />
        </>
      )}
    </svg>
  );
}

/* -------------------------------- component -------------------------------- */

export function PortableCdPlayer({
  bodyColor = "#161412",
  woodColor = "#B88454",
  lidColor = "#EAE0D2",
  accentColor = "#2C6B7C",
  lcdColor = "#4FA3B8",
  discPrintColor = "#161412",
  backgroundColor = "transparent",
  brandName = "LAKEA",
  modelName = "LKA-01",
  discTitle = "sabbia",
  coverUrl,
  audioSrc,
  speed = 1,
  size = 520,
  lidOpen,
  onLidOpenChange,
  showDisc = true,
  tilt = true,
  autoPlay = false,
  playbackEnabled = true,
  availableFrom,
  lcdText,
  onPlayingChange,
  className,
  children,
}: PortableCdPlayerProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const reduced = useReducedMotion() ?? false;

  /* ----------------------------- colours ----------------------------- */
  const body = parseColor(bodyColor, [28, 28, 30]);
  const wood = parseColor(woodColor, [176, 122, 69]);
  const lid = parseColor(lidColor, [206, 202, 195]);
  const accent = parseColor(accentColor, [232, 105, 44]);
  const lcd = parseColor(lcdColor, [234, 242, 255]);
  const ink = parseColor(discPrintColor, [30, 30, 34]);
  const lightBody = body[0] + body[1] + body[2] > 380;
  const darkWood = wood[0] * 0.3 + wood[1] * 0.59 + wood[2] * 0.11 < 95;
  const engrave = darkWood ? "rgba(255,236,214,.5)" : "rgba(36,18,6,.78)";

  const spd = clamp(speed, 0, 4);
  const px = clamp(size, 240, 1400);

  /* ------------------------------ state ------------------------------ */
  const [mode, setMode] = React.useState<Mode>(
    autoPlay && !reduced && showDisc && playbackEnabled ? "play" : "stop",
  );
  const [track, setTrack] = React.useState(0);
  const [volume, setVolume] = React.useState(18);
  const [internalOpen, setInternalOpen] = React.useState(lidOpen ?? true);
  const open = lidOpen ?? internalOpen;
  const [pressed, setPressed] = React.useState<string | null>(null);
  const [flash, setFlash] = React.useState<string | null>(null);
  const [availabilityTapeVisible, setAvailabilityTapeVisible] = React.useState(false);
  const [fit, setFit] = React.useState(1);

  /* ------------------------------- refs ------------------------------ */
  const rootRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<HTMLDivElement>(null);
  const discRef = React.useRef<HTMLDivElement>(null);
  const sledRef = React.useRef<HTMLDivElement>(null);
  const knobRef = React.useRef<HTMLDivElement>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const tickRef = React.useRef<(now: number) => void>(() => {});
  const rafRef = React.useRef<number | null>(null);
  const lastRef = React.useRef<number | null>(null);
  const angleRef = React.useRef(0);
  const omegaRef = React.useRef(0);
  const elapsedRef = React.useRef(0);
  const visibleRef = React.useRef(true);
  const flashTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const availabilityTapeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const live = React.useRef({
    mode,
    track,
    speed: spd,
    showDisc,
    playbackEnabled,
    availableFrom,
    onPlayingChange,
  });
  React.useEffect(() => {
    live.current = {
      mode,
      track,
      speed: spd,
      showDisc,
      playbackEnabled,
      availableFrom,
      onPlayingChange,
    };
  }, [mode, track, spd, showDisc, playbackEnabled, availableFrom, onPlayingChange]);

  /* ------------------------------ helpers ---------------------------- */
  const showFlash = React.useCallback((text: string, ms = 1100) => {
    setFlash(text);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), ms);
  }, []);

  const syncAudio = React.useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = clamp(volume / 30, 0, 1);
    if (mode === "play" && showDisc && playbackEnabled && audioSrc) {
      try {
        if (audio.paused) await audio.play();
      } catch {
        // ignore play() rejections (autoplay policy / missing codec)
      }
    } else {
      audio.pause();
    }
  }, [mode, showDisc, playbackEnabled, audioSrc, volume]);
  const showAvailabilityTape = React.useCallback((autoHide = false) => {
    setAvailabilityTapeVisible(true);
    if (availabilityTapeTimer.current) {
      clearTimeout(availabilityTapeTimer.current);
      availabilityTapeTimer.current = null;
    }
    if (autoHide) {
      availabilityTapeTimer.current = setTimeout(() => {
        setAvailabilityTapeVisible(false);
        availabilityTapeTimer.current = null;
      }, 1800);
    }
  }, []);
  const hideAvailabilityTape = React.useCallback(() => {
    setAvailabilityTapeVisible(false);
    if (availabilityTapeTimer.current) {
      clearTimeout(availabilityTapeTimer.current);
      availabilityTapeTimer.current = null;
    }
  }, []);

  const placeSled = React.useCallback((t: number, e: number) => {
    const prog = clamp((STARTS[t] + e) / TOTAL, 0, 1);
    if (sledRef.current) sledRef.current.style.transform = `translateY(${(30 + prog * 92).toFixed(2)}px) translateZ(1.5px)`;
  }, []);

  /* ---------------------------- animation ---------------------------- */
  const tick = React.useCallback(
    (now: number) => {
      const last = lastRef.current ?? now;
      const dt = Math.min(0.05, (now - last) / 1000);
      lastRef.current = now;
      const L = live.current;
      const target = L.mode === "play" ? 1 : 0;
      const rate = target > omegaRef.current ? 1.9 : 1.3;
      omegaRef.current += (target - omegaRef.current) * Math.min(1, dt * rate * 2);
      if (Math.abs(target - omegaRef.current) < 0.003) omegaRef.current = target;

      angleRef.current = (angleRef.current + omegaRef.current * DEG_PER_SEC * L.speed * dt) % 360;
      if (discRef.current) {
        discRef.current.style.transform = `translateZ(${DISC_Z}px) rotateZ(${angleRef.current.toFixed(2)}deg)`;
      }

      if (L.mode === "play" && omegaRef.current > 0.55) {
        elapsedRef.current += dt;
        let t = L.track;
        if (elapsedRef.current >= TRACKS[t]) {
          elapsedRef.current = 0;
          if (t + 1 < TRACKS.length) {
            t += 1;
            live.current.track = t;
            setTrack(t);
          } else {
            live.current.mode = "stop";
            setMode("stop");
            t = 0;
            live.current.track = 0;
            setTrack(0);
          }
        }
        placeSled(t, elapsedRef.current);
      }

      const busy = L.mode === "play" || omegaRef.current > 0;
      if (busy && visibleRef.current) {
        rafRef.current = requestAnimationFrame(tickRef.current);
      } else {
        rafRef.current = null;
        lastRef.current = null;
      }
    },
    [placeSled]
  );

  React.useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const ensureLoop = React.useCallback(() => {
    if (rafRef.current == null && visibleRef.current && typeof window !== "undefined") {
      lastRef.current = null;
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  React.useEffect(() => {
    ensureLoop();
    live.current.onPlayingChange?.(mode === "play");
    void syncAudio();
  }, [mode, ensureLoop, syncAudio]);

  React.useEffect(() => {
    void syncAudio();
  }, [syncAudio]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, [audioSrc, showDisc]);

  // Initialize the laser sled and release animation resources on unmount.
  React.useEffect(() => {
    placeSled(0, 0);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      [flashTimer, pressTimer, availabilityTapeTimer].forEach(
        (timer) => timer.current && clearTimeout(timer.current),
      );
    };
  }, [placeSled]);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) ensureLoop();
      });
      io.observe(el);
    }
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(([entry]) => {
        const w = entry.contentRect.width;
        setFit(w > 0 ? Math.min(1, (w - 32) / px) : 1);
      });
      ro.observe(el);
    }
    return () => {
      io?.disconnect();
      ro?.disconnect();
    };
  }, [ensureLoop, px]);

  // Mouse-wheel volume needs a non-passive listener so the page does not scroll.
  React.useEffect(() => {
    const el = knobRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setVolume((v) => {
        const n = clamp(v + (e.deltaY < 0 ? 1 : -1), 0, 30);
        showFlash(`VOL ${String(n).padStart(2, "0")}`);
        return n;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [showFlash]);

  /* ------------------------------ actions ---------------------------- */
  const press = (id: string) => {
    setPressed(id);
    if (pressTimer.current) clearTimeout(pressTimer.current);
    pressTimer.current = setTimeout(() => setPressed(null), 150);
  };

  const togglePlay = () => {
    if (!live.current.showDisc) {
      showFlash("NO DISC");
      return;
    }
    if (!live.current.playbackEnabled) {
      showFlash(
        live.current.availableFrom
          ? `DAL ${live.current.availableFrom}`
          : "NON ANCORA",
      );
      return;
    }
    const next: Mode = live.current.mode === "play" ? "pause" : "play";
    live.current.mode = next;
    setMode(next);
  };

  const prev = () => {
    if (!live.current.showDisc) return showFlash("NO DISC");
    let t = live.current.track;
    if (elapsedRef.current < 3 && t > 0) t -= 1;
    elapsedRef.current = 0;
    live.current.track = t;
    setTrack(t);
    placeSled(t, 0);
  };

  const next = () => {
    if (!live.current.showDisc) return showFlash("NO DISC");
    const t = (live.current.track + 1) % TRACKS.length;
    elapsedRef.current = 0;
    live.current.track = t;
    setTrack(t);
    placeSled(t, 0);
  };

  const toggleLid = () => {
    const nextOpen = !open;
    if (onLidOpenChange) onLidOpenChange(nextOpen);
    else setInternalOpen(nextOpen);
  };

  const runKeyAction = (id: string) => {
    if (id === "open") toggleLid();
    else if (id === "prev") prev();
    else if (id === "next") next();
    else if (id === "play") togglePlay();
  };

  /* ------------------------------- tilt ------------------------------ */
  const s = (px / BASE_W) * fit;
  const sceneTransform = (tx: number, ty: number) =>
    `translate3d(0, ${(OFFSET_Y * s).toFixed(1)}px, 0) scale(${s.toFixed(4)}) rotateX(${(TILT_X - ty * 5).toFixed(2)}deg) rotateZ(${(TILT_Z + tx * 8).toFixed(2)}deg)`;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt || reduced || e.pointerType === "touch" || !sceneRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    const ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    sceneRef.current.style.transform = sceneTransform(tx, ty);
  };
  const onPointerLeave = () => {
    if (sceneRef.current) sceneRef.current.style.transform = sceneTransform(0, 0);
  };

  /* --------------------------- knob dragging -------------------------- */
  const drag = React.useRef<{ x: number; y: number; v: number } | null>(null);
  const onKnobDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, v: volume };
  };
  const onKnobMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const d = (e.clientX - drag.current.x - (e.clientY - drag.current.y)) / 7;
    const n = clamp(Math.round(drag.current.v + d), 0, 30);
    if (n !== volume) {
      setVolume(n);
      showFlash(`VOL ${String(n).padStart(2, "0")}`);
    }
  };
  const onKnobUp = () => {
    drag.current = null;
  };
  const onKnobKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = clamp(volume + step, 0, 30);
    setVolume(n);
    showFlash(`VOL ${String(n).padStart(2, "0")}`);
  };

  /* ------------------------------ palette ---------------------------- */
  const top = mix(body, WHITE, lightBody ? 0 : 0.035);
  const front = mix(body, BLACK, lightBody ? 0.2 : 0.3);
  const wellFloor = mix(body, BLACK, 0.38);
  const wallLit = mix(body, WHITE, lightBody ? 0 : 0.05);
  const wallDark = mix(body, BLACK, 0.55);
  const woodTop = mix(wood, WHITE, 0.02);
  const woodFront = mix(wood, BLACK, 0.2);
  const woodEnd = mix(wood, BLACK, 0.1);
  const lidOuter = mix(lid, WHITE, 0.05);
  const lidInner = mix(lid, BLACK, 0.05);
  const lidEdge = mix(lid, BLACK, 0.22);
  const keyTop = mix(body, WHITE, lightBody ? 0 : 0.1);
  const keySide = mix(body, BLACK, 0.35);
  const knobSide = mix(body, BLACK, 0.15);
  const mark = lightBody ? alpha(BLACK, 0.55) : alpha(WHITE, 0.55);

  /* ------------------------------- LCD ------------------------------- */
  const playing = mode === "play";
  const lcdOn = alpha(lcd, 1);
  const glow = `0 0 6px ${alpha(lcd, 0.55)}, 0 0 1px ${alpha(lcd, 0.9)}`;
  let small = "";
  let big = "";
  if (flash) {
    big = flash;
  } else if (!showDisc) {
    big = open ? "OPEN" : "NO DISC";
  } else if (lcdText && mode === "stop") {
    small = !playbackEnabled ? "AUDIO" : "DISC";
    big = lcdText;
  } else if (!playbackEnabled) {
    small = "AUDIO";
    big = availableFrom ?? "PRE-SAVE";
  } else {
    small = "DISC";
    big = mode === "stop" ? "READY" : mode === "pause" ? "PAUSE" : "PLAY";
  }
  const isWideLcd = big.length > 6;

  /* -------------------------- disc print text ------------------------ */
  const ring = `${discTitle.toUpperCase()}  ·  ${brandName.toUpperCase()} RECORDS  ·  STEREO  ·  `;
  const ringLen = 2 * Math.PI * R_DISC * 0.77;

  const knobAngle = -135 + (volume / 30) * 270;

  const keys = [
    { id: "open", label: open ? "Close lid" : "Open lid", icon: "eject", y: 132, accent: false },
    { id: "prev", label: "Previous track", icon: "prev", y: 164, accent: false },
    { id: "next", label: "Next track", icon: "next", y: 196, accent: false },
    {
      id: "play",
      label: playbackEnabled
        ? playing
          ? "Pause"
          : "Play"
        : `Audio disponibile dal ${availableFrom ?? "non ancora"}`,
      icon: "play",
      y: 228,
      accent: playbackEnabled,
    },
  ];

  return (
    <div
      ref={rootRef}
      className={["relative w-full text-foreground", backgroundColor ? "" : "bg-background", className]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: backgroundColor || undefined,
        position: "relative",
        width: "100%",
        overflow: "visible",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        padding: "40px 16px",
        boxSizing: "border-box",
      }}
    >
      <div
        className="relative select-none"
        style={{
          width: px * fit,
          height: px * fit * STAGE_RATIO,
          perspective: `${Math.round(2400 * fit * (px / BASE_W))}px`,
          perspectiveOrigin: "50% 30%",
          touchAction: "manipulation",
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div
          ref={sceneRef}
          style={{
            ...P3D,
            left: "50%",
            top: "50%",
            width: W,
            height: D,
            marginLeft: -W / 2,
            marginTop: -D / 2,
            transform: sceneTransform(0, 0),
            transition: "transform 700ms cubic-bezier(.2,.7,.2,1)",
          }}
        >
          {/* ---------------- floor glow (follows the theme's text colour, so it reads on light and dark) ---------------- */}
          <div
            aria-hidden="true"
            style={{
              ...ABS,
              left: -90,
              top: -70,
              width: W + 180,
              height: D + 160,
              transform: "translate3d(10px, 14px, -1px)",
              borderRadius: "50%",
              background: "radial-gradient(ellipse at 50% 50%, color-mix(in oklab, currentColor 17%, transparent), color-mix(in oklab, currentColor 7%, transparent) 42%, transparent 68%)",
              filter: "blur(16px)",
              pointerEvents: "none",
            }}
          />
          {/* ---------------- ground shadow ---------------- */}
          <div
            style={{
              ...ABS,
              left: -26,
              top: -10,
              width: W + 64,
              height: D + 70,
              borderRadius: 40,
              background: "radial-gradient(ellipse at 55% 55%, rgba(0,0,0,.42), rgba(0,0,0,.16) 55%, rgba(0,0,0,0) 72%)",
              filter: "blur(14px)",
              transform: "translate3d(14px, 18px, 0)",
            }}
          />
          <div
            style={{
              ...ABS,
              left: 0,
              top: 0,
              width: W,
              height: D,
              borderRadius: 6,
              background: "rgba(0,0,0,.45)",
              filter: "blur(3px)",
              transform: "translate3d(3px, 4px, 0.5px)",
            }}
          />

          {/* ---------------- front faces ---------------- */}
          <div
            style={{
              ...ABS,
              left: 0,
              top: D - H,
              width: WB,
              height: H,
              transformOrigin: "50% 100%",
              transform: "rotateX(-90deg)",
              background: `linear-gradient(180deg, ${alpha(WHITE, 0.09)} 0, ${alpha(WHITE, 0.02)} 3px, rgba(0,0,0,0) 8px, rgba(0,0,0,.28) 100%), ${MATTE}, ${front}`,
              borderRadius: "0 0 0 6px",
            }}
          >
            <div
              style={{
                ...ABS,
                left: 22,
                bottom: 9,
                width: 34,
                height: 3,
                borderRadius: 2,
                background: playing ? alpha(accent, 0.95) : alpha(BLACK, 0.5),
                boxShadow: playing ? `0 0 8px ${alpha(accent, 0.8)}` : "none",
                transition: "background .3s, box-shadow .3s",
              }}
            />
          </div>
          <div
            style={{
              ...ABS,
              left: WB,
              top: D - H,
              width: WW,
              height: H,
              transformOrigin: "50% 100%",
              transform: "rotateX(-90deg)",
              background: `linear-gradient(180deg, ${alpha(WHITE, 0.14)} 0, rgba(255,255,255,0) 5px, rgba(0,0,0,.22) 100%), ${WOOD_END}, ${woodFront}`,
              borderRadius: "0 0 6px 0",
              boxShadow: `inset 1px 0 0 ${alpha(BLACK, 0.35)}`,
            }}
          >
            {/* headphone jack */}
            <div
              style={{
                ...ABS,
                left: WW / 2 - 9,
                top: H / 2 - 9,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, #050505 0 3.4px, #9da1a6 3.9px 5.6px, #3a3b3d 6px 7.4px, #1d1d1e 7.8px 9px)",
                boxShadow: "0 1px 0 rgba(255,255,255,.25)",
              }}
            />
            <div
              style={{
                ...ABS,
                left: 0,
                width: WW,
                bottom: 4,
                textAlign: "center",
                font: "600 6px/1 ui-sans-serif, system-ui, sans-serif",
                letterSpacing: 1.5,
                color: alpha(BLACK, 0.45),
                textShadow: "0 0.5px 0 rgba(255,255,255,.25)",
              }}
            >
              PHONES
            </div>
          </div>

          {/* ---------------- right end (wood) ---------------- */}
          <div
            style={{
              ...ABS,
              left: W - H,
              top: 0,
              width: H,
              height: D,
              transformOrigin: "100% 50%",
              transform: "rotateY(90deg)",
              background: `linear-gradient(90deg, ${alpha(WHITE, 0.12)} 0, rgba(255,255,255,0) 6px, rgba(0,0,0,.18) 100%), ${WOOD_DARK}, ${woodEnd}`,
              backgroundSize: "auto, 160px 480px, auto",
              borderRadius: "0 6px 6px 0",
            }}
          />

          {/* ---------------- well (below deck) ---------------- */}
          <div
            style={{
              ...ABS,
              left: CX - R_WELL,
              top: CY - R_WELL,
              width: R_WELL * 2,
              height: R_WELL * 2,
              borderRadius: "50%",
              transform: `translateZ(${FLOOR_Z}px)`,
              background: `radial-gradient(circle, rgba(0,0,0,0) 80%, rgba(0,0,0,.55) 100%), repeating-radial-gradient(circle, ${alpha(WHITE, 0.025)} 0 1px, rgba(0,0,0,0) 1px 3px), ${MATTE}, radial-gradient(circle at 45% 40%, ${mix(body, WHITE, lightBody ? 0 : 0.05)}, ${wellFloor} 80%)`,
            }}
          />
          {Array.from({ length: WELL_DEPTH }, (_, i) => (
            <div
              key={`w${i}`}
              style={{
                ...ABS,
                left: CX - R_WELL,
                top: CY - R_WELL,
                width: R_WELL * 2,
                height: R_WELL * 2,
                borderRadius: "50%",
                transform: `translateZ(${FLOOR_Z + i + 0.5}px)`,
                background: `conic-gradient(from 300deg, ${wallLit}, ${wallDark} 120deg, ${wallDark} 200deg, ${wallLit} 360deg)`,
                WebkitMaskImage: `radial-gradient(circle at center, transparent ${R_WELL - 2.6}px, #000 ${R_WELL - 2.2}px)`,
                maskImage: `radial-gradient(circle at center, transparent ${R_WELL - 2.6}px, #000 ${R_WELL - 2.2}px)`,
                opacity: 0.6 + (i / WELL_DEPTH) * 0.4,
              }}
            />
          ))}

          {/* laser sled slot */}
          <div style={{ ...P3D, left: CX, top: CY, width: 0, height: 0, transform: `translateZ(${FLOOR_Z + 0.3}px) rotateZ(-35deg)` }}>
            <div
              style={{
                ...ABS,
                left: -21,
                top: 12,
                width: 42,
                height: R_WELL - 18,
                borderRadius: 4,
                background: "linear-gradient(180deg, #030303, #0b0b0c)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,.9), 0 0 0 1px rgba(255,255,255,.05)",
              }}
            />
            {[-16, 14].map((x) => (
              <div
                key={x}
                style={{
                  ...ABS,
                  left: x,
                  top: 16,
                  width: 2,
                  height: R_WELL - 26,
                  borderRadius: 1,
                  transform: "translateZ(0.6px)",
                  background: "linear-gradient(90deg, #5d6064, #e3e5e8 50%, #6b6e72)",
                }}
              />
            ))}
            <div ref={sledRef} style={{ ...P3D, left: -15, top: 0, width: 30, height: 24, transform: "translateY(30px) translateZ(1.5px)" }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    ...ABS,
                    inset: 0,
                    borderRadius: 3,
                    transform: `translateZ(${i}px)`,
                    background: i === 2 ? "linear-gradient(160deg, #3a3c40, #18191b)" : "#0d0d0e",
                  }}
                >
                  {i === 2 && (
                    <>
                      <div
                        style={{
                          ...ABS,
                          left: 8,
                          top: 5,
                          width: 13,
                          height: 13,
                          borderRadius: "50%",
                          background:
                            "radial-gradient(circle at 38% 35%, #f4f6ff 0 1.4px, #8b7bff 2.6px, #2a1f6e 5px, #0b0920 6.5px)",
                          boxShadow: "0 0 0 1.5px #55585d, 0 0 6px rgba(120,100,255,.35)",
                        }}
                      />
                      <div style={{ ...ABS, right: 2, top: 3, width: 4, height: 18, borderRadius: 1, background: "#b8862f" }} />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* spindle table */}
          {Array.from({ length: Math.round(DISC_Z - FLOOR_Z) }, (_, i) => (
            <div
              key={`s${i}`}
              style={{
                ...ABS,
                left: CX - 17,
                top: CY - 17,
                width: 34,
                height: 34,
                borderRadius: "50%",
                transform: `translateZ(${FLOOR_Z + i + 0.5}px)`,
                background: "conic-gradient(from 300deg, #8e9297, #3a3c40 140deg, #2a2b2e 220deg, #8e9297)",
              }}
            />
          ))}

          {/* ---------------- disc ---------------- */}
          {showDisc && (
            <>
              <div
                style={{
                  ...ABS,
                  left: CX - R_DISC,
                  top: CY - R_DISC,
                  width: R_DISC * 2,
                  height: R_DISC * 2,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,.6)",
                  filter: "blur(6px)",
                  transform: `translate3d(7px, 10px, ${FLOOR_Z + 0.4}px)`,
                }}
              />
              <div
                ref={discRef}
                role="button"
                tabIndex={open ? 0 : -1}
                aria-label={
                  playbackEnabled
                    ? playing
                      ? "Pause disc"
                      : "Play disc"
                    : `Audio disponibile dal ${availableFrom ?? "non ancora"}`
                }
                aria-disabled={!playbackEnabled}
                aria-pressed={playing}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && !playbackEnabled) {
                    showAvailabilityTape();
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" && !playbackEnabled) {
                    hideAvailabilityTape();
                  }
                }}
                onFocus={() => {
                  if (!playbackEnabled) showAvailabilityTape();
                }}
                onBlur={hideAvailabilityTape}
                onClick={() => {
                  if (!playbackEnabled) showAvailabilityTape(true);
                  togglePlay();
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    togglePlay();
                  }
                }}
                style={{
                  ...P3D,
                  left: CX - R_DISC,
                  top: CY - R_DISC,
                  width: R_DISC * 2,
                  height: R_DISC * 2,
                  borderRadius: "50%",
                  cursor: "pointer",
                  outline: "none",
                  transform: `translateZ(${DISC_Z}px) rotateZ(0deg)`,
                }}
              >
                {/* silver base */}
                <svg
                  width={R_DISC * 2}
                  height={R_DISC * 2}
                  viewBox={`${-R_DISC} ${-R_DISC} ${R_DISC * 2} ${R_DISC * 2}`}
                  style={{ ...ABS, inset: 0 }}
                  aria-hidden
                >
                  <defs>
                    {coverUrl && (
                      <pattern
                        id={`${uid}cover`}
                        patternUnits="userSpaceOnUse"
                        x={-R_DISC}
                        y={-R_DISC}
                        width={R_DISC * 2}
                        height={R_DISC * 2}
                      >
                        <image
                          href={coverUrl}
                          width={R_DISC * 2}
                          height={R_DISC * 2}
                          preserveAspectRatio="xMidYMid slice"
                        />
                      </pattern>
                    )}
                    <radialGradient id={`${uid}ag`}>
                      <stop offset="0" stopColor="#e3e6ea" />
                      <stop offset=".35" stopColor="#c4c9cf" />
                      <stop offset=".62" stopColor="#e9ecef" />
                      <stop offset=".86" stopColor="#bfc4ca" />
                      <stop offset="1" stopColor="#d8dbdf" />
                    </radialGradient>
                  </defs>
                  <path d={`${circlePath(R_DISC)} ${circlePath(22)}`} fillRule="evenodd" fill={coverUrl ? `url(#${uid}cover)` : `url(#${uid}ag)`} />
                  <path
                    d={`${circlePath(22)} ${circlePath(8.6)}`}
                    fillRule="evenodd"
                    fill="rgba(215,225,235,.38)"
                    stroke="rgba(255,255,255,.55)"
                    strokeWidth={0.6}
                  />
                  <circle r={17} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={1.2} />
                  <circle r={R_DISC - 0.7} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth={1} />
                  <circle r={R_DISC - 2.2} fill="none" stroke="rgba(0,0,0,.12)" strokeWidth={0.8} />
                </svg>
                {/* printed label (rotates) */}
                <svg
                  width={R_DISC * 2}
                  height={R_DISC * 2}
                  viewBox={`${-R_DISC} ${-R_DISC} ${R_DISC * 2} ${R_DISC * 2}`}
                  style={{ ...ABS, inset: 0, transform: "translateZ(0.6px)" }}
                  aria-hidden
                >
                  <defs>
                    <path id={`${uid}ring`} d={circlePath(R_DISC * 0.77)} />
                  </defs>
                  <path d={arcPath(R_DISC * 0.905, -150, 40)} fill="none" stroke={alpha(accent, 0.92)} strokeWidth={10} />
                  <path d={arcPath(R_DISC * 0.905, 52, 70)} fill="none" stroke={alpha(ink, 0.85)} strokeWidth={10} />
                  <circle r={R_DISC * 0.955} fill="none" stroke={alpha(ink, 0.5)} strokeWidth={0.6} />
                  <text
                    fill={alpha(ink, 0.82)}
                    style={{ font: "600 10px ui-sans-serif, system-ui, sans-serif" }}
                  >
                    <textPath href={`#${uid}ring`} textLength={ringLen - 6} lengthAdjust="spacing">
                      {ring}
                    </textPath>
                  </text>
                  <text
                    y={-R_DISC * 0.36}
                    textAnchor="middle"
                    fill={alpha(ink, 0.9)}
                    style={{ font: "700 15px ui-sans-serif, system-ui, sans-serif", letterSpacing: -0.3 }}
                  >
                    {discTitle}
                  </text>
                  <text
                    y={-R_DISC * 0.36 + 13}
                    textAnchor="middle"
                    fill={alpha(ink, 0.6)}
                    style={{ font: "500 8px ui-sans-serif, system-ui, sans-serif", letterSpacing: 2.5 }}
                  >
                    {brandName.toUpperCase()} RECORDS
                  </text>
                  <text
                    y={R_DISC * 0.46}
                    textAnchor="middle"
                    fill={alpha(ink, 0.55)}
                    style={{ font: "600 7px ui-monospace, monospace", letterSpacing: 1.5 }}
                  >
                    STEREO · 24-BIT
                  </text>
                </svg>
                {/* clamp hub */}
                {Array.from({ length: 5 }, (_, i) => (
                  <div
                    key={`h${i}`}
                    style={{
                      ...ABS,
                      left: R_DISC - 15,
                      top: R_DISC - 15,
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      transform: `translateZ(${i + 1}px)`,
                      background: "#2b2d30",
                    }}
                  />
                ))}
                <div
                  style={{
                    ...ABS,
                    left: R_DISC - 15,
                    top: R_DISC - 15,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    transform: "translateZ(6px)",
                    background:
                      "radial-gradient(circle, #0c0c0d 0 3px, #6d7176 3.5px 4.5px, rgba(0,0,0,0) 5px), radial-gradient(circle at 38% 32%, #ffffff, #b9bdc2 32%, #6e7277 62%, #c8cbcf 92%, #8b8f94)",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,.35)",
                  }}
                >
                  {[0, 120, 240].map((a) => (
                    <div
                      key={a}
                      style={{
                        ...ABS,
                        left: 15 - 2.3 + 9.5 * Math.cos((a * Math.PI) / 180),
                        top: 15 - 2.3 + 9.5 * Math.sin((a * Math.PI) / 180),
                        width: 4.6,
                        height: 4.6,
                        borderRadius: "50%",
                        background: "radial-gradient(circle at 35% 30%, #fff, #8d9196 60%, #3c3e42)",
                      }}
                    />
                  ))}
                </div>
              </div>
              {/* static rainbow reflection (light does not spin with the disc) */}
              <div
                style={{
                  ...ABS,
                  left: CX - R_DISC,
                  top: CY - R_DISC,
                  width: R_DISC * 2,
                  height: R_DISC * 2,
                  borderRadius: "50%",
                  pointerEvents: "none",
                  transform: `translateZ(${DISC_Z + 0.3}px)`,
                  background: [
                    "conic-gradient(from 305deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,.55) 7deg, rgba(255,255,255,0) 16deg, rgba(255,255,255,0) 180deg, rgba(255,255,255,.35) 187deg, rgba(255,255,255,0) 196deg)",
                    "conic-gradient(from 200deg, rgba(255,255,255,0) 0deg, rgba(255,60,160,.28) 14deg, rgba(255,210,60,.32) 27deg, rgba(60,255,170,.28) 40deg, rgba(60,150,255,.3) 54deg, rgba(170,80,255,.2) 66deg, rgba(255,255,255,0) 82deg, rgba(255,255,255,0) 180deg, rgba(255,60,160,.2) 194deg, rgba(255,210,60,.24) 207deg, rgba(60,255,170,.2) 220deg, rgba(60,150,255,.24) 234deg, rgba(255,255,255,0) 252deg)",
                  ].join(", "),
                  WebkitMaskImage: "radial-gradient(circle at center, transparent 22px, #000 23px)",
                  maskImage: "radial-gradient(circle at center, transparent 22px, #000 23px)",
                }}
              />
            </>
          )}

          {/* ---------------- deck top (with the well cut out) ---------------- */}
          <div
            style={{
              ...ABS,
              left: 0,
              top: 0,
              width: WB,
              height: D,
              borderRadius: "6px 0 0 6px",
              transform: `translateZ(${H}px)`,
              pointerEvents: "none", // the mask cuts the well visually, not for hit-testing
              background: `linear-gradient(150deg, ${alpha(WHITE, lightBody ? 0.12 : 0.05)}, rgba(255,255,255,0) 45%, rgba(0,0,0,.12)), ${MATTE}, ${top}`,
              boxShadow: `inset 0 0 0 1px ${alpha(WHITE, 0.05)}, inset 0 1.5px 0 ${alpha(WHITE, 0.07)}`,
              WebkitMaskImage: `radial-gradient(circle ${R_WELL}px at ${CX}px ${CY}px, transparent ${R_WELL - 0.6}px, #000 ${R_WELL}px)`,
              maskImage: `radial-gradient(circle ${R_WELL}px at ${CX}px ${CY}px, transparent ${R_WELL - 0.6}px, #000 ${R_WELL}px)`,
            }}
          >
            {/* chamfer ring around the well */}
            <div
              style={{
                ...ABS,
                left: CX - R_WELL - 3,
                top: CY - R_WELL - 3,
                width: (R_WELL + 3) * 2,
                height: (R_WELL + 3) * 2,
                borderRadius: "50%",
                border: `3px solid ${alpha(WHITE, lightBody ? 0.35 : 0.07)}`,
              }}
            />
            {/* hinges */}
            {[0.22, 0.78].map((f) => (
              <div
                key={f}
                style={{
                  ...ABS,
                  left: WB * f - 11,
                  top: 3,
                  width: 22,
                  height: 7,
                  borderRadius: 2,
                  background: "linear-gradient(180deg, #0a0a0a, #2b2b2d)",
                  boxShadow: `0 1px 0 ${alpha(WHITE, 0.08)}`,
                }}
              />
            ))}
            {/* model badge */}
            <div
              style={{
                ...ABS,
                left: 24,
                top: D - 50,
                font: "700 15px/1 ui-sans-serif, system-ui, sans-serif",
                letterSpacing: 0.5,
                color: mark,
              }}
            >
              <span style={{ color: alpha(accent, 1) }}>{modelName.slice(0, 1)}</span>
              {modelName.slice(1)}
            </div>
            <div
              style={{
                ...ABS,
                left: 24,
                top: D - 30,
                font: "500 6.5px/1 ui-sans-serif, system-ui, sans-serif",
                letterSpacing: 2,
                color: lightBody ? alpha(BLACK, 0.4) : alpha(WHITE, 0.3),
              }}
            >
              DISC SYSTEM PLAYER
            </div>
            {/* LCD */}
            <div
              style={{
                ...ABS,
                left: WB - 162,
                top: D - 54,
                width: 146,
                height: 38,
                borderRadius: 4,
                background: "linear-gradient(180deg, #0a0c0f, #040506)",
                boxShadow: `inset 0 1px 3px rgba(0,0,0,.9), 0 0 0 1px ${alpha(WHITE, lightBody ? 0.4 : 0.06)}, 0 1px 0 ${alpha(WHITE, 0.08)}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  ...ABS,
                  inset: 0,
                  background: "linear-gradient(160deg, rgba(255,255,255,.09), rgba(255,255,255,0) 40%)",
                }}
              />
              {/* status icon */}
              <div style={{ ...ABS, left: 8, top: 7, color: lcdOn, filter: `drop-shadow(0 0 3px ${alpha(lcd, 0.6)})` }}>
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                  {mode === "play" && <path d="M1 0.5 L9 5 L1 9.5 Z" fill="currentColor" />}
                  {mode === "pause" && (
                    <>
                      <rect x="1" y="0.5" width="2.8" height="9" fill="currentColor" />
                      <rect x="6.2" y="0.5" width="2.8" height="9" fill="currentColor" />
                    </>
                  )}
                  {mode === "stop" && <rect x="1" y="1" width="8" height="8" fill="currentColor" opacity={showDisc ? 1 : 0.15} />}
                </svg>
              </div>
              <div
                style={{
                  ...ABS,
                  left: 8,
                  top: 22,
                  font: "600 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace",
                  color: small ? lcdOn : alpha(lcd, 0.08),
                  textShadow: small ? glow : "none",
                }}
              >
                {small || "88"}
              </div>
              <div
                style={{
                  ...ABS,
                  right: 9,
                  top: isWideLcd ? 8 : 5,
                  fontWeight: 500,
                  fontSize: isWideLcd ? 15 : 22,
                  lineHeight: 1,
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  letterSpacing: isWideLcd ? 0.5 : 1,
                  fontVariantNumeric: "tabular-nums",
                  color: alpha(lcd, 0.07),
                  whiteSpace: "pre",
                }}
              >
                {flash || !showDisc ? "" : isWideLcd ? "--:--:--" : "------"}
              </div>
              <div
                style={{
                  ...ABS,
                  right: 9,
                  top: isWideLcd ? 8 : 5,
                  fontWeight: 500,
                  fontSize: isWideLcd ? 15 : 22,
                  lineHeight: 1,
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  letterSpacing: isWideLcd ? 0.5 : 1,
                  fontVariantNumeric: "tabular-nums",
                  color: lcdOn,
                  textShadow: glow,
                  whiteSpace: "pre",
                }}
              >
                {big}
              </div>
              <div
                style={{
                  ...ABS,
                  right: 9,
                  bottom: 3,
                  font: "600 5px/1 ui-sans-serif, system-ui, sans-serif",
                  letterSpacing: 1.5,
                  color: alpha(lcd, 0.45),
                }}
              >
                {flash || !showDisc
                  ? ""
                  : !playbackEnabled
                    ? lcdText && mode === "stop"
                      ? "DISPONIBILE TRA"
                      : "DISPONIBILE DAL"
                    : "SYSTEM STATUS"}
              </div>
            </div>
            {/* power LED */}
            <div
              style={{
                ...ABS,
                left: WB - 178,
                top: D - 39,
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: playing ? alpha(accent, 1) : alpha(accent, 0.25),
                boxShadow: playing ? `0 0 6px 1px ${alpha(accent, 0.8)}` : "none",
                transition: "all .3s",
              }}
            />
          </div>

          {/* ---------------- wood block top ---------------- */}
          <div
            style={{
              ...ABS,
              left: WB,
              top: 0,
              width: WW,
              height: D,
              borderRadius: "0 6px 6px 0",
              transform: `translateZ(${H}px)`,
              background: `linear-gradient(90deg, rgba(0,0,0,.16), rgba(0,0,0,0) 14%, ${alpha(WHITE, 0.07)} 60%, rgba(0,0,0,.1)), ${WOOD_FINE}, ${WOOD_LIGHT}, ${WOOD_DARK}, ${woodTop}`,
              backgroundSize: "auto, 160px 480px, 160px 480px, 160px 480px, auto",
              boxShadow: `inset 1px 0 0 ${alpha(BLACK, 0.45)}, inset 0 1px 0 ${alpha(WHITE, 0.18)}`,
            }}
          >
            {keys.map((k) => (
              <React.Fragment key={k.id}>
                <div
                  style={{
                    ...ABS,
                    left: KEY_X - WB - 3,
                    top: k.y - 3,
                    width: KEY_W + 6,
                    height: KEY_H + 6,
                    borderRadius: 4,
                    background: "rgba(0,0,0,.6)",
                    boxShadow: "inset 0 2px 3px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.18)",
                  }}
                />
                <div
                  style={{
                    ...ABS,
                    left: 12,
                    top: k.y - 0.5,
                    filter: "drop-shadow(0 0.6px 0 rgba(255,255,255,.28))",
                  }}
                >
                  <KeyIcon kind={k.icon} color={engrave} />
                </div>
              </React.Fragment>
            ))}
            <div
              style={{
                ...ABS,
                left: KNOB.x - WB - KNOB.r - 4,
                top: KNOB.y - KNOB.r - 4,
                width: (KNOB.r + 4) * 2,
                height: (KNOB.r + 4) * 2,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(0,0,0,.7) 60%, rgba(0,0,0,.25) 80%, rgba(0,0,0,0) 100%)",
              }}
            />
            {/* volume scale */}
            {Array.from({ length: 11 }, (_, i) => {
              const a = ((-135 + i * 27 - 90) * Math.PI) / 180;
              const r = KNOB.r + 9;
              return (
                <div
                  key={`t${i}`}
                  style={{
                    ...ABS,
                    left: KNOB.x - WB + r * Math.cos(a) - 1,
                    top: KNOB.y + r * Math.sin(a) - 1,
                    width: 2,
                    height: 2,
                    borderRadius: 1,
                    background: i <= volume / 3 ? "rgba(40,22,8,.7)" : "rgba(40,22,8,.28)",
                  }}
                />
              );
            })}
          </div>

          {/* ---------------- transport keys ---------------- */}
          {keys.map((k) => {
            const down = pressed === k.id || (k.id === "play" && playing);
            const z = H + (pressed === k.id ? 0.6 : down ? 1.6 : 3.4);
            return (
              <div
                key={k.id}
                role="button"
                tabIndex={0}
                aria-label={k.label}
                aria-disabled={k.id === "play" && !playbackEnabled}
                onPointerEnter={(event) => {
                  if (k.id === "play" && !playbackEnabled && event.pointerType === "mouse") {
                    showAvailabilityTape();
                  }
                }}
                onPointerLeave={(event) => {
                  if (k.id === "play" && !playbackEnabled && event.pointerType === "mouse") {
                    hideAvailabilityTape();
                  }
                }}
                onFocus={() => {
                  if (k.id === "play" && !playbackEnabled) showAvailabilityTape();
                }}
                onBlur={() => {
                  if (k.id === "play" && !playbackEnabled) hideAvailabilityTape();
                }}
                onClick={() => {
                  press(k.id);
                  if (k.id === "play" && !playbackEnabled) {
                    showAvailabilityTape(true);
                  }
                  runKeyAction(k.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    press(k.id);
                    runKeyAction(k.id);
                  }
                }}
                style={{
                  ...P3D,
                  left: KEY_X,
                  top: k.y,
                  width: KEY_W,
                  height: KEY_H,
                  cursor: "pointer",
                  outline: "none",
                  transform: `translateZ(${z}px)`,
                  transition: "transform 90ms ease-out",
                }}
              >
                {Array.from({ length: 6 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      ...ABS,
                      inset: 0,
                      borderRadius: 2.5,
                      transform: `translateZ(${-(i + 1) * 0.8}px)`,
                      background: k.accent ? mix(accent, BLACK, 0.35) : keySide,
                    }}
                  />
                ))}
                <div
                  style={{
                    ...ABS,
                    inset: 0,
                    borderRadius: 2.5,
                    background: k.accent
                      ? `linear-gradient(180deg, ${mix(accent, WHITE, 0.22)}, ${alpha(accent, 1)} 55%, ${mix(accent, BLACK, 0.12)})`
                      : `linear-gradient(180deg, ${mix(body, WHITE, lightBody ? 0.2 : 0.18)}, ${keyTop} 50%, ${mix(body, BLACK, 0.05)})`,
                    boxShadow: `inset 0 1px 0 ${alpha(WHITE, 0.25)}`,
                  }}
                />
              </div>
            );
          })}
          {!playbackEnabled && showDisc && (
            <div
              aria-hidden="true"
              className="font-console-tape"
              style={{
                ...P3D,
                left: KEY_X - 48,
                top: 253,
                width: 194,
                padding: "5px 9px 6px",
                color: "#161412",
                textAlign: "center",
                fontSize: 17,
                lineHeight: 1.05,
                whiteSpace: "nowrap",
                background: "linear-gradient(115deg, #FBF8F1, #EFE6D5)",
                clipPath:
                  "polygon(0 5%, 8% 0, 17% 4%, 27% 0, 37% 4%, 47% 0, 57% 4%, 67% 0, 77% 4%, 87% 0, 100% 5%, 98% 95%, 89% 100%, 79% 96%, 69% 100%, 59% 96%, 49% 100%, 39% 96%, 29% 100%, 19% 96%, 9% 100%, 2% 95%)",
                boxShadow: "0 3px 8px rgba(22, 20, 18, 0.24)",
                opacity: availabilityTapeVisible ? 1 : 0,
                visibility: availabilityTapeVisible ? "visible" : "hidden",
                transform: `translateZ(${H + 8}px) rotateZ(-1.6deg) scale(${availabilityTapeVisible ? 1 : 0.94}) translateY(${availabilityTapeVisible ? 0 : 4}px)`,
                transformOrigin: "center center",
                transition: "opacity 180ms ease, transform 180ms ease, visibility 180ms",
                pointerEvents: "none",
                zIndex: 20,
              }}
            >
              riproducibile dal {availableFrom ?? "18/12"}
            </div>
          )}

          {/* ---------------- volume dial ---------------- */}
          <div
            ref={knobRef}
            role="slider"
            tabIndex={0}
            aria-label="Volume"
            aria-valuemin={0}
            aria-valuemax={30}
            aria-valuenow={volume}
            onPointerDown={onKnobDown}
            onPointerMove={onKnobMove}
            onPointerUp={onKnobUp}
            onPointerCancel={onKnobUp}
            onKeyDown={onKnobKey}
            style={{
              ...P3D,
              left: KNOB.x - KNOB.r,
              top: KNOB.y - KNOB.r,
              width: KNOB.r * 2,
              height: KNOB.r * 2,
              borderRadius: "50%",
              cursor: "grab",
              outline: "none",
              touchAction: "none",
              transform: `translateZ(${H}px)`,
            }}
          >
            {Array.from({ length: KNOB.h }, (_, i) => (
              <div
                key={i}
                style={{
                  ...ABS,
                  inset: 0,
                  borderRadius: "50%",
                  transform: `translateZ(${i + 0.5}px)`,
                  background: `repeating-conic-gradient(from ${knobAngle}deg, rgba(255,255,255,.07) 0deg 3deg, rgba(0,0,0,.25) 3deg 6deg), conic-gradient(from 300deg, ${mix(body, WHITE, 0.25)}, ${knobSide} 110deg, ${mix(body, BLACK, 0.5)} 200deg, ${mix(body, WHITE, 0.12)} 360deg)`,
                }}
              />
            ))}
            <div
              style={{
                ...ABS,
                inset: 0,
                borderRadius: "50%",
                transform: `translateZ(${KNOB.h + 0.5}px) rotateZ(${knobAngle}deg)`,
                transition: "transform 120ms ease-out",
                background: `radial-gradient(circle at 50% 50%, ${mix(body, WHITE, 0.05)} 0 55%, ${mix(body, WHITE, 0.16)} 70%, ${mix(body, BLACK, 0.2)} 100%)`,
                boxShadow: `inset 0 0 0 1px ${alpha(WHITE, 0.12)}`,
              }}
            >
              <div
                style={{
                  ...ABS,
                  inset: 0,
                  borderRadius: "50%",
                  background: `repeating-radial-gradient(circle, ${alpha(WHITE, 0.03)} 0 1px, rgba(0,0,0,0) 1px 2px)`,
                }}
              />
              <div
                style={{
                  ...ABS,
                  left: KNOB.r - 2,
                  top: 4,
                  width: 4,
                  height: 7,
                  borderRadius: 2,
                  background: alpha(accent, 1),
                  boxShadow: `0 0 4px ${alpha(accent, 0.6)}`,
                }}
              />
            </div>
          </div>

          {/* ---------------- lid ---------------- */}
          <div
            role="button"
            tabIndex={0}
            aria-label={open ? "Close lid" : "Open lid"}
            aria-expanded={open}
            onClick={toggleLid}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleLid();
              }
            }}
            style={{
              ...P3D,
              left: LID_INSET,
              top: LID_INSET,
              width: LID_W,
              height: LID_L,
              cursor: "pointer",
              outline: "none",
              transformOrigin: "50% 0",
              transform: `translateZ(${H + 0.8}px) rotateX(${open ? LID_OPEN_DEG : 0}deg)`,
              transition: open
                ? "transform 1100ms cubic-bezier(.2,.9,.25,1.06)"
                : "transform 450ms cubic-bezier(.55,0,.8,.4)",
            }}
          >
            {/* outer face */}
            <div
              style={{
                ...ABS,
                inset: 0,
                borderRadius: 5,
                backfaceVisibility: "hidden",
                transform: `translateZ(${LID_T}px)`,
                background: `linear-gradient(145deg, ${alpha(WHITE, 0.35)}, rgba(255,255,255,0) 40%, rgba(0,0,0,.08)), ${MATTE_DARK}, ${lidOuter}`,
                boxShadow: `inset 0 0 0 1px ${alpha(WHITE, 0.4)}`,
              }}
            >
              <div
                style={{
                  ...ABS,
                  left: 0,
                  right: 0,
                  top: LID_L * 0.47,
                  textAlign: "center",
                  font: "600 22px/1 ui-sans-serif, system-ui, sans-serif",
                  letterSpacing: 9,
                  textTransform: "uppercase",
                  color: mix(lid, BLACK, 0.5),
                  textShadow: `0 1px 0 ${alpha(WHITE, 0.5)}`,
                }}
              >
                {brandName}
              </div>
            </div>
            {/* inner face */}
            <div
              style={{
                ...ABS,
                inset: 0,
                borderRadius: 5,
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
                background: `linear-gradient(180deg, rgba(0,0,0,.06), rgba(255,255,255,0) 35%, ${alpha(WHITE, 0.18)}), ${MATTE_DARK}, ${lidInner}`,
                boxShadow: `inset 0 0 0 1px ${alpha(BLACK, 0.08)}`,
              }}
            >
              {/* clamp puck, aligned with the spindle when closed */}
              <div
                style={{
                  ...ABS,
                  left: CX - LID_INSET - 26,
                  top: LID_L - (CY - LID_INSET) - 26,
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `radial-gradient(circle at 50% 45%, ${mix(lid, WHITE, 0.25)}, ${mix(lid, BLACK, 0.1)} 75%, ${mix(lid, BLACK, 0.22)})`,
                  boxShadow: `0 1px 2px rgba(0,0,0,.25), inset 0 0 0 1px ${alpha(WHITE, 0.3)}`,
                }}
              />
              <div
                style={{
                  ...ABS,
                  left: 0,
                  right: 0,
                  bottom: 26,
                  textAlign: "center",
                  font: "600 13px/1 ui-sans-serif, system-ui, sans-serif",
                  letterSpacing: 7,
                  textTransform: "uppercase",
                  color: mix(lid, BLACK, 0.32),
                  textShadow: `0 1px 0 ${alpha(WHITE, 0.45)}`,
                }}
              >
                {brandName}
              </div>
            </div>
            {/* edges */}
            <div
              style={{
                ...ABS,
                left: 0,
                top: LID_L - LID_T,
                width: LID_W,
                height: LID_T,
                transformOrigin: "50% 100%",
                transform: "rotateX(-90deg)",
                background: `linear-gradient(180deg, ${alpha(WHITE, 0.3)}, ${lidEdge})`,
              }}
            />
            <div
              style={{
                ...ABS,
                left: LID_W - LID_T,
                top: 0,
                width: LID_T,
                height: LID_L,
                transformOrigin: "100% 50%",
                transform: "rotateY(90deg)",
                background: `linear-gradient(90deg, ${alpha(WHITE, 0.25)}, ${lidEdge})`,
              }}
            />
            <div
              style={{
                ...ABS,
                left: 0,
                top: 0,
                width: LID_T,
                height: LID_L,
                transformOrigin: "0 50%",
                transform: "rotateY(-90deg)",
                background: lidEdge,
              }}
            />
          </div>
        </div>
      </div>
      <audio ref={audioRef} src={audioSrc} preload="auto" loop className="hidden" />
      {children}
    </div>
  );
}

export default PortableCdPlayer;
