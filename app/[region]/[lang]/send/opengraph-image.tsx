import { OG_SIZE, OG_TYPE, renderOg } from "@/lib/og/card";

export const alt = "Send a parcel with MERUS";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Send a parcel",
    title: "15 kg by bike,\n80 kg by car.",
    sub: "Tracked live and handed over only when the code matches.",
    photo: "/img/photos/handover.jpg",
    focus: "85% center",
    card: { icon: "box", title: "Parcel handed over", sub: "The code matched at the door", progress: 1 },
  });
}
