"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const EASE = [0.45, 0, 0.25, 1] as const;

const ZERO = "M44 13C20 10 8 38 10 66C12 95 28 109 46 104C67 98 74 69 70 43C67 23 55 11 36 17";
const DIGITS = {
  1: [ZERO, "M91 35C101 29 110 21 117 11C114 43 115 74 118 104", "M97 107C111 103 126 105 141 102"],
  2: [ZERO, "M88 37C91 11 133 5 136 32C138 59 105 78 87 105C104 98 125 103 144 99"],
  3: [ZERO, "M89 23C103 7 135 9 134 32C134 48 118 54 105 55C127 53 143 64 140 83C137 107 104 111 87 94"],
};

const SKETCH = {
  // A pin with a flag: where every trip starts.
  1: ["M30 112C70 108 130 110 196 107", "M84 108C83 76 85 46 83 14", "M84 17C104 8 122 28 148 16C143 28 142 38 147 50C122 60 104 42 85 52", "M70 109C74 100 94 99 99 108", "M160 107C160 100 170 98 174 106"],
  // A road that bends from one pin to the other.
  2: ["M36 106C80 108 60 66 104 66S150 34 176 30", "M36 104C24 88 20 74 33 70C48 67 52 84 36 104Z", "M178 28C165 14 163 1 177 -2C192 -3 195 12 178 28Z", "M66 94L72 88", "M92 70L102 68", "M126 58L134 52"],
  // A clock with its hands just past the hour.
  3: ["M114 12C76 8 56 40 62 70C68 104 104 116 134 102C166 86 168 42 146 24C136 15 124 11 108 14", "M113 60C113 48 112 38 114 28", "M113 60C122 65 130 69 139 71", "M113 20L113 23", "M156 60L153 60", "M112 102L112 99", "M70 60L74 60"],
};

type Part = 1 | 2 | 3;

/** Strokes that draw themselves one after the other, like a pen on paper. */
function Drawn({ paths, on, delay = 0, width, className, viewBox, rough, stretch }: { paths: readonly string[]; on: boolean; delay?: number; width: number; className?: string; viewBox: string; rough?: boolean; stretch?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden viewBox={viewBox} preserveAspectRatio={stretch ? "none" : undefined} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className={cn("overflow-visible", className)}>
      <g filter={rough ? "url(#pencil)" : undefined}>
        {paths.map((d, i) => {
          const wait = delay + i * 0.32;
          return (
            <motion.path
              key={d}
              d={d}
              strokeWidth={width}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={on || reduce ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ pathLength: { duration: 0.55, delay: wait, ease: EASE }, opacity: { duration: 0.01, delay: wait } }}
            />
          );
        })}
      </g>
    </svg>
  );
}

const PARTS: { n: Part; title: string; body: string; tone: string; ink: string }[] = [
  { n: 1, title: "Base fare", body: "A fixed amount that starts every trip.", tone: "bg-[#ffe3cf]", ink: "text-ember-deep" },
  { n: 2, title: "Distance", body: "A rate for each kilometre on the route.", tone: "bg-[#dfeaf6]", ink: "text-navy" },
  { n: 3, title: "Time", body: "A rate for each minute the trip takes.", tone: "bg-[#dcf1e4]", ink: "text-[#11733b]" },
];

function PartCard({ part, i }: { part: (typeof PARTS)[number]; i: number }) {
  const box = useRef<HTMLLIElement>(null);
  const on = useInView(box, { once: true, amount: 0.4 });
  const start = i * 0.25;
  return (
    <li ref={box} className="relative">
      <div className={cn("flex h-full min-h-[380px] flex-col justify-between rounded-3xl p-7 md:p-8", part.tone, part.ink)}>
        <Drawn paths={DIGITS[part.n]} on={on} delay={start} width={8.5} rough viewBox="0 0 150 116" className="h-28 w-36" />
        <Drawn paths={SKETCH[part.n]} on={on} delay={start + 0.7} width={3.6} rough viewBox="10 -6 196 126" className="my-6 h-32 w-full opacity-90" />
        <div>
          <p className="heading-5 text-ink">{part.title}</p>
          <p className="body-3 mt-2 text-[#3f4f61]">{part.body}</p>
        </div>
      </div>
      {i > 0 ? (
        <span aria-hidden className="absolute -top-2.5 left-1/2 z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ember shadow-[0_4px_14px_rgba(4,31,60,0.14)] md:-left-2.5 md:top-1/2">
          <Drawn paths={["M12 3C11 9 13 15 12 21", "M3 12C9 13 15 11 21 12"]} on={on} delay={start} width={2.8} viewBox="0 0 24 24" className="size-5" />
        </span>
      ) : null}
    </li>
  );
}

/** The three parts of a fare, numbered and sketched by hand, then added up. */
export function FareParts() {
  const foot = useRef<HTMLDivElement>(null);
  const on = useInView(foot, { once: true, amount: 0.8 });
  return (
    <div className="mt-12">
      {/* Roughens the lines a little, so they look like a marker on paper. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" />
        </filter>
      </svg>
      <ol className="grid gap-5 md:grid-cols-3">
        {PARTS.map((part, i) => (
          <PartCard key={part.n} part={part} i={i} />
        ))}
      </ol>
      <div ref={foot} className="mt-10 flex items-center justify-center gap-5 text-ember">
        <Drawn paths={["M3 9C10 8 17 10 25 8", "M3 18C10 17 18 19 25 17"]} on={on} width={3} viewBox="0 0 28 26" className="size-8 flex-none" />
        <p className="heading-5 relative text-ink md:heading-4">
          One price, shown before you book
          <Drawn paths={["M2 8C60 2 130 12 198 5", "M40 14C90 9 140 15 176 11"]} on={on} delay={0.5} width={2} stretch viewBox="0 0 200 18" className="absolute -bottom-4 left-0 h-4 w-full text-ember" />
        </p>
      </div>
    </div>
  );
}
