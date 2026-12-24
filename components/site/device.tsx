import Image from "next/image";

import { cn } from "@/lib/utils";

// Real sizes of the app screens, so each phone is exactly as tall as its screenshot: no gaps, no crop.
const SIZES: Record<string, [number, number]> = {
  "/img/screens/choose.jpg": [964, 1774],
  "/img/screens/confirm.jpg": [964, 1774],
  "/img/screens/home.jpg": [964, 1774],
  "/img/screens/parcel.jpg": [964, 1774],
  "/img/screens/wallet.jpg": [964, 1774],
  "/img/screens/step-plan.jpg": [720, 1560],
  "/img/screens/step-route.jpg": [720, 1560],
  "/img/screens/step-fare.jpg": [720, 1560],
  "/img/live/parcel.jpg": [471, 897],
  "/img/live/wallet.jpg": [784, 1494],
  "/img/live/wallet-open.jpg": [784, 1494],
  "/img/live/home.jpg": [784, 1494],
  "/img/live/rider-home.jpg": [784, 1628],
  "/img/live/rider-earnings.jpg": [784, 1628],
};

/** A real app screen in a clean phone frame. The screenshot keeps its own status bar. */
export function Device({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [w, h] = SIZES[src] ?? [784, 1628];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative w-[250px] rounded-[44px] bg-[#0b0f14] p-[9px] shadow-[0_32px_64px_rgba(1,13,28,0.45)] ring-1 ring-white/10 md:w-[264px]",
        className,
      )}>
      {/* Side buttons. */}
      <span aria-hidden className="absolute -right-[3px] top-[22%] h-14 w-[3px] rounded-r bg-[#1c222b]" />
      <span aria-hidden className="absolute -left-[3px] top-[18%] h-9 w-[3px] rounded-l bg-[#1c222b]" />
      <span aria-hidden className="absolute -left-[3px] top-[26%] h-9 w-[3px] rounded-l bg-[#1c222b]" />
      <Image src={src} alt="" width={w} height={h} priority={priority} sizes="280px" className="block h-auto w-full rounded-[35px]" />
    </div>
  );
}
