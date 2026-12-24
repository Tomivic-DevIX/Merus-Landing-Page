import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import { Car, ChatCircle, House, NavigationArrow, Receipt, Users, Wallet } from "@phosphor-icons/react/dist/ssr";

import { Benefits, Faq, FinalCta, PageHero, Photo, Steps, VehicleCards } from "@/components/site/blocks";
import { Device } from "@/components/site/device";
import { ButtonLink, Eyebrow, Phone, Stores } from "@/components/site/ui";
import { T } from "@/lib/locale";
import { GET_APP } from "@/lib/site";

export const metadata: Metadata = share("Ride", "Book a car with MERUS. See the route and the full fare before you confirm, then follow your driver on a live map.");

const book = (
  <ButtonLink href={GET_APP} icon={<Car size={20} aria-hidden />}>
    <T k="cta.book" />
  </ButtonLink>
);

export default function RidePage() {
  return (
    <>
      <PageHero
        facts={[{ value: "Up front", label: "Full fare before you book" }, { value: "Live", label: "Driver on the map" }, { value: "SOS", label: "One tap on every trip" }]}
        eyebrow={<Eyebrow>Ride</Eyebrow>}
        title={<>Get there by car,<br />priced up front.</>}
        sub="Request a ride from where you stand. See the route and the full fare before you confirm, then follow your driver on the map until they reach you."
        cta={book}
        extra={<Stores className="mt-6" />}
        visual={<Photo src="/img/photos/street.jpg" alt="A car on a quiet Ilorin street" priority pan />}
        device={
          <>
            <Device src="/img/screens/confirm.jpg" alt="The route from pickup to destination in the MERUS app" priority />
            <div className="motion-loop absolute -right-6 bottom-24 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_32px_rgba(1,13,28,0.3)] backdrop-blur-xl [animation:merus-float_6s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate] xl:-right-16">
              <p className="caption-5 text-slate">Fare shown before you book</p>
              <p className="heading-5 font-mono text-ink">₦2,658.90</p>
            </div>
          </>
        }
      />
      <VehicleCards
        eyebrow="Choose your ride"
        title={<>Cars for people.<br />Bikes for parcels.</>}
        cards={[
          { img: "/img/app/sedan.png", w: 600, h: 288, alt: "A navy MERUS car", title: "Car", body: "Room for you and your bags, with the windows up and the air on." },
          { img: "/img/app/rider.png", w: 519, h: 600, alt: "A MERUS rider on a motorbike", title: "Bike, for parcels only", body: "Motorbikes carry parcels up to 15 kg. Rides are always by car." },
        ]}
      />
      <Benefits
        title="Everything you need for the trip."
        items={[
          { icon: <Receipt size={24} />, title: "Fare up front", body: "The full price shows on the booking screen before you confirm." },
          { icon: <House size={24} />, title: "Home and Work in one tap", body: "Save the places you go most and book them in one tap." },
          { icon: <NavigationArrow size={24} />, title: "Live on the map", body: "Watch your driver move in real time, even from your lock screen." },
          { icon: <Wallet size={24} />, title: "Pay without cash", body: "Pay from your MERUS wallet or a saved bank card." },
          { icon: <Users size={24} />, title: "Share your trip", body: "Trusted contacts can follow along until you arrive." },
          { icon: <ChatCircle size={24} />, title: "Chat with your driver", body: "Agree the pickup spot without a phone call." },
        ]}
      />
      <Steps
        title="Booked in three taps."
        items={[
          { title: "Tell us where you are going", body: "Search, pick Home or Work, or set a pin.", media: <Phone src="/img/screens/home.jpg" alt="Choosing where to go" width={248} /> },
          { title: "Check the route", body: "See the pickup, the destination and the way there.", media: <Phone src="/img/screens/confirm.jpg" alt="The route from pickup to destination" width={248} /> },
          { title: "Pick a ride, see the price", body: "Check the car and the fare, then confirm.", media: <Phone src="/img/screens/choose.jpg" alt="Confirming a car ride" width={248} /> },
        ]}
      />
      <Faq
        title="Ride questions."
        items={[
          { q: "How is my fare worked out?", a: "The fare depends on the distance and time of your trip. The full amount shows before you book. See the prices page for the details." },
          { q: "How do I pay?", a: "From your MERUS wallet or a saved bank card. MERUS does not take cash." },
          { q: "How do I know my driver is coming?", a: "Your driver moves on the live map. On iPhone the trip also shows on your lock screen as a Live Activity." },
          { q: "Can someone follow my trip?", a: "Yes. Add trusted contacts and share the trip from the trip screen." },
          { q: "I left something in the car. What now?", a: "Open the trip receipt and report it, or chat with support in the app." },
          { q: "Where can I ride?", a: "In Ilorin and Oyo State today. Set a pickup in the app to check your street." },
        ]}
      />
      <FinalCta title="Your ride is a few taps away." sub="Free to download. You see the price before you book." cta={book} />
    </>
  );
}
