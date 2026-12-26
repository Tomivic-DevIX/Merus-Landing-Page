"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { MapPin } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

const EASE = [0.23, 1, 0.32, 1] as const;

const TALK = [
  { mine: false, text: "I am on Stadium Road, by the blue gate." },
  { mine: true, text: "Blue gate", place: true },
  { mine: true, text: "Coming out now." },
  { mine: false, text: "I can see you. Navy Corolla." },
];

/** A short chat with a driver that plays out while it is on screen. */
export function ChatDemo() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const shown = reduce ? TALK.length : step;

  useEffect(() => {
    if (!seen || reduce) return;
    const done = step >= TALK.length;
    const id = window.setTimeout(() => setStep(done ? 0 : step + 1), done ? 4200 : step === 0 ? 500 : 1000);
    return () => window.clearTimeout(id);
  }, [seen, reduce, step]);

  const typing = shown < TALK.length && !TALK[shown].mine;

  return (
    <div ref={box} className="flex h-full w-full flex-col">
      <div className="flex items-center gap-3 border-b border-line bg-white px-4 py-3">
        <span className="button-sm flex size-10 flex-none items-center justify-center rounded-full bg-navy text-white">K</span>
        <div className="min-w-0 flex-1">
          <p className="body-5 truncate text-ink">Kunle</p>
          <p className="caption-4 truncate text-slate">Navy Corolla · 1 min away</p>
        </div>
        <span className="caption-4 flex flex-none items-center gap-1.5 rounded-full bg-[#e3f5ea] px-2.5 py-1 text-[#11733b]">
          <span className="size-1.5 rounded-full bg-go" />
          On the way
        </span>
      </div>
      {/* Every message keeps its place, so nothing jumps as they arrive. */}
      <div aria-hidden className="flex flex-1 flex-col justify-end gap-2 p-4">
        {TALK.map((m, i) => (
          <div key={m.text} className={cn("relative flex", m.mine ? "justify-end" : "justify-start")}>
            <motion.div
              initial={false}
              animate={i < shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
              className={cn(
                "caption-1 flex max-w-[86%] items-center gap-2 px-4 py-2.5",
                m.mine ? "origin-bottom-right rounded-[20px] rounded-br-md bg-navy text-white" : "origin-bottom-left rounded-[20px] rounded-bl-md bg-white text-ink shadow-[0_2px_8px_rgba(4,31,60,0.08)]",
              )}>
              {m.place ? <MapPin size={16} weight="fill" className="flex-none text-[#ff8a3d]" /> : null}
              {m.text}
            </motion.div>
            <AnimatePresence>
              {typing && i === shown ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="absolute bottom-0 left-0 flex h-9 items-center gap-1 rounded-[20px] rounded-bl-md bg-white px-4 shadow-[0_2px_8px_rgba(4,31,60,0.08)]">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} className="size-1.5 rounded-full bg-slate" />
                  ))}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
