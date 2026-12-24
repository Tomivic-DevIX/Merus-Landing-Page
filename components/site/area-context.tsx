"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import type { ServiceArea } from "@/lib/area-types";
import { AreaModal } from "./area-modal";

type Ctx = { areas: ServiceArea[]; openArea: (code?: string) => void };

const AreaCtx = createContext<Ctx>({ areas: [], openArea: () => {} });

// Refresh while the page is open.
const POLL_MS = 30000;

export function AreaProvider({ areas: initial, children }: { areas: ServiceArea[]; children: ReactNode }) {
  const [areas, setAreas] = useState(initial);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const pull = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/areas", { cache: "no-store" });
        if (!res.ok) return;
        const next = (await res.json()) as ServiceArea[];
        if (next.length) setAreas((cur) => (JSON.stringify(cur) === JSON.stringify(next) ? cur : next));
      } catch {
        // Keep the last list.
      }
    };
    const id = window.setInterval(pull, POLL_MS);
    return () => window.clearInterval(id);
  }, []);
  const [code, setCode] = useState<string | undefined>(initial[0]?.code);

  const openArea = (next?: string) => {
    if (next) setCode(next);
    setOpen(true);
  };

  return (
    <AreaCtx.Provider value={{ areas, openArea }}>
      {children}
      <AreaModal areas={areas} open={open} onOpenChange={setOpen} code={code} onCode={setCode} />
    </AreaCtx.Provider>
  );
}

export function useAreas() {
  return useContext(AreaCtx);
}

// A button that opens the area modal.
export function AreaButton({ code, className, children }: { code?: string; className?: string; children: ReactNode }) {
  const { openArea } = useAreas();
  return (
    <button type="button" onClick={() => openArea(code)} className={className}>
      {children}
    </button>
  );
}
