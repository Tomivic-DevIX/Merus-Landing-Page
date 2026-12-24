import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import { Check, Lock, NavigationArrow, Package, Receipt, Wallet } from "@phosphor-icons/react/dist/ssr";

import { Benefits, Faq, FinalCta, PageHero, Photo, Steps, VehicleCards } from "@/components/site/blocks";
import { Device } from "@/components/site/device";
import { ButtonLink, Eyebrow, Phone, Placeholder, Section, Stores } from "@/components/site/ui";
import { GET_APP } from "@/lib/site";

export const metadata: Metadata = share("Send a parcel", "Send a parcel to anyone in town with MERUS. Up to 15 kg by bike and 80 kg by car, tracked live and handed over with a code.");

const send = (
  <ButtonLink href={GET_APP} icon={<Package size={20} aria-hidden />}>
    Send a parcel on the web
  </ButtonLink>
);

const CONTACTS = [
  { name: "Amaka Obi", phone: "0803 412 7795" },
  { name: "Kunle Bello", phone: "0816 220 9341" },
  { name: "Hauwa Musa", phone: "0907 558 1026" },
];

export default function SendPage() {
  return (
    <>
      <PageHero
        facts={[{ value: "15 kg", label: "By bike" }, { value: "80 kg", label: "By car" }, { value: "Code", label: "Handover at the door" }]}
        eyebrow={<Eyebrow>Send</Eyebrow>}
        title={<>Send a parcel to<br />anyone in town.</>}
        sub="Book a rider or a car, pick the receiver from your contacts and follow the parcel to their door. It changes hands only when the code matches."
        cta={send}
        extra={<Stores className="mt-6" />}
        visual={<Photo src="/img/photos/handover.jpg" alt="A rider hands a parcel to a customer at her front door" priority pan />}
        device={<Device src="/img/live/parcel.jpg" alt="The send a parcel screen with pickup and drop off" priority />}
      />
      <VehicleCards
        eyebrow="Pick the right size"
        title={<>Small parcels.<br />Big ones too.</>}
        cards={[
          { img: "/img/app/rider.png", w: 519, h: 600, alt: "A MERUS rider on a motorbike", title: "By bike, up to 15 kg", body: "Documents, food, phones and everyday parcels across town." },
          { img: "/img/app/sedan.png", w: 600, h: 288, alt: "A navy MERUS car", title: "By car, up to 80 kg", body: "Bigger boxes, stock for your shop and things that should not get wet." },
        ]}
      />
      <Section className="bg-navy text-white">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <div className="lg:flex-1">
            <Eyebrow dark>Delivery code</Eyebrow>
            <h2 className="heading-3 text-white md:heading-2">Handed to the<br />right person.</h2>
            <p className="body-7 mt-6 max-w-[480px] text-mist">The receiver gets a four digit code. The rider asks for it at the door and hands over the parcel only when it matches.</p>
          </div>
          <div className="flex flex-col items-center gap-4 lg:flex-1">
            <div className="flex gap-3" aria-label="Example delivery code 4827">
              {["4", "8", "2", "7"].map((d, i) => (
                <span key={i} className={`heading-4 flex h-16 w-14 items-center justify-center rounded-xl font-mono ${i === 3 ? "bg-ember text-white" : "bg-white text-ink"}`}>
                  {d}
                </span>
              ))}
            </div>
            <p className="caption-2 flex items-center gap-2 text-[#9fddb5]">
              <Check size={16} aria-hidden />
              Code matches. Parcel delivered.
            </p>
          </div>
        </div>
      </Section>
      <Steps
        title="From your door to theirs."
        items={[
          { title: "Set pickup and drop off", body: "Use your location, a saved place or any address.", media: <Phone src="/img/screens/parcel.jpg" alt="Setting pickup and drop off" width={248} /> },
          {
            title: "Choose who receives it",
            body: "Pick a contact so the rider knows who to call.",
            media: (
              <div className="w-[280px] rounded-t-3xl bg-soft p-6">
                <p className="body-4 mb-4 text-ink">Receiver</p>
                {CONTACTS.map((c, i) => (
                  <div key={c.name} className={`flex items-center gap-3 rounded-xl border p-3 ${i === 0 ? "border-ember bg-white" : "border-transparent"}`}>
                    <span className="body-4 flex size-10 items-center justify-center rounded-full bg-[#e8eef6] text-navy">{c.name[0]}</span>
                    <span>
                      <span className="title-3 block text-ink">{c.name}</span>
                      <span className="caption-5 block text-slate">{c.phone}</span>
                    </span>
                  </div>
                ))}
              </div>
            ),
          },
          { title: "Follow it to the door", body: "Watch the rider on the map, then share the code.", media: <Phone src="/img/screens/confirm.jpg" alt="Following the parcel on the map" width={248} /> },
        ]}
      />
      <Benefits
        title="Built for parcels that matter."
        items={[
          { icon: <NavigationArrow size={24} />, title: "Live tracking", body: "See the parcel move from pickup to the door." },
          { icon: <Lock size={24} />, title: "Code at handover", body: "No code, no handover." },
          { icon: <Wallet size={24} />, title: "Pay from your wallet", body: "No cash for you or the receiver." },
          { icon: <Receipt size={24} />, title: "Proof it arrived", body: "Every delivery ends with a receipt in your activity." },
        ]}
      />
      <Faq
        title="Parcel questions."
        items={[
          { q: "How heavy can my parcel be?", a: "Up to 15 kg by bike and up to 80 kg by car." },
          { q: "What can I not send?", a: <>Items on the restricted list cannot be sent. <Placeholder>restricted items list</Placeholder></>, plain: "Items on the restricted list cannot be sent." },
          { q: "Who pays for the delivery?", a: "The sender pays when booking, from the wallet or a saved card." },
          { q: "What if the receiver is not home?", a: <>The rider calls the receiver first. <Placeholder>missed delivery policy</Placeholder></>, plain: "The rider calls the receiver first." },
          { q: "Can I send from my shop every day?", a: "Yes. A business account saves your pickup address and lets your team book deliveries." },
          { q: "Where can I send to?", a: "Anywhere inside our service areas in Ilorin and Oyo State." },
        ]}
      />
      <FinalCta title="Send your first parcel today." sub="Free to download. You see the price before you book." cta={send} />
    </>
  );
}
