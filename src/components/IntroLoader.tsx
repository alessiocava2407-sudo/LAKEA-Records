"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LakeaWordmark } from "./Logo";

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(false);
  const previousOverflow = useRef<string | null>(null);
  const hasCheckedSession = useRef(false);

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

    const timer = setTimeout(() => setIsVisible(false), 1600);
    return () => clearTimeout(timer);
  }, [isVisible]);

  useEffect(() => () => restoreBodyOverflow(), [restoreBodyOverflow]);

  return (
    <AnimatePresence onExitComplete={restoreBodyOverflow}>
      {isVisible && (
        <motion.div
          key="lakea-intro"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#F5EFE6] text-[#161412]"
          initial={false}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.div
              className="w-[250px] sm:w-[350px] md:w-[420px]"
              initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <LakeaWordmark className="block h-auto w-full" />
            </motion.div>

            <div className="relative mt-8 h-[1.5px] w-36 bg-[#161412]/10">
              <motion.div
                className="absolute inset-0 origin-left bg-[#2C6B7C]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <p className="meta mt-4 text-[10px] tracking-[0.2em] text-[#161412]/55">
              CATANIA · RECORDS
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
