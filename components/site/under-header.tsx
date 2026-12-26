"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// The last measured height, so the next page starts in the right place.
let known = 112;

/**
 * A full-bleed section that slides up under the marquee and header, so its background starts at
 * the very top of the screen. Children get `--lift`, the height to keep clear.
 */
export function UnderHeader({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const box = useRef<HTMLElement>(null);
  const [lift, setLift] = useState(known);
  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const mt = Number.parseFloat(getComputedStyle(el).marginTop) || 0;
      known = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - mt));
      setLift(known);
    };
    measure();
    // A phone's browser bar changes the height as you scroll. Only a new width can move the header.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measure();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return (
    <section ref={box} aria-label={label} className={cn(className)} style={{ marginTop: -lift, ["--lift" as string]: `${lift}px` }}>
      {children}
    </section>
  );
}
