"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { Ink } from "@/components/site/drawn";
import { cn } from "@/lib/utils";

const COIN = ["M40 6C18 5 5 22 7 42C9 64 26 75 44 73C66 71 76 54 74 36C72 17 57 5 38 7", "M28 56C29 46 28 34 28 24C36 34 44 46 52 56C53 45 52 34 52 24", "M20 36C32 35 48 37 61 35", "M20 45C33 44 47 46 61 44"];
const WALLET = ["M8 22C32 17 66 18 92 21C96 40 96 58 93 76C66 80 34 80 10 77C5 58 5 39 8 22", "M12 20C30 8 56 4 80 6C83 10 84 15 84 19", "M94 41C84 39 73 40 68 45C65 51 68 58 76 59C82 60 88 59 94 58", "M77 50L78 50"];
const CAR = ["M6 58C5 48 9 42 20 40C28 24 40 18 58 18C76 18 86 26 95 39C108 41 114 47 113 58C108 60 104 60 101 60", "M84 60C70 61 52 61 40 60", "M21 60C15 60 10 60 6 58", "M30 50C22 50 18 56 21 63C24 70 36 70 39 62C41 55 37 50 29 50", "M92 50C84 50 80 56 83 63C86 70 98 70 101 62C103 55 99 50 91 50", "M34 39C42 28 50 25 60 25C62 30 62 35 61 40C52 40 43 40 34 39"];

const NAVY = "#041f3c";
const EMBER = "#f66001";
const GREEN = "#11733b";

type Spot = { x: number; y: number };
type Plan = { box: string; scale: number; coin: Spot; wallet: Spot; car: Spot; text: { at: Spot; title: string; body: string }[]; way: { d: string; head: string; color: string; note: string; at: Spot }[]; size: [number, number] };

const WORDS = [
  { title: "Money in", body: "Card or bank transfer" },
  { title: "Your wallet", body: "One balance for it all" },
  { title: "A trip or parcel", body: "Paid, with a receipt" },
];

const WIDE: Plan = {
  box: "0 0 1100 290",
  scale: 1.2,
  coin: { x: 70, y: 84 },
  wallet: { x: 488, y: 80 },
  car: { x: 900, y: 88 },
  size: [22, 17],
  text: [{ x: 118, y: 222 }, { x: 550, y: 222 }, { x: 970, y: 222 }].map((at, i) => ({ at, ...WORDS[i] })),
  way: [
    { d: "M184 132C246 88 300 170 362 134S436 116 468 130", head: "M452 116C458 121 464 126 470 131C463 134 457 139 452 145", color: GREEN, note: "+ top up", at: { x: 326, y: 98 } },
    { d: "M624 146C686 190 742 118 804 152S866 160 884 148", head: "M868 134C874 139 880 143 886 148C880 153 874 158 870 164", color: EMBER, note: "− fare", at: { x: 756, y: 200 } },
    { d: "M966 78C930 14 780 4 706 22S596 48 566 74", head: "M570 54C568 61 566 68 564 75C571 75 578 75 585 76", color: GREEN, note: "+ refund, if a trip is cancelled", at: { x: 790, y: 60 } },
  ],
};

const TALL: Plan = {
  box: "0 0 340 560",
  scale: 1,
  coin: { x: 80, y: 14 },
  wallet: { x: 68, y: 216 },
  car: { x: 62, y: 432 },
  size: [18, 14.5],
  text: [{ x: 192, y: 50 }, { x: 192, y: 258 }, { x: 192, y: 474 }].map((at, i) => ({ at, ...WORDS[i] })),
  way: [
    { d: "M118 100C98 126 142 150 122 176S114 196 118 206", head: "M105 194C110 198 114 203 118 208C121 202 125 197 131 193", color: GREEN, note: "+ top up", at: { x: 146, y: 156 } },
    { d: "M118 306C98 332 142 360 122 388S114 414 118 428", head: "M105 415C110 420 114 425 118 430C121 424 125 419 131 415", color: EMBER, note: "− fare", at: { x: 146, y: 372 } },
    { d: "M54 494C10 470 2 400 8 356S24 270 58 258", head: "M42 250C48 253 54 255 60 257C56 263 52 268 49 274", color: GREEN, note: "+ refund", at: { x: 24, y: 376 } },
  ],
};

function Flow({ plan, on, className }: { plan: Plan; on: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const icon = (paths: string[], at: Spot, delay: number, color: string) => (
    <g transform={`translate(${at.x} ${at.y}) scale(${plan.scale})`} stroke={color} strokeWidth={4 / plan.scale}>
      {paths.map((d, i) => (
        <Ink key={d} d={d} on={on} delay={delay + i * 0.14} time={0.4} />
      ))}
    </g>
  );
  const middle = plan === WIDE;
  return (
    <svg viewBox={plan.box} fill="none" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Money goes into your wallet, pays for a trip or parcel, and comes back as a refund if a trip is cancelled." className={cn("w-full overflow-visible", className)}>
      <g filter="url(#pencil)">
        {icon(COIN, plan.coin, 0, GREEN)}
        <Ink d={plan.way[0].d} on={on} delay={0.6} time={0.6} width={4} color={GREEN} />
        <Ink d={plan.way[0].head} on={on} delay={1.15} time={0.2} width={4} color={GREEN} />
        {icon(WALLET, plan.wallet, 1.2, NAVY)}
        <Ink d={plan.way[1].d} on={on} delay={1.85} time={0.6} width={4} color={EMBER} />
        <Ink d={plan.way[1].head} on={on} delay={2.4} time={0.2} width={4} color={EMBER} />
        {icon(CAR, plan.car, 2.5, NAVY)}
        <Ink d={plan.way[2].d} on={on} delay={3.4} time={0.9} width={4} color={GREEN} />
        <Ink d={plan.way[2].head} on={on} delay={4.25} time={0.2} width={4} color={GREEN} />
      </g>
      {plan.text.map((t, i) => (
        <motion.g key={t.title} initial={reduce ? false : { opacity: 0 }} animate={on || reduce ? { opacity: 1 } : undefined} transition={{ duration: 0.4, delay: [0.3, 1.5, 2.8][i] }} textAnchor={middle ? "middle" : "start"}>
          <text x={t.at.x} y={t.at.y} fill={NAVY} fontSize={plan.size[0]} fontWeight={600}>{t.title}</text>
          <text x={t.at.x} y={t.at.y + plan.size[0] + 4} fill="#4a5666" fontSize={plan.size[1]}>{t.body}</text>
        </motion.g>
      ))}
      {plan.way.map((w, i) => (
        <motion.text key={w.note} x={w.at.x} y={w.at.y} fill={w.color === EMBER ? "#b84600" : w.color} fontSize={plan.size[1]} fontWeight={600} textAnchor={middle ? "middle" : "start"} initial={reduce ? false : { opacity: 0 }} animate={on || reduce ? { opacity: 1 } : undefined} transition={{ duration: 0.3, delay: [1, 2.2, 3.9][i] }}>
          {w.note}
        </motion.text>
      ))}
    </svg>
  );
}

/** Where wallet money goes, drawn as one line: in, out, and back again. */
export function MoneyInk({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const on = useInView(box, { once: true, amount: 0.35 });
  return (
    <div ref={box} className={cn("rounded-3xl bg-soft p-6 md:p-10", className)}>
      <Flow plan={WIDE} on={on} className="hidden md:block" />
      <Flow plan={TALL} on={on} className="mx-auto max-w-[380px] md:hidden" />
    </div>
  );
}
