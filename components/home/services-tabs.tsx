"use client";

import Image from "next/image";
import Link from "@/components/site/local-link";
import { useState, type ReactNode } from "react";
import { Car, Check, Package, SteeringWheel, Storefront } from "@phosphor-icons/react";

import { MorphingTabs, type MorphingTabsItem } from "@/components/motion/morphing-tabs";
import { GET_APP } from "@/lib/site";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";

function Panel({ title, bullets, cta, href, media }: { title: string; bullets: [string, string][]; cta: string; href: string; media: ReactNode }) {
  const external = href.startsWith("http");
  const cls = glassClass("navy");
  return (
    <div className="flex flex-col lg:min-h-[520px] lg:flex-row">
      <div className="flex flex-col justify-center p-6 md:p-12 lg:flex-1">
        <h3 className="heading-4 text-ink md:heading-3">{title}</h3>
        <ul className="mt-8 flex flex-col gap-4">
          {bullets.map(([a, b]) => (
            <li key={a} className="body-3 flex gap-3 text-slate">
              <Check size={20} className="mt-0.5 flex-none text-ember" aria-hidden />
              <span>
                <b className="font-semibold text-ink">{a}</b>, {b}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          {external ? (
            <a href={href} className={cls}>
              <GlassSurface tone="navy" />
              {cta}
            </a>
          ) : (
            <Link href={href} className={cls}>
              <GlassSurface tone="navy" />
              {cta}
            </Link>
          )}
        </div>
      </div>
      <div className="relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:min-h-[520px] lg:flex-1">{media}</div>
    </div>
  );
}

const photo = (src: string, alt: string, pos = "center") => <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" style={{ objectPosition: pos }} />;

const ITEMS: MorphingTabsItem[] = [
  {
    id: "ride",
    label: "Ride",
    icon: <Car />,
    content: (
      <Panel
        title="A car to your door, priced before you book."
        bullets={[["Fare up front", "the full price shows before you confirm."], ["Home and Work in one tap", "save the places you go most."], ["Receipts for every trip", "find them any time in your activity."]]}
        cta="Book a ride on the web"
        href={GET_APP}
        media={
          <div className="absolute inset-0 flex items-end justify-center bg-soft pt-10">
            <div className="w-[264px] overflow-hidden rounded-t-[48px] bg-[#0b0f14] px-2 pt-2">
              <Image src="/img/screens/confirm.jpg" alt="The MERUS route screen from pickup to destination" width={248} height={456} className="rounded-t-[40px]" />
            </div>
          </div>
        }
      />
    ),
  },
  {
    id: "send",
    label: "Send",
    icon: <Package />,
    content: (
      <Panel
        title="Send a parcel to anyone in town."
        bullets={[["Up to 80 kg", "15 kg by bike, 80 kg by car."], ["Pick from your contacts", "choose who receives it in two taps."], ["Handover with a code", "the parcel changes hands only when the code matches."]]}
        cta="Send a parcel"
        href="/send"
        media={photo("/img/photos/handover.jpg", "A rider hands a parcel to a customer at her front door")}
      />
    ),
  },
  {
    id: "business",
    label: "Business",
    icon: <Storefront />,
    content: (
      <Panel
        title="Deliveries for shops and brands."
        bullets={[["Many drops, one run", "group orders and track each stop."], ["Your team inside", "staff can book and follow deliveries."], ["A Business API", "sign up and manage your business in code today."]]}
        cta="See MERUS for business"
        href="/business"
        media={photo("/img/photos/business.jpg", "A shop owner packing an order into a box")}
      />
    ),
  },
  {
    id: "drive",
    label: "Drive",
    icon: <SteeringWheel />,
    content: (
      <Panel
        title="Earn on your own time."
        bullets={[["Requests near you", "trips and parcels come to your phone."], ["Daily goals", "set a target and watch your earnings grow."], ["Withdraw to your bank", "move your earnings out when you want."]]}
        cta="Start driving"
        href="/drive"
        media={photo("/img/photos/rider.jpg", "A MERUS rider standing beside his motorbike", "center 20%")}
      />
    ),
  },
];

export function ServicesTabs() {
  const [items, setItems] = useState(ITEMS);
  const [value, setValue] = useState<string | null>("ride");
  return (
    <MorphingTabs
      items={items}
      value={value}
      onValueChange={setValue}
      onOrderChange={(ids) => setItems((cur) => ids.flatMap((id) => cur.filter((i) => i.id === id)))}
      ariaLabel="MERUS services"
      className="w-full"
      classNames={{
        root: "bg-navy rounded-3xl",
        activeTab: "text-white",
        content: "bg-white mx-2 mb-2 rounded-2xl md:mx-4 md:mb-4",
        // On a phone the four tabs share a narrow rail: labels only, centred.
        icon: "max-sm:hidden",
        tab: "max-sm:justify-center max-sm:px-1.5",
        label: "max-sm:text-sm",
      }}
    />
  );
}
