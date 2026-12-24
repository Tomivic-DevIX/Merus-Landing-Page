"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CircleNotch, Crosshair, WarningCircle } from "@phosphor-icons/react";
import "mapbox-gl/dist/mapbox-gl.css";

import Link from "@/components/site/local-link";
import type { ServiceArea } from "@/lib/area-types";
import { GET_APP } from "@/lib/site";
import { MapReveal } from "@/components/site/map-reveal";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
const EASE = [0.23, 1, 0.32, 1] as const;
// Stadium Road, Ilorin.
const START: [number, number] = [4.5512, 8.4886];

type Status = "moving" | "looking" | "ready" | "error";
type Spot = { name: string; place: string; inside: boolean | null; area: string | null };

/**
 * Setting a pickup the way the app does: drag the map under a fixed pin. The pin lifts while the map moves,
 * drops when it stops, and the street address and service area roll in.
 */
export function PickupPicker({ areas, className }: { areas: ServiceArea[]; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("mapbox-gl").Map | null>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Status>("looking");
  const [spot, setSpot] = useState<Spot | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [locating, setLocating] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const ask = useRef<AbortController | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || !TOKEN) return;
    let gone = false;
    let started = false;

    // Look up the street and the service area for the point under the pin.
    const lookUp = async (lng: number, lat: number) => {
      ask.current?.abort();
      const ctrl = new AbortController();
      ask.current = ctrl;
      setStatus("looking");
      try {
        const [geo, area] = await Promise.all([
          fetch(`https://api.mapbox.com/search/geocode/v6/reverse?longitude=${lng}&latitude=${lat}&limit=1&access_token=${TOKEN}`, { signal: ctrl.signal }).then((r) => r.json()),
          fetch(`/api/areas/check?lat=${lat.toFixed(5)}&lng=${lng.toFixed(5)}`, { signal: ctrl.signal }).then((r) => r.json()),
        ]);
        const f = geo?.features?.[0]?.properties;
        setSpot({
          name: f?.name || "Pinned location",
          place: f?.place_formatted || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          inside: typeof area?.inside === "boolean" ? area.inside : null,
          area: area?.area ?? null,
        });
        setStatus("ready");
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setStatus("error");
      }
    };

    // Build the map only when it comes near the screen.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        near.disconnect();
        import("mapbox-gl").then(({ default: mapboxgl }) => {
          if (gone) return;
          mapboxgl.accessToken = TOKEN;
          const map = new mapboxgl.Map({
            container: el,
            style: "mapbox://styles/mapbox/standard",
            config: { basemap: { lightPreset: "day", showPointOfInterestLabels: true, showTransitLabels: false } },
            center: START,
            zoom: 16.6,
            pitch: 40,
            bearing: -10,
            attributionControl: false,
            scrollZoom: false,
            dragRotate: false,
            pitchWithRotate: false,
            touchPitch: false,
            fadeDuration: 0,
          });
          map.touchZoomRotate.disableRotation();
          map.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-left");
          mapRef.current = map;
          map.on("load", () => {
            setReady(true);
            lookUp(START[0], START[1]);
          });
          map.on("movestart", (ev) => {
            if (!("originalEvent" in ev) || !ev.originalEvent) return;
            ask.current?.abort();
            setConfirmed(false);
            setNote(null);
            setStatus("moving");
          });
          map.on("moveend", () => {
            const c = map.getCenter();
            lookUp(c.lng, c.lat);
          });
        });
      },
      { rootMargin: "300px" },
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      ask.current?.abort();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  const locate = () => {
    if (!navigator.geolocation) {
      setNote("Your browser cannot share your location.");
      return;
    }
    setLocating(true);
    setNote(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setConfirmed(false);
        setStatus("moving");
        mapRef.current?.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 16.6, duration: reduce ? 0 : 1400, essential: true });
      },
      () => {
        setLocating(false);
        setNote("We could not get your location. Drag the map instead.");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const lifted = status === "moving";
  const areaName = areas.find((a) => a.code === spot?.area)?.name ?? spot?.area ?? null;
  const outside = status === "ready" && spot?.inside === false;
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.42, bounce: 0.3 };

  return (
    <div className={cn("w-full overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-[0_24px_48px_rgba(4,31,60,0.08)]", className)}>
      <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#dbe6f2] md:h-[380px]">
        <MapReveal ready={ready}>
          <div ref={box} aria-label="Pickup map. Drag the map to move your pickup." role="application" className="size-full cursor-grab active:cursor-grabbing" />
        </MapReveal>

        {/* The pin stays in the middle; its shadow stays on the street while it lifts. */}
        <div className="pointer-events-none absolute left-1/2 top-1/2">
          <motion.span
            animate={{ opacity: lifted ? 0.18 : 0.4, scaleX: lifted ? 0.6 : 1 }}
            initial={false}
            transition={spring}
            className="absolute -left-[9px] -top-[3px] block h-[6px] w-[18px] rounded-[50%] bg-[#041f3c] blur-[1px]"
          />
          <motion.div animate={{ y: lifted ? -16 : 0 }} initial={false} transition={spring} className="absolute bottom-0 left-0 flex -translate-x-1/2 flex-col items-center gap-1">
            <span className="caption-4 whitespace-nowrap rounded-full bg-navy px-2.5 py-1 font-semibold text-white shadow-[0_4px_12px_rgba(4,31,60,0.25)]">Pickup</span>
            <Image src="/img/app/pin-start.png" alt="" width={36} height={42} priority className="h-[42px] w-9 drop-shadow-[0_4px_6px_rgba(4,31,60,0.3)]" />
          </motion.div>
        </div>

        <button
          type="button"
          onClick={locate}
          aria-label="Use my location"
          className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-white text-navy shadow-[0_2px_8px_rgba(4,31,60,0.2)] transition-colors duration-150 ease-out hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
          {locating ? <CircleNotch size={18} className="animate-spin" aria-hidden /> : <Crosshair size={18} weight="bold" aria-hidden />}
        </button>
      </div>

      {/* The address under the pin. */}
      <div className="flex items-center gap-3 px-3 pb-1 pt-3">
        <div aria-live="polite" className="relative h-11 min-w-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={status === "ready" ? `${spot?.name}-${spot?.place}` : status}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.18, ease: EASE }}
              className="absolute inset-0 flex flex-col justify-center">
              {status === "ready" && spot ? (
                <>
                  <p className="body-5 truncate text-ink" title={spot.name}>{spot.name}</p>
                  <p className="caption-4 truncate text-slate" title={spot.place}>{spot.place}</p>
                </>
              ) : (
                <p className="body-6 text-slate">{status === "moving" ? "Move the map to set your pickup" : status === "error" ? "Could not find this street. Try moving the pin." : "Finding the street…"}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        {status === "ready" && spot?.inside !== null ? (
          <span className={cn("caption-4 flex flex-none items-center gap-1 rounded-full px-2.5 py-1", spot?.inside ? "bg-[#e3f5ea] text-[#11733b]" : "bg-[#fff4e5] text-[#9a5b00]")}>
            {spot?.inside ? <Check size={12} weight="bold" aria-hidden /> : <WarningCircle size={12} weight="bold" aria-hidden />}
            {spot?.inside ? `In ${areaName ?? "our area"}` : "Not covered yet"}
          </span>
        ) : null}
      </div>
      {note ? <p className="caption-3 px-3 text-[#9a5b00]">{note}</p> : null}

      <div className="p-1 pt-2">
        {confirmed ? (
          <Link
            href={GET_APP}
            className="button-md flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-go text-white transition-colors duration-200 ease-out active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2">
            <Check size={18} weight="bold" aria-hidden />
            Pickup set · continue in the app
          </Link>
        ) : (
          <button
            type="button"
            disabled={status !== "ready" || outside}
            onClick={() => setConfirmed(true)}
            className={cn(glassClass("navy"), "flex w-full disabled:cursor-not-allowed disabled:opacity-40")}>
<GlassSurface tone="navy" />
            {outside ? "We are not in this area yet" : "Confirm pickup"}
          </button>
        )}
      </div>
    </div>
  );
}
