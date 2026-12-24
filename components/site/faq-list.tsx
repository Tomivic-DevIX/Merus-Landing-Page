"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FaqList({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <div>
      {items.map((item, i) => {
        const on = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-q`}
                aria-expanded={on}
                aria-controls={`${id}-a`}
                onClick={() => setOpen(on ? null : i)}
                className="title-2 flex w-full items-center justify-between gap-4 py-6 text-left text-ink transition-colors duration-300 ease-base hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                {item.q}
                <motion.span
                  animate={{ rotate: on ? 45 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={`flex size-8 flex-none items-center justify-center rounded-full transition-colors duration-300 ease-base ${on ? "bg-navy text-white" : "bg-soft text-ink"}`}>
                  <Plus size={16} aria-hidden />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on ? (
                <motion.div
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  key="a"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden">
                  <motion.div
                    initial={reduce ? false : { y: -8 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="body-3 max-w-[680px] pb-6 text-slate">
                    {item.a}
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
