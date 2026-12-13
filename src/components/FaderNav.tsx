"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const sections = [
  { id: "top", label: "INTRO", db: "0 dB" },
  { id: "produzioni", label: "PRODUZIONI", db: "-6 dB" },
  { id: "studio", label: "STUDIO", db: "-12 dB" },
  { id: "metodo", label: "METODO", db: "-18 dB" },
  { id: "collettivo", label: "COLLETTIVO", db: "-24 dB" },
  { id: "contatti", label: "CONTATTI", db: "-\u221e" },
] as const;

const RAIL_HEIGHT = 300;

export function FaderNav() {
  const railRef = useRef<HTMLDivElement>(null);
  const dragDepthRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [capPosition, setCapPosition] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const getAnchors = () =>
      sections.map(({ id }) => {
        if (id === "top") return 0;
        const element = document.getElementById(id);
        return element ? element.getBoundingClientRect().top + window.scrollY : 0;
      });

    const update = () => {
      frameRef.current = null;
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
          progress = anchors.length - 1;
        }
      }

      setActiveIndex(nearestIndex);
      setCapPosition((progress / (sections.length - 1)) * RAIL_HEIGHT);
    };

    const requestUpdate = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const updateDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragDepthRef.current || !railRef.current) return;
    const rect = railRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const anchors = sections.map(({ id }) => {
      if (id === "top") return 0;
      const element = document.getElementById(id);
      return element ? element.getBoundingClientRect().top + window.scrollY : 0;
    });
    const target =
      anchors[0] + ratio * Math.max(anchors[anchors.length - 1] - anchors[0], 0);
    window.scrollTo({ top: target, behavior: "auto" });
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = true;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    document.documentElement.style.scrollBehavior = "auto";
    updateDrag(event);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragDepthRef.current) return;
    dragDepthRef.current = false;
    setDragging(false);
    document.documentElement.style.scrollBehavior = "";
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <nav
      aria-label="Navigazione pagine"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="hidden h-[360px] w-[190px] items-center justify-end lg:flex fixed right-6 top-1/2 z-40 -translate-y-1/2"
    >
      <div
        ref={railRef}
        onPointerDown={startDrag}
        onPointerMove={updateDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative h-[300px] w-[190px] cursor-pointer touch-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        aria-label="Fader navigazione"
      >
        <div className="absolute right-0 top-0 h-[300px] w-[2px] rounded-full bg-[#161412]/15" />
        <div
          className="absolute right-0 top-0 w-[2px] rounded-full bg-[#2C6B7C]"
          style={{ height: `${Math.max(0, Math.min(RAIL_HEIGHT, capPosition))}px` }}
        />

        {sections.map((section, index) => {
          const top = (index / (sections.length - 1)) * RAIL_HEIGHT;
          const microPositions = [top + RAIL_HEIGHT / (sections.length - 1) / 3, top + (RAIL_HEIGHT / (sections.length - 1)) * (2 / 3)];

          return (
            <div key={section.id}>
              {index < sections.length - 1 &&
                microPositions.map((microTop) => (
                  <span
                    key={microTop}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 h-px w-2 bg-[#161412]/15"
                    style={{ top: `${microTop}px` }}
                  />
                ))}
              <button
                type="button"
                aria-label={`Vai a ${section.label}`}
                aria-current={activeIndex === index ? "page" : undefined}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => scrollToSection(section.id)}
                className="absolute right-0 z-10 -translate-y-1/2"
                style={{ top: `${top}px` }}
              >
                <span className="relative block h-px w-6 bg-[#161412]/40 transition-colors duration-200 hover:bg-[#2C6B7C]" />
              </button>

              <button
                type="button"
                aria-label={`Vai a ${section.label}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => scrollToSection(section.id)}
                className={`absolute right-9 z-10 -translate-y-1/2 font-mono text-[10px] tabular-nums leading-none transition-colors ${
                  activeIndex === index ? "text-[#2C6B7C]" : "text-[#161412]/45"
                }`}
                style={{ top: `${top}px` }}
              >
                {section.db}
              </button>

              <button
                type="button"
                aria-label={`Vai a ${section.label}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => scrollToSection(section.id)}
                className={`absolute right-[78px] z-10 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ${
                  activeIndex === index || hovered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-2 opacity-0"
                } ${activeIndex === index ? "text-[#2C6B7C]" : "text-[#161412]/55"}`}
                style={{ top: `${top}px` }}
              >
                {section.label}
              </button>
            </div>
          );
        })}

        <div
          role="slider"
          tabIndex={0}
          aria-label="Posizione fader"
          aria-valuemin={0}
          aria-valuemax={24}
          aria-valuenow={Math.round((capPosition / RAIL_HEIGHT) * 24)}
          onPointerDown={(event) => {
            event.stopPropagation();
            startDrag(event);
          }}
          onPointerMove={updateDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`absolute z-20 flex h-4 w-7 -translate-y-1/2 items-center justify-center rounded-[3px] bg-[#161412] shadow-sm ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ right: "-13px", top: `${Math.max(8, Math.min(RAIL_HEIGHT - 8, capPosition))}px` }}
        >
          <span
            className={`h-[1.5px] w-4 transition-colors ${
              dragging || hovered ? "bg-[#4FA3B8]" : "bg-[#F5EFE6]"
            }`}
          />
        </div>
      </div>
    </nav>
  );
}
