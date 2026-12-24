import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "Ride with MERUS";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Ride",
    title: "A car to your door,\npriced up front.",
    sub: "See the route and the full fare, then follow your driver live.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "car", title: "Fare shown up front", sub: "Car ride · paid from your wallet", progress: 0.35 },
  });
}
