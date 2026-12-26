"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CarFront, Package } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import "mapbox-gl/dist/mapbox-gl.css";

import { decode, follow, gap, smooth, STADIUM_TO_SABO, type LngLat } from "@/lib/route";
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

const PIN_SCALE = 3;

/** A pin with its label above it, drawn once as a picture for the map. */
async function drawPin(src: string, tag: string, tone: string, family: string) {
  const img = new window.Image();
  img.src = src;
  const font = `600 11px ${family}`;
  await Promise.all([img.decode(), document.fonts.load(font, tag).catch(() => null)]);
  const canvas = document.createElement("canvas");
  const c = canvas.getContext("2d")!;
  c.font = font;
  const pill = Math.ceil(c.measureText(tag).width) + 18;
  const w = pill + 24;
  const h = 78;
  canvas.width = w * PIN_SCALE;
  canvas.height = h * PIN_SCALE;
  c.scale(PIN_SCALE, PIN_SCALE);
  c.shadowColor = "rgba(4,31,60,0.28)";
  c.shadowBlur = 10 * PIN_SCALE;
  c.shadowOffsetY = 4 * PIN_SCALE;
  c.fillStyle = tone;
  c.beginPath();
  c.roundRect(12, 8, pill, 22, 11);
  c.fill();
  c.shadowBlur = 6 * PIN_SCALE;
  c.drawImage(img, w / 2 - 17, 34, 34, 40);
  c.shadowColor = "transparent";
  c.fillStyle = "#fff";
  c.font = font;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(tag, w / 2, 19.5);
  return c.getImageData(0, 0, canvas.width, canvas.height);
}

/**
 * Says whether to draw on this screen refresh. It draws on every one, up to 120 a second.
 * If a device cannot keep up, it first drops the 3D buildings (`lighten`), then draws every second refresh.
 */
function pacer(lighten: () => void) {
  const gaps: number[] = [];
  let refresh = 1000 / 60;
  let skip = 180; // The first seconds are busy with loading, so they do not count.
  let bad = 0;
  let level = 0;
  let odd = false;
  return (dt: number) => {
    if (skip > 0) skip--;
    else if (level < 2 && gaps.push(dt) === 90) {
      gaps.sort((a, b) => a - b);
      refresh = Math.min(refresh, Math.max(4, gaps[9]));
      const late = gaps.filter((g) => g > refresh * 1.5).length;
      gaps.length = 0;
      bad = late > 22 ? bad + 1 : 0;
      if (bad === 2) {
        bad = 0;
        // A fast screen can halve its rate and still show 60 a second, so it keeps the buildings.
        if (level === 0 && refresh > 12) {
          level = 1;
          lighten();
        } else level = 2;
      }
    }
    odd = !odd;
    return level < 2 || odd;
  };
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
          const route = follow(smooth(decode(STADIUM_TO_SABO)));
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
            // Street and place names fade in and out instead of blinking.
            fadeDuration: 300,
            antialias: !low,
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

          // The app's own A and B pins, drawn by the map itself so they never drift from the street.
          const font = getComputedStyle(el).fontFamily;
          const pins = Promise.all([drawPin("/img/app/pin-start.png", "Pickup", "#041F3C", font), drawPin("/img/app/pin-finish.png", "Destination", "#F66001", font)]).catch(() => null);

          map.on("load", () => {
            // Daylight without cast shadows: drawing those every frame was over half of the map's work.
            map.setLights([
              { id: "sky", type: "ambient", properties: { color: "#ffffff", intensity: 0.8 } },
              { id: "sun", type: "directional", properties: { color: "#ffffff", intensity: 0.3, direction: [210, 30], "cast-shadows": false } },
            ]);
            map.addSource("come", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: slice(dStart, dPick) } } });
            map.addSource("trip", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: slice(dPick, route.total) } } });
            // The way to the pickup in navy dots, the trip itself in orange: like the app.
            map.addLayer({ id: "come-dots", type: "line", source: "come", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#041F3C", "line-width": 4.5, "line-dasharray": [0, 2], "line-emissive-strength": 1 } });
            map.addLayer({ id: "trip-halo", type: "line", source: "trip", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": 14, "line-opacity": 0.2, "line-emissive-strength": 1 } });
            map.addLayer({ id: "trip-dots", type: "line", source: "trip", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": 5, "line-dasharray": [0, 2], "line-emissive-strength": 1 } });
            void pins.then((images) => {
              if (gone || !images) return;
              images.forEach((image, i) => map.addImage(`pin-${i}`, image, { pixelRatio: PIN_SCALE }));
              const stops = [route.at(dPick), route.at(route.total)];
              map.addSource("stops", { type: "geojson", data: { type: "FeatureCollection", features: stops.map((p, i) => ({ type: "Feature" as const, properties: { icon: `pin-${i}` }, geometry: { type: "Point" as const, coordinates: p } })) } });
              map.addLayer({ id: "stops", type: "symbol", source: "stops", slot: "top", layout: { "icon-image": ["get", "icon"], "icon-anchor": "bottom", "icon-allow-overlap": true, "icon-padding": 6 }, paint: { "icon-emissive-strength": 1, "icon-occlusion-opacity": 1 } });
            });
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

            const show = (o: number) => {
              const next = o.toFixed(2);
              if (next === shown) return;
              shown = next;
              el.style.opacity = next;
              if (car.current) car.current.style.opacity = next;
            };
            const pace = pacer(() => map.setConfigProperty("basemap", "show3dObjects", false));
            let shown = "";
            let t = 0;
            let spare = 0;
            let heading = route.heading(dStart);
            let moved = -1;
            let resting = 0;
            let last = -1e9;
            let phase: Phase | null = null;
            show(0);
            stop = runWhileVisible(outer, (dt, now) => {
              spare += dt;
              if (!pace(dt)) return;
              const step = spare;
              spare = 0;
              // Between trips, stay hidden until the streets at the start are drawn again.
              if (resting > 0) {
                resting += step;
                if (resting < 250 || (resting < 3000 && !map.areTilesLoaded())) return;
                resting = 0;
              }
              t += step;
              if (t >= LOOP) {
                t = 0;
                resting = 1;
                heading = route.heading(dStart);
                moved = -1;
                show(0);
              }
              const s = state(t);
              // Turn toward the road ahead at a steady rate, whatever the frame rate.
              const off = gap(heading, route.heading(s.d, 25, 80));
              if (Math.abs(s.d - moved) > 0.001 || Math.abs(off) > 0.02) {
                moved = s.d;
                here = route.at(s.d);
                heading += off * (1 - Math.exp(-step / 450));
                map.jumpTo({ center: here, bearing: heading });
                tilt = Math.max(-30, Math.min(30, gap(heading, route.heading(s.d, 10, 14))));
                place();
              }
              show(Math.max(0, Math.min(1, t / FADE_MS, (LOOP - t) / FADE_MS)));

              if (s.live.phase !== phase || now - last > 500) {
                phase = s.live.phase;
                last = now;
                report.current(s.live);
              }
            }, "0px");
          });
        });
      },
      { rootMargin: "1200px" },
    );
    near.observe(outer);

    return () => {
      gone = true;
      near.disconnect();
      stop();
      instance?.remove();
    };
  }, []);

  return (
    <div ref={wrap} className={cn("absolute inset-0 overflow-hidden bg-[#dbe6f2]", className)}>
      <MapReveal ready={ready}>
        <div ref={box} className="size-full" />
        {/* The vehicle is placed on its point of the route every frame, so it always sits on the line. */}
        <div ref={car} className="pointer-events-none absolute left-0 top-0 origin-[50%_88%] will-change-transform">
          <span className="absolute bottom-[3%] left-1/2 h-2.5 w-[115%] -translate-x-1/2 rounded-[50%] bg-[#041f3c]/30 blur-[3px]" />
          {/* Both are always there, so switching never waits for a picture. */}
          <div className="relative grid items-end justify-items-center">
            {(Object.keys(VEHICLE) as Mode[]).map((id) => {
              const v = VEHICLE[id];
              return <Image key={id} src={v.src} alt="" width={v.w} height={v.h} loading="eager" className={cn("col-start-1 row-start-1 h-auto transition-opacity duration-200 ease-out", v.size, id !== mode && "opacity-0")} />;
            })}
          </div>
        </div>
      </MapReveal>
    </div>
  );
}

const PICKS: LiquidGlassAction[] = [
  { id: "parcel", label: "A parcel", icon: Package },
  { id: "ride", label: "A ride", icon: CarFront },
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
  const [mode, setMode] = useState<Mode>("parcel");
  const [live, setLive] = useState<Live>({ phase: "coming", left: 400, mins: 1, progress: 0.05 });
  const v = VEHICLE[mode];
  const copy = COPY[mode][live.phase](live);

  return (
    <div className="relative h-[580px] overflow-hidden rounded-3xl ring-1 ring-black/5 md:h-[640px]">
      <TripMap mode={mode} onLive={setLive} />

      {/* Pick a ride or a parcel on a light pane over the map. */}
      <div className="absolute right-3 top-3 z-10 md:right-5 md:top-5">
        <LiquidGlassButton
          label={mode === "ride" ? "A ride" : "A parcel"}
          icon={mode === "ride" ? CarFront : Package}
          actions={PICKS}
          onSelect={(id) => setMode(id as Mode)}
          align="end"
          menuWidth={176}
          solid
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
            <div className="h-full origin-left rounded-full bg-ember transition-transform duration-500 ease-linear" style={{ transform: `scaleX(${Math.max(0.03, live.progress)})` }} />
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
