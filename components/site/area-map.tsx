"use client";

import { useEffect, useRef, useState } from "react";
import "mapbox-gl/dist/mapbox-gl.css";

import type { ServiceArea } from "@/lib/area-types";
import { MapReveal } from "@/components/site/map-reveal";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

type Map = import("mapbox-gl").Map;

const bounds = (ring: [number, number][]) => {
  const xs = ring.map((p) => p[0]);
  const ys = ring.map((p) => p[1]);
  return [
    [Math.min(...xs), Math.min(...ys)],
    [Math.max(...xs), Math.max(...ys)],
  ] as [[number, number], [number, number]];
};

/**
 * Every live service area from the MERUS endpoint, drawn on a tilted 3D map.
 * The chosen area is lit in orange and the camera glides to it.
 */
export function AreaMap({ areas, code, className }: { areas: ServiceArea[]; code: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<Map | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !TOKEN) return;
    let gone = false;
    import("mapbox-gl").then(({ default: mapboxgl }) => {
      if (gone) return;
      mapboxgl.accessToken = TOKEN;
      const m = new mapboxgl.Map({
        container: el,
        style: "mapbox://styles/mapbox/standard",
        config: { basemap: { lightPreset: "day", showPointOfInterestLabels: false, showTransitLabels: false } },
        center: [4.55, 8.49],
        zoom: 8,
        pitch: 45,
        bearing: -12,
        attributionControl: false,
        cooperativeGestures: true,
        fadeDuration: 0,
      });
      m.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-left");
      map.current = m;
      m.on("load", () => {
        m.addSource("areas", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: areas
              .filter((a) => a.ring.length)
              .map((a) => ({ type: "Feature" as const, properties: { code: a.code }, geometry: { type: "Polygon" as const, coordinates: [a.ring] } })),
          },
        });
        const on = ["==", ["get", "code"], code];
        m.addLayer({ id: "area-fill", type: "fill", source: "areas", slot: "middle", paint: { "fill-color": ["case", on, "#F66001", "#041F3C"], "fill-opacity": ["case", on, 0.14, 0.06], "fill-emissive-strength": 1 } });
        m.addLayer({ id: "area-glow", type: "line", source: "areas", slot: "top", layout: { "line-join": "round" }, paint: { "line-color": "#F66001", "line-width": ["case", on, 14, 0], "line-opacity": 0.25, "line-blur": 6, "line-emissive-strength": 1 } });
        m.addLayer({ id: "area-line", type: "line", source: "areas", slot: "top", layout: { "line-join": "round" }, paint: { "line-color": ["case", on, "#F66001", "#041F3C"], "line-width": ["case", on, 3.5, 2], "line-dasharray": ["case", on, ["literal", [1, 0]], ["literal", [2, 1.5]]], "line-emissive-strength": 1 } });
        const a = areas.find((x) => x.code === code);
        if (a?.ring.length) m.fitBounds(bounds(a.ring), { padding: 48, pitch: 45, bearing: -12, duration: 0 });
        setReady(true);
      });
    });
    return () => {
      gone = true;
      map.current?.remove();
      map.current = null;
    };
    // The map is built once; the chosen area is handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Light the chosen area and glide to it.
  useEffect(() => {
    const m = map.current;
    if (!m || !ready) return;
    const on = ["==", ["get", "code"], code];
    m.setPaintProperty("area-fill", "fill-color", ["case", on, "#F66001", "#041F3C"]);
    m.setPaintProperty("area-fill", "fill-opacity", ["case", on, 0.14, 0.06]);
    m.setPaintProperty("area-glow", "line-width", ["case", on, 14, 0]);
    m.setPaintProperty("area-line", "line-color", ["case", on, "#F66001", "#041F3C"]);
    m.setPaintProperty("area-line", "line-width", ["case", on, 3.5, 2]);
    const a = areas.find((x) => x.code === code);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (a?.ring.length) m.fitBounds(bounds(a.ring), { padding: 48, pitch: 45, bearing: -12, duration: still ? 0 : 1400, essential: true });
  }, [code, ready, areas]);

  if (!TOKEN) return null;
  return (
    <div aria-hidden className={className}>
      <MapReveal ready={ready}>
        <div ref={box} className="size-full" />
      </MapReveal>
    </div>
  );
}
