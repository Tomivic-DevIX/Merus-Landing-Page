import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import Image from "next/image";
import Link from "@/components/site/local-link";
import { Car, Headset, MapPin, Package, Phone, Receipt, ShieldCheck, SteeringWheel, Storefront } from "@phosphor-icons/react/dist/ssr";

import { AreaButton } from "@/components/site/area-context";
import { FinalCta, PageHero, Photo, TaglineSection } from "@/components/site/blocks";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink, Eyebrow, Placeholder, Section } from "@/components/site/ui";
import { getServiceAreas } from "@/lib/areas";
import { joinNames } from "@/lib/area-types";
import { GET_APP } from "@/lib/site";

export const metadata: Metadata = share("About", "MERUS brings rides and parcel deliveries together in one app, live in Ilorin and Oyo State.", "about");

const MAPS: Record<string, string> = { ilorin: "/img/maps/area-ilorin.jpg", oyo: "/img/maps/area-oyo.jpg" };

const WAYS = [
  { icon: Car, title: "Ride", body: "Car rides across town.", href: "/ride" },
  { icon: Package, title: "Send", body: "Parcels by bike or car, with a code.", href: "/send" },
  { icon: Storefront, title: "Business", body: "Deliveries for shops and brands.", href: "/business" },
  { icon: SteeringWheel, title: "Drive", body: "Earn on your own time.", href: "/drive" },
];

export default async function AboutPage() {
  const areas = await getServiceAreas();
  const where = areas.length ? joinNames(areas) : "Ilorin and Oyo State";
  return (
    <>
      <PageHero
        facts={[{ value: "Ilorin", label: "Where we started" }, { value: "Rides", label: "By car" }, { value: "Parcels", label: "By bike or car" }]}
        eyebrow={<Eyebrow>About MERUS</Eyebrow>}
        title={<>Built for the way<br />our cities move.</>}
        sub={`MERUS brings rides and parcel deliveries together in one app. We started in Ilorin, we are now live in ${where}, and we are building for the next city.`}
        cta={<ButtonLink href={GET_APP}>Try MERUS on the web</ButtonLink>}
        visual={<Photo src="/img/photos/street.jpg" alt="A street in Ilorin with a car and a delivery rider" priority pan />}
      />
      <TaglineSection text="Getting around and getting things moved should be simple, safe and priced up front, wherever you live." />
      <Section>
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="lg:flex-1">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="heading-3 md:heading-2">One platform,<br />four ways in.</h2>
            <p className="body-7 mt-6 max-w-[440px] text-slate">Customers ride and send. Businesses deliver to their customers. Drivers and riders earn. Everyone uses the same app.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:flex-1">
            {WAYS.map((w, i) => (
              <Reveal key={w.href} delay={(i % 2) * 0.06}>
                <Link href={w.href} className="group block h-full rounded-2xl border border-line p-6 transition-colors duration-300 ease-base hover:border-ember/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  <w.icon size={24} className="text-ember" aria-hidden />
                  <span className="title-2 mt-4 block text-ink">{w.title}</span>
                  <span className="body-6 mt-1 block text-slate">{w.body}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
      <Section id="areas" className="scroll-mt-24 bg-soft">
        <Eyebrow>Where we operate</Eyebrow>
        <h2 className="heading-3 max-w-[680px] md:heading-2">Live in {areas.length || 2} places today.</h2>
        <p className="body-3 mt-4 max-w-[560px] text-slate">Our service areas come straight from the MERUS platform, so this list is always current.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {areas.map((a, i) => (
            <Reveal key={a.code} delay={i * 0.06}>
              <AreaButton code={a.code} className="group block w-full overflow-hidden rounded-3xl border border-line bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                <span className="relative block h-72 bg-[#e8ebef]">
                  {MAPS[a.code] ? <Image src={MAPS[a.code]} alt={`Map of the ${a.name} service area`} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover transition-transform duration-500 ease-base group-hover:scale-[1.02]" /> : <MapPin size={48} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-slate" aria-hidden />}
                </span>
                <span className="flex items-center justify-between gap-4 p-6">
                  <span>
                    <span className="heading-5 block text-ink">{a.name}</span>
                    <span className="body-6 block text-slate">{a.region === a.name ? "Rides and parcels" : a.region}</span>
                  </span>
                  <span className="caption-3 flex items-center gap-2 rounded-full bg-[#e3f5ea] px-3 py-1 text-[#11733b]">
                    <span className="size-1.5 rounded-full bg-go" />
                    Live
                  </span>
                </span>
              </AreaButton>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section>
        <Eyebrow>How we work</Eyebrow>
        <h2 className="heading-3 max-w-[680px] md:heading-2">What we hold ourselves to.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { icon: Receipt, t: "Price first", d: "Nobody should agree to a trip without knowing what it costs." },
            { icon: ShieldCheck, t: "Safety by default", d: "Checked riders, trusted contacts, SOS and delivery codes in every trip." },
            { icon: MapPin, t: "Local first", d: "We build for the streets we serve, starting with Ilorin." },
          ].map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06}>
              <div className="h-full rounded-2xl bg-soft p-8">
                <v.icon size={32} className="text-navy" aria-hidden />
                <p className="heading-5 mt-6 text-ink">{v.t}</p>
                <p className="body-3 mt-2 text-slate">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section id="contact" className="bg-navy text-white">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="lg:flex-1">
            <Eyebrow dark>The company</Eyebrow>
            <h2 className="heading-3 text-white md:heading-2">Who is behind MERUS.</h2>
          </div>
          <div className="grid gap-4 lg:flex-1">
            {[
              { icon: Headset, t: "Support", v: "support email" },
              { icon: Phone, t: "Phone", v: "support phone" },
              { icon: MapPin, t: "Office", v: "office address" },
            ].map((c) => (
              <div key={c.t} className="flex items-center gap-4 rounded-2xl bg-navy-2 p-6">
                <c.icon size={24} className="text-[#ffb27d]" aria-hidden />
                <span>
                  <span className="body-6 block text-haze">{c.t}</span>
                  <Placeholder>{c.v}</Placeholder>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <FinalCta title="Come along for the ride." sub={`Free to download. Live in ${where}.`} cta={<ButtonLink href={GET_APP}>Try MERUS on the web</ButtonLink>} />
    </>
  );
}
