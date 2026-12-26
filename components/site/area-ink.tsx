"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { Ink } from "@/components/site/drawn";
import { AREA_FRAMES, type Point } from "@/lib/area-frames";

/** A loop around the corners the way a hand draws it: soft corners, and sides that bow a little. */
function loop(corners: Point[], sway: number, out: number): string {
  const cx = corners.reduce((s, p) => s + p[0], 0) / corners.length;
  const cy = corners.reduce((s, p) => s + p[1], 0) / corners.length;
  const pts = corners.map(([x, y]): Point => [x + Math.sign(x - cx) * out, y + Math.sign(y - cy) * out]);
  const at = (a: Point, b: Point, f: number): Point => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const first = at(pts[0], pts[1], 0.12);
  let d = `M${first[0]} ${first[1] + sway}`;
  pts.forEach((p, i) => {
    const next = pts[(i + 1) % pts.length];
    const after = pts[(i + 2) % pts.length];
    const mid = at(p, next, 0.5);
    const bow = (i % 2 ? -1 : 1) * sway;
    const flat = p[1] === next[1];
    const m: Point = flat ? [mid[0], mid[1] + bow] : [mid[0] + bow, mid[1]];
    const end = at(p, next, 0.93);
    const turn = at(next, after, 0.08);
    d += ` Q${m[0]} ${m[1]} ${end[0]} ${end[1]} Q${next[0]} ${next[1]} ${turn[0]} ${turn[1]}`;
  });
  // Runs past the start, as a pen does.
  const past = at(pts[0], pts[1], 0.24);
  return `${d} L${past[0]} ${past[1] - sway}`;
}

/** A clean map with the live service area circled by hand. */
export function AreaInk({ code, name, order }: { code: string; name: string; order: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const on = useInView(box, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const { src, corners } = AREA_FRAMES[code];
  const start = order * 0.3 + 0.2;
  const outline = loop(corners, 7, 0);
  return (
    <span ref={box} className="relative block aspect-[2/1] overflow-hidden bg-[#e8ebef]">
      <Image src={src} alt={`Map of the ${name} service area`} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
      <svg aria-hidden viewBox="0 0 1200 600" fill="none" strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 size-full">
        <motion.path d={outline} fill="#f66001" initial={reduce ? false : { opacity: 0 }} animate={on || reduce ? { opacity: 0.1 } : undefined} transition={{ duration: 0.6, delay: start + 1.3 }} />
        <g filter="url(#pencil)" stroke="#f66001">
          <Ink d={outline} on={on} delay={start} time={1.5} width={9} />
          <Ink d={loop(corners, -9, 9)} on={on} delay={start + 1.1} time={1.2} width={3.5} />
        </g>
      </svg>
      <span className="absolute bottom-1.5 right-2 rounded bg-white/80 px-1.5 text-[11px] leading-4 text-slate">© Mapbox © OpenStreetMap</span>
    </span>
  );
}
