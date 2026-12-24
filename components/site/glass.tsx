"use client";

import { useRef, useSyncExternalStore } from "react";

import { RIM, useBend } from "@/components/kokonutui/liquid-glass-button";
import { GLASS, type GlassTone } from "@/lib/glass";
import { isLowEnd } from "@/lib/loop";
import { cn } from "@/lib/utils";

const never = () => () => {};
const onServer = () => true;

/**
 * Fills its parent (which must be relative, rounded and have the `group` class).
 * Set `bend` to false where the glass sits over something that moves all the
 * time, like the sticky header: it stays frosted glass, without the bending.
 */
export function GlassSurface({ tone = "light", radius = 24, bend = true }: { tone?: GlassTone; radius?: number; bend?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const low = useSyncExternalStore(never, isLowEnd, onServer);
  const { filter, url } = useBend(ref, { radius, bezel: Math.min(18, radius), depth: 22, enabled: bend && !low });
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
