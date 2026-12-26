"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

import { DIGITS, Drawn } from "./drawn";

/** A hand drawn step number, with a line that runs on to the next step. */
export function StepInk({ n, last }: { n: 1 | 2 | 3; last: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const on = useInView(box, { once: true, amount: 0.8 });
  const start = (n - 1) * 0.9;
  return (
    <div ref={box} className="relative h-16 text-ember">
      <Drawn paths={DIGITS[n]} on={on} delay={start} width={9} viewBox="0 0 66 114" className="h-16 w-10" />
      {last ? null : (
        <>
          {/* Wide screens: across to the next card. */}
          <Drawn
            paths={["M4 26C46 4 84 46 128 26S214 6 252 24", "M238 12C243 17 248 20 253 24C247 28 242 32 238 37"]}
            on={on}
            delay={start + 0.45}
            gap={0.5}
            width={3}
            stretch
            viewBox="0 0 258 46"
            className="absolute left-14 top-3 hidden h-10 w-[calc(100%-1.25rem)] text-navy/70 lg:block"
          />
        </>
      )}
    </div>
  );
}

/** Phones: a short arrow down to the next card. */
export function StepDown({ n }: { n: number }) {
  const box = useRef<HTMLDivElement>(null);
  const on = useInView(box, { once: true, amount: 0.8 });
  return (
    <div ref={box} className="absolute -bottom-[3.25rem] left-1/2 z-10 -translate-x-1/2 text-ember lg:hidden">
      <Drawn key={n} paths={["M14 3C6 16 22 26 14 42", "M5 34C9 37 12 40 14 44C17 40 20 37 24 35"]} on={on} width={3} viewBox="0 0 28 48" className="h-11 w-7" />
    </div>
  );
}
