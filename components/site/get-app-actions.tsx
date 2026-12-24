"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpRight, Globe } from "@phosphor-icons/react";

import { WEB_APP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { StoreBadge } from "./ui";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";

type Os = "ios" | "android" | "other";
const detect = (): Os => {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
};
const noop = () => () => {};

/** Open on the web now, or get the app from the right store, with the visitor's own store first. */
export function GetAppActions({ className }: { className?: string }) {
  const os = useSyncExternalStore(noop, detect, () => "other" as Os);
  const stores: ("ios" | "android")[] = os === "android" ? ["android", "ios"] : ["ios", "android"];
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <a
        href={WEB_APP_URL}
        className={cn(glassClass("ember"), "w-fit pr-4 focus-visible:ring-offset-navy")}>
<GlassSurface tone="ember" />
        <Globe size={20} aria-hidden />
        Open MERUS on the web
        <ArrowUpRight size={16} weight="bold" className="transition-transform duration-200 ease-out group-hover:rotate-45" aria-hidden />
      </a>
      <p className="caption-3 -mt-2 text-haze">Works in your browser right away, no download needed.</p>
      <div className="flex flex-wrap items-end gap-3">
        {stores.map((s) => (
          <div key={s} className="flex flex-col gap-1.5">
            <span className={cn("caption-4 h-4", os === s ? "text-[#ffb27d]" : "text-transparent")}>{os === s ? "For your phone" : "."}</span>
            <StoreBadge store={s} />
          </div>
        ))}
      </div>
    </div>
  );
}
