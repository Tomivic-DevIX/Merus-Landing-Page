"use client";

import { useState } from "react";
import Link from "@/components/site/local-link";
import { GET_APP } from "@/lib/site";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CreditCard, Eye, EyeSlash, Info, Plus } from "@phosphor-icons/react";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";
import { cn } from "@/lib/utils";

// Shapes from the app's card-art.tsx.
const POCKET = "M1 27C19 9 47 1 75 1H132C168 1 176 26 210 26S252 1 288 1H345C373 1 401 9 419 27V155Q419 175 399 175H21Q1 175 1 155Z";
const STITCH = "M10 36C28 18 56 10 84 10H132C168 10 176 35 210 35S252 10 288 10H336C364 10 392 18 410 36V146Q410 166 390 166H30Q10 166 10 146Z";
const INNER = "M1 27C19 9 47 1 75 1H114C150 1 158 26 192 26S234 1 270 1H309C337 1 365 9 383 27V159Q383 179 363 179H21Q1 179 1 159Z";
const INNER_STITCH = "M10 36C28 18 56 10 84 10H114C150 10 158 35 192 35S234 10 270 10H300C328 10 356 18 374 36V150Q374 170 354 170H30Q10 170 10 150Z";
const RINGS = Array.from({ length: 18 }, (_, i) => 72 + i * 24);
const SPRING = { type: "spring", duration: 0.5, bounce: 0.15 } as const;
const NAME = "TOLU ADEYEMI";

function Pocket({ d, s, w, h }: { d: string; s: string; w: number; h: number }) {
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden>
      <defs>
        <linearGradient id={`pk${w}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D2E55" />
          <stop offset="1" stopColor="#041B36" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#pk${w})`} stroke="#FFFFFF" strokeOpacity={0.12} />
      <path d={s} fill="none" stroke="#FFFFFF" strokeOpacity={0.32} strokeWidth={1.2} strokeDasharray="6 5" />
    </svg>
  );
}

function Lining() {
  return (
    <div className="h-[242px] w-[384px] rounded-[22px] bg-[linear-gradient(135deg,#FF8A3D,#F66001_50%,#D95300)] px-5 py-3.5 text-white">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="heading-6 font-bold">MERUS</span>
            <span className="size-[9px] rotate-45 rounded-[2px] bg-white" />
          </div>
          <p className="caption-4 tracking-[2.4px] text-white/80">{NAME}</p>
        </div>
        <span className="caption-3 rounded-full bg-white/20 px-3 py-0.5">Wallet</span>
      </div>
    </div>
  );
}

function BankCard() {
  return (
    <div className="relative h-[242px] w-[384px] flex-none overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#565B64,#2C3038_48%,#15171B)] text-white">
      <svg width="384" height="242" viewBox="0 0 640 404" preserveAspectRatio="none" className="absolute inset-0" aria-hidden>
        {RINGS.map((r, i) => (
          <circle key={r} cx={-20} cy={-28} r={r} fill="none" stroke="#fff" strokeOpacity={0.3 - i * 0.009} strokeWidth={1.5} />
        ))}
      </svg>
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex justify-between">
          <span className="heading-6 font-bold">VISA</span>
          <span className="h-10 w-[42px] rounded-lg border border-black/30 bg-[linear-gradient(135deg,#F2F0EA,#B9B7B1_45%,#E4E1D9)]" />
        </div>
        <p className="title-2 font-mono tracking-[3px]">•••• •••• •••• 4821</p>
        <div className="flex items-end justify-between">
          <span className="caption-4 tracking-[2.4px] text-white/70">{NAME}</span>
          <span className="text-right">
            <span className="caption-4 block tracking-[2.4px] text-white/50">EXPIRY</span>
            <span className="body-5">08/29</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Wallet() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();
  const money = hidden ? "₦ ••••••" : "₦48,250.75";
  const eye = (
    <button
      type="button"
      onClick={() => setHidden(!hidden)}
      aria-label={hidden ? "Show balance" : "Hide balance"}
      className="inline-flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
      {hidden ? <EyeSlash size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
    </button>
  );

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="caption-4 flex items-center gap-2 text-slate">
        <Info size={16} aria-hidden />
        {open ? "Tap the wallet to close it" : "Tap your wallet to see your cards"}
      </p>
      {/* Scales down on small phones. */}
      <div className="relative w-[336px] overflow-hidden [--s:0.8] max-[367px]:w-[278px] max-[367px]:[--s:0.66] sm:w-[420px] sm:[--s:1]" style={{ height: `calc(${open ? 394 : 258}px * var(--s))` }}>
        <motion.div className="absolute left-0 top-0 h-full w-[420px] origin-top-left scale-[0.8] max-[367px]:scale-[0.66] sm:scale-100" animate={{ height: open ? 394 : 258 }} transition={reduce ? { duration: 0 } : SPRING}>
          <AnimatePresence initial={false} mode="popLayout">
            {open ? (
              <motion.div
                key="open"
                // The wallet and the cards beside it scroll sideways inside the wallet, never the page.
                className="absolute inset-x-0 top-2 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[18px] pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ touchAction: "pan-x pan-y" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close wallet"
                  aria-expanded
                  className="relative flex-none snap-start rounded-[22px] text-left shadow-[0_16px_26px_-14px_rgba(4,31,60,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  <Lining />
                  <span className="absolute left-0 top-[62px] block h-[180px] w-[384px]">
                    <Pocket d={INNER} s={INNER_STITCH} w={384} h={180} />
                    <span className="absolute inset-x-0 bottom-4 text-center text-white">
                      <span className="caption-5 block text-white/70">Wallet balance</span>
                      <span className="heading-4 block font-bold">{money}</span>
                    </span>
                  </span>
                </button>
                <motion.div className="flex-none snap-start pr-[18px]" initial={reduce ? false : { x: 40, opacity: 0 }} animate={{ x: 0, opacity: 0.95, scale: 0.94 }} transition={SPRING}>
                  <BankCard />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="closed" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <div className="absolute left-[42px] top-2 h-6 w-[336px] rounded-[14px] bg-[#5B7192]" />
                <button type="button" onClick={() => setOpen(true)} aria-label="Open wallet to see your cards" aria-expanded={false} className="absolute left-[18px] top-4 rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  <Lining />
                </button>
                <motion.div className="absolute left-0 top-[82px] h-[176px] w-[420px]" initial={reduce ? false : { y: 24 }} animate={{ y: 0 }} transition={SPRING}>
                  <Pocket d={POCKET} s={STITCH} w={420} h={176} />
                  <div className="absolute inset-x-0 top-[38px] text-center text-white">
                    <p className="caption-1 flex items-center justify-center gap-2 text-white/60">Total balance {eye}</p>
                    <p className="heading-4 font-bold">{money}</p>
                  </div>
                  <div className="absolute bottom-[18px] left-[22px] right-[22px] flex gap-2.5">
                    <Link href={GET_APP} className={cn(glassClass("ember", "sm"), "h-[46px] flex-1")}>
<GlassSurface tone="ember" radius={23} />
                      <Plus size={16} aria-hidden />
                      Add money
                    </Link>
                    <Link href={GET_APP} className={cn(glassClass("smoke", "sm"), "h-[46px] flex-1")}>
<GlassSurface tone="smoke" radius={23} />
                      <CreditCard size={16} aria-hidden />
                      Withdraw
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          {open ? (
            <motion.div className="absolute left-[18px] top-[272px] w-[384px]" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={SPRING}>
              <div className="flex justify-center gap-1.5">
                <span className="h-1.5 w-[18px] rounded-full bg-ember" />
                <span className="size-1.5 rounded-full bg-[#9aa6b4]" />
                <span className="size-1.5 rounded-full bg-[#9aa6b4]" />
              </div>
              <div className="mt-3.5 flex gap-2.5">
                <Link href={GET_APP} className={cn(glassClass("ember", "sm"), "h-[46px] flex-1")}>
<GlassSurface tone="ember" radius={23} />
                  <Plus size={16} aria-hidden />
                  Add money
                </Link>
                <Link href={GET_APP} className={cn(glassClass("light", "sm"), "h-[46px] flex-1")}>
<GlassSurface tone="light" radius={23} />
                  <CreditCard size={16} aria-hidden />
                  Withdraw
                </Link>
              </div>
              <p className="caption-2 mt-3 text-center text-slate">Swipe to see your payment cards</p>
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </div>
  );
}
