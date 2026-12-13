"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type LiveOrbProps = {
  color: string;
  size?: number;
  blinkDelay?: number;
};

export function LiveOrb({
  color,
  size = 78,
  blinkDelay = 0,
}: LiveOrbProps) {
  const orbRef = useRef<HTMLDivElement>(null);
  const pupilLeftRef = useRef<HTMLDivElement>(null);
  const pupilRightRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pupilRefs = [pupilLeftRef, pupilRightRef];
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const resetPupils = () => {
      targetRef.current = { x: 0, y: 0 };

      if (reduceMotion) {
        currentRef.current = { x: 0, y: 0 };
        pupilRefs.forEach((pupilRef) => {
          if (pupilRef.current) {
            pupilRef.current.style.transform = "translate3d(0px, 0px, 0)";
          }
        });
      }
    };

    const renderPupils = () => {
      frameRef.current = null;

      const next = currentRef.current;
      const target = targetRef.current;
      next.x += (target.x - next.x) * 0.32;
      next.y += (target.y - next.y) * 0.32;

      pupilRefs.forEach((pupilRef) => {
        if (pupilRef.current) {
          pupilRef.current.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
        }
      });

      if (Math.abs(target.x - next.x) > 0.05 || Math.abs(target.y - next.y) > 0.05) {
        frameRef.current = window.requestAnimationFrame(renderPupils);
      }
    };

    const scheduleRender = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(renderPupils);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (coarsePointer.matches || !orbRef.current) {
        resetPupils();
        return;
      }

      const rect = orbRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = event.clientX - centerX;
      const deltaY = event.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance === 0) {
        resetPupils();
        scheduleRender();
        return;
      }

      const maxX = size * 0.075;
      const maxY = size * 0.105;
      const normalizedX = deltaX / distance;
      const normalizedY = deltaY / distance;
      const radiusLimit = Math.min(size * 0.11, distance);

      targetRef.current = {
        x: normalizedX * radiusLimit * (0.68 + 0.32 * Math.min(Math.abs(normalizedX), 1)),
        y: normalizedY * radiusLimit * (0.68 + 0.32 * Math.min(Math.abs(normalizedY), 1)),
      };

      targetRef.current.x = Math.max(-maxX, Math.min(maxX, targetRef.current.x));
      targetRef.current.y = Math.max(-maxY, Math.min(maxY, targetRef.current.y));
      scheduleRender();
    };

    const handleWindowMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        resetPupils();
        scheduleRender();
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseout", handleWindowMouseOut, { passive: true });
    coarsePointer.addEventListener("change", resetPupils);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleWindowMouseOut);
      coarsePointer.removeEventListener("change", resetPupils);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [reduceMotion, size]);

  const eyeSize = Math.round(size * 0.28);
  const eyeHeight = Math.round(size * 0.39);
  const pupilSize = Math.round(size * 0.13);

  return (
    <div
      ref={orbRef}
      aria-hidden="true"
      className="relative shrink-0 rounded-full select-none overflow-hidden"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 28% 22%, rgba(245, 239, 230, 0.28), transparent 38%), ${color}`,
        boxShadow:
          "inset -6px -10px 18px rgba(10, 10, 10, 0.42), inset 4px 5px 12px rgba(245, 239, 230, 0.08)",
      }}
    >
      <motion.div
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[4px]"
        initial={false}
        animate={
          reduceMotion
            ? { scaleY: 1 }
            : { scaleY: [1, 0.08, 1] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 0.16,
                times: [0, 0.5, 1],
                repeat: Infinity,
                repeatDelay: 4.5,
                delay: blinkDelay,
                ease: "easeInOut",
              }
        }
      >
        {[pupilLeftRef, pupilRightRef].map((pupilRef, index) => (
          <div
            key={index}
            className="relative shrink-0 rounded-[50%] bg-[#F5EFE6]"
            style={{ width: eyeSize, height: eyeHeight }}
          >
            <div
              ref={pupilRef}
              className="absolute left-1/2 top-1/2"
              style={{
                width: pupilSize,
                height: pupilSize,
                marginLeft: -pupilSize / 2,
                marginTop: -pupilSize / 2,
                transform: "translate3d(0, 0, 0)",
                transition: "transform 90ms ease-out",
                willChange: "transform",
              }}
            >
              <div className="absolute inset-0 rounded-full bg-[#161412] transition-transform duration-300 group-hover:scale-[1.12]">
                <span
                  className="absolute rounded-full bg-white"
                  style={{
                    width: 2,
                    height: 2,
                    left: "20%",
                    top: "18%",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
