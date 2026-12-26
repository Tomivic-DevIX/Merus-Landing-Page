"use client";

import Image from "next/image";
import { Caveat } from "next/font/google";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { House, MapPin } from "@phosphor-icons/react";

import { ButtonLink } from "@/components/site/ui";
import { Ink } from "@/components/site/drawn";
import { cn } from "@/lib/utils";

const hand = Caveat({ subsets: ["latin"], weight: "700" });

const NAVY = "#041f3c";
const EMBER = "#f66001";
const THOUGHTS = ["Hmm…", "Left?", "Right?", "Lost!"];
const ROAD = "M6 34C44 6 72 58 116 38S178 4 208 26C232 45 196 66 190 42C184 18 246 12 276 32S330 52 352 30";

function Four({ delay }: { delay: number }) {
  return (
    <svg aria-hidden viewBox="0 0 112 152" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-[24%] overflow-visible">
      <Ink on d="M66 11C52 42 31 73 9 99C36 95 70 97 102 93" delay={delay} time={0.42} width={12} color={NAVY} />
      <Ink on d="M73 53C70 82 72 111 69 141" delay={delay + 0.36} time={0.26} width={12} color={NAVY} />
      <Ink on d="M61 14C48 43 28 72 13 93" delay={delay + 0.64} time={0.3} width={3} color={EMBER} />
      <Ink on d="M80 58C78 84 80 110 77 136" delay={delay + 0.86} time={0.26} width={3} color={EMBER} />
    </svg>
  );
}

/** The lost traveller stands in for the zero: looks around and thinks out loud. */
function Seeker() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => !document.hidden && setAt((n) => (n + 1) % THOUGHTS.length), 1500);
    return () => window.clearInterval(id);
  }, [reduce]);
  return (
    <motion.div
      className="relative w-[46%] [container-type:inline-size]"
      animate={reduce ? undefined : { rotate: [-2.4, 2.4] }}
      transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}>
      <Image src="/img/3d/explorer.png" alt="" width={600} height={630} sizes="280px" loading="eager" className="h-auto w-full object-contain" />
      <span className={cn(hand.className, "absolute left-[63.5%] top-[1%] flex h-[23.3%] w-[26%] items-center justify-center text-[8.4cqw] leading-none text-navy")}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={at} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {THOUGHTS[at]}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.div>
  );
}

function Written({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  return text.split(" ").map((word, i) => (
    <motion.span key={i} className="inline-block whitespace-pre" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: delay + i * 0.095 }}>
      {word}{" "}
    </motion.span>
  ));
}

/** A hand drawn 404: the same lost traveller people meet in the app. */
export function LostPage() {
  const reduce = useReducedMotion();
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
      <div role="img" aria-label="404" className="flex w-full max-w-[560px] items-center justify-between">
        <Four delay={0.15} />
        <Seeker />
        <Four delay={0.65} />
      </div>
      <svg aria-hidden viewBox="0 0 400 68" fill="none" strokeLinecap="round" strokeLinejoin="round" className="mt-3 w-full max-w-[560px] overflow-visible">
        <Ink on d={ROAD} delay={1.3} time={1.1} width={4} color={EMBER} />
        <Ink on d="M366 18C374 27 382 34 391 41" delay={2.4} time={0.14} width={6} color={NAVY} />
        <Ink on d="M391 17C382 26 374 34 365 42" delay={2.56} time={0.14} width={6} color={NAVY} />
      </svg>
      <h1 className={cn(hand.className, "mt-3 text-balance text-[clamp(2.4rem,9vw,3.5rem)] leading-[1.05] text-navy")}>
        <Written text="This street is not on our map" delay={0.9} />
      </h1>
      <svg aria-hidden viewBox="0 0 240 14" fill="none" strokeLinecap="round" className="mt-1 w-[min(340px,70%)]">
        <Ink on d="M4 9C70 3 150 13 236 5" delay={1.7} time={0.42} width={3.5} color={EMBER} />
      </svg>
      <p className={cn(hand.className, "mt-3 text-balance text-[clamp(1.5rem,5vw,1.875rem)] leading-tight text-slate")}>
        <Written text="The page has moved, or it was never here." delay={1.7} />
      </p>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
        <ButtonLink href="/" icon={<House size={20} aria-hidden />}>
          Take me home
        </ButtonLink>
        <ButtonLink href="/about#areas" variant="light" icon={<MapPin size={20} aria-hidden />}>
          See where we operate
        </ButtonLink>
      </motion.div>
    </div>
  );
}
