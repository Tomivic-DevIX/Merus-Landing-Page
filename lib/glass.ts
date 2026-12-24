import { cn } from "@/lib/utils";

/**
 * The glass of the Liquid Glass Button, for any button. It bends what sits
 * behind it at the edge (in Chromium) and frosts it elsewhere.
 * ember: the main action. navy: a strong second action on light ground.
 * light: clear glass on light ground. smoke: clear glass on dark ground.
 */
export type GlassTone = "ember" | "navy" | "light" | "smoke";

export const GLASS: Record<GlassTone, { fill: string; text: string; lit: string; shade: string; hover: string }> = {
  ember: {
    fill: "bg-ember/90 shadow-[0_0_0_0.5px_rgb(0_0_0/0.08),0_10px_24px_-8px_rgb(246_96_1/0.6),inset_0_-10px_14px_-10px_rgb(0_0_0/0.22),inset_0_0_10px_rgb(255_255_255/0.12)]",
    text: "text-white",
    lit: "rgb(255 255 255 / 0.85)",
    shade: "rgb(0 0 0 / 0.14)",
    hover: "group-hover:bg-white/[0.08] group-active:bg-black/[0.08]",
  },
  navy: {
    fill: "bg-navy/90 shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_10px_24px_-8px_rgb(4_31_60/0.5),inset_0_-10px_14px_-10px_rgb(255_255_255/0.14),inset_0_0_10px_rgb(255_255_255/0.06)]",
    text: "text-white",
    lit: "rgb(255 255 255 / 0.55)",
    shade: "rgb(255 255 255 / 0.08)",
    hover: "group-hover:bg-white/[0.07] group-active:bg-white/[0.12]",
  },
  light: {
    fill: "bg-white/65 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.06),0_10px_28px_-6px_rgb(0_0_0/0.18),inset_0_-10px_14px_-10px_rgb(0_0_0/0.14),inset_0_0_10px_rgb(0_0_0/0.06)]",
    text: "text-navy",
    lit: "rgb(255 255 255 / 1)",
    shade: "rgb(0 0 0 / 0.16)",
    hover: "group-hover:bg-black/[0.04] group-active:bg-black/[0.08]",
  },
  smoke: {
    fill: "bg-white/[0.08] shadow-[0_0_0_0.5px_rgb(255_255_255/0.18),0_10px_28px_-8px_rgb(0_0_0/0.45),inset_0_-10px_14px_-10px_rgb(255_255_255/0.16),inset_0_0_10px_rgb(255_255_255/0.06)]",
    text: "text-white",
    lit: "rgb(255 255 255 / 0.6)",
    shade: "rgb(255 255 255 / 0.06)",
    hover: "group-hover:bg-white/[0.08] group-active:bg-white/[0.14]",
  },
};

/** Classes for the element that holds a GlassSurface. */
export function glassClass(tone: GlassTone, size: "md" | "sm" = "md") {
  return cn(
    "group relative isolate inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2",
    size === "md" ? "button-md h-12 px-5" : "button-sm h-10 px-4",
    GLASS[tone].text,
  );
}

