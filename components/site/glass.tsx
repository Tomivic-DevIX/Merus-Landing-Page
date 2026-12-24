"use client";

import { useRef } from "react";

import { RIM, useBend } from "@/components/kokonutui/liquid-glass-button";
import { GLASS, type GlassTone } from "@/lib/glass";
import { cn } from "@/lib/utils";

/** Fills its parent (which must be relative, rounded and have the `group` class). */
export function GlassSurface({ tone = "light", radius = 24 }: { tone?: GlassTone; radius?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { filter, url } = useBend(ref, { radius, bezel: Math.min(18, radius), depth: 22 });
  const t = GLASS[tone];
  const backdropFilter = url ? `blur(3px) ${url} saturate(1.5)` : "blur(12px) saturate(1.6)";
  return (
    <>
      {filter}
      <span
        ref={ref}
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 -z-10 rounded-[inherit] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none", t.fill)}
        style={{ backdropFilter, WebkitBackdropFilter: backdropFilter }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        style={{ ...RIM, background: `linear-gradient(150deg, ${t.lit} 0%, transparent 38%, ${t.shade} 72%, ${t.lit} 100%)` }}
      />
      <span aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 rounded-[inherit] transition-colors duration-150 ease-out", t.hover)} />
    </>
  );
}
