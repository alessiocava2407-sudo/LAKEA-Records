"use client";

import { useEffect, useId, useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { useReducedMotion } from "motion/react";
import { LakeaIsland } from "./Logo";

type BadgeStyle = CSSProperties & {
  "--rx": string;
  "--ry": string;
  "--glare-x": string;
  "--glare-y": string;
  "--glare-angle": string;
  "--glare-opacity": string;
};

type PointerValues = {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  glareAngle: number;
};

export function LakeaBadge() {
  const id = useId().replace(/:/g, "");
  const baseId = `lakea-badge-base-${id}`;
  const badgeRef = useRef<HTMLAnchorElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef<PointerValues | null>(null);
  const reduceMotion = useReducedMotion();

  const badgeStyle: BadgeStyle = {
    "--rx": "0deg",
    "--ry": "0deg",
    "--glare-x": "50%",
    "--glare-y": "50%",
    "--glare-angle": "0deg",
    "--glare-opacity": "0",
    transform: "perspective(700px) rotateX(var(--rx)) rotateY(var(--ry))",
    transformStyle: "preserve-3d",
    transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const onMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    const element = event.currentTarget;
    element.style.transition = "transform 50ms linear";
    pointerRef.current = {
      rotateX: -y * 6,
      rotateY: x * 8,
      glareX: ((event.clientX - bounds.left) / bounds.width) * 100,
      glareY: ((event.clientY - bounds.top) / bounds.height) * 100,
      glareAngle: (Math.atan2(y, x) * 180) / Math.PI + 90,
    };

    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const pointer = pointerRef.current;
      if (pointer === null) return;

      element.style.setProperty("--rx", `${pointer.rotateX}deg`);
      element.style.setProperty("--ry", `${pointer.rotateY}deg`);
      element.style.setProperty("--glare-x", `${pointer.glareX}%`);
      element.style.setProperty("--glare-y", `${pointer.glareY}%`);
      element.style.setProperty("--glare-angle", `${pointer.glareAngle}deg`);
      element.style.setProperty("--glare-opacity", "0.18");
    });
  };

  const onMouseLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    pointerRef.current = null;
    event.currentTarget.style.transition = "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)";
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--glare-opacity", "0");
  };

  return (
    <a
      ref={badgeRef}
      href="#contatti"
      aria-label="Invia una demo a LAKEA Records"
      onClick={() => window.dispatchEvent(new Event("lakea:request-demo"))}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative block w-[255px] touch-pan-y sm:w-[285px]"
      style={badgeStyle}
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[14px] mix-blend-screen"
        style={{
          opacity: "var(--glare-opacity)",
          backgroundImage:
            "radial-gradient(circle at var(--glare-x) var(--glare-y), rgba(245, 239, 230, 0.65) 0%, rgba(79, 163, 184, 0.35) 20%, rgba(230, 213, 184, 0.2) 42%, transparent 70%), linear-gradient(var(--glare-angle), rgba(79, 163, 184, 0.16), rgba(245, 239, 230, 0.035) 34%, rgba(230, 213, 184, 0.12) 62%, transparent 88%)",
        }}
      />
      <LakeaIsland
        className="pointer-events-none absolute left-[18px] top-1/2 z-10 w-[48px] -translate-y-1/2 text-[#F5EFE6] opacity-100"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <span className="sr-only">Ascoltiamo nuove demo</span>
    </a>
  );
}
