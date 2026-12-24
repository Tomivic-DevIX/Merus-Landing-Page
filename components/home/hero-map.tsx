"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "mapbox-gl/dist/mapbox-gl.css";

import { isLowEnd, runWhileVisible } from "@/lib/loop";
import { MapReveal } from "@/components/site/map-reveal";
import { cn } from "@/lib/utils";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

// A long, nearly straight stretch of the A1 (Lagos to Ogbomosho road) through Ilorin, from Mapbox Directions.
const ROAD: [number, number][] = [[4.48374,8.41944],[4.48449,8.42036],[4.48538,8.4214],[4.48692,8.42319],[4.48772,8.42412],[4.4885,8.42502],[4.4899,8.42665],[4.49079,8.42768],[4.49136,8.42832],[4.49282,8.42997],[4.49398,8.43126],[4.49491,8.43226],[4.49561,8.43309],[4.49751,8.43528],[4.49811,8.436],[4.49842,8.43638],[4.50089,8.4393],[4.50218,8.44088],[4.50291,8.44186],[4.50392,8.44307],[4.50663,8.44625],[4.50722,8.44694],[4.50841,8.44832],[4.51041,8.45072],[4.51249,8.4531],[4.51358,8.45437],[4.51693,8.4583],[4.51835,8.45993],[4.51893,8.46059],[4.52047,8.46238],[4.5208,8.46283],[4.52122,8.46331],[4.52215,8.46437],[4.52254,8.46476],[4.52532,8.46804],[4.5273,8.47039],[4.52857,8.47191],[4.53088,8.47457],[4.53317,8.4773]];
/** One ride from A to B, then a short fade and the next ride. */
const DRIVE_MS = 150000;
const FADE_MS = 700;

const toRad = (d: number) => (d * Math.PI) / 180;
function metres(a: [number, number], b: [number, number]) {
  const R = 6371000;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function bearing(a: [number, number], b: [number, number]) {
  const y = Math.sin(toRad(b[0] - a[0])) * Math.cos(toRad(b[1]));
  const x = Math.cos(toRad(a[1])) * Math.sin(toRad(b[1])) - Math.sin(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.cos(toRad(b[0] - a[0]));
  return (Math.atan2(y, x) * 180) / Math.PI;
}

/**
 * A night view of Ilorin, close in, following a car along a real route.
 * Sits behind the hero. Shows nothing when there is no token or the map fails, so the hero
 * keeps its plain background.
 */
export function HeroMap({ className, anchor }: { className?: string; anchor?: { x: number; y: number; hide?: boolean } | null }) {
  const box = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // Where on screen the rider sits, measured by the hero: the middle of the open gap between the words and the cards.
  const spot = useRef(anchor);
  const repad = useRef<() => void>(() => {});
  useEffect(() => {
    spot.current = anchor;
    repad.current();
  }, [anchor]);

  useEffect(() => {
    const el = box.current;
    if (!el || !TOKEN) return;
    let gone = false;
    let instance: { remove: () => void } | null = null;
    let unwatch = () => {};

    import("mapbox-gl").then(({ default: mapboxgl }) => {
      if (gone) return;
      mapboxgl.accessToken = TOKEN;
      const path = ROAD;
      const marks = [0];
      for (let i = 1; i < path.length; i++) marks.push(marks[i - 1] + metres(path[i - 1], path[i]));
      const total = marks[marks.length - 1];
      const at = (d: number): { p: [number, number]; i: number } => {
        const i = Math.max(1, marks.findIndex((m) => m >= d));
        const f = (d - marks[i - 1]) / Math.max(1, marks[i] - marks[i - 1]);
        const a = path[i - 1];
        const b = path[i];
        return { p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], i };
      };
      // A heading that looks ahead, so the camera turns early and gently.
      const headingAt = (d: number) => bearing(at(Math.max(0, d - 40)).p, at(Math.min(total, d + 120)).p);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const low = isLowEnd();
      let map: mapboxgl.Map;
      try {
        map = new mapboxgl.Map({
          container: el,
          style: "mapbox://styles/mapbox/standard",
          config: { basemap: { lightPreset: "night", showPointOfInterestLabels: false, showTransitLabels: false, showPlaceLabels: true, showRoadLabels: true, ...(low ? { show3dObjects: false } : {}) } },
          center: path[0],
          zoom: 16,
          pitch: 70,
          bearing: headingAt(0),
          interactive: false,
          attributionControl: false,
          logoPosition: "bottom-left",
          fadeDuration: 0,
          antialias: !low,
          maxTileCacheSize: 60,
        });
      } catch {
        return;
      }
      instance = map;
      map.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-left");
      // Keep the car in the open band below the words, not behind them.
      const pad = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        const a = spot.current ?? { x: w >= 900 ? 0.75 : 0.5, y: w >= 900 ? 0.58 : 0.645 };
        // Shift the map's centre to the measured spot.
        const top = Math.max(0, Math.round(h * (2 * a.y - 1)));
        const bottom = Math.max(0, Math.round(h * (1 - 2 * a.y)));
        const left = Math.max(0, Math.round(w * (2 * a.x - 1)));
        const right = Math.max(0, Math.round(w * (1 - 2 * a.x)));
        map.setPadding({ top, bottom, left, right });
      };
      pad();
      repad.current = pad;
      map.on("resize", pad);
      map.on("error", () => {
        if (!map.loaded()) setReady(false);
      });

      // The app's own route pins, A for pickup and B for destination, with their labels.
      const pin = (src: string, tag: string, tone: string) => {
        const el = document.createElement("div");
        el.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px";
        el.innerHTML = `<span style="font:600 11px/1 var(--font-sans),system-ui;color:#fff;background:${tone};padding:5px 9px;border-radius:9999px;box-shadow:0 4px 12px rgba(0,0,0,.35)">${tag}</span><img src="${src}" alt="" width="40" height="46" style="display:block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4))" />`;
        return el;
      };
      new mapboxgl.Marker({ element: pin("/img/app/pin-start.png", "Pickup", "#041F3C"), anchor: "bottom" }).setLngLat(path[0]).addTo(map);
      new mapboxgl.Marker({ element: pin("/img/app/pin-finish.png", "Destination", "#F66001"), anchor: "bottom" }).setLngLat(path[path.length - 1]).addTo(map);

      map.on("load", () => {
        map.addSource("route", { type: "geojson", lineMetrics: true, data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: path } } });
        map.addLayer({ id: "route-glow", type: "line", source: "route", slot: "middle", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": 26, "line-opacity": 0.45, "line-blur": 8, "line-emissive-strength": 1 } });
        map.addLayer({
          id: "route",
          type: "line",
          source: "route",
          slot: "middle",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-width": 10, "line-gradient": ["interpolate", ["linear"], ["line-progress"], 0, "#F66001", 1, "#FF9A4D"], "line-trim-offset": [0, 0], "line-emissive-strength": 1 },
        });
        setReady(true);

        // Put the rider exactly on its point of the route, turned the way the road runs on screen.
        let here = at(0).p;
        let tilt = 0;
        const place = () => {
          const r = rider.current;
          if (!r) return;
          const q = map.project(here);
          r.style.transform = `translate3d(${q.x}px, ${q.y}px, 0) translate(-50%, -92%) rotate(${tilt}deg)`;
        };
        map.on("resize", place);
        place();

        if (still) {
          const d = total * 0.45;
          here = at(d).p;
          map.jumpTo({ center: here, bearing: headingAt(d), zoom: 17, pitch: 58 });
          place();
          return;
        }

        let t = 0;
        let heading = headingAt(0);
        let spare = 0;
        unwatch = runWhileVisible(el, (dt) => {
          // At most about 60 moves a second, even on fast screens: smooth, and half the work at 120 Hz.
          spare += dt;
          if (spare < 15) return;
          const step = spare;
          spare = 0;
          t = (t + step) % DRIVE_MS;
          const d = total * (t / DRIVE_MS);
          here = at(d).p;
          // Fade out just before B, and back in at A.
          const fade = String(Math.max(0, Math.min(1, t / FADE_MS, (DRIVE_MS - t) / FADE_MS)));
          el.style.opacity = fade;
          if (rider.current) rider.current.style.opacity = fade;
          const target = headingAt(d);
          // A steady turning rate, whatever the frame rate.
          heading += (((target - heading + 540) % 360) - 180) * (1 - Math.exp(-step / 450));
          // The road runs up the screen and the rider rides away along it, the way the app shows a trip.
          map.jumpTo({ center: here, bearing: heading, pitch: 58, zoom: 17 });
          const road = bearing(at(Math.max(0, d - 8)).p, at(Math.min(total, d + 12)).p);
          tilt = Math.max(-30, Math.min(30, ((road - heading + 540) % 360) - 180));
          place();
        });
      });
    });

    return () => {
      gone = true;
      unwatch();
      instance?.remove();
    };
  }, []);

  if (!TOKEN) return null;
  // Mapbox styles its container as position: relative, so the map lives in an inner box.
  return (
    <div aria-hidden className={className}>
      <MapReveal ready={ready} tone="night">
        <div ref={box} className="size-full" />
        {/* The rider is placed on its point of the route every frame, so it always sits on the line. */}
        <div className={cn("pointer-events-none absolute left-0 top-0 origin-[50%_92%] transition-opacity duration-300 ease-out will-change-transform", anchor?.hide && "!opacity-0")}>
          <div ref={rider} className="origin-[50%_92%]">
            <span className="absolute bottom-[2%] left-1/2 h-3 w-9 -translate-x-1/2 rounded-[50%] bg-black/55 blur-[3px]" />
            <Image src="/img/app/bike-rear.png" alt="" width={224} height={480} priority className="relative h-auto w-9 md:w-10" />
          </div>
        </div>
      </MapReveal>
    </div>
  );
}
