"use client";

import Image from "next/image";
import { useId } from "react";

import { cn } from "@/lib/utils";
import { useAreas } from "./area-context";

// A slowly turning ring of the live areas.
export function CircularBadge({ className, size = 132, tone = "navy" }: { className?: string; size?: number; tone?: "navy" | "white" }) {
  const { areas, openArea } = useAreas();
  const id = useId().replace(/:/g, "");
  if (!areas.length) return null;
  const words = areas.flatMap((a) => [a.name, a.region !== a.name ? a.region : null]).filter(Boolean) as string[];
  const ring = `Live now · ${words.join(" · ")} · Rides · Parcels · `;
  const dark = tone === "navy";

  return (
    <button
      type="button"
      onClick={() => openArea()}
      aria-label={`Live service areas: ${areas.map((a) => a.name).join(", ")}`}
      className={cn("group relative flex-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember", className)}
      style={{ width: size, height: size }}>
      <span className={cn("absolute inset-0 rounded-full shadow-[0_16px_32px_rgba(4,31,60,0.24)]", dark ? "bg-navy" : "bg-white")} />
      <svg viewBox="0 0 120 120" className="motion-loop absolute inset-0 size-full [animation:spin_22s_linear_infinite]" aria-hidden>
        <defs>
          <path id={`ring-${id}`} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text className={cn("text-[8.6px] font-semibold tracking-[0.18em]", dark ? "fill-white" : "fill-navy")} style={{ fontFamily: "var(--font-manrope)" }}>
          <textPath href={`#ring-${id}`} textLength={276} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className={cn("absolute inset-[30%] flex items-center justify-center rounded-full transition-transform duration-500 ease-base group-hover:scale-110", dark ? "bg-navy-3" : "bg-ember-soft")}>
        <Image src="/img/3d/pin.png" alt="" width={36} height={36} className="motion-loop [animation:merus-bob_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate]" />
      </span>
      <span className="absolute right-[14%] top-[14%] size-3 rounded-full border-2 border-white bg-[#3ddc84]" aria-hidden />
    </button>
  );
}
