"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const sections = [
  { id: "top", label: "INTRO", db: "0 dB" },
  { id: "produzioni", label: "PRODUZIONI", db: "-6 dB" },
  { id: "studio", label: "STUDIO", db: "-12 dB" },
  { id: "metodo", label: "METODO", db: "-18 dB" },
  { id: "collettivo", label: "COLLETTIVO", db: "-24 dB" },
  { id: "contatti", label: "CONTATTI", db: "-∞" },
] as const;

const RAIL_HEIGHT = 300;
const DETENTS = [0, 0.2, 0.4, 0.6, 0.8, 1] as const;

function FaderCap({
  dragging,
  hovered,
}: {
  dragging: boolean;
  hovered: boolean;
}) {
  const active = dragging || hovered;

  return (
    <span
      className={`block transition-transform duration-150 ${
        dragging ? "scale-[0.97]" : ""
      }`}
      style={{
        filter: active
          ? "drop-shadow(0 0 4px rgba(79,163,184,0.65))"
          : undefined,
      }}
    >
      <svg
        width="34"
        height="24"
        viewBox="0 0 34 24"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lakea-fader-cap" x1="17" y1="0" x2="17" y2="24">
            <stop offset="0" stopColor="#1F1C19" />
            <stop offset="1" stopColor="#12100E" />
          </linearGradient>
        </defs>
        <path
          d="M3 0.5H31C32.38 0.5 33.5 1.62 33.5 3V9C31.75 9.45 31.75 14.55 33.5 15V21C33.5 22.38 32.38 23.5 31 23.5H3C1.62 23.5 0.5 22.38 0.5 21V15C2.25 14.55 2.25 9.45 0.5 9V3C0.5 1.62 1.62 0.5 3 0.5Z"
          fill="url(#lakea-fader-cap)"
        />
        <path
          d="M3 1H31"
          stroke="rgba(245,239,230,0.22)"
          strokeWidth="1"
        />
        <path
          d="M1.5 4H32.5M1.5 7H32.5M1.5 17H32.5M1.5 20H32.5"
          stroke="rgba(0,0,0,0.55)"
          strokeWidth="1"
        />
        <path
          d="M1.5 4H32.5M1.5 7H32.5M1.5 17H32.5M1.5 20H32.5"
          stroke="rgba(245,239,230,0.09)"
          strokeWidth="0.5"
          transform="translate(0 0.5)"
        />
        <rect x="1.5" y="10" width="31" height="4" fill="rgba(0,0,0,0.35)" />
        <path
          d="M1.5 12H32.5"
          stroke={active ? "#4FA3B8" : "#F5EFE6"}
          strokeWidth="1.6"
          className="transition-all duration-150"
        />
      </svg>
    </span>
  );
}

export function FaderNav() {
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef(false);
  const isSnappingRef = useRef(false);
  const snappingTimerRef = useRef<number | null>(null);
  const normalSnapTimerRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastPointerRef = useRef({ y: 0, time: 0 });
  const pointerVelocityRef = useRef(0);
  const impulseTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [capPosition, setCapPosition] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [capHovered, setCapHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [impulseIndex, setImpulseIndex] = useState<number | null>(null);
  const capMotion = useMotionValue(0);
  const capSpring = useSpring(capMotion, {
    stiffness: 520,
    damping: 34,
  });

  useEffect(() => {
    const getAnchors = () =>
      sections.map(({ id }) => {
        if (id === "top") return 0;
        const element = document.getElementById(id);
        return element ? element.getBoundingClientRect().top + window.scrollY : 0;
      });

    const update = () => {
      frameRef.current = null;
      if (dragRef.current || isSnappingRef.current) return;
      const anchors = getAnchors();
      const scrollPosition = window.scrollY;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      anchors.forEach((anchor, index) => {
        const distance = Math.abs(scrollPosition - anchor);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      let progress = 0;
      for (let index = 0; index < anchors.length - 1; index += 1) {
        const start = anchors[index];
        const end = anchors[index + 1];
        if (scrollPosition >= start && scrollPosition <= end) {
          progress =
            index +
            (scrollPosition - start) / Math.max(end - start, 1);
          break;
        }
        if (index === anchors.length - 2 && scrollPosition > end) {
          progress = sections.length - 1;
        }
      }

      setActiveIndex(nearestIndex);
      const nextPosition = (progress / (sections.length - 1)) * RAIL_HEIGHT;
      setCapPosition(nextPosition);
      capMotion.set(nextPosition);
    };

    const requestUpdate = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    const scheduleNormalSnap = () => {
      if (window.innerWidth < 1024 || dragRef.current || isSnappingRef.current) return;
      if (normalSnapTimerRef.current !== null) {
        window.clearTimeout(normalSnapTimerRef.current);
      }
      normalSnapTimerRef.current = window.setTimeout(() => {
        if (dragRef.current || isSnappingRef.current) return;

        const anchors = getAnchors();
        let nearestIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;
        anchors.forEach((anchor, index) => {
          const distance = Math.abs(window.scrollY - anchor);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
          }
        });

        if (nearestDistance > 12) {
          const nextIndex = nearestIndex;
          const position = DETENTS[nextIndex] * RAIL_HEIGHT;
          setActiveIndex(nextIndex);
          setCapPosition(position);
          capMotion.set(position);
          triggerImpulse(nextIndex);
          scrollToSection(sections[nextIndex].id);
        }
      }, 180);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("scroll", scheduleNormalSnap, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("scroll", scheduleNormalSnap);
      window.removeEventListener("resize", requestUpdate);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      if (impulseTimerRef.current !== null) {
        window.clearTimeout(impulseTimerRef.current);
      }
      if (snappingTimerRef.current !== null) {
        window.clearTimeout(snappingTimerRef.current);
      }
      if (normalSnapTimerRef.current !== null) {
        window.clearTimeout(normalSnapTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    isSnappingRef.current = true;
    if (snappingTimerRef.current !== null) {
      window.clearTimeout(snappingTimerRef.current);
    }
    snappingTimerRef.current = window.setTimeout(() => {
      isSnappingRef.current = false;
    }, 900);

    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const triggerImpulse = (index: number) => {
    setImpulseIndex(index);
    setActiveIndex(index);
    if (impulseTimerRef.current !== null) {
      window.clearTimeout(impulseTimerRef.current);
    }
    impulseTimerRef.current = window.setTimeout(() => {
      setImpulseIndex(null);
    }, 90);
  };

  const snapToIndex = (index: number) => {
    const nextIndex = Math.max(0, Math.min(sections.length - 1, index));
    const position = DETENTS[nextIndex] * RAIL_HEIGHT;
    setDragging(false);
    dragRef.current = false;
    setActiveIndex(nextIndex);
    setCapPosition(position);
    capMotion.set(position);
    triggerImpulse(nextIndex);
    scrollToSection(sections[nextIndex].id);
  };

  const updateDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || !railRef.current) return;
    const rect = railRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    let attractedRatio = ratio;
    let nearestDetentIndex = 0;
    let nearestDistance = 1;
    DETENTS.forEach((detent, index) => {
      const distance = Math.abs(ratio - detent);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestDetentIndex = index;
      }
    });

    if (nearestDistance <= 0.035) {
      const detent = DETENTS[nearestDetentIndex];
      const strength = 1 - nearestDistance / 0.035;
      attractedRatio = ratio + (detent - ratio) * strength * 0.82;
    }

    const now = performance.now();
    if (lastPointerRef.current.time) {
      const deltaTime = Math.max(1, now - lastPointerRef.current.time);
      const deltaY = event.clientY - lastPointerRef.current.y;
      pointerVelocityRef.current =
        (deltaY / RAIL_HEIGHT) / deltaTime;
    }
    lastPointerRef.current = { y: event.clientY, time: now };

    const position = attractedRatio * RAIL_HEIGHT;
    setCapPosition(position);
    capMotion.set(position);

    const anchors = sections.map(({ id }) => {
      if (id === "top") return 0;
      const element = document.getElementById(id);
      return element ? element.getBoundingClientRect().top + window.scrollY : 0;
    });
    const target =
      anchors[0] +
      attractedRatio * Math.max(anchors[anchors.length - 1] - anchors[0], 0);
    window.scrollTo({ top: target, behavior: "auto" });

    let nearestIndex = 0;
    let nearestIndexDistance = 1;
    DETENTS.forEach((detent, index) => {
      const distance = Math.abs(attractedRatio - detent);
      if (distance < nearestIndexDistance) {
        nearestIndexDistance = distance;
        nearestIndex = index;
      }
    });
    if (nearestIndex !== activeIndex) {
      triggerImpulse(nearestIndex);
    }
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragRef.current = true;
    setDragging(true);
    lastPointerRef.current = { y: event.clientY, time: performance.now() };
    pointerVelocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    document.documentElement.style.scrollBehavior = "auto";
    updateDrag(event);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = false;
    const rect = railRef.current?.getBoundingClientRect();
    const finalRatio = rect
      ? Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
      : Math.max(0, Math.min(1, capPosition / RAIL_HEIGHT));
    let nearestIndex = 0;
    let nearestDistance = 1;
    DETENTS.forEach((detent, index) => {
      const distance = Math.abs(finalRatio - detent);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    if (Math.abs(pointerVelocityRef.current) > 0.0012) {
      nearestIndex = Math.max(
        0,
        Math.min(
          sections.length - 1,
          nearestIndex + (pointerVelocityRef.current > 0 ? 1 : -1),
        ),
      );
    }

    snapToIndex(nearestIndex);
    document.documentElement.style.scrollBehavior = "";
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const ratio = Math.max(0, Math.min(1, capPosition / RAIL_HEIGHT));
  const liveDb =
    ratio >= 0.995
      ? "-∞"
      : `${(-24 * ratio).toFixed(1)} dB`;

  const liveSection =
    hoveredIndex !== null
      ? `${sections[hoveredIndex].label} · ${sections[hoveredIndex].db}`
      : `${sections[activeIndex].label} · ${liveDb}`;

  return (
    <nav
      aria-label="Navigazione pagine"
      className="fixed right-4 top-1/2 z-40 hidden h-[360px] w-14 -translate-y-1/2 items-center justify-end lg:flex"
    >
      <div
        ref={railRef}
        onPointerDown={startDrag}
        onPointerMove={updateDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative h-[300px] w-14 touch-none"
        aria-label="Fader navigazione"
      >
        <div className="absolute right-0 top-0 h-[300px] w-[2px] rounded-full bg-[#161412]/15" />
        <div
          className="absolute bottom-0 right-0 w-[2px] rounded-full bg-[#2C6B7C]"
          style={{
            height: `${Math.max(0, RAIL_HEIGHT - Math.min(RAIL_HEIGHT, capPosition))}px`,
          }}
        />

        {sections.map((section, index) => {
          const top = (index / (sections.length - 1)) * RAIL_HEIGHT;
          const microGap = RAIL_HEIGHT / (sections.length - 1);
          const microPositions =
            index < sections.length - 1
              ? [top + microGap / 3, top + microGap * (2 / 3)]
              : [];
          const active = activeIndex === index;

          return (
            <div key={section.id}>
              {microPositions.map((microTop) => (
                <span
                  key={microTop}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 h-px w-1.5 bg-[#161412]/15"
                  style={{ top: `${microTop}px` }}
                />
              ))}

              <button
                type="button"
                aria-label={`Vai a ${section.label}`}
                aria-current={active ? "page" : undefined}
                onPointerEnter={() => setHoveredIndex(index)}
                onPointerLeave={() => setHoveredIndex(null)}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => scrollToSection(section.id)}
                className="absolute right-0 z-10 -translate-y-1/2"
                style={{ top: `${top}px` }}
              >
                <span
                  className={`block h-px transition-colors duration-200 ${
                    active
                      ? "w-6 bg-[#2C6B7C]"
                      : "w-4 bg-[#161412]/25 hover:bg-[#2C6B7C]"
                  }`}
                  style={{
                    transform: impulseIndex === index ? "scaleX(1.12)" : undefined,
                  }}
                />
              </button>

              <button
                type="button"
                aria-label={`Vai a ${section.label}`}
                onPointerEnter={() => setHoveredIndex(index)}
                onPointerLeave={() => setHoveredIndex(null)}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => scrollToSection(section.id)}
                className={`absolute right-7 z-10 -translate-y-1/2 whitespace-nowrap font-mono text-[9.5px] tabular-nums leading-none transition-colors ${
                  active
                    ? "font-medium text-[#2C6B7C]"
                    : "text-[#161412]/40"
                }`}
                style={{ top: `${top}px` }}
              >
                {section.db}
              </button>

              {hoveredIndex === index && !dragging && (
                <span
                  className="pointer-events-none absolute right-full mr-2.5 -translate-y-1/2 rounded-[4px] bg-[#161412] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5EFE6] whitespace-nowrap shadow-sm"
                  style={{ top: `${top}px` }}
                >
                  {section.label} · {section.db}
                </span>
              )}
            </div>
          );
        })}

        {(dragging || capHovered) && (
          <span
            className="pointer-events-none absolute right-full mr-2.5 -translate-y-1/2 rounded-[3px] bg-[#161412] px-1.5 py-0.5 font-mono text-[10px] text-[#F5EFE6] whitespace-nowrap"
            style={{
              top: `${Math.max(12, Math.min(RAIL_HEIGHT - 12, capPosition))}px`,
            }}
          >
            {dragging ? liveSection : liveSection}
          </span>
        )}

        <motion.div
          role="slider"
          tabIndex={0}
          aria-label="Posizione fader"
          aria-valuemin={0}
          aria-valuemax={24}
          aria-valuenow={Math.round(ratio * 24)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            const nextIndex =
              event.key === "ArrowUp"
                ? Math.max(0, activeIndex - 1)
                : Math.min(sections.length - 1, activeIndex + 1);
            snapToIndex(nextIndex);
          }}
          onMouseEnter={() => setCapHovered(true)}
          onMouseLeave={() => setCapHovered(false)}
          onPointerDown={(event) => {
            event.stopPropagation();
            startDrag(event);
          }}
          onPointerMove={updateDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`absolute right-[-16px] z-20 h-6 w-[34px] -translate-y-1/2 shadow-[0_2px_4px_rgba(22,20,18,0.28),0_1px_1px_rgba(22,20,18,0.4)] ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            top: capSpring,
            scale: impulseIndex !== null ? 1.06 : 1,
          }}
        >
          <FaderCap dragging={dragging} hovered={capHovered} />
        </motion.div>
      </div>
    </nav>
  );
}
