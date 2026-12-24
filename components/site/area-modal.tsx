"use client";

import { useState, type FormEvent } from "react";
import { Car, CheckCircle, Crosshair, Package, WarningCircle } from "@phosphor-icons/react";

import { CenterMorphModal, CenterMorphModalContent } from "@/components/motion/center-morph-modal";
import type { ServiceArea } from "@/lib/area-types";
import { GET_APP } from "@/lib/site";
import Link from "./local-link";
import { cn } from "@/lib/utils";
import { AreaMap } from "./area-map";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";

type Result = { inside: boolean; area: string | null; label: string | null } | { error: string };

export function AreaModal({
  areas,
  open,
  onOpenChange,
  code,
  onCode,
}: {
  areas: ServiceArea[];
  open: boolean;
  onOpenChange: (v: boolean) => void;
  code?: string;
  onCode: (c: string) => void;
}) {
  const area = areas.find((a) => a.code === code) ?? areas[0];
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const ask = async (params: string) => {
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch(`/api/areas/check?${params}`);
      setResult((await res.json()) as Result);
    } catch {
      setResult({ error: "We could not reach MERUS. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return setResult({ error: "Type a street or an area first." });
    void ask(`q=${encodeURIComponent(q.trim())}`);
  };

  const locate = () => {
    if (!navigator.geolocation) return setResult({ error: "Your browser cannot share your location. Type your street instead." });
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => void ask(`lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`),
      () => {
        setBusy(false);
        setResult({ error: "Location was not shared. Type your street instead." });
      },
      { timeout: 10000 },
    );
  };

  const name = (c: string | null) => areas.find((a) => a.code === c)?.name ?? c;

  if (!area) return null;

  return (
    <CenterMorphModal open={open} onOpenChange={onOpenChange}>
      <CenterMorphModalContent ariaLabel="MERUS service areas" className="max-w-[880px] overflow-hidden rounded-3xl border-0 bg-white">
        <div className="flex flex-col md:flex-row">
          <div className="relative h-56 overflow-hidden bg-[#e8ebef] md:h-auto md:min-h-[520px] md:flex-1">
            {open ? <AreaMap areas={areas} code={area.code} className="absolute inset-0" /> : null}
          </div>
          <div className="flex flex-col p-5 md:w-[400px] md:p-8">
            <p className="caption-1 mb-2 text-ember-deep">Where we operate</p>
            <h2 className="heading-4 pr-10 text-ink">Live service areas</h2>
            <div role="tablist" aria-label="Service areas" className="mt-5 flex gap-1 rounded-xl bg-[#eef1f5] p-1">
              {areas.map((a) => (
                <button
                  key={a.code}
                  type="button"
                  role="tab"
                  aria-selected={a.code === area.code}
                  onClick={() => onCode(a.code)}
                  className={cn(
                    "button-sm flex-1 rounded-lg px-3 py-2 transition-colors duration-300 ease-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember",
                    a.code === area.code ? "bg-white text-navy shadow-sm" : "text-slate hover:text-navy",
                  )}>
                  {a.name}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-soft p-5">
              <div className="flex items-center justify-between">
                <span className="heading-5 text-ink">{area.name}</span>
                <span className="caption-3 flex items-center gap-2 rounded-full bg-[#e3f5ea] px-3 py-1 text-[#11733b]">
                  <span className="size-1.5 rounded-full bg-go" />
                  Live
                </span>
              </div>
              <p className="caption-2 mt-1 text-slate">{area.region === area.name ? "Rides and parcels in the app today" : `${area.region} · rides and parcels in the app today`}</p>
              <div className="mt-4 flex gap-2">
                <span className="caption-2 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-ink"><Car size={16} aria-hidden />Rides</span>
                <span className="caption-2 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-ink"><Package size={16} aria-hidden />Parcels</span>
              </div>
            </div>

            <form onSubmit={submit} className="mt-6" noValidate>
              <label htmlFor="area-q" className="title-4 text-ink">Check your street</label>
              <div className="mt-2 flex gap-2">
                <input
                  id="area-q"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="For example, Unity Road, Ilorin"
                  autoComplete="street-address"
                  aria-invalid={result !== null && "error" in result}
                  aria-describedby="area-result"
                  className="body-3 min-w-0 flex-1 rounded-xl border border-line px-4 py-3 text-ink outline-none transition-colors duration-300 ease-base placeholder:text-slate/70 focus:border-ember focus:ring-2 focus:ring-ember/20"
                />
                <button type="submit" disabled={busy} className={cn(glassClass("navy"), "disabled:opacity-60")}>
                  <GlassSurface tone="navy" />
                  {busy ? "Checking" : "Check"}
                </button>
              </div>
              <button type="button" onClick={locate} disabled={busy} className="caption-1 mt-3 flex items-center gap-2 text-navy underline-offset-4 hover:underline disabled:opacity-60">
                <Crosshair size={16} aria-hidden />
                Use my location
              </button>
              <div id="area-result" aria-live="polite" className="mt-3 min-h-10">
                {busy ? <div className="h-5 w-56 animate-pulse rounded-md bg-soft" /> : null}
                {result && "error" in result ? (
                  <p className="caption-2 flex items-start gap-2 text-[#b42318]"><WarningCircle size={18} className="mt-0.5 flex-none" aria-hidden />{result.error}</p>
                ) : null}
                {result && !("error" in result) ? (
                  result.inside ? (
                    <p className="caption-2 flex items-start gap-2 text-[#11733b]"><CheckCircle size={18} weight="fill" className="mt-0.5 flex-none" aria-hidden />{result.label ?? "Your location"} is inside the {name(result.area)} service area.</p>
                  ) : (
                    <p className="caption-2 flex items-start gap-2 text-slate"><WarningCircle size={18} className="mt-0.5 flex-none" aria-hidden />{result.label ?? "Your location"} is outside our service areas for now.</p>
                  )
                ) : null}
              </div>
            </form>

            <Link href={GET_APP} onClick={() => onOpenChange(false)} className={cn(glassClass("ember"), "mt-auto")}>
<GlassSurface tone="ember" />
              <Car size={20} aria-hidden />
              Book a ride here
            </Link>
          </div>
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
}
