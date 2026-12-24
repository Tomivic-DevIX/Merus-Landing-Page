"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const EASE = [0.23, 1, 0.32, 1] as const;

// The three ways to move, as the app offers them.
const MODES = [
  { id: "car", label: "Car ride", icon: "/img/3d/car.png", title: "A car to your door", body: "The full fare shows before you book. Kunle is 3 min away." },
  { id: "bike", label: "Bike parcel", icon: "/img/3d/motorcycle.png", title: "Up to 15 kg on two wheels", body: "Documents, food and everyday parcels across town." },
  { id: "carparcel", label: "Car parcel", icon: "/img/3d/box.png", title: "Up to 80 kg by car", body: "Bigger boxes and shop stock, kept dry on the way." },
] as const;

const SMALL = [
  { icon: "/img/3d/wallet.png", title: "No cash, ever", body: "Top up once and pay every trip from your wallet.", tone: "bg-ember-soft" },
  { icon: "/img/3d/receipt.png", title: "A receipt for every trip", body: "Find each one any time in your activity.", tone: "bg-[#e8eef6]" },
  { icon: "/img/3d/siren.png", title: "SOS on every trip", body: "Reach help in one tap from any trip screen.", tone: "bg-[#e3f5ea]" },
];

/** What the app does, as a bento of bright cards with 3D illustrations. */
export function Bento() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("car");
  const m = MODES.find((x) => x.id === mode) ?? MODES[0];

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <div className="grid gap-4 md:gap-5 lg:grid-cols-[1.15fr_1fr_1fr]">
        {/* Orange: pick how it goes. */}
        <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-ember p-6 text-white md:p-8">
          <div>
            <h3 className="heading-4 md:heading-3">
              Pick how
              <br />
              it goes
            </h3>
            <div role="radiogroup" aria-label="How it goes" className="mt-5 flex flex-wrap gap-2">
              {MODES.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === x.id}
                  onClick={() => setMode(x.id)}
                  className={cn(
                    "button-sm rounded-2xl px-4 py-3 transition-colors duration-200 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ember",
                    mode === x.id ? "bg-navy text-white" : "bg-white text-navy hover:bg-ember-soft",
                  )}>
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[96px] items-center gap-4 overflow-hidden rounded-2xl bg-[#fff4ec] p-4 text-ink">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={m.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="flex items-center gap-4">
                <Image src={m.icon} alt="" width={56} height={56} className="size-14 flex-none object-contain" />
                <div>
                  <p className="body-4 text-ink">{m.title}</p>
                  <p className="body-6 mt-0.5 text-slate">{m.body}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Photo: saved places. */}
        <div className="group relative min-h-[320px] overflow-hidden rounded-[28px] bg-navy lg:min-h-0">
          <Image src="/img/photos/street.jpg" alt="A car and a delivery rider on a street in Ilorin" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(1,13,28,0.85))]" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <h3 className="heading-5 text-white md:heading-4">Home and Work, in one tap</h3>
            <p className="body-5 mt-2 max-w-[320px] text-white/85">Save the places you go most and book them without typing.</p>
          </div>
        </div>

        {/* Navy: share the trip. */}
        <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[28px] bg-navy p-6 text-white md:p-8 lg:min-h-0">
          <motion.div
            aria-hidden
            className="absolute left-6 top-6 md:left-8 md:top-8"
            animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-6, -2, -6] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}>
            <Image src="/img/3d/taxi-pin.png" alt="" width={120} height={120} className="h-auto w-24 drop-shadow-[0_16px_24px_rgba(0,0,0,0.35)] md:w-28" />
          </motion.div>
          <h3 className="heading-5 md:heading-4">Let your family follow along</h3>
          <p className="body-5 mt-2 max-w-[320px] text-mist">Share a live link to your trip so the people you choose can watch it until you arrive.</p>
        </div>
      </div>

      {/* Small cards. */}
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {SMALL.map((s) => (
          <div key={s.title} className={cn("flex items-center gap-4 rounded-[24px] p-5 md:p-6", s.tone)}>
            <Image src={s.icon} alt="" width={72} height={72} className="size-14 flex-none object-contain md:size-16" />
            <div>
              <p className="title-2 text-ink">{s.title}</p>
              <p className="body-6 mt-1 text-slate">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
