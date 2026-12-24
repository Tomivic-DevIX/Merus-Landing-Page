"use client";

import Image from "next/image";
import Link from "@/components/site/local-link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { GlassSurface } from "./glass";
import { glassClass } from "@/lib/glass";
import { cn } from "@/lib/utils";
import { WELCOME_DONE } from "./welcome-modal";

const KEY = "merus.cookies";
const WELCOME_SEEN = "merus.welcome.seen";

export type CookieChoice = "all" | "essential";

/** What the visitor chose, or null if they have not chosen yet. Read it before adding any measuring script. */
export function cookieChoice(): CookieChoice | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as { choice?: CookieChoice } | null;
    return v?.choice ?? null;
  } catch {
    return null;
  }
}

/** Asks once, after the welcome, and remembers the answer. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (cookieChoice()) return;
    let id = 0;
    const show = (ms: number) => {
      new window.Image().src = "/img/3d/cookie.png";
      window.clearTimeout(id);
      id = window.setTimeout(() => setOpen(true), ms);
    };
    // Wait for the welcome first, so two things never ask at once.
    if (window.localStorage.getItem(WELCOME_SEEN)) show(1400);
    const after = () => show(700);
    window.addEventListener(WELCOME_DONE, after);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(WELCOME_DONE, after);
    };
  }, []);

  const choose = (choice: CookieChoice) => {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="region"
          aria-label="Cookies"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[45] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:w-[380px]">
          <div className="rounded-[24px] bg-white p-4 shadow-[0_0_0_1px_rgba(4,31,60,0.06),0_24px_48px_-12px_rgba(4,31,60,0.3)] md:p-5">
            <div className="flex items-start gap-3.5">
              <span className="flex size-12 flex-none items-center justify-center rounded-2xl bg-[#fff6e0]">
                <Image src="/img/3d/cookie.png" alt="" width={34} height={34} unoptimized loading="eager" className="size-[34px] object-contain" />
              </span>
              <div className="min-w-0">
                <p className="title-2 text-ink">Cookies, kept simple</p>
                <p className="caption-2 mt-1 text-slate">
                  We use essential cookies to keep the site working and remember your language. With your OK, we can also count visits to make it better. No ads.{" "}
                  <Link href="/privacy" className="rounded text-navy underline underline-offset-2 hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                    Privacy
                  </Link>
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => choose("essential")} className={cn(glassClass("light", "sm"), "flex-1")}>
                <GlassSurface tone="light" radius={20} bend={false} />
                Essential only
              </button>
              <button type="button" onClick={() => choose("all")} className={cn(glassClass("ember", "sm"), "flex-1")}>
                <GlassSurface tone="ember" radius={20} bend={false} />
                Accept all
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
