import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import Image from "next/image";
import { Clock, CreditCard, Receipt, Wallet } from "@phosphor-icons/react/dist/ssr";

import { Benefits, Faq, FinalCta, PageHero } from "@/components/site/blocks";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink, Eyebrow, Placeholder, Section } from "@/components/site/ui";
import { GET_APP } from "@/lib/site";

export const metadata: Metadata = share("How we charge", "You always see the full MERUS price before you book. Here is what goes into a fare for car rides and parcels.");

const see = (
  <ButtonLink href={GET_APP} icon={<Receipt size={20} aria-hidden />}>
    See your fare in the app
  </ButtonLink>
);

function Line({ label, note, value }: { label: string; note?: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-dashed border-line py-4">
      <span>
        <span className="title-3 block text-ink">{label}</span>
        {note ? <span className="caption-5 block text-slate">{note}</span> : null}
      </span>
      <Placeholder>{value}</Placeholder>
    </div>
  );
}

const ROWS = ["Base fare", "Per km", "Per minute", "Minimum fare"];

export default function PricesPage() {
  return (
    <>
      <PageHero
        facts={[{ value: "Up front", label: "Full price first" }, { value: "No cash", label: "Wallet or card" }, { value: "Receipts", label: "For every trip" }]}
        eyebrow={<Eyebrow>Prices</Eyebrow>}
        title="How we charge."
        sub="You always see the full price before you book. Here is what goes into it, for car rides and parcels."
        cta={see}
        visual={<div className="absolute inset-0 bg-navy" />}
        device={
            <div className="motion-loop w-[340px] max-w-full md:w-[380px] lg:mb-8 rounded-3xl bg-white p-8 shadow-[0_32px_64px_rgba(0,0,0,0.3)] [animation:merus-float_6s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate]">
              <div className="flex items-center justify-between">
                <Image src="/img/brand/logo.png" alt="" width={40} height={24} className="h-6 w-10 object-contain" />
                <span className="caption-5 text-slate">Fare before you book</span>
              </div>
              <p className="body-6 mt-6 text-slate">Stadium Road to Sabo Line</p>
              <p className="body-6 text-slate">4.1 km · about 10 min · Car</p>
              <div className="mt-4">
                <Line label="Base fare" value="base fare" />
                <Line label="Distance" note="4.1 km" value="per km" />
                <Line label="Time" note="about 10 min" value="per minute" />
              </div>
              <div className="flex items-center justify-between pt-4">
                <span className="title-2 font-semibold text-ink">You pay</span>
                <Placeholder>example fare</Placeholder>
              </div>
            </div>
        }
      />
      <Section>
        <Eyebrow>What makes up a fare</Eyebrow>
        <h2 className="heading-3 max-w-[680px] md:heading-2">Three parts.<br />One price up front.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Base fare", "A fixed amount that starts every trip."],
            ["02", "Distance", "A rate for each kilometre on the route."],
            ["03", "Time", "A rate for each minute the trip takes."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.06}>
              <div className="h-full rounded-2xl bg-soft p-8">
                <span className="caption-1 font-mono text-ember-deep">{n}</span>
                <p className="heading-5 mt-4 text-ink">{t}</p>
                <p className="body-3 mt-2 text-slate">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section className="bg-soft">
        <Eyebrow>Rates</Eyebrow>
        <h2 className="heading-3 mb-12 max-w-[680px] md:heading-2">Rates by ride type.</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">MERUS rates by ride type</caption>
            <thead>
              <tr>
                <th scope="col" className="caption-1 p-4 text-slate"><span className="sr-only">Charge</span></th>
                <th scope="col" className="caption-1 p-4 text-slate">Car ride</th>
                <th scope="col" className="caption-1 p-4 text-slate">Parcel by bike</th>
                <th scope="col" className="caption-1 p-4 text-slate">Parcel by car</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r} className="border-t border-line">
                  <th scope="row" className="title-3 p-4 text-ink">{r}</th>
                  <td className="p-4"><Placeholder>{`car ${r.toLowerCase()}`}</Placeholder></td>
                  <td className="p-4"><Placeholder>{`bike parcel ${r.toLowerCase()}`}</Placeholder></td>
                  <td className="p-4"><Placeholder>{`car parcel ${r.toLowerCase()}`}</Placeholder></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="body-6 mt-4 text-slate">Rates are in naira and include the MERUS service charge. Rides are by car only. Parcels go by bike up to 15 kg or by car up to 80 kg.</p>
      </Section>
      <Benefits
        title="Fair, clear and cashless."
        items={[
          { icon: <Receipt size={24} />, title: "Price before you book", body: "The amount on the booking screen is the amount you agree to." },
          { icon: <Wallet size={24} />, title: "Wallet or card", body: "Pay from your MERUS wallet or a saved bank card. No cash." },
          { icon: <CreditCard size={24} />, title: "Refunds to your wallet", body: "If a trip is refunded, the money goes back to your wallet." },
          { icon: <Clock size={24} />, title: "Cancellations", body: <Placeholder>cancellation policy</Placeholder> },
        ]}
      />
      <Faq
        title="Price questions."
        items={[
          { q: "Why is my fare different from last time?", a: "Fares depend on the route distance and the time the trip takes, so the same trip can cost a little more in heavy traffic." },
          { q: "Do prices go up at busy times?", a: <Placeholder>busy time pricing policy</Placeholder>, plain: "The full price always shows before you book." },
          { q: "Is there a booking fee?", a: <Placeholder>booking fee</Placeholder>, plain: "The full price always shows before you book." },
          { q: "How do I get a receipt?", a: "Every trip and delivery has a receipt in your activity, with the full breakdown." },
          { q: "How do refunds work?", a: "Refunds go back to your MERUS wallet, and you can withdraw them to your bank." },
          { q: "Do I pay the driver directly?", a: "No. You pay through the app, and the driver is paid by MERUS." },
        ]}
      />
      <FinalCta title="See your fare in seconds." sub="Set a pickup and a destination to get your price before you book." cta={see} />
    </>
  );
}
