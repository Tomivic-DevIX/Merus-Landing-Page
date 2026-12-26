import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const TONE = {
  day: {
    bg: "bg-[linear-gradient(160deg,#e3ebf5_0%,#d6e2f0_100%)]",
    band: "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_30%,rgba(255,255,255,0.7)_50%,rgba(255,255,255,0.15)_70%,transparent_100%)]",
  },
  night: {
    bg: "bg-[linear-gradient(160deg,#07305a_0%,#041f3c_100%)]",
    band: "bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.02)_30%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.02)_70%,transparent_100%)]",
  },
};

/**
 * Holds a map behind a soft blue shimmer. When the map is ready the shimmer
 * fades away while the map sharpens into place.
 */
export function MapReveal({ ready, tone = "day", className, children }: { ready: boolean; tone?: "day" | "night"; className?: string; children: ReactNode }) {
  const t = TONE[tone];
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute inset-0 transition-[opacity,filter,transform] duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity",
          ready ? "scale-100 opacity-100 blur-none" : "scale-[1.04] opacity-0 blur-[10px]",
        )}>
        {children}
      </div>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
          t.bg,
          ready ? "opacity-0" : "opacity-100",
        )}>
        {ready ? null : (
          <div className="absolute inset-0 overflow-hidden">
            <div className={cn("motion-loop absolute -inset-y-1/4 left-0 w-[45%] -skew-x-[18deg] [animation:merus-sheen_1.4s_cubic-bezier(0.45,0,0.55,1)_infinite]", t.band)} />
          </div>
        )}
      </div>
    </div>
  );
}
