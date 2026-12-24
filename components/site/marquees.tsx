"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretRight } from "@phosphor-icons/react";

import { Marquee } from "@/components/motion/marquee";
import type { ServiceArea } from "@/lib/area-types";
import { useT } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { useAreas } from "./area-context";

export type MarqueeStyle = "line" | "wrap" | "wave" | "curve" | "awning" | "ribbon" | "ticker" | "chips";

const NOTES = [
  { icon: "/img/3d/car.png", text: "Fare shown before you book" },
  { icon: "/img/3d/box.png", text: "Parcels up to 80 kg" },
  { icon: "/img/3d/wallet.png", text: "Pay from one wallet, no cash" },
  { icon: "/img/3d/shield.png", text: "SOS and trusted contacts on every trip" },
  { icon: "/img/3d/scooter.png", text: "Bikes for parcels across town" },
];

function Bob({ src, size = 24, delay = 0 }: { src: string; size?: number; delay?: number }) {
  return (
    <span className="motion-loop inline-flex flex-none [animation:merus-bob_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate]" style={{ animationDelay: `${delay}ms` }}>
      <Image src={src} alt="" width={size} height={size} className="drop-shadow-[0_6px_6px_rgba(0,0,0,0.3)]" />
    </span>
  );
}

function AreaChip({ area, i, onOpen, tone = "dark" }: { area: ServiceArea; i: number; onOpen: () => void; tone?: "dark" | "light" }) {
  const t = useT();
  const dark = tone === "dark";
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${area.name}: ${t("areas.services")}. ${t("areas.check")}`}
      className={cn(
        "flex items-center gap-3 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 transition-colors duration-300 ease-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember",
        dark ? "border border-white/10 bg-white/[0.07] text-white hover:border-ember/50 hover:bg-white/[0.12]" : "border border-line bg-white text-ink hover:border-ember/50",
      )}>
      <span className={cn("flex size-9 items-center justify-center rounded-full", dark ? "bg-navy-3" : "bg-ember-soft")}>
        <Bob src={i % 2 ? "/img/3d/taxi-pin.png" : "/img/3d/pin.png"} size={26} delay={(i % 4) * 300} />
      </span>
      <span className="flex flex-col text-left leading-none">
        <span className="body-4 flex items-center gap-2">
          {area.name}
          <span className="caption-3 rounded-full bg-[#3ddc84]/15 px-1.5 py-0.5 text-[#1fa855]">Live</span>
        </span>
        {area.region !== area.name ? <span className={cn("caption-5 mt-0.5", dark ? "text-haze" : "text-slate")}>{area.region}</span> : null}
      </span>
      <span className={cn("caption-4 hidden items-center gap-1 sm:flex", dark ? "text-mist" : "text-slate")}>
        <Image src="/img/3d/car.png" alt="" width={18} height={18} />
        Rides
      </span>
      <span className={cn("caption-4 hidden items-center gap-1 sm:flex", dark ? "text-mist" : "text-slate")}>
        <Image src="/img/3d/box.png" alt="" width={18} height={18} />
        Parcels
      </span>
    </button>
  );
}

function Note({ note, i, tone = "dark" }: { note: (typeof NOTES)[number]; i: number; tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <Bob src={note.icon} size={24} delay={(i % 4) * 300 + 150} />
      <span className={cn("caption-2", tone === "dark" ? "text-mist" : "text-slate")}>{note.text}</span>
    </span>
  );
}

function Dots({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const c = tone === "dark" ? "bg-ember" : "bg-ember";
  return (
    <span className="mx-1 flex items-center gap-1" aria-hidden>
      <span className={cn("size-1 rounded-full opacity-70", c)} />
      <span className={cn("size-1 rounded-full opacity-50", c)} />
      <span className={cn("size-1 rounded-full opacity-30", c)} />
    </span>
  );
}

// Area, fact, area, fact.
function useSequence(areas: ServiceArea[]) {
  const count = Math.max(6, areas.length * 3);
  return Array.from({ length: count }, (_, i) => ({ area: areas[i % areas.length], note: NOTES[i % NOTES.length], i }));
}

function Items({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { areas, openArea } = useAreas();
  const seq = useSequence(areas);
  return (
    <span className="flex items-center">
      {seq.map(({ area, note, i }) => (
        <span key={i} className="flex items-center gap-3 px-2">
          <AreaChip area={area} i={i} onOpen={() => openArea(area.code)} tone={tone} />
          <Dots tone={tone} />
          <Note note={note} i={i} tone={tone} />
          <Dots tone={tone} />
        </span>
      ))}
    </span>
  );
}

function LiveLabel({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const t = useT();
  const { areas } = useAreas();
  return (
    <span className={cn("caption-3 flex flex-none items-center gap-2", tone === "dark" ? "text-white" : "text-ink")}>
      <span className="relative size-2" aria-hidden>
        <span className="motion-loop absolute inset-0 rounded-full bg-[#3ddc84] [animation:merus-ping_2s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
        <span className="absolute inset-0 rounded-full bg-[#3ddc84]" />
      </span>
      <span className="hidden sm:inline">{t("areas.live")}</span>
      <span className="rounded-full bg-[#3ddc84]/15 px-2 py-0.5 font-mono text-[#1fa855]">{areas.length}</span>
    </span>
  );
}

/* A. Curve: chips ride along an arc. */
function CurveMarquee() {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1200);
  const reduce = useReducedMotion();
  const { areas, openArea } = useAreas();
  const seq = useSequence(areas);
  const groups = [...seq, ...seq].map((g, k) => ({ ...g, k }));
  const H = 76;
  const sag = 14;

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const widths = kids.map((k) => k.offsetWidth);
    const starts: number[] = [];
    widths.reduce((acc, kw) => (starts.push(acc), acc + kw), 0);
    const total = widths.reduce((a, b) => a + b, 0);
    const arc = (x: number) => 30 + sag * Math.sin(Math.PI * Math.min(1, Math.max(0, x / w)));
    const slope = (x: number) => (sag * Math.PI * Math.cos((Math.PI * x) / w)) / w;
    let raf = 0;
    let off = 0;
    let last = performance.now();
    const place = () => {
      kids.forEach((k, i) => {
        let x = (((starts[i] - off) % total) + total) % total;
        if (x > w + 40) x -= total;
        const mid = x + widths[i] / 2;
        const deg = (Math.atan(slope(mid)) * 180) / Math.PI;
        k.style.transform = `translate3d(${x}px, ${arc(mid) - 22}px, 0) rotate(${deg}deg)`;
      });
    };
    const tick = (now: number) => {
      off += (now - last) * 0.045;
      last = now;
      place();
      raf = requestAnimationFrame(tick);
    };
    place();
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [w, reduce, areas.length]);


  return (
    <div ref={box} className="relative overflow-hidden" style={{ height: H + 12 }}>
      <svg aria-hidden width="100%" height={H + 12} className="absolute inset-0" preserveAspectRatio="none" viewBox={`0 0 ${w} ${H + 12}`}>
        <path d={`M0 0 H${w} V${H - sag} Q${w / 2} ${H + sag} 0 ${H - sag} Z`} fill="#041F3C" />
        <path d={`M0 ${H - sag} Q${w / 2} ${H + sag} ${w} ${H - sag}`} fill="none" stroke="#F66001" strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" />
      </svg>
      <div className="absolute left-4 top-1.5 z-10 rounded-full bg-navy-2 px-3 py-1 shadow-[8px_0_16px_rgba(4,31,60,0.9)] md:left-6">
        <LiveLabel />
      </div>
      <div ref={track} className="absolute inset-0">
        {groups.map(({ area, note, i, k }) => (
          <div key={k} className="absolute left-0 top-0 flex items-center gap-3 px-2 will-change-transform" aria-hidden={k >= seq.length || undefined} inert={k >= seq.length || undefined}>
            <AreaChip area={area} i={i} onOpen={() => openArea(area.code)} />
            <Dots />
            <Note note={note} i={i} />
            <Dots />
          </div>
        ))}
      </div>
    </div>
  );
}

/* B. Awning: scalloped stripes under a navy band. */
function AwningMarquee() {
  return (
    <div className="relative">
      <div className="flex h-14 items-center gap-4 bg-navy pl-4 md:pl-6">
        <LiveLabel />
        <Marquee speed={60} pauseOnHover={false} gap="0rem" className="min-w-0 flex-1">
          <Items />
        </Marquee>
      </div>
      <svg aria-hidden width="100%" height="22" className="block">
        <defs>
          <pattern id="awning" width="56" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 0 H28 V8 A14 14 0 0 1 0 8 Z" fill="#041F3C" />
            <path d="M28 0 H56 V8 A14 14 0 0 1 28 8 Z" fill="#FFFFFF" />
          </pattern>
        </defs>
        <rect width="100%" height="22" fill="url(#awning)" />
      </svg>
    </div>
  );
}

/* C. Ribbon: two crossing tapes. */
function RibbonMarquee() {
  return (
    <div className="relative h-28 overflow-hidden bg-soft">
      <div className="absolute inset-x-[-5%] top-8 rotate-[2deg] bg-navy py-2.5">
        <Marquee speed={70} pauseOnHover={false} direction="right" gap="0rem" fade={false}>
          <Items />
        </Marquee>
      </div>
      <div className="absolute inset-x-[-5%] top-10 -rotate-[2deg] bg-ember py-2.5 shadow-[0_12px_24px_rgba(246,96,1,0.25)]">
        <Marquee speed={60} pauseOnHover={false} gap="0rem" fade={false}>
          <Items tone="dark" />
        </Marquee>
      </div>
    </div>
  );
}

/* D. Ticker: the in app "MERUS is now in" pill. */
function TickerMarquee() {
  const { areas, openArea } = useAreas();
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (areas.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % areas.length), 3200);
    return () => window.clearInterval(id);
  }, [areas.length]);
  const a = areas[i % Math.max(1, areas.length)];
  if (!a) return null;
  return (
    <div className="flex justify-center bg-soft px-4 pt-3">
      <button
        type="button"
        onClick={() => openArea(a.code)}
        className="flex w-full max-w-[560px] items-center gap-3 rounded-full bg-navy py-2 pl-2 pr-4 text-white shadow-[0_12px_28px_rgba(4,31,60,0.2)] transition-transform duration-300 ease-base hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
        <span className="flex size-9 items-center justify-center rounded-full bg-navy-3">
          <Bob src="/img/3d/pin.png" size={24} />
        </span>
        <span className="caption-2 text-haze">MERUS is now in</span>
        <span className="relative h-6 flex-1 overflow-hidden text-left">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={a.code}
              initial={reduce ? { opacity: 0 } : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: -24, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="body-1 absolute inset-0">
              {a.name}
              {a.region !== a.name ? <span className="caption-2 ml-2 text-haze">{a.region}</span> : null}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="size-2 rounded-full bg-[#3ddc84]" aria-hidden />
        <CaretRight size={16} className="text-haze" aria-hidden />
      </button>
    </div>
  );
}

/* E. Chips: a straight navy strip. */
function ChipsMarquee() {
  const { openArea } = useAreas();
  const t = useT();
  return (
    <div className="flex h-14 items-stretch overflow-hidden bg-navy text-white">
      <span className="flex flex-none items-center bg-navy-2 px-4 md:px-6">
        <LiveLabel />
      </span>
      <Marquee speed={60} pauseOnHover={false} gap="0rem" className="min-w-0 flex-1 items-center">
        <Items />
      </Marquee>
      <button type="button" onClick={() => openArea()} className="caption-3 hidden flex-none items-center gap-2 bg-navy-2 px-6 transition-colors duration-300 ease-base hover:bg-navy-3 md:flex">
        <Image src="/img/3d/pin.png" alt="" width={20} height={20} />
        {t("areas.check")}
      </button>
    </div>
  );
}


/* F. Wave: a tape that flows along an S curve. */
function WaveMarquee() {
  const { areas, openArea } = useAreas();
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<SVGTextPathElement>(null);
  const [w, setW] = useState(1440);
  const reduce = useReducedMotion();
  const H = 96;
  const id = "merus-wave";

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(360, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // One loop of words.
  const unit = areas
    .flatMap((a) => [`${a.name}${a.region !== a.name ? `, ${a.region}` : ""}`, "Live now"])
    .concat(["Rides", "Parcels", "Fare up front", "No cash"])
    .join("  ·  ");
  const line = Array.from({ length: 8 }, () => unit).join("  ·  ");

  const d = `M-60 ${H * 0.62} C ${w * 0.18} ${H * 0.95}, ${w * 0.32} ${H * 0.1}, ${w * 0.5} ${H * 0.42} S ${w * 0.82} ${H * 0.78}, ${w + 60} ${H * 0.3}`;
  const shift = (dy: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${x} ${Number(y) + dy}`);

  useEffect(() => {
    const el = text.current;
    if (!el || reduce) return;
    let raf = 0;
    let off = 0;
    let last = performance.now();
    // Length of one unit on the path.
    const probe = document.createElementNS("http://www.w3.org/2000/svg", "text");
    probe.setAttribute("class", "merus-wave-text");
    probe.textContent = unit + "  ·  ";
    el.ownerSVGElement?.appendChild(probe);
    const span = probe.getComputedTextLength() || 600;
    probe.remove();
    const tick = (now: number) => {
      off = (off + (now - last) * 0.05) % span;
      last = now;
      el.setAttribute("startOffset", String(-off));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [unit, reduce, w]);

  if (!areas.length) return null;
  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ height: H }}>
      <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="absolute inset-0" role="img" aria-label={`Live service areas: ${areas.map((a) => a.name).join(", ")}`}>
        <defs>
          <path id={id} d={d} />
        </defs>
        <path d={shift(-22)} fill="none" stroke="#9FB2C8" strokeWidth={1.5} strokeDasharray="2 7" strokeLinecap="round" />
        <path d={shift(22)} fill="none" stroke="#9FB2C8" strokeWidth={1.5} strokeDasharray="2 7" strokeLinecap="round" />
        <use href={`#${id}`} fill="none" stroke="#041F3C" strokeWidth={30} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#F66001" strokeWidth={3} strokeLinecap="round" strokeDasharray={`${w * 0.06} ${w * 2}`} strokeDashoffset={-w * 0.03} transform="translate(0 26)" />
        <text className="merus-wave-text" dy="5" fill="#FFFFFF">
          <textPath ref={text} href={`#${id}`} startOffset="0">
            {line}
          </textPath>
        </text>
      </svg>
      <button type="button" onClick={() => openArea()} className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember">
        <span className="sr-only">See the live service areas</span>
      </button>
    </div>
  );
}


/* G. Wrap: a tape glued to the header, with 3D icons. */
type Box = { w: number; l: number; r: number; b: number; top: number; round: number };

const HALF = 15;

function trace(box: Box) {
  const y = 12 + HALF;
  const lx = box.l - HALF + 1;
  const rx = box.r + HALF - 1;
  const by = box.b + HALF - 1;
  const c1 = 12;
  const c2 = box.round + HALF;
  return [
    `M-60 ${y}`,
    `H${lx - c1}`,
    `Q${lx} ${y} ${lx} ${y + c1}`,
    `V${by - c2}`,
    `Q${lx} ${by} ${lx + c2} ${by}`,
    `H${rx - c2}`,
    `Q${rx} ${by} ${rx} ${by - c2}`,
    `V${y + c1}`,
    `Q${rx} ${y} ${rx + c1} ${y}`,
    `H${box.w + 60}`,
  ].join(" ");
}

type Piece = { kind: "text"; s: string } | { kind: "icon"; src: string };

function WrapMarquee() {
  const { areas, openArea } = useAreas();
  const [box, setBox] = useState<Box | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const self = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const id = "merus-wrap";

  useLayoutEffect(() => {
    const measure = () => {
      const tab = document.getElementById("site-tab");
      if (!tab) return;
      const r = tab.getBoundingClientRect();
      const y = window.scrollY;
      const top = (self.current?.getBoundingClientRect().top ?? 0) + y;
      const round = parseFloat(getComputedStyle(tab).borderBottomLeftRadius) || 28;
      // The header is sticky, so its bottom matches its place at the page top.
      setBox({ w: document.documentElement.clientWidth, l: r.left, r: r.right, b: r.bottom, top, round });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    const tab = document.getElementById("site-tab");
    if (tab) ro.observe(tab);
    return () => ro.disconnect();
  }, []);

  // Icon, words, icon, words.
  const pieces: Piece[] = [
    ...areas.flatMap((a, i): Piece[] => [
      { kind: "icon", src: i % 2 ? "/img/3d/taxi-pin.png" : "/img/3d/pin.png" },
      { kind: "text", s: `${a.name}${a.region !== a.name ? `, ${a.region}` : ""} · Live now` },
    ]),
    { kind: "icon", src: "/img/3d/car.png" },
    { kind: "text", s: "Car rides" },
    { kind: "icon", src: "/img/3d/box.png" },
    { kind: "text", s: "Parcels by bike or car" },
    { kind: "icon", src: "/img/3d/wallet.png" },
    { kind: "text", s: "Fare up front, no cash" },
    { kind: "icon", src: "/img/3d/shield.png" },
    { kind: "text", s: "SOS on every trip" },
  ];
  const reps = 4;
  const all = Array.from({ length: reps }, () => pieces).flat();

  useEffect(() => {
    const root = svg.current;
    if (!root || !box) return;
    const path = root.querySelector<SVGPathElement>(`#${id}`);
    const nodes = Array.from(root.querySelectorAll<SVGGraphicsElement>("[data-piece]"));
    if (!path || !nodes.length) return;
    const L = path.getTotalLength();
    // Width of each piece along the tape.
    const ICON = 22;
    const GAP = 12;
    const widths = nodes.map((n) => (n.dataset.piece === "icon" ? ICON + GAP : ((n as SVGTextElement).getComputedTextLength?.() || 80) + GAP * 1.5));
    const starts: number[] = [];
    widths.reduce((acc, w) => (starts.push(acc), acc + w), 0);
    const total = widths.reduce((a, b) => a + b, 0);
    let off = 0;
    let last = performance.now();
    let raf = 0;
    const place = () => {
      nodes.forEach((n, i) => {
        let p = (((starts[i] - off) % total) + total) % total;
        if (p > L) p -= total;
        if (n.dataset.piece === "icon") {
          const at = Math.min(Math.max(p + ICON / 2, 0), L);
          const a = path.getPointAtLength(at);
          const b2 = path.getPointAtLength(Math.min(at + 1, L));
          const deg = (Math.atan2(b2.y - a.y, b2.x - a.x) * 180) / Math.PI;
          n.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${deg}) translate(${-ICON / 2} ${-ICON / 2})`);
          n.style.opacity = p < -ICON || p > L ? "0" : "1";
        } else {
          n.querySelector("textPath")?.setAttribute("startOffset", String(p));
        }
      });
    };
    const tick = (now: number) => {
      off = (off + (now - last) * 0.045) % total;
      last = now;
      place();
      raf = requestAnimationFrame(tick);
    };
    place();
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [box, reduce, all.length]);

  if (!areas.length) return null;
  const H = box ? box.b + HALF * 2 + 4 : 120;
  const tape = box ? trace(box) : "";

  return (
    <div ref={self} className="pointer-events-none relative z-30 h-8">
      <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: box ? Math.max(H, box.top + 32) : 120 }}>
        {box ? (
          <svg ref={svg} width={box.w} height={Math.max(H, box.top + 32)} viewBox={`0 0 ${box.w} ${Math.max(H, box.top + 32)}`} className="absolute left-0 top-0" role="img" aria-label={`Live service areas: ${areas.map((a) => a.name).join(", ")}`}>
            <defs>
              <path id={id} d={tape} />
            </defs>
            <use href={`#${id}`} fill="none" stroke="#041F3C" strokeWidth={HALF * 2} strokeLinejoin="round" />
            {all.map((p, i) =>
              p.kind === "icon" ? (
                <image key={i} data-piece="icon" href={p.src} width={22} height={22} style={{ opacity: 0 }} />
              ) : (
                <text key={i} data-piece="text" className="merus-wave-text" dy="4.5" fill="#FFFFFF">
                  <textPath href={`#${id}`} startOffset="-9999">
                    {p.s}
                  </textPath>
                </text>
              ),
            )}
          </svg>
        ) : null}
      </div>
      <button type="button" onClick={() => openArea()} className="pointer-events-auto absolute inset-x-0 bottom-0 h-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember">
        <span className="sr-only">See the live service areas</span>
      </button>
    </div>
  );
}


/* H. Line: a straight strip above the header. */
function LineMarquee() {
  const { areas, openArea } = useAreas();
  const t = useT();
  const items: { icon: string; text: string; area?: string }[] = [
    ...areas.map((a, i) => ({ icon: i % 2 ? "/img/3d/taxi-pin.png" : "/img/3d/pin.png", text: `${a.name}${a.region !== a.name ? `, ${a.region}` : ""} · Live now`, area: a.code })),
    { icon: "/img/3d/car.png", text: "Car rides across town" },
    { icon: "/img/3d/scooter.png", text: "Parcels by bike or car" },
    { icon: "/img/3d/wallet.png", text: "Fare up front, no cash" },
    { icon: "/img/3d/shield.png", text: "SOS on every trip" },
  ];
  const loop = [...items, ...items];
  return (
    <div className="relative z-50 flex h-7 items-stretch overflow-hidden border-b border-white/5 bg-[#021327] text-white">
      <span className="caption-4 flex flex-none items-center gap-1.5 bg-[#0a2440] px-3 font-semibold">
        <span className="relative size-1.5" aria-hidden>
          <span className="motion-loop absolute inset-0 rounded-full bg-[#3ddc84] [animation:merus-ping_2s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
          <span className="absolute inset-0 rounded-full bg-[#3ddc84]" />
        </span>
        <span className="hidden sm:inline">{t("areas.live")}</span>
      </span>
      <Marquee speed={48} pauseOnHover={false} gap="0rem" className="min-w-0 flex-1 items-center">
        <span className="flex items-center">
          {loop.map((it, i) => (
            <button
              key={i}
              type="button"
              onClick={() => openArea(it.area)}
              className="caption-4 flex items-center gap-1.5 whitespace-nowrap px-4 text-haze transition-colors duration-300 ease-base hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember">
              <Bob src={it.icon} size={14} delay={(i % 4) * 300} />
              <span className={it.area ? "font-semibold text-mist" : undefined}>{it.text}</span>
              <span className="ml-2.5 size-[3px] rounded-full bg-ember/70" aria-hidden />
            </button>
          ))}
        </span>
      </Marquee>
    </div>
  );
}

export const MARQUEES: { id: MarqueeStyle; name: string; note: string; render: () => ReactNode }[] = [
  { id: "line", name: "H · Line", note: "A straight navy strip above the header with 3D icons. The header sits right under it.", render: () => <LineMarquee /> },
  { id: "wrap", name: "G · Wrap", note: "A navy tape glued to the header: under the band, around the tab and on to the right, with 3D icons riding along.", render: () => <WrapMarquee /> },
  { id: "wave", name: "F · Wave", note: "A navy tape flows along an S curve with dotted guide lines, like a route on a map.", render: () => <WaveMarquee /> },
  { id: "curve", name: "A · Curve", note: "A navy band with a curved edge. The areas ride along the arc.", render: () => <CurveMarquee /> },
  { id: "awning", name: "B · Awning", note: "A scalloped navy and white awning hangs under the strip.", render: () => <AwningMarquee /> },
  { id: "ribbon", name: "C · Ribbon", note: "Two tilted tapes cross and move in opposite directions.", render: () => <RibbonMarquee /> },
  { id: "ticker", name: "D · App ticker", note: "The pill from the app home screen. One area at a time.", render: () => <TickerMarquee /> },
  { id: "chips", name: "E · Chips", note: "A straight navy strip with area chips and facts.", render: () => <ChipsMarquee /> },
];

export function AreaStrip({ style }: { style: MarqueeStyle }) {
  const { areas } = useAreas();
  if (!areas.length) return null;
  const m = MARQUEES.find((x) => x.id === style) ?? MARQUEES[0];
  return <div className={style === "wave" ? "bg-white" : undefined}>{m.render()}</div>;
}
