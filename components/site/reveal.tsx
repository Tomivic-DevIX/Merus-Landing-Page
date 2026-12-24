"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Rises a little and fades in, once.
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: Math.min(delay, 0.12) }}>
      {children}
    </motion.div>
  );
}
