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

type Gaze = {
  yaw: number;
  pitch: number;
};

export function LiveOrb({
  color,
  eyeColor = "#F5EFE6",
  hoverEyeColor = "#FFFFFF",
  size = 78,
  seed = 1,
}: LiveOrbProps) {
  const eyesRigRef = useRef<HTMLDivElement>(null);
  const eyeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const targetRef = useRef<Gaze>({ yaw: 0, pitch: 0 });
  const currentRef = useRef<Gaze>({ yaw: 0, pitch: 0 });
  const idleTimerRef = useRef<number | null>(null);
  const stationaryTimerRef = useRef<number | null>(null);
  const blinkControls = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let randomState = (seed * 92821) % 2147483647;
    const seededRandom = () => {
      randomState = (randomState * 16807) % 2147483647;
      return (randomState - 1) / 2147483646;
    };

    targetRef.current = {
      yaw: seed % 2 === 0 ? 34 : -38,
      pitch: seed % 2 === 0 ? -24 : 28,
    };

    const clearIdleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    const scheduleIdleLook = () => {
      clearIdleTimer();
      idleTimerRef.current = window.setTimeout(() => {
        const directions: Gaze[] = [
          { yaw: -52, pitch: -32 },
          { yaw: 42, pitch: -39 },
          { yaw: 56, pitch: 12 },
          { yaw: -41, pitch: 30 },
          { yaw: 18, pitch: 44 },
          { yaw: -58, pitch: 5 },
          { yaw: 35, pitch: -12 },
        ];
        targetRef.current =
          directions[Math.floor(seededRandom() * directions.length)];
        scheduleIdleLook();
      }, 1500 + seededRandom() * 1900);
    };

    const enterIdle = () => {
      if (stationaryTimerRef.current !== null) {
        window.clearTimeout(stationaryTimerRef.current);
        stationaryTimerRef.current = null;
      }

      targetRef.current = {
        yaw: seed % 2 === 0 ? 34 : -38,
        pitch: seed % 2 === 0 ? -24 : 28,
      };
      scheduleIdleLook();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const orb = eyesRigRef.current?.parentElement;
      if (!orb) return;

      const rect = orb.getBoundingClientRect();
      const deltaX = event.clientX - (rect.left + rect.width / 2);
      const deltaY = event.clientY - (rect.top + rect.height / 2);
      const viewportHalfWidth = Math.max(window.innerWidth / 2, 1);
      const viewportHalfHeight = Math.max(window.innerHeight / 2, 1);

      targetRef.current = {
        yaw: Math.max(-58, Math.min(58, (deltaX / viewportHalfWidth) * 58)),
        pitch: Math.max(-48, Math.min(48, (-deltaY / viewportHalfHeight) * 48)),
      };

      clearIdleTimer();
      if (stationaryTimerRef.current !== null) {
        window.clearTimeout(stationaryTimerRef.current);
      }
      stationaryTimerRef.current = window.setTimeout(enterIdle, 2200);
    };

    const handleDocumentLeave = () => {
      enterIdle();
    };

    let frame = 0;
    const renderEyes = () => {
      const current = currentRef.current;
      const target = targetRef.current;
      current.yaw += (target.yaw - current.yaw) * 0.14;
      current.pitch += (target.pitch - current.pitch) * 0.14;

      const tilt = Math.max(
        -20,
        Math.min(20, (current.yaw / 58 + current.pitch / 48) * 10),
      );

      if (eyesRigRef.current) {
        eyesRigRef.current.style.transform =
          `rotateY(${current.yaw}deg) rotateX(${current.pitch}deg) translateZ(${size / 2}px)`;
      }

      eyeRefs.current.forEach((eye, index) => {
        if (eye) {
          eye.style.transform =
            `rotateY(${index === 0 ? -11 : 11}deg) rotateZ(${tilt}deg)`;
        }
      });

      frame = window.requestAnimationFrame(renderEyes);
    };

    scheduleIdleLook();
    frame = window.requestAnimationFrame(renderEyes);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleDocumentLeave);

    let blinkTimer: number | null = null;
    let blinkMounted = true;
    const scheduleBlink = () => {
      if (!blinkMounted) return;
      blinkTimer = window.setTimeout(() => {
        if (!reduceMotion) {
          void blinkControls.start({
            scaleY: [1, 0.08, 1],
            transition: {
              duration: 0.11,
              times: [0, 0.5, 1],
              ease: "easeInOut",
            },
          });
        }
        scheduleBlink();
      }, 3000 + seededRandom() * 3500);
    };

    blinkTimer = window.setTimeout(scheduleBlink, seed * 180 + 300);

    return () => {
      blinkMounted = false;
      if (blinkTimer !== null) window.clearTimeout(blinkTimer);
      clearIdleTimer();
      if (stationaryTimerRef.current !== null) {
        window.clearTimeout(stationaryTimerRef.current);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleDocumentLeave);
      window.cancelAnimationFrame(frame);
    };
  }, [blinkControls, reduceMotion, seed, size]);

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative shrink-0 rounded-full overflow-hidden select-none"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        perspective: "170px",
        perspectiveOrigin: "center",
      }}
    >
      <div
        ref={eyesRigRef}
        className="absolute inset-0"
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[10px]">
          {[0, 1].map((eye) => (
            <div
              key={eye}
              className="h-[15px] w-[5px] shrink-0 rounded-full transition-transform duration-150 group-hover:scale-y-[1.14]"
            >
              <div
                ref={(element) => {
                  eyeRefs.current[eye] = element;
                }}
                className="h-full w-full rounded-full"
                style={{
                  transformStyle: "preserve-3d",
                  backgroundColor: hovered ? hoverEyeColor : eyeColor,
                  willChange: "transform",
                }}
              >
                <motion.div
                  className="h-full w-full rounded-full"
                  animate={reduceMotion ? { scaleY: 1 } : blinkControls}
                  style={{ backgroundColor: hovered ? hoverEyeColor : eyeColor }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
