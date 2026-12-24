"use client";

import Image from "next/image";
import Link from "@/components/site/local-link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { CenterMorphModal, CenterMorphModalContent } from "@/components/motion/center-morph-modal";
import { joinNames } from "@/lib/area-types";
import { useAreas } from "./area-context";

const SEEN = "merus.welcome.seen";
/** Sent when the welcome closes, so the cookie notice can wait its turn. */
export const WELCOME_DONE = "merus:welcome-done";

const OPTIONS = [
  { href: "/ride", icon: "/img/3d/car.png", title: "Get a ride", note: "A car to your door", tone: "bg-[#fff1e8]" },
  { href: "/send", icon: "/img/3d/box.png", title: "Send a parcel", note: "By bike or by car", tone: "bg-[#fff6e0]" },
  { href: "/business", icon: "/img/3d/shop.png", title: "For my business", note: "Deliveries for your shop", tone: "bg-[#e8eef6]" },
  { href: "/drive", icon: "/img/3d/wheel.png", title: "Drive and earn", note: "With your car or bike", tone: "bg-[#e3f5ea]" },
];

export function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { areas } = useAreas();

  useEffect(() => {
    if (window.localStorage.getItem(SEEN)) return;
    // Fetch the pictures while we wait, so the card opens complete.
    for (const src of ["/img/brand/logo.png", ...OPTIONS.map((o) => o.icon)]) new window.Image().src = src;
    const id = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  const change = (v: boolean) => {
    setOpen(v);
    if (!v) {
      window.localStorage.setItem(SEEN, "1");
      window.dispatchEvent(new Event(WELCOME_DONE));
    }
  };

  return (
    <CenterMorphModal open={open} onOpenChange={change}>
      <CenterMorphModalContent ariaLabel="Welcome to MERUS" ariaDescribedBy="welcome-note" className="max-w-[460px] rounded-[28px] border-0 bg-white">
        <div className="p-5 md:p-7">
          <Image src="/img/brand/logo.png" alt="" width={48} height={28} unoptimized loading="eager" className="h-7 w-12 object-contain" />
          <h2 className="heading-5 mt-5 text-ink md:heading-4">Welcome to MERUS</h2>
          <p id="welcome-note" className="body-5 mt-1.5 text-slate">What would you like to do today?</p>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {OPTIONS.map((o, i) => (
              <motion.div
                key={o.href}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: 0.12 + i * 0.04 }}>
                <Link
                  href={o.href}
                  onClick={() => change(false)}
                  className="group flex h-full flex-col rounded-[20px] border border-line p-3.5 text-ink transition-[border-color,background-color,transform] duration-200 ease-out hover:border-ember/60 hover:bg-[#fffaf6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  <span className={`flex size-12 items-center justify-center rounded-2xl ${o.tone}`}>
                    <Image src={o.icon} alt="" width={36} height={36} unoptimized loading="eager" className="size-9 object-contain transition-transform duration-200 ease-out group-hover:-translate-y-0.5" />
                  </span>
                  <span className="title-3 mt-3 block">{o.title}</span>
                  <span className="caption-2 mt-0.5 block text-slate">{o.note}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
            {areas.length ? (
              <span className="caption-3 flex min-w-0 items-center gap-2 text-slate">
                <span className="size-2 flex-none rounded-full bg-go" />
                <span className="truncate">Live in {joinNames(areas)}</span>
              </span>
            ) : (
              <span />
            )}
            <button type="button" onClick={() => change(false)} className="button-sm flex-none rounded-full px-3 py-1.5 text-navy transition-colors duration-150 ease-out hover:bg-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
              Just looking
            </button>
          </div>
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
}
