"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ParticleMorph, type ParticleShape } from "@/components/motion/particle-morph";
import { SHAPE_PATHS } from "@/lib/shapes";
import { cn } from "@/lib/utils";
import { ShapeWheel } from "./shape-wheel";

const icon = (label: string, path: string): ParticleShape => ({ label, path, viewBox: 256 });

export const PARTICLE_SHAPES: { id: string; label: string; shape: ParticleShape; line: string; icon: string }[] = [
  { id: "merus", label: "MERUS", shape: "MERUS", line: "One app for rides, parcels and payments.", icon: "/img/brand/logo.png" },
  { id: "ride", label: "Ride", shape: icon("Car", SHAPE_PATHS.car), line: "Car rides to your door, priced before you book.", icon: "/img/3d/car.png" },
  { id: "bike", label: "Bike", shape: icon("Motorbike", SHAPE_PATHS.motorcycle), line: "Parcels across town on two wheels.", icon: "/img/3d/motorcycle.png" },
  { id: "parcel", label: "Parcel", shape: icon("Parcel", SHAPE_PATHS.package), line: "Up to 80 kg, handed over with a code.", icon: "/img/3d/box.png" },
  { id: "wallet", label: "Wallet", shape: icon("Wallet", SHAPE_PATHS.wallet), line: "Top up once, pay without cash.", icon: "/img/3d/wallet.png" },
  { id: "live", label: "Live", shape: icon("Map pin", SHAPE_PATHS["map-pin-area"]), line: "Every trip on a live map, street by street.", icon: "/img/3d/pin.png" },
];

export type ParticleLook = "ink" | "ember" | "fine";

const LOOKS: Record<ParticleLook, { box: string; dots: string; gap: number; dot?: number; line: string }> = {
  ink: { box: "bg-white", dots: "text-navy", gap: 5, line: "text-slate" },
  ember: { box: "bg-navy", dots: "text-ember", gap: 6, dot: 5, line: "text-mist" },
  fine: { box: "bg-soft", dots: "text-ink", gap: 3.5, dot: 2.5, line: "text-slate" },
};

const HOLD_MS = 850;

// Dots that keep turning into the next MERUS shape.
export function ParticleShowcase({ look = "ink", className, compact }: { look?: ParticleLook; className?: string; compact?: boolean }) {
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const L = LOOKS[look];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reduce) return;
    const id = window.setTimeout(() => setTurn((n) => n + 1), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [visible, paused, reduce, turn]);

  const count = PARTICLE_SHAPES.length;
  const cur = PARTICLE_SHAPES[((turn % count) + count) % count];

  return (
    <div
      ref={box}
      className={cn("flex flex-col items-center gap-6 rounded-3xl p-6 md:p-10", L.box, className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}>
      <ParticleMorph shape={cur.shape} duration={0.26} gap={L.gap} dotSize={L.dot} className={cn("w-full font-sans font-bold", compact ? "h-40" : "h-56 md:h-72", L.dots)} />
      <div className="h-6 overflow-hidden text-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={cur.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn("body-5", L.line)}>
            {cur.line}
          </motion.p>
        </AnimatePresence>
      </div>
      <ShapeWheel items={PARTICLE_SHAPES} turn={turn} onTurn={setTurn} label="Shape" />
    </div>
  );
}
