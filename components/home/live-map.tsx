"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CarFront, Package } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import "mapbox-gl/dist/mapbox-gl.css";

import { decode, follow, STADIUM_TO_SABO, turn, type LngLat } from "@/lib/route";
import LiquidGlassButton, { type LiquidGlassAction } from "@/components/kokonutui/liquid-glass-button";
import { isLowEnd, runWhileVisible } from "@/lib/loop";
import { MapReveal } from "@/components/site/map-reveal";
import { cn } from "@/lib/utils";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
const EASE = [0.23, 1, 0.32, 1] as const;

// The trip, as shares of the route: the driver starts here, picks up at A, drops off at B (the end).
const START = 0.2;
const PICKUP = 0.3;
// Map speed in metres a second. Slower than a real map would need, so it reads clearly.
const SPEED = 30;
const PICKUP_MS = 3200;
const ARRIVED_MS = 3600;
const FADE_MS = 600;
// For the minutes shown in the card: about 24 km/h in town.
const METRES_PER_MIN = 400;

export type Mode = "ride" | "parcel";
type Phase = "coming" | "pickup" | "trip" | "arrived";
export type Live = { phase: Phase; left: number; mins: number; progress: number };

const VEHICLE = {
  ride: { src: "/img/app/car-rear.png", w: 320, h: 338, size: "w-[36px] md:w-[40px]", label: "Car", name: "Kunle · Navy Corolla", icon: "/img/3d/car.png" },
  parcel: { src: "/img/app/bike-rear.png", w: 224, h: 480, size: "w-[22px] md:w-[25px]", label: "Bike", name: "Sola · Orange box bike", icon: "/img/3d/motorcycle.png" },
};

const COPY: Record<Mode, Record<Phase, (l: Live) => { title: string; sub: string }>> = {
  ride: {
    coming: (l) => ({ title: `Driver arriving in ${l.mins} min`, sub: `${(l.left / 1000).toFixed(1)} km away · Stadium Road` }),
    pickup: () => ({ title: "Your driver is here", sub: "Meet Kunle at the pickup" }),
    trip: (l) => ({ title: `${l.mins} min to Sabo Line`, sub: `${(l.left / 1000).toFixed(1)} km to go` }),
    arrived: () => ({ title: "You have arrived", sub: "Paid from your wallet" }),
  },
  parcel: {
    coming: (l) => ({ title: `Rider at pickup in ${l.mins} min`, sub: `${(l.left / 1000).toFixed(1)} km away · Stadium Road` }),
    pickup: () => ({ title: "Parcel picked up", sub: "Sola has your parcel" }),
    trip: (l) => ({ title: `Parcel arriving in ${l.mins} min`, sub: `${(l.left / 1000).toFixed(1)} km to Sabo Line` }),
    arrived: () => ({ title: "Parcel delivered", sub: "Handed over with the code" }),
  },
};

/** Distance along a leg for time t of duration T: eases in and out, steady in between. */
function leg(t: number, T: number, L: number) {
  const f = Math.min(1, Math.max(0, t / T));
  const r = 0.15;
  // A trapezoid speed profile, integrated: ramps of r at each end.
  const v = 1 / (1 - r);
  let s: number;
  if (f < r) s = (v * f * f) / (2 * r);
  else if (f > 1 - r) s = 1 - (v * (1 - f) * (1 - f)) / (2 * r);
  else s = (v * r) / 2 + v * (f - r);
  return L * Math.min(1, Math.max(0, s));
}

/** A tilted 3D map of Ilorin that follows the trip, with the app's route, pins and vehicle. */
function TripMap({ mode, onLive, className }: { mode: Mode; onLive: (l: Live) => void; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const report = useRef(onLive);
  useEffect(() => {
    report.current = onLive;
  }, [onLive]);

  useEffect(() => {
    const el = box.current;
    const outer = wrap.current;
    if (!el || !outer || !TOKEN) return;
    let gone = false;
    let instance: { remove: () => void } | null = null;
    let stop = () => {};

    // Load only when the section comes near the screen.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        import("mapbox-gl").then(({ default: mapboxgl }) => {
          if (gone) return;
          mapboxgl.accessToken = TOKEN;
          const path = decode(STADIUM_TO_SABO);
          const route = follow(path);
          const dStart = route.total * START;
          const dPick = route.total * PICKUP;
          const toPick = dPick - dStart;
          const toDrop = route.total - dPick;
          const comeMs = (toPick / SPEED) * 1000;
          const tripMs = (toDrop / SPEED) * 1000;
          const LOOP = comeMs + PICKUP_MS + tripMs + ARRIVED_MS;
          const slice = (a: number, b: number): LngLat[] => {
            const pts: LngLat[] = [];
            for (let d = a; d < b; d += 15) pts.push(route.at(d));
            pts.push(route.at(b));
            return pts;
          };
          const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const low = isLowEnd();

          const map = new mapboxgl.Map({
            container: el,
            style: "mapbox://styles/mapbox/standard",
            config: { basemap: { lightPreset: "day", showPointOfInterestLabels: true, showTransitLabels: false, ...(low ? { show3dObjects: false } : {}) } },
            center: route.at(dStart),
            zoom: 16.4,
            pitch: 52,
            bearing: route.heading(dStart),
            interactive: false,
            attributionControl: false,
            fadeDuration: 0,
            antialias: !low,
            maxTileCacheSize: 60,
          });
          instance = map;
          map.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-right");
          // Keep the vehicle in the open part of the map, clear of the trip card.
          const pad = () => {
            const w = el.clientWidth;
            const h = el.clientHeight;
            map.setPadding(w >= 768 ? { top: Math.round(h * 0.3), bottom: 0, left: 360, right: 0 } : { top: Math.round(h * 0.58), bottom: 0, left: 0, right: 0 });
          };
          pad();
          map.on("resize", pad);

          // The app's own A and B pins with their labels.
          const pin = (src: string, tag: string, tone: string) => {
            const p = document.createElement("div");
            p.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px";
            p.innerHTML = `<span style="font:600 11px/1 var(--font-sans),system-ui;color:#fff;background:${tone};padding:5px 9px;border-radius:9999px;box-shadow:0 4px 12px rgba(4,31,60,.25)">${tag}</span><img src="${src}" alt="" width="34" height="40" style="display:block;filter:drop-shadow(0 6px 6px rgba(4,31,60,.3))" />`;
            return p;
          };
          new mapboxgl.Marker({ element: pin("/img/app/pin-start.png", "Pickup", "#041F3C"), anchor: "bottom" }).setLngLat(route.at(dPick)).addTo(map);
          new mapboxgl.Marker({ element: pin("/img/app/pin-finish.png", "Destination", "#F66001"), anchor: "bottom" }).setLngLat(path[path.length - 1]).addTo(map);

          map.on("load", () => {
            map.addSource("come", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: slice(dStart, dPick) } } });
            map.addSource("trip", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: slice(dPick, route.total) } } });
            // The way to the pickup in navy dots, the trip itself in orange: like the app.
            map.addLayer({ id: "come-dots", type: "line", source: "come", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#041F3C", "line-width": 4.5, "line-dasharray": [0, 2], "line-emissive-strength": 1 } });
            map.addLayer({ id: "trip-halo", type: "line", source: "trip", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": 14, "line-opacity": 0.2, "line-emissive-strength": 1 } });
            map.addLayer({ id: "trip-dots", type: "line", source: "trip", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": 5, "line-dasharray": [0, 2], "line-emissive-strength": 1 } });
            setReady(true);

            const state = (t: number): { d: number; live: Live } => {
              if (t < comeMs) {
                const d = dStart + leg(t, comeMs, toPick);
                const left = dPick - d;
                return { d, live: { phase: "coming", left, mins: Math.max(1, Math.ceil(left / METRES_PER_MIN)), progress: (0.25 * (d - dStart)) / toPick } };
              }
              if (t < comeMs + PICKUP_MS) return { d: dPick, live: { phase: "pickup", left: toDrop, mins: Math.ceil(toDrop / METRES_PER_MIN), progress: 0.25 } };
              const tt = t - comeMs - PICKUP_MS;
              if (tt < tripMs) {
                const d = dPick + leg(tt, tripMs, toDrop);
                const left = route.total - d;
                return { d, live: { phase: "trip", left, mins: Math.max(1, Math.ceil(left / METRES_PER_MIN)), progress: 0.25 + (0.75 * (d - dPick)) / toDrop } };
              }
              return { d: route.total, live: { phase: "arrived", left: 0, mins: 0, progress: 1 } };
            };

            // Put the vehicle exactly on its point of the route, turned the way the road runs on screen.
            let here = route.at(dStart);
            let tilt = 0;
            const place = () => {
              const c = car.current;
              if (!c) return;
              const q = map.project(here);
              c.style.transform = `translate3d(${q.x}px, ${q.y}px, 0) translate(-50%, -88%) rotate(${tilt}deg)`;
            };
            map.on("resize", place);
            place();

            if (still) {
              const s = state(comeMs + PICKUP_MS + tripMs * 0.4);
              here = route.at(s.d);
              map.jumpTo({ center: here, bearing: route.heading(s.d) });
              place();
              report.current(s.live);
              return;
            }

            let t = 0;
            let spare = 0;
            let heading = route.heading(dStart);
            let last = -1e9;
            let phase: Phase | null = null;
            stop = runWhileVisible(outer, (dt, now) => {
              // At most about 60 moves a second, even on fast screens.
              spare += dt;
              if (spare < 15) return;
              const step = spare;
              spare = 0;
              t = (t + step) % LOOP;
              const s = state(t);
              here = route.at(s.d);
              // Turn toward the road ahead at a steady rate, whatever the frame rate.
              heading = turn(heading, route.heading(s.d, 25, 80), 1 - Math.exp(-step / 450));
              map.jumpTo({ center: here, bearing: heading });
              const road = route.heading(s.d, 6, 10);
              tilt = Math.max(-30, Math.min(30, ((road - heading + 540) % 360) - 180));
              place();
              const fade = String(Math.max(0, Math.min(1, t / FADE_MS, (LOOP - t) / FADE_MS)));
              el.style.opacity = fade;
              if (car.current) car.current.style.opacity = fade;

              if (s.live.phase !== phase || now - last > 500) {
                phase = s.live.phase;
                last = now;
                report.current(s.live);
              }
            }, "0px");
          });
        });
      },
      { rootMargin: "400px" },
    );
    near.observe(outer);

    return () => {
      gone = true;
      near.disconnect();
      stop();
      instance?.remove();
    };
  }, []);

  const v = VEHICLE[mode];
  return (
    <div ref={wrap} className={cn("absolute inset-0 overflow-hidden bg-[#dbe6f2]", className)}>
      <MapReveal ready={ready}>
        <div ref={box} className="size-full" />
        {/* The vehicle is placed on its point of the route every frame, so it always sits on the line. */}
        <div ref={car} className="pointer-events-none absolute left-0 top-0 origin-[50%_88%] will-change-transform">
          <span className="absolute bottom-[3%] left-1/2 h-2.5 w-[115%] -translate-x-1/2 rounded-[50%] bg-[#041f3c]/30 blur-[3px]" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={mode} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25, ease: EASE }}>
              <Image src={v.src} alt="" width={v.w} height={v.h} className={cn("relative h-auto", v.size)} />
            </motion.div>
          </AnimatePresence>
        </div>
      </MapReveal>
    </div>
  );
}

const PICKS: LiquidGlassAction[] = [
  { id: "ride", label: "A ride", icon: CarFront },
  { id: "parcel", label: "A parcel", icon: Package },
];

// Half circles cut from the card where its two halves meet, like a ticket.
const NOTCH = 9;
const NOTCH_BOTTOM: CSSProperties = {
  maskImage: `radial-gradient(circle ${NOTCH}px at 0 100%, #0000 98%, #000), radial-gradient(circle ${NOTCH}px at 100% 100%, #0000 98%, #000)`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};
const NOTCH_TOP: CSSProperties = {
  maskImage: `radial-gradient(circle ${NOTCH}px at 0 0, #0000 98%, #000), radial-gradient(circle ${NOTCH}px at 100% 0, #0000 98%, #000)`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

export function LiveMap() {
  const [mode, setMode] = useState<Mode>("ride");
  const [live, setLive] = useState<Live>({ phase: "coming", left: 400, mins: 1, progress: 0.05 });
  const v = VEHICLE[mode];
  const copy = COPY[mode][live.phase](live);

  return (
    <div className="relative h-[580px] overflow-hidden rounded-3xl ring-1 ring-black/5 md:h-[640px]">
      <TripMap mode={mode} onLive={setLive} />

      {/* Pick a ride or a parcel on a pane of glass over the map. */}
      <div className="absolute right-3 top-3 z-10 md:right-5 md:top-5">
        <LiquidGlassButton
          label={mode === "ride" ? "A ride" : "A parcel"}
          icon={mode === "ride" ? CarFront : Package}
          actions={PICKS}
          onSelect={(id) => setMode(id as Mode)}
          align="end"
          menuWidth={176}
          className="text-navy"
        />
      </div>

      {/* The trip card: a small ticket, cut where the two halves meet. */}
      <div className="absolute inset-x-3 top-[72px] drop-shadow-[0_14px_24px_rgba(4,31,60,0.16)] sm:inset-x-auto sm:left-3 sm:top-3 sm:w-[288px] md:left-5 md:top-5">
        <div className="rounded-t-[20px] bg-white px-4 pb-4 pt-4" style={NOTCH_BOTTOM}>
          <div className="min-h-[44px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${mode}-${live.phase}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22, ease: EASE }}>
                <p className="heading-6 text-ink">{copy.title}</p>
                <p className="caption-2 mt-0.5 text-slate">{copy.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
            <div className="h-full origin-left rounded-full bg-ember transition-transform duration-500 ease-out" style={{ transform: `scaleX(${Math.max(0.03, live.progress)})` }} />
          </div>
          <div className="caption-3 mt-3 hidden items-center gap-2 text-ink sm:flex">
            <Image src="/img/app/pin-start.png" alt="" width={12} height={14} className="h-[14px] w-3 flex-none" />
            <span className={cn("truncate", live.phase !== "coming" && "text-slate")}>Stadium Road</span>
            <span aria-hidden className="h-px min-w-4 flex-1 border-t border-dashed border-line" />
            <Image src="/img/app/pin-finish.png" alt="" width={12} height={14} className="h-[14px] w-3 flex-none" />
            <span className={cn("truncate", live.phase === "arrived" && "text-slate")}>Sabo Line</span>
          </div>
        </div>
        <div className="relative rounded-b-[20px] bg-white px-4 pb-3.5 pt-3" style={NOTCH_TOP}>
          <span aria-hidden className="absolute inset-x-4 top-0 border-t border-dashed border-line" />
          <div className="flex items-center gap-3">
            <span className="flex size-9 flex-none items-center justify-center rounded-xl bg-soft">
              <Image src={v.icon} alt="" width={26} height={26} className="size-[26px] object-contain" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="body-6 truncate text-ink">{v.name}</p>
              <p className="caption-4 flex items-center gap-1.5 text-slate">
                <span className="relative size-1.5">
                  <span className="motion-loop absolute inset-0 rounded-full bg-go [animation:merus-ping_2s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
                  <span className="absolute inset-0 rounded-full bg-go" />
                </span>
                Live location
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
