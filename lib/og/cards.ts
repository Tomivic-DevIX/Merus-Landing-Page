import type { OgCard } from "./card";

/** What each page shows when its link is shared. */
export const OG_CARDS = {
  "home": {
    alt: "MERUS: rides and parcels in one app",
    eyebrow: "Rides and parcels",
    title: "Your city.\nYour journey.\nConnected.",
    sub: "Book a car, send a parcel by bike or car, and pay from one wallet.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "car", title: "Driver on the way", sub: "Live on the map, fare up front", progress: 0.62 },
  },
  "ride": {
    alt: "Ride with MERUS",
    eyebrow: "Ride",
    title: "A car to your door,\npriced up front.",
    sub: "See the route and the full fare, then follow your driver live.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "car", title: "Fare shown up front", sub: "Car ride · paid from your wallet", progress: 0.35 },
  },
  "send": {
    alt: "Send a parcel with MERUS",
    eyebrow: "Send a parcel",
    title: "15 kg by bike,\n80 kg by car.",
    sub: "Tracked live and handed over only when the code matches.",
    photo: "/img/photos/handover.jpg",
    focus: "85% center",
    card: { icon: "box", title: "Parcel handed over", sub: "The code matched at the door", progress: 1 },
  },
  "business": {
    alt: "MERUS for business",
    eyebrow: "MERUS for business",
    title: "Deliveries for\nyour shop.",
    sub: "For shops, kitchens and brands, with docs for your own systems.",
    photo: "/img/photos/business.jpg",
    focus: "30% center",
    card: { icon: "shop", title: "Order out for delivery", sub: "Paid from your business wallet", progress: 0.55 },
  },
  "drive": {
    alt: "Drive with MERUS",
    eyebrow: "Drive with MERUS",
    title: "Earn with your\nown car or bike.",
    sub: "Cars carry rides and parcels. Bikes carry parcels.",
    photo: "/img/share/driver.jpg",
    focus: "40% center",
    card: { icon: "wheel", title: "Ready when you are", sub: "Go online once you are approved", progress: 0.8 },
  },
  "prices": {
    alt: "How MERUS charges",
    eyebrow: "How we charge",
    title: "The full price,\nbefore you book.",
    sub: "No cash and no surprises. Every naira has a receipt.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "receipt", title: "Full fare, up front", sub: "Paid from your MERUS wallet", progress: 1 },
  },
  "about": {
    alt: "About MERUS",
    eyebrow: "About MERUS",
    title: "Rides and parcels,\nin one app.",
    sub: "Built for the way our cities move.",
    photo: "/img/photos/street.jpg",
    focus: "60% center",
    card: { icon: "pin", title: "Live now", sub: "In {where}", progress: 0.7 },
  },
  "get-app": {
    alt: "Get the MERUS app",
    eyebrow: "Get the app",
    title: "On your phone,\nor right here.",
    sub: "Open it on the web, or get it from the App Store or Google Play.",
    photo: "/img/share/car.jpg",
    focus: "70% center",
    card: { icon: "taxi-pin", title: "Open MERUS on the web", sub: "No download needed", progress: 0.5 },
  },
} satisfies Record<string, OgCard & { alt: string }>;

export type OgCardId = keyof typeof OG_CARDS;
