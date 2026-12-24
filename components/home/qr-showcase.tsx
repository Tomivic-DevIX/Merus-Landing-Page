"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { AnimatedQrCode, type QrCodeVariant } from "@/components/motion/qr-code";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import { WEB_APP_URL } from "@/lib/site";

const VARIANTS: { value: QrCodeVariant; label: string }[] = [
  { value: "swarm", label: "Swarm" },
  { value: "ripple", label: "Ripple" },
  { value: "scan", label: "Scan" },
  { value: "smoke", label: "Smoke" },
];

// Rebuilds every five seconds in the next style.
const CYCLE_MS = 5000;

export function QrShowcase() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<QrCodeVariant>("swarm");
  const [shown, setShown] = useState(false);
  const next = useRef<QrCodeVariant | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Show when it scrolls in.
  useEffect(() => {
    queueMicrotask(() => setShown(visible || !!reduce));
  }, [visible, reduce]);

  useEffect(() => {
    if (!visible || reduce) return;
    const id = window.setInterval(() => {
      const at = VARIANTS.findIndex((v) => v.value === variant);
      next.current = VARIANTS[(at + 1) % VARIANTS.length].value;
      setShown(false);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [visible, reduce, variant]);

  // Swap style once the old code has cleared.
  const settled = (isShown: boolean) => {
    if (isShown || !next.current) return;
    setVariant(next.current);
    next.current = null;
    setShown(true);
  };

  const pick = (v: string) => {
    next.current = v as QrCodeVariant;
    setShown(false);
  };

  return (
    <div ref={box} className="flex w-full flex-col items-center gap-4">
      <Tabs value={variant} onValueChange={pick} variant="pill">
        <TabsList aria-label="Arrival style" wrapperClassName="w-auto">
          {VARIANTS.map((v) => (
            <TabsTrigger key={v.value} value={v.value} className="text-xs">
              {v.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <AnimatedQrCode value={WEB_APP_URL} shown={shown} variant={variant} size={248} ink="#041F3C" paper="#FFFFFF" onSettled={settled} className="rounded-2xl" />
    </div>
  );
}
