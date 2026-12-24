import Image from "next/image";
import Link from "@/components/site/local-link";
import { MapPin } from "@phosphor-icons/react/dist/ssr";

import { DOCS_URL, GET_APP, WEB_APP_URL } from "@/lib/site";
import { AreaButton } from "./area-context";
import { FooterLanguage } from "./footer-language";
import { StoreBadge } from "./ui";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Ride", href: "/ride" },
      { label: "Send", href: "/send" },
      { label: "Business", href: "/business" },
      { label: "Drive", href: "/drive" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Prices", href: "/prices" },
      { label: "Safety", href: "/#safety" },
      { label: "About", href: "/about" },
      { label: "Get the app", href: GET_APP },
    ],
  },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Business docs", href: DOCS_URL },
  { label: "Delete your account", href: "/delete-account" },
];

const link = "body-6 rounded text-mist transition-colors duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember";

/** A compact brand footer: everything in one tidy block, the name underneath, an evening street behind. */
export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 pt-8 md:px-6 md:pb-5">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[#011a39] text-mist ring-1 ring-white/5">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full opacity-25 md:w-[60%] md:opacity-70">
          <Image
            src="/img/story/footer-street.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover object-right"
            style={{ maskImage: "linear-gradient(90deg, transparent 0%, #000 55%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 55%)" }}
          />
        </div>

        <div className="grid gap-8 px-5 pt-7 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] md:gap-10 md:px-8 md:pt-8">
          {/* Brand. */}
          <div>
            <Link href="/" className="flex w-fit items-center gap-2 rounded text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember" aria-label="MERUS home">
              <Image src="/img/brand/logo-light.png" alt="" width={40} height={24} className="h-6 w-10 object-contain" />
              <span className="title-2 font-bold">MERUS</span>
            </Link>
            <p className="body-5 mt-4 max-w-[320px] border-l-2 border-ember pl-3 text-white/90">Rides by car and parcels by bike or car, across Ilorin, in one app.</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <StoreBadge store="ios" />
              <StoreBadge store="android" />
            </div>
          </div>

          {/* Links. */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-6">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="caption-2 text-white">{c.title}</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={link}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Settings and the web app. */}
          <div className="flex flex-wrap items-start gap-2.5 md:flex-col md:items-end">
            <a
              href={WEB_APP_URL}
              className={glassClass("ember", "sm")}>
<GlassSurface tone="ember" radius={20} />
              Open web app
            </a>
            <FooterLanguage />
            <AreaButton className={glassClass("smoke", "sm")}>
              <GlassSurface tone="smoke" radius={20} />
              <MapPin size={16} aria-hidden />
              Service areas
            </AreaButton>
          </div>
        </div>

        {/* The name, set large but kept to one tidy line. */}
        <p aria-hidden className="mt-8 select-none px-5 font-bold leading-[0.8] tracking-[-0.06em] text-white md:px-8" style={{ fontSize: "clamp(3.25rem, 10vw, 8.5rem)" }}>
          MERUS<span className="ml-[0.04em] inline-block size-[0.15em] rounded-full bg-ember align-baseline" />
        </p>

        <div className="caption-4 mx-5 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-4 text-haze md:mx-8">
          <p>© 2026 MERUS. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className="rounded transition-colors duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
