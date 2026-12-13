"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type LiveOrbProps = {
  color: string;
  eyeColor?: string;
  hoverEyeColor?: string;
  size?: number;
  seed?: number;
};

export function LiveOrb({
  color,
  eyeColor = "#F5EFE6",
  hoverEyeColor = "#FFFFFF",
  size = 78,
  seed = 1,
}: LiveOrbProps) {
  const orbRef = useRef<HTMLDivElement>(null);
  const eyesRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 18, y: -14 });
  const currentRef = useRef({ x: 18, y: -14 });
  const trackingRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);
  const trackingExitTimerRef = useRef<number | null>(null);
  const blinkControls = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const clearIdleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    const clearTrackingExitTimer = () => {
      if (trackingExitTimerRef.current !== null) {
        window.clearTimeout(trackingExitTimerRef.current);
        trackingExitTimerRef.current = null;
      }
    };

    let idleRandomState = seed * 92821;
    const seededRandom = () => {
      idleRandomState = (idleRandomState * 16807) % 2147483647;
      return (idleRandomState - 1) / 2147483646;
    };

    const startIdleLook = () => {
      clearIdleTimer();

      const scheduleIdleLook = () => {
        const delay = 1400 + seededRandom() * 2400 + (seed * 110);
        idleTimerRef.current = window.setTimeout(() => {
          const directions = [
            { x: -22, y: -12 },
            { x: 18, y: -18 },
            { x: 24, y: 5 },
            { x: -18, y: 14 },
            { x: 8, y: 21 },
            { x: -24, y: 3 },
            { x: 16, y: -6 },
          ];
          const shouldPause = seededRandom() < 0.22;

          if (!shouldPause) {
            targetRef.current =
              directions[Math.floor(seededRandom() * directions.length)];
          }

          scheduleIdleLook();
        }, Math.min(delay, 3800));
      };

      scheduleIdleLook();
    };

    const enterIdleLook = () => {
      clearTrackingExitTimer();
      trackingRef.current = false;
      startIdleLook();

      if (!idleTimerRef.current) {
        targetRef.current = { x: -18 - seed * 2, y: 10 + seed };
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (coarsePointer.matches || !orbRef.current) {
        return;
      }

      const rect = orbRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(
        event.clientX - centerX,
        event.clientY - centerY,
      );

      clearTrackingExitTimer();

      if (distance <= 420) {
        trackingRef.current = true;
        clearIdleTimer();

        const deltaX = event.clientX - centerX;
        const deltaY = event.clientY - centerY;
        targetRef.current = {
          x: Math.max(-24, Math.min(24, (deltaX / (size / 2)) * 24)),
          y: Math.max(-24, Math.min(24, (deltaY / (size / 2)) * 24)),
        };
        return;
      }

      if (trackingRef.current && trackingExitTimerRef.current === null) {
        trackingExitTimerRef.current = window.setTimeout(() => {
          enterIdleLook();
        }, 900);
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        enterIdleLook();
      }
    };

    const handleTouchChange = () => {
      if (coarsePointer.matches) {
        enterIdleLook();
      }
    };

    let frame = 0;
    const renderEyes = () => {
      const next = currentRef.current;
      const target = targetRef.current;
      next.x += (target.x - next.x) * 0.12;
      next.y += (target.y - next.y) * 0.12;

      if (eyesRef.current) {
        eyesRef.current.style.transform =
          `translate3d(-50%, -50%, 0) translate3d(${next.x}px, ${next.y}px, 0)`;
      }

      frame = window.requestAnimationFrame(renderEyes);
    };

    startIdleLook();
    frame = window.requestAnimationFrame(renderEyes);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseout", handleMouseOut);
    coarsePointer.addEventListener("change", handleTouchChange);

    let blinkTimer: number | null = null;
    let blinkMounted = true;

    const scheduleBlink = () => {
      if (!blinkMounted) return;
      const delay =
        (3000 + seededRandom() * 3500) +
        (seed - 1) * 180;
      blinkTimer = window.setTimeout(() => {
        if (!reduceMotion) {
          void blinkControls.start({
            scaleY: [1, 0.08, 1],
            transition: {
              duration: 0.13,
              times: [0, 0.5, 1],
              ease: "easeInOut",
            },
          });
        }
        scheduleBlink();
      }, delay);
    };

    blinkTimer = window.setTimeout(scheduleBlink, (seed * 180) + 300);

    return () => {
      blinkMounted = false;
      if (blinkTimer !== null) window.clearTimeout(blinkTimer);
      clearIdleTimer();
      clearTrackingExitTimer();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseOut);
      coarsePointer.removeEventListener("change", handleTouchChange);
      window.cancelAnimationFrame(frame);
    };
  }, [blinkControls, reduceMotion, seed, size]);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative shrink-0 rounded-full overflow-hidden select-none"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
      }}
    >
      <motion.div
        className="absolute left-1/2 top-1/2 origin-center"
        animate={{ scaleY: hovered && !reduceMotion ? 1.14 : 1 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        <motion.div
          ref={eyesRef}
          className="absolute flex items-center gap-[10px]"
          animate={reduceMotion ? { scaleY: 1 } : undefined}
          style={{
            left: "50%",
            top: "50%",
            transform:
              "translate3d(-50%, -50%, 0) translate3d(18px, -14px, 0)",
            willChange: "transform",
          }}
        >
          {[0, 1].map((eye) => (
            <motion.div
              key={eye}
              className="w-[5px] h-[15px] rounded-full shrink-0"
              animate={reduceMotion ? { scaleY: 1 } : blinkControls}
              style={{ backgroundColor: hovered ? hoverEyeColor : eyeColor }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
