"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, type ReactNode } from "react";

import { DEFAULT_LOCALE, DEFAULT_REGION, isLocale, LOCALES, REGIONS, type Locale } from "./locales";

export { LOCALES, isLocale, type Locale };

const en = {
  "nav.ride": "Ride",
  "nav.send": "Send",
  "nav.business": "Business",
  "nav.drive": "Drive",
  "nav.prices": "Prices",
  "nav.about": "About",
  "nav.menu": "Menu",
  "nav.close": "Close menu",
  "cta.webapp": "Open web app",
  "cta.book": "Book a ride on the web",
  "cta.send": "Send a parcel on the web",
  "cta.prices": "See prices",
  "cta.drive": "Sign up to drive",
  "cta.business": "Open a business account",
  "areas.live": "Live service areas",
  "areas.check": "Is my street covered?",
  "areas.services": "Rides and parcels",
  "areas.liveIn": "Live now in",
  "home.h1a": "Your city. Your journey.",
  "home.h1b": "Connected.",
  "home.sub": "Book a car ride, send a parcel by bike or car, and pay from one wallet. You see the price before you book, then watch the trip move on a live map.",
  "lang.choose": "Choose your language",
  "lang.note": "Prices in naira. Region: Nigeria.",
  "quick.title": "Quick actions",
  "footer.company": "Company",
  "footer.products": "Products",
  "footer.work": "Work with us",
  "footer.legal": "Safety and legal",
};

type Dict = typeof en;

// Drafts for native speakers to review.
const DICTS: Record<Locale, Partial<Dict>> = {
  en,
  yo: {
    "nav.ride": "Ọkọ̀", "nav.send": "Fi ránṣẹ́", "nav.business": "Iṣẹ́ òwò", "nav.drive": "Wakọ̀", "nav.prices": "Iye owó", "nav.about": "Nípa wa",
    "cta.webapp": "Ṣí ohun èlò wẹ́ẹ̀bù", "cta.book": "Pe ọkọ̀ lórí wẹ́ẹ̀bù", "cta.prices": "Wo iye owó",
    "areas.live": "Àwọn agbègbè tí a wà", "areas.check": "Ṣé a wà ní òpópónà mi?", "areas.services": "Ọkọ̀ àti ẹrù", "areas.liveIn": "A ti wà ní",
    "home.h1a": "Ìlú rẹ. Ìrìnàjò rẹ.", "home.h1b": "Ní ìsopọ̀.", "home.sub": "Pe ọkọ̀ ayọ́kẹ́lẹ́, fi ẹrù ránṣẹ́ pẹ̀lú alùpùpù tàbí ọkọ̀, kí o sì sanwó láti inú àpò owó kan. O máa rí iye owó kí o tó pè é.",
    "lang.choose": "Yan èdè rẹ", "quick.title": "Àwọn ìgbésẹ̀ kíákíá",
  },
  ha: {
    "nav.ride": "Hawa", "nav.send": "Aika", "nav.business": "Kasuwanci", "nav.drive": "Tuƙa", "nav.prices": "Farashi", "nav.about": "Game da mu",
    "cta.webapp": "Buɗe manhajar yanar gizo", "cta.book": "Kira mota a yanar gizo", "cta.prices": "Duba farashi",
    "areas.live": "Wuraren da muke aiki", "areas.check": "Muna titina?", "areas.services": "Hawa da kaya", "areas.liveIn": "Muna aiki a",
    "home.h1a": "Garinka. Tafiyarka.", "home.h1b": "A haɗe.", "home.sub": "Kira mota, aika kaya da babur ko mota, ka biya daga walat ɗaya. Za ka ga farashi kafin ka kira.",
    "lang.choose": "Zaɓi harshenka", "quick.title": "Ayyuka masu sauri",
  },
  ig: {
    "nav.ride": "Ụgbọ", "nav.send": "Zipu", "nav.business": "Azụmahịa", "nav.drive": "Kwọọ ụgbọ", "nav.prices": "Ọnụahịa", "nav.about": "Banyere anyị",
    "cta.webapp": "Mepee ngwa weebụ", "cta.book": "Kpọọ ụgbọ na weebụ", "cta.prices": "Lee ọnụahịa",
    "areas.live": "Ebe anyị na-arụ ọrụ", "areas.check": "Anyị nọ n'okporo ụzọ m?", "areas.services": "Ụgbọ na ngwugwu", "areas.liveIn": "Anyị nọ na",
    "home.h1a": "Obodo gị. Njem gị.", "home.h1b": "Jikọtara ọnụ.", "home.sub": "Kpọọ ụgbọ ala, zipu ngwugwu site na ọgba tum tum ma ọ bụ ụgbọ ala, ma kwụọ ụgwọ site n'otu obere akpa ego. Ị ga-ahụ ọnụahịa tupu ị kpọọ.",
    "lang.choose": "Họrọ asụsụ gị", "quick.title": "Ihe ngwa ngwa",
  },
  pcm: {
    "nav.ride": "Ride", "nav.send": "Send", "nav.business": "Business", "nav.drive": "Drive", "nav.prices": "Price", "nav.about": "About us",
    "cta.webapp": "Open web app", "cta.book": "Book ride for web", "cta.prices": "See price",
    "areas.live": "Where we dey", "areas.check": "We dey your street?", "areas.services": "Ride and parcel", "areas.liveIn": "We don land for",
    "home.h1a": "Your city. Your waka.", "home.h1b": "E don connect.", "home.sub": "Book motor, send parcel with okada or motor, pay from one wallet. You go see the price before you book.",
    "lang.choose": "Choose your language", "quick.title": "Quick things",
  },
};

export type Key = keyof Dict;

// "/ng/en/ride" gives ["ng", "en", "/ride"].
function split(path: string): [string, Locale, string] {
  const parts = path.split("/").filter(Boolean);
  const region = parts[0] && (REGIONS as readonly string[]).includes(parts[0]) ? parts[0] : DEFAULT_REGION;
  const lang = parts[1] && isLocale(parts[1]) ? parts[1] : DEFAULT_LOCALE;
  const rest = parts[0] === region && parts[1] === lang ? parts.slice(2) : [];
  return [region, lang, rest.length ? `/${rest.join("/")}` : ""];
}

const Ctx = createContext<{ locale: Locale; region: string; setLocale: (l: Locale) => void; href: (p: string) => string }>({
  locale: "en",
  region: "ng",
  setLocale: () => {},
  href: (p) => p,
});

// The URL holds the region and language.
export function LocaleProvider({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  const router = useRouter();
  const [region, locale, rest] = split(path);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const href = (p: string) => {
    if (!p.startsWith("/") || p.startsWith("/api") || p.startsWith("/img") || p.startsWith(`/${region}/`)) return p;
    const [pathPart, hash] = p.split("#");
    const clean = pathPart === "/" ? "" : pathPart;
    return `/${region}/${locale}${clean}${hash ? `#${hash}` : ""}`;
  };

  const setLocale = (l: Locale) => {
    window.localStorage.setItem("merus.locale", l);
    router.push(`/${region}/${l}${rest}${window.location.hash}`, { scroll: false });
  };

  return <Ctx.Provider value={{ locale, region, setLocale, href }}>{children}</Ctx.Provider>;
}

export function useLocale() {
  return useContext(Ctx);
}

export function useT() {
  const { locale } = useContext(Ctx);
  return (key: Key) => DICTS[locale][key] ?? en[key];
}

// Translated text inside server components.
export function T({ k }: { k: Key }) {
  const t = useT();
  return <>{t(k)}</>;
}
