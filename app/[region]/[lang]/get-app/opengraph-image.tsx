import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "Get the MERUS app";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Get the app",
    title: "On your phone,\nor right here.",
    sub: "Open it on the web, or get it from the App Store or Google Play.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "taxi-pin", title: "Open MERUS on the web", sub: "No download needed", progress: 0.5 },
  });
}
