"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts once in view. Cap total stagger externally. */
  delay?: number;
  /** Vertical travel in px. Keep small to avoid layout drama. */
  y?: number;
  /** Fraction of the element that must enter the viewport. */
  amount?: number;
};

/**
 * Calm scroll reveal for marketing sections.
 * Defaults stay visible when motion is reduced or JS is delayed.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  amount = 0.28,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      style={{ willChange: "opacity, transform" }}
    >
      {children}
    </motion.div>
  );
}
