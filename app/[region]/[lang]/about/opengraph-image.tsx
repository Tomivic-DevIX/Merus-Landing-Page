import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "About MERUS";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "About MERUS",
    title: "Rides and parcels,\nin one app.",
    sub: "Built for the way our cities move.",
    photo: "/img/photos/street.jpg",
    focus: "60% center",
    card: { icon: "pin", title: "Live now", sub: "In {where}", progress: 0.7 },
  });
}
