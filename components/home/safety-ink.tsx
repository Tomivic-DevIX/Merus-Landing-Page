"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

import { Ink } from "@/components/site/drawn";

const ORANGE = "#ff8a3d";

type Line = { d: string; hot?: boolean };

const ART: Record<"shield" | "contacts" | "sos", Line[]> = {
  shield: [
    { d: "M61 9C49 20 32 25 15 24C13 62 25 95 61 112C97 95 108 60 106 24C89 25 73 20 60 8" },
    { d: "M60 21C50 29 38 33 26 34C27 61 36 84 60 98" },
    { d: "M39 60C46 66 51 72 55 79C63 64 73 52 86 43", hot: true },
  ],
  contacts: [
    { d: "M40 20C26 18 20 30 23 41C27 54 45 55 51 43C56 31 50 21 38 20" },
    { d: "M8 97C7 74 20 62 37 62C54 62 66 73 66 96C46 100 27 100 9 97" },
    { d: "M84 33C74 32 69 40 71 48C74 58 88 58 92 49C95 41 91 34 83 33" },
    { d: "M76 69C95 63 111 73 112 95C103 97 92 98 81 97" },
    { d: "M56 18C67 6 84 7 95 19", hot: true },
    { d: "M95 8C96 12 96 16 95 20C91 20 87 20 83 19", hot: true },
  ],
  sos: [
    { d: "M59 23C35 23 22 41 24 62C26 85 42 98 63 96C86 94 99 78 97 57C95 36 80 22 57 24" },
    { d: "M46 50C41 46 34 49 36 54C38 59 47 58 47 65C46 71 38 71 34 67", hot: true },
    { d: "M60 48C53 48 51 55 52 60C53 68 57 71 61 70C67 69 69 63 68 57C67 51 64 48 59 48", hot: true },
    { d: "M86 50C81 46 74 49 76 54C78 59 87 58 87 65C86 71 78 71 74 67", hot: true },
    { d: "M60 11L60 4" },
    { d: "M96 24L102 18" },
    { d: "M110 60L117 60" },
    { d: "M24 24L18 18" },
    { d: "M11 60L4 60" },
  ],
};

/** The three safety promises, sketched on the dark ground as they come into view. */
export function SafetyInk({ art, order }: { art: keyof typeof ART; order: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const on = useInView(box, { once: true, amount: 0.7 });
  return (
    <span ref={box} className="block flex-none">
      <svg aria-hidden viewBox="0 0 121 118" fill="none" stroke="#eef3f9" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" className="size-24 overflow-visible md:size-28">
        <g filter="url(#pencil)">
          {ART[art].map((line, i) => (
            <Ink key={line.d} d={line.d} on={on} delay={order * 0.35 + i * 0.2} time={0.45} color={line.hot ? ORANGE : undefined} />
          ))}
        </g>
      </svg>
    </span>
  );
}
