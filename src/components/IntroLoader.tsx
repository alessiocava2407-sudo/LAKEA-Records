"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LakeaSeagulls, LakeaWordmark } from "./Logo";

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(false);
  const previousOverflow = useRef<string | null>(null);
  const hasCheckedSession = useRef(false);
  const reduceMotion = useReducedMotion();

  const restoreBodyOverflow = useCallback(() => {
    if (previousOverflow.current === null) return;
    document.body.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  }, []);

  useEffect(() => {
    if (hasCheckedSession.current) return;
    hasCheckedSession.current = true;
    if (sessionStorage.getItem("lakea_intro_seen")) return;
    sessionStorage.setItem("lakea_intro_seen", "true");
    setTimeout(() => setIsVisible(true), 0);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    if (previousOverflow.current === null) {
      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }

    const timer = setTimeout(() => setIsVisible(false), reduceMotion ? 350 : 1450);
    return () => clearTimeout(timer);
  }, [isVisible, reduceMotion]);

  useEffect(() => () => restoreBodyOverflow(), [restoreBodyOverflow]);

  const riseTransition = reduceMotion
    ? { duration: 0.3, ease: "easeOut" as const }
    : { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

  return (
    <AnimatePresence onExitComplete={restoreBodyOverflow}>
      {isVisible && (
        <motion.div
          key="lakea-intro"
          className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden bg-[#F5EFE6] will-change-transform"
          initial={false}
          exit={reduceMotion ? { opacity: 0 } : { y: "-115%" }}
          transition={
            reduceMotion
              ? { duration: 0.3, ease: "easeOut" }
              : { duration: 0.7, ease: [0.65, 0, 0.35, 1] }
          }
          style={{ willChange: "transform, opacity" }}
        >
          <motion.div
            className="absolute inset-0 z-10 bg-[#2C6B7C]"
            initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            transition={riseTransition}
            style={{ willChange: "transform, opacity" }}
          >
            <motion.svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute left-[-2%] top-[-145px] h-[160px] w-[104%]"
              initial={false}
              animate={reduceMotion ? { x: 0 } : { x: ["-2%", "2%"] }}
              transition={
                reduceMotion
                  ? { duration: 0.3 }
                  : { duration: 7, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
              }
              style={{ willChange: "transform" }}
            >
              <path
                d="M0 78 C118 54 188 38 292 50 C407 63 462 103 574 91 C695 78 732 34 850 39 C982 45 1027 82 1140 72 C1262 61 1332 36 1440 47 L1440 160 L0 160 Z"
                fill="#4FA3B8"
                opacity="0.3"
              />
            </motion.svg>
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute left-0 top-[-145px] h-[160px] w-full"
            >
              <path
                d="M0 94 C126 77 191 49 316 58 C438 67 480 99 601 93 C727 86 776 48 889 43 C1005 38 1075 77 1189 72 C1295 67 1360 51 1440 57 L1440 160 L0 160 Z"
                fill="#2C6B7C"
              />
            </svg>
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute bottom-0 left-0 z-10 h-[96px] w-full"
            >
              <path
                d="M0 58 C136 39 220 49 344 69 C475 91 547 87 672 67 C800 46 885 42 1008 61 C1132 80 1254 91 1440 55 L1440 160 L0 160 Z"
                fill="#F5EFE6"
              />
            </svg>
          </motion.div>

          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="relative flex flex-col items-center">
              <LakeaSeagulls
                className="mb-1 w-[250px] text-[#F5EFE6] sm:w-[350px] md:w-[420px]"
                startDelay={0.25}
              />
              <motion.div
                className="w-[250px] text-[#F5EFE6] sm:w-[350px] md:w-[420px]"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0.3, ease: "easeOut" }
                    : { duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }
                }
                style={{ willChange: "transform, opacity" }}
              >
                <LakeaWordmark className="block h-auto w-full" />
              </motion.div>

              <div className="relative mt-8 h-[1.5px] w-36 bg-[#F5EFE6]/20">
                <motion.div
                  className="absolute inset-0 origin-left bg-[#F5EFE6]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={
                    reduceMotion
                      ? { duration: 0.3, ease: "easeOut" }
                      : { duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }
                  }
                  style={{ willChange: "transform" }}
                />
              </div>

              <motion.p
                className="meta mt-4 text-[10px] tracking-[0.2em] text-[#F5EFE6]/80"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0.3, ease: "easeOut" }
                    : { duration: 0.4, delay: 0.65, ease: "easeOut" }
                }
              >
                CATANIA · RECORDS
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
