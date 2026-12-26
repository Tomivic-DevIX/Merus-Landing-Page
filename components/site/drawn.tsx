"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const EASE = [0.45, 0, 0.25, 1] as const;

export const DIGITS = {
  1: ["M9 35C19 29 28 21 35 11C32 43 33 74 36 104", "M15 107C29 103 44 105 59 102"],
  2: ["M6 37C9 11 51 5 54 32C56 59 23 78 5 105C22 98 43 103 62 99"],
  3: ["M7 23C21 7 53 9 52 32C52 48 36 54 23 55C45 53 61 64 58 83C55 107 22 111 5 94"],
};

/** Roughens lines a little, so they look like a marker on paper. Put one on the page that uses `rough`. */
export function PencilFilter({ id = "pencil" }: { id?: string }) {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" />
      </filter>
    </svg>
  );
}

/** One stroke that draws itself. Goes inside an svg. */
export function Ink({ d, on, delay = 0, time = 0.55, width, color }: { d: string; on: boolean; delay?: number; time?: number; width?: number; color?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      strokeWidth={width}
      stroke={color}
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={on || reduce ? { pathLength: 1, opacity: 1 } : undefined}
      transition={{ pathLength: { duration: time, delay, ease: EASE }, opacity: { duration: 0.01, delay } }}
    />
  );
}

/** Strokes that draw themselves one after the other, like a pen on paper. */
export function Drawn({
  paths,
  on,
  delay = 0,
  gap = 0.32,
  time,
  width,
  className,
  viewBox,
  rough,
  stretch,
}: {
  paths: readonly string[];
  on: boolean;
  delay?: number;
  gap?: number;
  time?: number;
  width: number;
  className?: string;
  viewBox: string;
  rough?: boolean;
  stretch?: boolean;
}) {
  return (
    <svg aria-hidden viewBox={viewBox} preserveAspectRatio={stretch ? "none" : undefined} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className={cn("overflow-visible", className)}>
      <g filter={rough ? "url(#pencil)" : undefined}>
        {paths.map((d, i) => (
          <Ink key={d} d={d} on={on} delay={delay + i * gap} time={time} width={width} />
        ))}
      </g>
    </svg>
  );
}
