import Image from "next/image";
import Link from "@/components/site/local-link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import { GlassSurface } from "./glass";
import { glassClass, type GlassTone } from "@/lib/glass";

// Every button is a pane of liquid glass, in the tone that suits its ground.
const tone = {
  primary: "ember",
  navy: "navy",
  light: "light",
  ghost: "smoke",
} as const satisfies Record<string, GlassTone>;

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof tone;
  size?: "md" | "sm";
  icon?: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href">) {
  const external = href.startsWith("http");
  const cls = cn(glassClass(tone[variant], size), className);
  const inner = (
    <>
      <GlassSurface tone={tone[variant]} radius={size === "md" ? 24 : 20} />
      {icon}
      {children}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.37 12.62c-.03-2.86 2.34-4.24 2.44-4.3-1.33-1.95-3.4-2.21-4.13-2.24-1.76-.18-3.43 1.03-4.32 1.03-.9 0-2.27-1.01-3.73-.98-1.92.03-3.69 1.12-4.68 2.83-2 3.46-.51 8.58 1.43 11.39.95 1.37 2.08 2.91 3.56 2.86 1.43-.06 1.97-.92 3.7-.92 1.72 0 2.21.92 3.73.89 1.54-.03 2.51-1.39 3.45-2.77 1.09-1.59 1.54-3.13 1.56-3.21-.03-.02-3-1.15-3.04-4.58zM13.53 4.21c.79-.96 1.32-2.28 1.17-3.6-1.13.05-2.5.75-3.32 1.71-.73.84-1.37 2.19-1.2 3.49 1.27.1 2.56-.64 3.35-1.6z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      <path d="M3.61 1.81 13.79 12 3.61 22.19a1.99 1.99 0 0 1-.61-1.45V3.26c0-.57.23-1.08.61-1.45z" fill="#2196F3" />
      <path d="m17.1 8.69-3.31 3.31-10.18-10.19c.06-.06.13-.11.2-.16.63-.41 1.42-.43 2.07-.05z" fill="#4CAF50" />
      <path d="M21 12c0 .73-.38 1.38-1.01 1.74l-2.89 1.57-3.31-3.31 3.31-3.31 2.89 1.57c.63.36 1.01 1.01 1.01 1.74z" fill="#FFC107" />
      <path d="M17.1 15.31 5.88 21.4c-.65.38-1.44.36-2.07-.05a1.53 1.53 0 0 1-.2-.16L13.79 12z" fill="#F44336" />
    </svg>
  );
}

export function StoreBadge({ store, dark = true, className }: { store: "ios" | "android"; dark?: boolean; className?: string }) {
  const ios = store === "ios";
  return (
    <a
      href={ios ? APP_STORE_URL : PLAY_STORE_URL}
      aria-label={ios ? "Download on the App Store" : "Get it on Google Play"}
      className={cn(
        "inline-flex items-center gap-3 rounded-xl py-2 pl-3 pr-4 transition duration-300 ease-base active:scale-[0.98]",
        dark ? "bg-black text-white hover:bg-[#272727]" : "border border-line bg-white text-black hover:bg-soft",
        ring,
        className,
      )}>
      {ios ? <AppleMark /> : <PlayMark />}
      <span className="flex flex-col text-left">
        <span className={cn("caption-4", dark ? "text-[#c9ced6]" : "text-slate")}>{ios ? "Download on the" : "Get it on"}</span>
        <span className="title-2 -mt-0.5 font-semibold leading-5">{ios ? "App Store" : "Google Play"}</span>
      </span>
    </a>
  );
}

export function Stores({ className, dark = true }: { className?: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <StoreBadge store="ios" dark={dark} />
      <StoreBadge store="android" dark={dark} />
    </div>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <p className={cn("body-4 mb-4", dark ? "text-[#ffb27d]" : "text-ember-deep")}>{children}</p>;
}

export function Section({
  children,
  className,
  inner,
  id,
  ...rest
}: { children: ReactNode; className?: string; inner?: string; id?: string } & ComponentProps<"section">) {
  return (
    <section id={id} className={cn("px-4 py-16 md:px-10 md:py-24", className)} {...rest}>
      <div className={cn("mx-auto max-w-[1200px]", inner)}>{children}</div>
    </section>
  );
}

// A phone rising from the bottom edge.
/** A real app screen in a phone. `full` shows the whole device; otherwise it rises from the bottom edge. */
export function Phone({ src, alt, width = 264, className, priority, ratio = 1774 / 964, full }: { src: string; alt: string; width?: number; className?: string; priority?: boolean; ratio?: number; full?: boolean }) {
  const screen = width - 16;
  const height = Math.round(screen * ratio);
  if (full) {
    return (
      <div
        className={cn("relative rounded-[40px] bg-[#0b0f14] p-2 shadow-[0_24px_48px_rgba(4,31,60,0.18)] ring-1 ring-black/5", className)}
        style={{ width, height: height + 16 }}>
        <Image src={src} alt={alt} width={screen} height={height} priority={priority} className="block size-full rounded-[32px] object-cover object-top" sizes={`${screen}px`} />
        <span aria-hidden className="absolute left-1/2 top-[14px] size-2.5 -translate-x-1/2 rounded-full bg-[#0b0f14]" />
      </div>
    );
  }
  return (
    <div
      className={cn("overflow-hidden rounded-t-[48px] bg-[#0b0f14] px-2 pt-2 shadow-[0_24px_48px_rgba(4,31,60,0.18)]", className)}
      style={{ width, height: height + 8 }}>
      <Image src={src} alt={alt} width={screen} height={height} priority={priority} className="block rounded-t-[40px] object-cover object-top" sizes={`${screen}px`} />
    </div>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="rounded-lg bg-ember-soft px-2 py-0.5 font-mono text-sm text-[#9e3d00]">[{children}]</span>;
}
