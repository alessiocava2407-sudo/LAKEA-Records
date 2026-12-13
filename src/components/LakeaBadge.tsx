"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { LakeaIcon } from "./Logo";

const identityMatrix = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";

export function LakeaBadge() {
  const id = useId().replace(/:/g, "");
  const maskId = `lakea-badge-mask-${id}`;
  const filterId = `lakea-badge-filter-${id}`;
  const sheenId = `lakea-badge-sheen-${id}`;
  const baseId = `lakea-badge-base-${id}`;
  const [matrix, setMatrix] = useState(identityMatrix);
  const [firstOverlayPosition, setFirstOverlayPosition] = useState(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overlayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (resetTimer.current !== null) clearTimeout(resetTimer.current);
      if (overlayTimer.current !== null) clearTimeout(overlayTimer.current);
    },
    [],
  );

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    const rotateX = (-y * 6 * Math.PI) / 180;
    const rotateY = (x * 8 * Math.PI) / 180;
    const cosX = Math.cos(rotateX);
    const sinX = Math.sin(rotateX);
    const cosY = Math.cos(rotateY);
    const sinY = Math.sin(rotateY);
    const values = [
      cosY,
      sinX * sinY,
      -cosX * sinY,
      0,
      0,
      cosX,
      sinX,
      0,
      sinY,
      -sinX * cosY,
      cosX * cosY,
      0,
      x * 1.5,
      y * 1.5,
      0,
      1,
    ];

    if (resetTimer.current !== null) {
      clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }

    setMatrix(`matrix3d(${values.map((value) => value.toFixed(5)).join(",")})`);

    if (overlayTimer.current !== null) clearTimeout(overlayTimer.current);
    overlayTimer.current = setTimeout(() => {
      setFirstOverlayPosition((x + 1) * 50);
      overlayTimer.current = null;
    }, 16);
  };

  const onPointerLeave = () => {
    if (overlayTimer.current !== null) {
      clearTimeout(overlayTimer.current);
      overlayTimer.current = null;
    }
    if (resetTimer.current !== null) clearTimeout(resetTimer.current);

    resetTimer.current = setTimeout(() => {
      setMatrix(identityMatrix);
      setFirstOverlayPosition(0);
      resetTimer.current = null;
    }, 180);
  };

  return (
    <a
      href="#contatti"
      aria-label="Invia una demo a LAKEA Records"
      onClick={() => window.dispatchEvent(new Event("lakea:request-demo"))}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="group relative block w-[255px] touch-pan-y sm:w-[285px]"
      style={{
        transform: `perspective(700px) ${matrix}`,
        transformStyle: "preserve-3d",
        transition: "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      <svg
        viewBox="0 0 285 100"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={baseId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2B2926" />
            <stop offset="100%" stopColor="#1F1E1B" />
          </linearGradient>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4FA3B8" stopOpacity="0.52" />
            <stop offset="34%" stopColor="#F5EFE6" stopOpacity="0.3" />
            <stop offset="66%" stopColor="#E6D5B8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#4FA3B8" stopOpacity="0.46" />
          </linearGradient>
          <radialGradient
            id={`${sheenId}-radial`}
            cx={`${firstOverlayPosition}%`}
            cy="45%"
            r="68%"
          >
            <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.72" />
            <stop offset="28%" stopColor="#4FA3B8" stopOpacity="0.52" />
            <stop offset="62%" stopColor="#E6D5B8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4FA3B8" stopOpacity="0" />
          </radialGradient>
          <filter
            id={filterId}
            x="-25%"
            y="-35%"
            width="150%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <mask id={maskId}>
            <rect width="285" height="100" rx="14" fill="white" />
          </mask>
        </defs>

        <rect
          x="0.5"
          y="0.5"
          width="284"
          height="99"
          rx="14"
          fill={`url(#${baseId})`}
          stroke="rgba(245, 239, 230, 0.28)"
        />
        <g
          mask={`url(#${maskId})`}
          opacity="0.25"
          style={{ mixBlendMode: "screen" }}
        >
          <rect width="285" height="100" fill={`url(#${sheenId})`} opacity="0.4" />
          <ellipse
            cx={firstOverlayPosition * 2.85}
            cy="48"
            rx="100"
            ry="44"
            fill={`url(#${sheenId}-radial)`}
            filter={`url(#${filterId})`}
          />
        </g>
        <rect
          x="3"
          y="3"
          width="279"
          height="94"
          rx="11"
          fill="none"
          stroke="rgba(79, 163, 184, 0.35)"
        />
        <rect
          x="6"
          y="6"
          width="273"
          height="88"
          rx="8"
          fill="none"
          stroke="rgba(79, 163, 184, 0.35)"
        />
        <text
          x="84"
          y="40"
          fill="#4FA3B8"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="9.5"
          letterSpacing="1.2"
        >
          CATALOGO LKR · 2026/27
        </text>
        <text
          x="84"
          y="65"
          fill="#F5EFE6"
          fontFamily="var(--font-fraunces), Georgia, serif"
          fontSize="14.5"
        >
          Ascoltiamo nuove demo <tspan fill="#8ECAD2">→</tspan>
        </text>
      </svg>
      <LakeaIcon
        className="pointer-events-none absolute left-[18px] top-1/2 z-10 w-[48px] -translate-y-1/2 text-[#F5EFE6] opacity-100"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <span className="sr-only">Ascoltiamo nuove demo</span>
    </a>
  );
}
