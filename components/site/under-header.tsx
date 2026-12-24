"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A full-bleed section that slides up under the marquee and header, so its background starts at
 * the very top of the screen. Children get `--lift`, the height to keep clear.
 */
export function UnderHeader({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const box = useRef<HTMLElement>(null);
  const [lift, setLift] = useState(112);
  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const mt = Number.parseFloat(getComputedStyle(el).marginTop) || 0;
      setLift(Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - mt)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return (
    <section ref={box} aria-label={label} className={cn(className)} style={{ marginTop: -lift, ["--lift" as string]: `${lift}px` }}>
      {children}
    </section>
  );
}
