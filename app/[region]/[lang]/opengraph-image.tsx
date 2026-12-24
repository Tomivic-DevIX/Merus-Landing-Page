import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "MERUS: rides and parcels in one app";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Rides and parcels",
    title: "Your city.\nYour journey.\nConnected.",
    sub: "Book a car, send a parcel by bike or car, and pay from one wallet.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "car", title: "Driver on the way", sub: "Live on the map, fare up front", progress: 0.62 },
  });
}
