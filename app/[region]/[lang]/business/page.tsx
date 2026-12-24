import type { Metadata } from "next";

import { share } from "@/lib/og/share";
import Link from "@/components/site/local-link";
import { BookOpenText, MapPin, NavigationArrow, Package, Receipt, Storefront, Users, Wallet } from "@phosphor-icons/react/dist/ssr";

import { Benefits, Faq, FinalCta, PageHero, Photo, Steps } from "@/components/site/blocks";
import { Device } from "@/components/site/device";
import { ButtonLink, Eyebrow, Phone, Placeholder, Section } from "@/components/site/ui";
import { DOCS_URL, GET_APP } from "@/lib/site";

export const metadata: Metadata = share("MERUS for business", "Deliveries for shops, kitchens and brands, paid from one business wallet. Plus docs for connecting your own systems.");

const open = (
  <ButtonLink href={GET_APP} icon={<Storefront size={20} aria-hidden />}>
    Open a business account
  </ButtonLink>
);

export default function BusinessPage() {
  return (
    <>
      <PageHero
        facts={[{ value: "1", label: "Shared business wallet" }, { value: "API", label: "For your own system" }, { value: "Live", label: "Tracking on every order" }]}
        eyebrow={<Eyebrow>Business</Eyebrow>}
        title={<>Deliveries for<br />your business.</>}
        sub="Shops, kitchens and brands send orders with MERUS from one business account. Your team books, tracks and pays from a shared business wallet."
        cta={open}
        extra={
          <p className="body-6 mt-6 text-slate">
            Building your own system?{" "}
            <Link href={DOCS_URL} className="font-semibold text-ember-deep underline-offset-4 hover:underline">
              Read the business docs
            </Link>
          </p>
        }
        visual={<Photo src="/img/photos/business.jpg" alt="A boutique owner packing an order into a box" priority pan />}
        device={<Device src="/img/live/wallet.jpg" alt="The MERUS wallet with balance and recent payments" priority />}
      />
      <Benefits
        title="Run deliveries without the phone calls."
        items={[
          { icon: <Package size={24} />, title: "New delivery in seconds", body: "Your pickup address is saved, so you only add where it is going." },
          { icon: <MapPin size={24} />, title: "Many drops, one run", body: "Group orders and track each stop on one screen." },
          { icon: <Users size={24} />, title: "Your team inside", body: "Invite staff to book and follow deliveries." },
          { icon: <Wallet size={24} />, title: "A business wallet", body: "Top up once and pay for every delivery from it." },
          { icon: <Receipt size={24} />, title: "Receipts and reports", body: "Every delivery is ready for your books." },
          { icon: <NavigationArrow size={24} />, title: "Live tracking", body: "Share where an order is with your customer." },
        ]}
      />
      <Steps
        title="Start sending in a day."
        items={[
          { title: "Sign up and verify your email", body: "Create your account in the app or with the API.", media: <Phone src="/img/screens/home.jpg" alt="The MERUS app" width={248} /> },
          {
            title: "Add your business",
            body: "Pick your business type and save your pickup address.",
            media: (
              <div className="relative h-[360px] w-full overflow-hidden rounded-t-2xl">
                <Photo src="/img/photos/business.jpg" alt="A shop owner packing an order" />
              </div>
            ),
          },
          { title: "Send your first delivery", body: "Add the drop off and follow it to your customer.", media: <Phone src="/img/screens/parcel.jpg" alt="Sending a parcel" width={248} /> },
        ]}
      />
      <Section id="docs" className="scroll-mt-24 bg-navy text-white">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow dark>Business docs</Eyebrow>
            <h2 className="heading-3 text-white md:heading-2">Connect your own systems.</h2>
            <p className="body-7 mt-6 max-w-[520px] text-mist">Everything about business accounts lives in the MERUS docs: signing up, logging in and managing your business profile, with examples for each step.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={DOCS_URL} icon={<BookOpenText size={20} aria-hidden />}>
              View the docs
            </ButtonLink>
            <ButtonLink href={GET_APP} variant="ghost">
              Open a business account
            </ButtonLink>
          </div>
        </div>
      </Section>
      <Faq
        title="Business questions."
        items={[
          { q: "Who can open a business account?", a: "Any business in our service areas, from a one person shop to a larger team." },
          { q: "How do we pay?", a: "Top up the business wallet and every delivery is paid from it." },
          { q: "Can my staff use one account?", a: "Yes. Invite team members to book and track deliveries." },
          { q: "Where are the business docs?", a: "In the MERUS docs. They cover signing up, logging in and your business profile, and grow as new features arrive." },
          { q: "Is there a production API?", a: "Not yet. The API runs on staging today, so do not put real customer data in it." },
          { q: "Do you offer volume pricing?", a: <Placeholder>volume pricing</Placeholder>, plain: "Contact MERUS for volume pricing." },
        ]}
      />
      <FinalCta title="Move your orders with MERUS." sub="Open a business account in a few minutes." cta={open} stores={false} />
    </>
  );
}
