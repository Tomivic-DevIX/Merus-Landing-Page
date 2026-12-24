"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

// Each word lights up as it crosses the line.
export function Tagline({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.dataset.on = "1"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.on = "1";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <p ref={box} className={cn("mx-auto max-w-[680px] text-center text-ink", className)}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span data-word className="text-ink/30 transition-colors duration-500 ease-base data-[on]:text-ink">
            {w}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}
