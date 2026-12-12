"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
};

export function Magnetic({
  children,
  className,
  strength = 18,
  as = "div",
  href,
  onClick,
  type = "button",
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.2 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.2 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    mx.set((dx / (r.width / 2)) * strength);
    my.set((dy / (r.height / 2)) * strength);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const inner = (
    <motion.span style={{ x, y, display: "inline-flex" }} className="items-center gap-2">
      {children}
    </motion.span>
  );

  if (as === "a" && href) {
    return (
      <motion.a
        ref={ref as any}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={className}
        aria-label={ariaLabel}
        style={{ display: "inline-flex" }}
      >
        {inner}
      </motion.a>
    );
  }
  if (as === "button") {
    return (
      <motion.button
        ref={ref as any}
        type={type}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={className}
        aria-label={ariaLabel}
        style={{ display: "inline-flex" }}
      >
        {inner}
      </motion.button>
    );
  }
  return (
    <motion.div
      ref={ref as any}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ display: "inline-flex" }}
    >
      {inner}
    </motion.div>
  );
}
