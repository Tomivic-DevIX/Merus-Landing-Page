import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "MERUS for business";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "MERUS for business",
    title: "Deliveries for\nyour shop.",
    sub: "For shops, kitchens and brands, with docs for your own systems.",
    photo: "/img/photos/business.jpg",
    focus: "30% center",
    card: { icon: "shop", title: "Order out for delivery", sub: "Paid from your business wallet", progress: 0.55 },
  });
}
