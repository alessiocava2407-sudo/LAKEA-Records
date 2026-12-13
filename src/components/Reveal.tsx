"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
};

export function Reveal({ children, className, delay = 0, y = 40, as = "div" }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -8% 0px" });
  const reduce = useReducedMotion();
  const Tag = as;

  return (
    <div ref={ref} className={className} style={{ overflow: as === "span" ? undefined : "clip" }}>
      <Tag
        style={{ display: "block" }}
      >
        <motion.span
          className={as === "h1" || as === "h2" ? "pb-[0.18em] -mb-[0.18em]" : undefined}
          style={{ display: "inline-block", willChange: "transform, opacity" }}
          initial={reduce ? false : { y, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : reduce ? { y: 0, opacity: 1 } : { y, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
        >
          {children}
        </motion.span>
      </Tag>
    </div>
  );
}

export function MaskedLines({
  lines,
  className,
}: {
  lines: React.ReactNode[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  return (
    <h1 ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block pb-[0.18em] -mb-[0.18em]"
            initial={reduce ? false : { y: "110%" }}
            animate={inView || reduce ? { y: 0 } : { y: "110%" }}
            transition={{
              duration: 0.9,
              delay: reduce ? 0 : index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px -8% 0px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
