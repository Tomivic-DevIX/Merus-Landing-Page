import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import { Check, Clock, CreditCard, Lightning, Motorcycle, Phone as PhoneIcon, Receipt, SealCheck, Siren, SteeringWheel, Users, Wallet } from "@phosphor-icons/react/dist/ssr";

import { Benefits, Faq, FinalCta, PageHero, Photo, Steps, VehicleCards } from "@/components/site/blocks";
import { Reveal } from "@/components/site/reveal";
import { Device } from "@/components/site/device";
import { ButtonLink, Eyebrow, Phone, Placeholder, Section, Stores } from "@/components/site/ui";
import { GET_APP } from "@/lib/site";

export const metadata: Metadata = share("Drive with MERUS", "Drive a car for rides and parcels, or ride a bike for parcels. Sign up in the app, send your documents and go online once you are approved.");

const join = (
  <ButtonLink href={GET_APP} icon={<SteeringWheel size={20} aria-hidden />}>
    Sign up to drive
  </ButtonLink>
);

const NEEDS = [
  { icon: PhoneIcon, title: "A phone number and email", body: "You verify both when you sign up." },
  { icon: SealCheck, title: "A valid ID", body: "We check who you are before you go online." },
  { icon: Motorcycle, title: "Your vehicle details", body: "Plate number, model and photos." },
  { icon: Receipt, title: "Vehicle documents", body: <>Papers for the car or bike you will use. <Placeholder>document list</Placeholder></> },
  { icon: Users, title: "A next of kin", body: "Someone we can reach in an emergency." },
  { icon: CreditCard, title: "A bank account", body: "Where your earnings go when you withdraw." },
];

export default function DrivePage() {
  return (
    <>
      <PageHero
        facts={[{ value: "Car", label: "Rides and parcels" }, { value: "Bike", label: "Parcels up to 15 kg" }, { value: "Wallet", label: "Earnings in one place" }]}
        eyebrow={<Eyebrow>Drive</Eyebrow>}
        title={<>Earn on your<br />own time.</>}
        sub="Drive a car for rides and parcels, or ride a bike for parcels. Sign up in the app, send your documents and go online once you are approved."
        cta={join}
        extra={<Stores className="mt-6" />}
        visual={<Photo src="/img/photos/rider.jpg" alt="A MERUS rider standing beside his motorbike" position="center 25%" priority pan />}
        device={<Device src="/img/live/rider-home.jpg" alt="The MERUS rider home screen with a live 3D map and the go online button" priority />}
      />
      <VehicleCards
        eyebrow="Two ways to earn"
        title="Bring a car or a bike."
        cards={[
          { img: "/img/app/sedan.png", w: 600, h: 288, alt: "A navy MERUS car", title: "Drive a car", body: "Take car rides and parcels up to 80 kg." },
          { img: "/img/app/rider.png", w: 519, h: 600, alt: "A MERUS rider on a motorbike", title: "Ride a bike", body: "Deliver parcels up to 15 kg. Bikes do not carry passengers." },
        ]}
      />
      <Benefits
        title="Tools that work for you."
        items={[
          { icon: <Lightning size={24} />, title: "Requests near you", body: "Trips and parcels come to your phone when you are online." },
          { icon: <Clock size={24} />, title: "Your hours", body: "Go online when you want and offline when you are done." },
          { icon: <SealCheck size={24} />, title: "Daily goals", body: "Set a target for the day and watch your earnings move." },
          { icon: <Wallet size={24} />, title: "Withdraw your earnings", body: "Move money from your MERUS wallet to your bank." },
          { icon: <Siren size={24} />, title: "SOS on every trip", body: "Reach help in one tap if something goes wrong." },
        ]}
      />
      <Section className="bg-soft">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="lg:w-[360px] lg:flex-none">
            <Eyebrow>What you need</Eyebrow>
            <h2 className="heading-3 md:heading-2">Ready in<br />a few steps.</h2>
          </div>
          <div className="grid flex-1 gap-4 sm:grid-cols-2">
            {NEEDS.map((n, i) => (
              <Reveal key={n.title} delay={(i % 2) * 0.06}>
                <div className="flex h-full gap-4 rounded-2xl border border-line bg-white p-6">
                  <n.icon size={24} className="flex-none text-ember" aria-hidden />
                  <span>
                    <span className="title-2 block text-ink">{n.title}</span>
                    <span className="body-6 mt-1 block text-slate">{n.body}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
      <Steps
        title="From sign up to your first trip."
        className="bg-white [&_.rounded-3xl]:bg-soft"
        items={[
          { title: "Sign up and verify", body: "Confirm your phone number and email in the app.", media: <Phone src="/img/screens/home.jpg" alt="The MERUS app" width={248} /> },
          {
            title: "Send your documents",
            body: "Add your ID, vehicle and papers. We check them for you.",
            media: (
              <div className="w-[280px] rounded-t-3xl bg-white p-6">
                <p className="body-4 mb-4 text-ink">Your application</p>
                {[
                  ["Identity", true],
                  ["Vehicle", true],
                  ["Documents", false],
                ].map(([label, done]) => (
                  <div key={label as string} className="flex items-center gap-3 border-b border-line py-3">
                    {done ? <Check size={20} className="text-go" aria-hidden /> : <Clock size={20} className="text-ember" aria-hidden />}
                    <span className="title-4 flex-1 text-ink">{label as string}</span>
                    <span className="caption-5 text-slate">{done ? "Done" : "Checking"}</span>
                  </div>
                ))}
              </div>
            ),
          },
          {
            title: "Go online and get paid",
            body: "Switch on, take requests, and watch your earnings land in your wallet.",
            media: <Device src="/img/live/rider-earnings.jpg" alt="The MERUS rider earnings screen with money available to withdraw" className="w-[220px] md:w-[240px]" />,
          },
        ]}
      />
      <Faq
        title="Driver questions."
        items={[
          { q: "How long does approval take?", a: <>We check every application before you can go online. <Placeholder>approval time</Placeholder></>, plain: "We check every application before you can go online." },
          { q: "What happens while I wait?", a: "You can explore the app, but you cannot go online until you are approved." },
          { q: "How do I get paid?", a: "Your earnings land in your MERUS wallet. Withdraw them to your bank when you want." },
          { q: "What does MERUS take from each trip?", a: <Placeholder>commission rate</Placeholder>, plain: "See the driver terms in the app." },
          { q: "Do I need my own vehicle?", a: "Yes. You add the car or bike you will use during sign up." },
          { q: "Can I drive in any city?", a: "You can take trips inside our service areas in Ilorin and Oyo State." },
        ]}
      />
      <FinalCta title="Start earning with MERUS." sub="Sign up in the app and send your documents today." cta={join} />
    </>
  );
}
