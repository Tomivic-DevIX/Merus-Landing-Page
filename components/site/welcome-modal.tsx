"use client";

import Image from "next/image";
import Link from "@/components/site/local-link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CaretRight, Car, Package, SteeringWheel, Storefront } from "@phosphor-icons/react";

import { CenterMorphModal, CenterMorphModalContent } from "@/components/motion/center-morph-modal";
import { joinNames } from "@/lib/area-types";
import { useAreas } from "./area-context";

const SEEN = "merus.welcome.seen";

const OPTIONS = [
  { href: "/ride", icon: Car, title: "Get a ride", note: "A car to your door, priced before you book." },
  { href: "/send", icon: Package, title: "Send a parcel", note: "By bike or car, handed over with a code." },
  { href: "/business", icon: Storefront, title: "Deliver for my business", note: "One account for your shop and your team." },
  { href: "/drive", icon: SteeringWheel, title: "Drive and earn", note: "With your own car or bike." },
];

export function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { areas } = useAreas();

  useEffect(() => {
    if (window.localStorage.getItem(SEEN)) return;
    const id = window.setTimeout(() => setOpen(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  const change = (v: boolean) => {
    setOpen(v);
    if (!v) window.localStorage.setItem(SEEN, "1");
  };

  return (
    <CenterMorphModal open={open} onOpenChange={change}>
      <CenterMorphModalContent ariaLabel="Welcome to MERUS" ariaDescribedBy="welcome-note" className="max-w-[560px] rounded-3xl border-0 bg-white">
        <div className="p-6 md:p-10">
          <Image src="/img/brand/logo.png" alt="" width={56} height={32} className="h-8 w-14 object-contain" />
          <h2 className="heading-3 mt-6 text-ink">Welcome to MERUS</h2>
          <p id="welcome-note" className="body-3 mt-2 text-slate">What would you like to do today? We will take you to the right place.</p>
          <div className="mt-8 flex flex-col gap-2">
            {OPTIONS.map((o, i) => (
              <motion.div
                key={o.href}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.06 }}>
                <Link
                  href={o.href}
                  onClick={() => change(false)}
                  className="group flex items-center gap-4 rounded-2xl border border-line p-4 text-ink transition-colors duration-300 ease-base hover:border-ember hover:bg-[#fff8f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  <span className="flex size-12 flex-none items-center justify-center rounded-xl bg-ember-soft text-ember">
                    <o.icon size={24} aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="title-3 block">{o.title}</span>
                    <span className="body-6 block text-slate">{o.note}</span>
                  </span>
                  <CaretRight size={20} className="text-slate transition-transform duration-300 ease-base group-hover:translate-x-1" aria-hidden />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            {areas.length ? (
              <span className="caption-5 flex items-center gap-2 text-slate">
                <span className="size-2 rounded-full bg-go" />
                Live in {joinNames(areas)}
              </span>
            ) : <span />}
            <button type="button" onClick={() => change(false)} className="button-sm text-navy underline-offset-4 hover:underline">
              Just looking
            </button>
          </div>
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
}
