"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

const EASE = [0.23, 1, 0.32, 1] as const;
const CODE = "4827";
const WRONG = ["4817", "4327", "9827", "4820"];

/** The delivery code at the door. Try a wrong one: the parcel does not move. */
export function CodeCheck() {
  const reduce = useReducedMotion();
  const [digits, setDigits] = useState(CODE);
  const [tries, setTries] = useState(0);
  const ok = digits === CODE;

  const wrong = () => {
    const next = WRONG[tries % WRONG.length];
    setTries((n) => n + 1);
    setDigits(next);
  };

  return (
    <motion.div
      key={`${digits}-${tries}`}
      animate={!ok && !reduce ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="flex flex-col gap-6 rounded-[28px] bg-white p-6 text-ink shadow-[0_24px_48px_rgba(1,13,28,0.3)] md:flex-row md:items-center md:p-8">
      <div className="flex flex-1 items-center gap-5">
        <Image src="/img/3d/lock.png" alt="" width={96} height={130} className="h-auto w-16 flex-none md:w-20" />
        <div>
          <p className="heading-5 md:heading-4">At your door</p>
          <p className="body-5 mt-1 text-slate">You say the code. Sola types it in, and only then hands it over.</p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-3 md:items-end">
        <div className="flex gap-2" aria-label={`Delivery code ${digits.split("").join(" ")}`} role="img">
          {digits.split("").map((d, i) => {
            const bad = d !== CODE[i];
            return (
              <motion.span
                key={`${i}-${d}`}
                initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04, ease: EASE }}
                className={cn(
                  "flex h-16 w-12 items-center justify-center rounded-xl text-[34px] font-semibold tabular-nums md:h-[72px] md:w-14",
                  ok ? "bg-[#e3f5ea] text-[#11733b]" : bad ? "bg-[#fde8e6] text-[#b42318]" : "bg-soft text-ink",
                )}>
                {d}
              </motion.span>
            );
          })}
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setDigits(CODE)}
            aria-pressed={ok}
            className={cn("body-5 rounded underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember", ok ? "font-semibold text-[#11733b]" : "text-slate hover:text-ink hover:underline")}>
            It matches
          </button>
          <button
            type="button"
            onClick={wrong}
            className="body-5 rounded font-semibold text-navy underline decoration-2 underline-offset-4 transition-colors duration-150 hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
            Try a wrong one
          </button>
        </div>
        <div aria-live="polite" className="h-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={ok ? "ok" : "no"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE }}
              className={cn("caption-2 flex items-center gap-1.5", ok ? "text-[#11733b]" : "text-[#b42318]")}>
              {ok ? <Check size={14} weight="bold" aria-hidden /> : <X size={14} weight="bold" aria-hidden />}
              {ok ? "Code matched. Parcel handed over." : "Wrong code. The parcel stays with Sola."}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
