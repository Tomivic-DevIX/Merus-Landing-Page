import Image from "next/image";
import Link from "@/components/site/local-link";
import { Car, Plus, Wallet as WalletIcon } from "@phosphor-icons/react/dist/ssr";

import { Bento } from "@/components/home/bento";
import { CodeCheck } from "@/components/home/code-check";
import { Hero } from "@/components/home/hero";
import { MoneyInk } from "@/components/home/money-ink";
import { SafetyInk } from "@/components/home/safety-ink";
import { LiveMap } from "@/components/home/live-map";
import { PickupPicker } from "@/components/home/pickup-picker";
import { ParticleShowcase } from "@/components/home/particle-showcase";
import { QrShowcase } from "@/components/home/qr-showcase";
import { ServicesTabs } from "@/components/home/services-tabs";
import { Wallet } from "@/components/home/wallet";
import { Faq, FinalCta, Steps, TaglineSection } from "@/components/site/blocks";
import { CutoutPhoto, Wave } from "@/components/site/shapes";
import { PencilFilter } from "@/components/site/drawn";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink, Eyebrow, Phone, Section, Stores } from "@/components/site/ui";
import { getServiceAreas } from "@/lib/areas";
import { joinNames } from "@/lib/area-types";
import { T } from "@/lib/locale";
import { GET_APP } from "@/lib/site";

const TX = [
  { title: "Refund", when: "16 Dec, 03:59", amount: "+₦2,182.28", good: true },
  { title: "Parcel payment", when: "16 Dec, 03:58", amount: "−₦2,182.28" },
  { title: "Parcel payment", when: "16 Dec, 00:27", amount: "−₦2,658.90" },
  { title: "Ride payment", when: "15 Dec, 19:42", amount: "−₦1,947.35" },
];

const MOMENTS = [
  { src: "/img/photos/street.jpg", alt: "A car and a rider on a street in Ilorin", pos: "center", tag: "Ride", tone: "bg-[#e8eef6] text-navy", title: "Across town", body: "A car to your door, priced before you book.", href: "/ride" },
  { src: "/img/photos/handover.jpg", alt: "A rider hands a parcel to a customer", pos: "center", tag: "Parcel", tone: "bg-ember-soft text-ember-deep", title: "To the door", body: "Handed over only when the code matches.", href: "/send" },
  { src: "/img/photos/business.jpg", alt: "A shop owner packing an order", pos: "center", tag: "Business", tone: "bg-[#e3f5ea] text-[#11733b]", title: "From the shop", body: "Orders leave on time, paid from one wallet.", href: "/business" },
];

const SAFETY = [
  { art: "shield", title: "Checked riders", body: "Every rider sends ID, vehicle papers and documents before going online." },
  { art: "contacts", title: "Trusted contacts", body: "Share your trip so the people you choose can follow along." },
  { art: "sos", title: "SOS in one tap", body: "Reach help from any trip screen, on every ride and delivery." },
] as const;

export default async function Home() {
  const areas = await getServiceAreas();
  return (
    <>
      <PencilFilter />
      <Hero areas={areas} />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Live tracking</Eyebrow>
            <h2 className="heading-3 max-w-[680px] md:heading-2">
              Follow every trip,
              <br />
              street by street.
            </h2>
          </div>
          <p className="body-3 max-w-[440px] text-slate">See your driver coming to you, the moment your parcel is picked up, and every turn until you arrive, live on the map.</p>
        </div>
        <Reveal className="mt-12">
          <LiveMap />
        </Reveal>
      </Section>

      <Section className="bg-soft">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Eyebrow>Set your pickup</Eyebrow>
            <h2 className="heading-3 max-w-[520px] md:heading-2">
              Drag the map.
              <br />
              Drop the pin.
            </h2>
            <p className="body-3 mt-5 max-w-[460px] text-slate">Move the map until the pin sits on the right gate, shop or junction. You see the street name at once, and whether MERUS covers it.</p>
            <ul className="mt-6 flex flex-col gap-3">
              {["Pick the exact spot, not just the area", "Or tap the target to use where you are", "Covered streets are checked live"].map((x) => (
                <li key={x} className="body-5 flex items-center gap-3 text-ink">
                  <span aria-hidden className="flex size-6 flex-none items-center justify-center rounded-full bg-ember-soft">
                    <span className="size-1.5 rounded-full bg-ember" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <PickupPicker areas={areas} />
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Inside the app</Eyebrow>
            <h2 className="heading-3 max-w-[680px] md:heading-2">
              Made for the way
              <br />
              Ilorin moves.
            </h2>
          </div>
          <p className="body-3 max-w-[400px] text-slate">From a quick ride across town to a parcel that has to arrive today, everything is a tap or two away.</p>
        </div>
        <Reveal className="mt-12">
          <Bento />
        </Reveal>
      </Section>

      <TaglineSection text="Get across town, or get a parcel home. No cash, no guessing, no waiting on the roadside." />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>On the road today</Eyebrow>
            <h2 className="heading-3 max-w-[680px] md:heading-2">Real trips, real people.</h2>
          </div>
          <p className="body-3 max-w-[400px] text-slate">From a morning ride across town to an order leaving a shop, this is what MERUS moves every day.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {MOMENTS.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.06}>
              <Link href={m.href} className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                <CutoutPhoto src={m.src} alt={m.alt} position={m.pos} label={<span className={`button-sm block rounded-2xl px-4 py-3 ${m.tone}`}>{m.tag}</span>} />
                <p className="heading-5 mt-4 text-ink">{m.title}</p>
                <p className="body-3 mt-1 text-slate">{m.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <Eyebrow>What you can do</Eyebrow>
          <h2 className="heading-3 mx-auto max-w-[680px] md:heading-2">One app for every trip you take.</h2>
        </div>
        <Reveal className="mt-12">
          <ServicesTabs />
        </Reveal>
      </Section>

      <Section className="bg-soft">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <div className="lg:w-[420px] lg:flex-none">
            <Eyebrow>MERUS in motion</Eyebrow>
            <h2 className="heading-3 md:heading-2">Everything moves.<br />So do we.</h2>
            <p className="body-7 mt-6 max-w-[420px] text-slate">Car rides, parcels by bike or car, and payments in one place. Move your pointer through the dots, or pick a shape.</p>
          </div>
          <Reveal className="w-full flex-1">
            <ParticleShowcase look="ink" className="shadow-[0_1px_2px_rgba(4,31,60,0.06),0_24px_48px_rgba(4,31,60,0.08)]" />
          </Reveal>
        </div>
      </Section>

      <Steps
        title="Booked in three taps."
        note="These are real screens from the MERUS app."
        full
        items={[
          { title: "Tell us where you are going", body: "Search, pick Home or Work, or drop a pin on the map.", media: <Phone src="/img/screens/step-plan.jpg" alt="Planning a trip from Emirate Mall to KWASUTH in Ilorin" width={230} ratio={1560 / 720} full /> },
          { title: "Check the route", body: "See the pickup, the destination and the way there.", media: <Phone src="/img/screens/step-route.jpg" alt="A 4.8 km route across Ilorin from pickup to destination" width={230} ratio={1560 / 720} full /> },
          { title: "Choose how it goes, see the price", body: "Pick the trip, see the fare and the wallet that pays, then confirm.", media: <Phone src="/img/screens/step-fare.jpg" alt="Choosing how to go, with the fare and wallet shown" width={230} ratio={1560 / 720} full /> },
        ]}
      />

      <Section id="wallet">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <div className="flex justify-center lg:flex-1">
            <Wallet />
          </div>
          <div className="w-full lg:flex-1">
            <Eyebrow>Wallet</Eyebrow>
            <h2 className="heading-3 md:heading-2">
              Your money,
              <br />
              in one wallet.
            </h2>
            <p className="body-7 mt-6 max-w-[480px] text-slate">Top up once and pay for rides and parcels without cash. Every naira in and out has a receipt.</p>
            <div className="mt-8 rounded-2xl border border-line bg-white px-6 py-2">
              {TX.map((t, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
                  <span className={`flex size-10 items-center justify-center rounded-full ${t.good ? "bg-[#e3f5ea] text-[#11733b]" : "bg-ember-soft text-ember"}`}>
                    {t.good ? <Plus size={20} aria-hidden /> : <WalletIcon size={20} aria-hidden />}
                  </span>
                  <span className="flex-1">
                    <span className="title-3 block text-ink">{t.title}</span>
                    <span className="caption-5 block text-slate">{t.when}</span>
                  </span>
                  <span className={`body-5 font-mono ${t.good ? "text-[#11733b]" : "text-ink"}`}>{t.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <MoneyInk className="mt-14" />
      </Section>

      <Wave fill="#041F3C" className="bg-white" />
      <Section id="safety" className="-mt-px bg-navy pt-8 text-white md:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow dark>Safety</Eyebrow>
            <h2 className="heading-3 max-w-[720px] text-white md:heading-2">
              One code stands between your
              <br className="hidden md:block" /> parcel and the wrong hands.
            </h2>
          </div>
          <p className="body-3 max-w-[340px] text-mist">Try a wrong one. The parcel does not move.</p>
        </div>
        <Reveal className="mt-10">
          <CodeCheck />
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {SAFETY.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
                <SafetyInk art={s.art} order={i} />
                <div>
                  <p className="title-2 text-white">{s.title}</p>
                  <p className="body-6 mt-1 text-mist">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="get-app">
        <Eyebrow>Get the app</Eyebrow>
        <h2 className="heading-3 md:heading-2">It is easier in the app.</h2>
        <div className="mt-12 grid gap-6 *:min-w-0 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col items-center gap-8 rounded-3xl border border-line p-5 sm:p-8 xl:flex-row">
              <QrShowcase />
              <div className="flex-1 text-center xl:min-w-[200px] xl:text-left">
                <p className="heading-5 text-ink">Open MERUS on your phone</p>
                <p className="body-3 mt-2 text-slate">Point your camera at the code. It opens the web app, with no download needed.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-soft p-5 sm:p-8">
              <div className="[perspective:600px]">
                <Image
                  src="/img/brand/app-icon.png"
                  alt="MERUS app icon"
                  width={96}
                  height={96}
                  className="motion-loop rounded-3xl shadow-[2px_2px_0_#c94e00,4px_4px_0_#a63f00,24px_32px_40px_rgba(4,31,60,0.24)] [animation:merus-float_6s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate] [transform:rotateX(12deg)_rotateY(-14deg)]"
                />
              </div>
              <div>
                <p className="heading-5 text-ink">Download the app</p>
                <p className="body-3 mt-2 text-slate">One app for riders, drivers and businesses, on iPhone and Android.</p>
              </div>
              <Stores />
            </div>
          </Reveal>
        </div>
      </Section>

      <Faq
        title={
          <>
            Good to know
            <br />
            before you go.
          </>
        }
        items={[
          { q: "How do I pay for a trip?", a: "From your MERUS wallet or a saved bank card. MERUS does not take cash, so you never need change." },
          { q: "Will I know the price before I book?", a: "Yes. The full fare shows on the booking screen before you confirm. See how we charge on the prices page." },
          { q: "Where does MERUS work?", a: `${areas.length ? joinNames(areas) : "Ilorin and Oyo State"} today. Check your street from the bar at the top of this page.` },
          { q: "How heavy can my parcel be?", a: "Up to 15 kg by bike and up to 80 kg by car." },
          { q: "How does the delivery code work?", a: "The receiver gets a code. The rider hands over the parcel only after the receiver shares that code." },
          { q: "Can I use MERUS without downloading it?", a: "Yes. Open the web app in your browser and add it to your home screen." },
          { q: "How do I become a driver or rider?", a: "Sign up in the app, add your ID, vehicle and documents, and go online once you are approved." },
          { q: "Can my business connect to MERUS?", a: "Yes. Open a business account in the app, or build on the Business API, which covers sign up, log in and your business profile today." },
        ]}
      />

      <FinalCta
        title={
          <>
            <T k="home.h1a" />
            <br />
            <T k="home.h1b" />
          </>
        }
        sub="Free to download. You see the price before you book."
        cta={
          <ButtonLink href={GET_APP} icon={<Car size={20} aria-hidden />}>
            <T k="cta.book" />
          </ButtonLink>
        }
      />
    </>
  );
}
