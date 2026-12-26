"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue, type PanInfo } from "motion/react";

import { cn } from "@/lib/utils";

export type WheelItem = { id: string; label: string; icon: string };

const RADIUS = 330;
const STEP = 20;
const EASE = [0.32, 0.72, 0, 1] as const;

const mod = (n: number, m: number) => ((n % m) + m) % m;

function Pill({ item, slot, slots, at, onPick }: { item: WheelItem; slot: number; slots: number; at: MotionValue<number>; onPick: (by: number) => void }) {
  // How many steps this pill is from the front, the short way round.
  const off = (p: number) => mod(slot - p + slots / 2, slots) - slots / 2;
  const transform = useTransform(at, (p) => {
    const deg = off(p) * STEP;
    const a = (deg * Math.PI) / 180;
    return `translate(-50%, -50%) translate3d(${(Math.sin(a) * RADIUS).toFixed(2)}px, 0, ${((Math.cos(a) - 1) * RADIUS).toFixed(2)}px) rotateY(${deg.toFixed(2)}deg)`;
  });
  const opacity = useTransform(at, (p) => Math.max(0, Math.cos((off(p) * STEP * Math.PI) / 180)));
  const visibility = useTransform(at, (p) => (Math.abs(off(p)) < 4.4 ? "visible" : "hidden"));
  const lit = useTransform(at, (p) => Math.max(0, 1 - Math.abs(off(p)) * 1.5));
  return (
    <motion.button
      type="button"
      tabIndex={-1}
      onClick={() => onPick(Math.round(off(at.get())))}
      style={{ transform, opacity, visibility }}
      className="button-sm absolute left-1/2 top-1/2 flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white pl-2.5 pr-4 text-ink shadow-[0_0_0_1px_rgba(4,31,60,0.08),0_6px_16px_rgba(4,31,60,0.1)]">
      <motion.span style={{ opacity: lit }} className="absolute inset-0 rounded-full bg-ember" />
      <span className="relative flex size-7 items-center justify-center rounded-full bg-white">
        <Image src={item.icon} alt="" width={40} height={40} draggable={false} className="size-5 object-contain" />
      </span>
      <span className="relative grid">
        <span className="col-start-1 row-start-1">{item.label}</span>
        <motion.span style={{ opacity: lit }} className="col-start-1 row-start-1 text-white">
          {item.label}
        </motion.span>
      </span>
    </motion.button>
  );
}

/**
 * A 3D marquee: pills on a turning drum, with the current one at the front.
 * `turn` counts steps and never wraps, so the drum always rolls onward.
 */
export function ShapeWheel({ items, turn, onTurn, label, className }: { items: WheelItem[]; turn: number; onTurn: (turn: number) => void; label: string; className?: string }) {
  const reduce = useReducedMotion();
  const at = useMotionValue(turn);
  const from = useRef(0);
  const dragged = useRef(false);
  const slots = 360 / STEP;

  const settle = (to: number) => animate(at, to, { duration: reduce ? 0 : 0.34, ease: EASE });

  useEffect(() => {
    const run = animate(at, turn, { duration: reduce ? 0 : 0.34, ease: EASE });
    return () => run.stop();
  }, [at, turn, reduce]);

  const onKey = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    onTurn(turn + by);
  };
  const now = mod(turn, items.length);

  return (
    <motion.div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={items.length}
      aria-valuenow={now + 1}
      aria-valuetext={items[now].label}
      onKeyDown={onKey}
      onPanStart={() => {
        at.stop();
        from.current = at.get();
        dragged.current = true;
      }}
      onPan={(_, info: PanInfo) => at.set(from.current - info.offset.x / 110)}
      onPanEnd={() => {
        const to = Math.round(at.get());
        if (to === turn) settle(to);
        else onTurn(to);
        // The click that ends a drag is not a pick.
        window.setTimeout(() => (dragged.current = false), 0);
      }}
      className={cn(
        "relative h-20 w-full max-w-[600px] cursor-grab touch-pan-y select-none overflow-hidden rounded-2xl [perspective:900px] active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]",
        className,
      )}>
      <div aria-hidden className="absolute inset-0 [transform-style:preserve-3d]">
        {Array.from({ length: slots }, (_, slot) => (
          <Pill key={slot} item={items[slot % items.length]} slot={slot} slots={slots} at={at} onPick={(by) => !dragged.current && by && onTurn(turn + by)} />
        ))}
      </div>
    </motion.div>
  );
}
