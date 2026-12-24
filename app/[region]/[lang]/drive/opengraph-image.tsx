import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "Drive with MERUS";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Drive with MERUS",
    title: "Earn with your\nown car or bike.",
    sub: "Cars carry rides and parcels. Bikes carry parcels.",
    photo: "/img/share/driver.jpg",
    focus: "40% center",
    card: { icon: "wheel", title: "Ready when you are", sub: "Go online once you are approved", progress: 0.8 },
  });
}
