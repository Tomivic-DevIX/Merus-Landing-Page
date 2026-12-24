import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "How MERUS charges";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "How we charge",
    title: "The full price,\nbefore you book.",
    sub: "No cash and no surprises. Every naira has a receipt.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "receipt", title: "Full fare, up front", sub: "Paid from your MERUS wallet", progress: 1 },
  });
}
