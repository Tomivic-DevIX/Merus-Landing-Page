import Link from "@/components/site/local-link";

import { NotFoundSpotlight } from "@/components/motion/not-found/spotlight";
import { DOCS_URL, GET_APP } from "@/lib/site";

const LISTS = [
  { title: "For riders", links: [["Book a ride", GET_APP], ["How we charge", "/prices"], ["Ride with MERUS", "/ride"]] },
  { title: "For senders", links: [["Send a parcel", "/send"], ["Parcel sizes", "/send"], ["Delivery code", "/send"]] },
  { title: "For drivers", links: [["Start driving", "/drive"], ["What you need", "/drive"], ["Earnings", "/drive"]] },
  { title: "More links", links: [["MERUS for business", "/business"], ["Business docs", DOCS_URL], ["About us", "/about"]] },
];

export default function NotFound() {
  return (
    <div className="px-4 pb-24 pt-12 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <NotFoundSpotlight
          className="[&>div:first-child]:max-w-3xl"
          title="This street is not on our map."
          description="The page you asked for has moved or never existed. Pick a destination below and we will take you there."
          homeHref="/ng/en"
          homeLabel="Back home"
          browseHref="/ng/en/about#areas"
          browseLabel="See where we operate"
        />
        <div className="mt-20 grid gap-10 border-t border-line pt-16 sm:grid-cols-2 lg:grid-cols-4">
          {LISTS.map((l) => (
            <div key={l.title}>
              <p className="heading-6 mb-4 text-ink">{l.title}</p>
              <div className="flex flex-col gap-3">
                {l.links.map(([label, href]) =>
                  href.startsWith("http") ? (
                    <a key={label} href={href} className="body-3 text-ink underline underline-offset-4 hover:text-ember-deep">{label}</a>
                  ) : (
                    <Link key={label} href={href} className="body-3 text-ink underline underline-offset-4 hover:text-ember-deep">{label}</Link>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
