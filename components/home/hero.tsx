"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useInView } from "motion/react";
import { ArrowUpRight, Code, Play, X } from "@phosphor-icons/react";

import { ParticleMorph } from "@/components/motion/particle-morph";
import { AreaButton } from "@/components/site/area-context";
import { joinNames, type ServiceArea } from "@/lib/area-types";
import { useLocale, useT } from "@/lib/locale";
import { DOCS_URL, GET_APP } from "@/lib/site";
import { SHAPE_PATHS } from "@/lib/shapes";
import { cn } from "@/lib/utils";
import { HeroMap } from "./hero-map";
import { GlassSurface } from "@/components/site/glass";

const EASE = [0.23, 1, 0.32, 1] as const;

// The two ways to move in the app today: a car ride, or a bike for parcels.
const GO = [
  { id: "ride", label: "Ride", line: "Fare shown up front", shape: { label: "Car", path: SHAPE_PATHS.car, viewBox: 256 } },
  { id: "bike", label: "Bike", line: "Parcels up to 15 kg", shape: { label: "Motorbike", path: SHAPE_PATHS.motorcycle, viewBox: 256 } },
] as const;

const STACK = ["/img/3d/pin.png", "/img/3d/car.png", "/img/3d/box.png", "/img/3d/wallet.png"];

const CARD = "rounded-[23px] border border-white/10 bg-[#0a2440] shadow-[0_0_0_6px_#010d1c]";

/** A pill with a round arrow joined to it, like two drops of the same ink. */
function JoinedButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex h-[52px] items-center rounded-full transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-navy">
      <span className="button-md relative isolate flex h-full items-center rounded-full px-7 text-white">
        <GlassSurface tone="ember" radius={26} />
        {children}
      </span>
      <span aria-hidden className="-mx-1 h-5 w-3 bg-ember/90" />
      <span aria-hidden className="relative isolate flex size-[52px] items-center justify-center rounded-full text-white">
        <GlassSurface tone="ember" radius={26} />
        <ArrowUpRight size={18} weight="bold" className="transition-transform duration-200 ease-out group-hover:rotate-45" />
      </span>
    </Link>
  );
}

/** Six status lights; one is always lit and it moves, like the app checking in. */
function Lights() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(4);
  const self = useRef<HTMLDivElement>(null);
  const seen = useInView(self);
  useEffect(() => {
    if (reduce || !seen) return;
    const id = window.setInterval(() => !document.hidden && setOn((n) => (n + 1) % 6), 1400);
    return () => window.clearInterval(id);
  }, [reduce, seen]);
  return (
    <div ref={self} aria-hidden className={cn(CARD, "grid w-[70px] grid-cols-2 place-items-center px-4 py-2")}>
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "size-3 rounded-full transition-colors duration-500 ease-out",
            i === on ? "bg-ember shadow-[inset_0_1.5px_0_#ffb98a,0_0_10px_rgba(246,96,1,0.6)]" : "bg-[#28415e] shadow-[inset_0_1.5px_0_rgba(241,241,241,0.27)]",
          )}
        />
      ))}
    </div>
  );
}

/** Ride or Bike, drawn in dots that fly from one to the other. Switches on its own until someone picks. */
function GoCard() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false);
  const self = useRef<HTMLDivElement>(null);
  const seen = useInView(self);
  useEffect(() => {
    if (reduce || picked || !seen) return;
    const id = window.setInterval(() => !document.hidden && setI((n) => (n + 1) % GO.length), 2600);
    return () => window.clearInterval(id);
  }, [reduce, picked, seen]);
  const cur = GO[i];
  return (
    <div ref={self} className={cn(CARD, "flex h-[var(--row)] w-[86%] flex-none snap-center sm:w-[46%] items-stretch gap-2 py-3 pl-4 pr-2 lg:w-auto lg:py-5 lg:pl-5 lg:pr-3")}>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <p className="body-5 text-[#f0f2f5] lg:body-2">
            <span className="lg:hidden">Ride or bike?</span>
            <span className="hidden lg:inline">How do you want to go?</span>
          </p>
          <div className="relative mt-0.5 h-5 overflow-hidden" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={cur.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="caption-2 truncate text-haze">
                {cur.line}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <div role="tablist" aria-label="How do you want to go?" className="flex w-fit rounded-full bg-[#06203b] p-1 ring-1 ring-white/10">
          {GO.map((g, k) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => {
                setPicked(true);
                setI(k);
              }}
              className={cn("caption-2 relative rounded-full px-4 py-1.5 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember", k === i ? "text-white" : "text-haze hover:text-mist")}>
              {k === i ? <motion.span layoutId="go-pill" className="absolute inset-0 rounded-full bg-ember" transition={{ duration: 0.3, ease: EASE }} /> : null}
              <span className="relative">{g.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* The full height of the card, so the drawing is never squeezed. */}
      <ParticleMorph shape={cur.shape} duration={0.5} gap={2.75} dotSize={2.1} scatterRadius={28} className="h-full w-[38%] flex-none text-ember" />
    </div>
  );
}

/** The app film, played in a dialog. */
function VideoDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="MERUS app film"
      className="m-auto w-[min(1040px,calc(100vw-24px))] overflow-visible bg-transparent p-0 backdrop:bg-[#010d1c]/80 backdrop:backdrop-blur-sm">
      {open ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease: EASE }} className="relative overflow-hidden rounded-3xl bg-black shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
          <video src="/video/merus-app.mp4" poster="/video/merus-app.jpg" controls autoPlay playsInline className="block aspect-video w-full" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the film"
            className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors duration-150 ease-out hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <X size={18} weight="bold" />
          </button>
        </motion.div>
      ) : null}
    </dialog>
  );
}

export function Hero({ areas }: { areas: ServiceArea[] }) {
  const t = useT();
  const { href } = useLocale();
  const reduce = useReducedMotion();
  const box = useRef<HTMLElement>(null);
  const [lift, setLift] = useState(112);
  const [film, setFilm] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<{ x: number; y: number; hide?: boolean } | null>(null);

  // Put the rider in the middle of the open space between the words and the cards, on any screen.
  useLayoutEffect(() => {
    const sec = box.current;
    const top = words.current;
    const bottom = strip.current;
    if (!sec || !top || !bottom) return;
    const place = () => {
      const s = sec.getBoundingClientRect();
      const wide = s.width >= 900;
      const from = wide ? top.getBoundingClientRect().top + 0.55 * top.getBoundingClientRect().height : top.getBoundingClientRect().bottom;
      const to = bottom.getBoundingClientRect().top;
      // The rider is about 80 px tall and stands on the spot, so the spot sits a little below the middle.
      const y = Math.min(to - 12, Math.max(from + 84, (from + to) / 2 + 40));
      // Too little room to show the rider cleanly: keep the road, hide the rider.
      setAnchor({ x: wide ? 0.75 : 0.5, y: (y - s.top) / s.height, hide: !wide && to - from < 92 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(sec);
    ro.observe(top);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);
  const [slide, setSlide] = useState(0);
  const onStrip = () => {
    const el = strip.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setSlide(max > 0 ? Math.round((el.scrollLeft / max) * 2) : 0);
  };

  // Slide up under the header so the hero starts at the very top.
  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const mt = Number.parseFloat(getComputedStyle(el).marginTop) || 0;
      setLift(Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - mt)));
    };
    measure();
    // A phone's browser bar changes the height as you scroll. Only a new width can move the header.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measure();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const rise = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.08 * i, ease: EASE } };

  return (
    <section
      ref={box}
      aria-label="MERUS"
      className="relative isolate flex min-h-[100lvh] flex-col overflow-hidden bg-[#03182f] text-white [--row:clamp(112px,17svh,140px)] lg:h-[100lvh] lg:min-h-[640px] lg:[--row:clamp(176px,25svh,244px)]"
      style={{ marginTop: -lift }}>
      {/* Ilorin at night, close in, under a navy veil; fine grain over the whole screen. */}
      <HeroMap className="absolute inset-0 -z-20" anchor={anchor} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[#03182f]/75"
        style={{ maskImage: "linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,0.25) 64%, rgba(0,0,0,0.45) 100%)", WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,0.25) 64%, rgba(0,0,0,0.45) 100%)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: "url(/img/hero/noise.png)", backgroundSize: "1024px 1024px" }} />

      {/* The map fills the tallest screen, behind the browser bar. The words and cards keep to the shortest one, so they stay above the bar and never move while you scroll. */}
      <div ref={inner} className="mx-auto flex min-h-[100svh] w-full max-w-[1180px] flex-none flex-col items-center justify-between gap-4 px-4 pb-3 text-center lg:gap-6 lg:h-[100svh] lg:min-h-[640px] lg:pb-8" style={{ paddingTop: lift + 20 }}>
       <div ref={words} className="flex flex-col items-center">
        <motion.h1 {...rise(0)} className="max-w-[900px] text-[clamp(1.7rem,9.2vw,2.6rem)] font-medium sm:text-[clamp(2.4rem,min(6.6vw,8svh),5.125rem)] leading-[1.06] tracking-[-0.035em] text-[#f5f7fa]">
          {t("home.h1a")}
          <br />
          {t("home.h1b")}
        </motion.h1>
        <motion.p {...rise(1)} className="body-4 mt-[clamp(10px,1.6svh,16px)] max-w-[640px] text-mist sm:body-3 md:text-lg md:leading-8">
          {/* On a phone, just the first sentence; the full line from a tablet up. */}
          <span className="sm:hidden">{t("home.sub").split(". ")[0].replace(/\.?$/, ".")}</span>
          <span className="hidden sm:inline">{t("home.sub")}</span>
        </motion.p>

        <motion.div {...rise(2)} className="mt-[clamp(16px,2.6svh,28px)] flex flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:gap-x-4">
          <JoinedButton href={href(GET_APP)}>{t("cta.book")}</JoinedButton>
          <div className="flex items-center gap-2">
            <Link href={href("/prices")} className="button-md rounded-full px-3 py-2 text-mist max-[350px]:hidden transition-colors duration-200 ease-out hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
              {t("cta.prices")}
            </Link>
            <span aria-hidden className="hidden h-4 w-px bg-white/15 sm:block" />
            <Link href={href(DOCS_URL)} className="button-md hidden items-center gap-1.5 rounded-full px-3 py-2 text-mist sm:flex transition-colors duration-200 ease-out hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
              <Code size={18} weight="bold" className="text-ember" aria-hidden />
              Business docs
            </Link>
          </div>
        </motion.div>

        {/* Where MERUS runs today, from the live service areas. On a phone the strip at the top already says it. */}
        {areas.length ? (
          <motion.div {...rise(3)} className="mt-[clamp(12px,2.4svh,28px)] hidden sm:block">
            <AreaButton className="group flex items-center gap-2.5 rounded-2xl p-1 pr-3 text-left transition-colors duration-200 ease-out hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
              <span className="flex">
                {STACK.map((src, i) => (
                  <span key={src} className="-mr-2 flex size-8 sm:size-10 items-center justify-center rounded-xl border-[1.5px] border-[#03182f] bg-[#0d2c4d] transition-transform duration-200 ease-out last:mr-0 group-hover:-translate-y-0.5" style={{ transitionDelay: `${i * 30}ms` }}>
                    <Image src={src} alt="" width={28} height={28} className="size-6 object-contain sm:size-7" />
                  </span>
                ))}
              </span>
              <span>
                <span className="caption-1 flex items-center gap-2 text-white">
                  <span className="relative size-2">
                    <span className="motion-loop absolute inset-0 rounded-full bg-go [animation:merus-ping_2s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
                    <span className="absolute inset-0 rounded-full bg-go" />
                  </span>
                  {t("areas.liveIn")} {joinNames(areas)}
                </span>
                <span className="caption-3 hidden text-haze sm:block">Car rides, and parcels by bike or car</span>
              </span>
            </AreaButton>
          </motion.div>
        ) : null}

       </div>

        {/* The card row: one row on a wide screen, a swipeable strip on phones and tablets. */}
        <motion.div {...rise(4)} className="w-full lg:max-w-[1115px]">
        <div
          ref={strip}
          onScroll={onStrip}
          className="-mx-4 flex w-[calc(100%+2rem)] max-w-none snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 pt-2 text-left [scrollbar-width:none] lg:mx-0 lg:grid lg:w-full lg:snap-none lg:grid-cols-[392fr_374fr_392fr] lg:gap-[27px] lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-0 [&::-webkit-scrollbar]:hidden">
          <GoCard />

          <div className="grid h-[var(--row)] w-[86%] flex-none snap-center sm:w-[46%] grid-cols-2 gap-4 lg:w-auto lg:grid-cols-[1fr_70px] lg:grid-rows-[1fr_auto] lg:gap-[27px]">
            <div className={cn(CARD, "flex flex-col items-center justify-center gap-1 p-4 text-center")}>
              <p className="text-[32px] font-semibold tabular-nums leading-9 tracking-[-0.03em] text-[#eef1f5]">15 kg</p>
              <p className="body-5 text-haze">
                <span className="hidden lg:inline">Parcels by </span><span className="lg:hidden">max, by </span><span className="text-mist">bike</span><span className="hidden lg:inline">, up to</span>
              </p>
            </div>
            <div className="hidden lg:grid">
              <Lights />
            </div>
            <div className={cn(CARD, "flex flex-col items-center justify-center gap-1 p-4 text-center lg:col-span-2 lg:h-[clamp(72px,9svh,94px)] lg:flex-row lg:justify-start lg:gap-3 lg:px-[17px] lg:py-0 lg:text-left")}>
              <p className="flex-none text-[32px] font-semibold tabular-nums leading-9 tracking-[-0.03em] text-[#eef1f5]">80 kg</p>
              <p className="body-5 text-haze">
                <span className="hidden lg:inline">Parcels by </span><span className="lg:hidden">max, by </span><span className="text-mist">car</span><span className="hidden lg:inline">, up to. Fare shown before you book.</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFilm(true)}
            aria-label="Play the MERUS app film"
            className={cn(CARD, "group relative block h-[var(--row)] w-[86%] flex-none snap-center sm:w-[46%] overflow-hidden lg:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember")}>
            <Image src="/video/merus-app.jpg" alt="" fill sizes="392px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-[#010d1c]/10" />
            <span className="caption-3 absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-white backdrop-blur">Watch the app, 0:30</span>
            <span className="absolute bottom-4 right-4 flex size-12 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-white shadow-[0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-200 ease-out group-hover:scale-105">
              <Play size={20} weight="fill" />
            </span>
          </button>
        </div>
        {/* On a phone, three bars under the strip show there is more to swipe to, and where you are. */}
        <div className="mt-2 flex justify-center gap-1.5 lg:hidden" aria-hidden>
          {[0, 1, 2].map((k) => (
            <button
              key={k}
              type="button"
              tabIndex={-1}
              onClick={() => strip.current?.children[k]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
              className={cn("h-1 rounded-full transition-all duration-300 ease-out", k === slide ? "w-6 bg-ember" : "w-3 bg-white/25")}
            />
          ))}
        </div>
        </motion.div>
      </div>

      <VideoDialog open={film} onClose={() => setFilm(false)} />
    </section>
  );
}
