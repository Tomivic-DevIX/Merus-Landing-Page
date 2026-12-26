"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BookOpenText, Car, Download, Headset, MapPin, Package, Receipt } from "lucide-react";

import { LiquidActionMenu, type LiquidActionItem } from "@/components/motion/liquid-action-menu";
import { useLocale, useT } from "@/lib/locale";
import { DOCS_URL, GET_APP, WEB_APP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useAreas } from "./area-context";

/**
 * The quick actions in the corner: liquid drops that bud off a glass button with a 3D icon.
 * The goo is orange; the trigger is a pane of glass over it, so the drops still flow out of it.
 */
export function QuickActions() {
  const router = useRouter();
  const t = useT();
  const { href } = useLocale();
  const { openArea } = useAreas();

  // On phones and tablets it waits until the hero is behind you, so it never covers the cards.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > window.innerHeight * 0.4);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const items = useMemo<LiquidActionItem[]>(
    () => [
      { id: "ride", label: "Book a ride", icon: <Car />, onSelect: () => router.push(href(GET_APP)) },
      { id: "send", label: "Send a parcel", icon: <Package />, onSelect: () => router.push(href("/send")) },
      { id: "prices", label: "See prices", icon: <Receipt />, onSelect: () => router.push(href("/prices")) },
      { id: "areas", label: "Is my street covered?", icon: <MapPin />, onSelect: () => openArea() },
      { id: "app", label: "Get the app", icon: <Download />, onSelect: () => router.push(href(GET_APP)) },
      { id: "docs", label: "Business docs", icon: <BookOpenText />, onSelect: () => window.location.assign(DOCS_URL) },
      { id: "help", label: "Talk to support", icon: <Headset />, onSelect: () => window.location.assign(WEB_APP_URL) },
    ],
    [router, openArea, href],
  );

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-4 z-30 transition-[opacity,visibility] duration-200 ease-out md:right-6 [&_a]:pointer-events-auto [&_button]:pointer-events-auto",
        !past && "max-lg:invisible max-lg:opacity-0",
      )}
      style={{ bottom: "max(16px, calc(env(safe-area-inset-bottom) + 12px))" }}>
      <LiquidActionMenu
        items={items}
        labels={{ trigger: t("quick.title") }}
        triggerClassName="size-14 bg-white/20 shadow-[0_14px_30px_rgba(246,96,1,0.38),inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-6px_12px_rgba(4,31,60,0.18)] ring-1 ring-white/60 backdrop-blur-md transition-transform duration-150 ease-out active:scale-95"
        itemClassName="button-sm"
        icon={
          <span className="relative flex size-10 items-center justify-center rounded-full bg-white/95 shadow-[0_2px_6px_rgba(4,31,60,0.2),inset_0_-2px_4px_rgba(4,31,60,0.08)]">
            {/* A soft highlight across the top, like light on glass. */}
            <span aria-hidden className="absolute inset-x-1.5 top-0.5 h-3 rounded-full bg-white/80 blur-[2px]" />
            <Image src="/img/3d/quick.png" alt="" width={56} height={56} priority className="relative size-7" />
          </span>
        }
      />
    </div>
  );
}
