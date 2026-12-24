import { notFound } from "next/navigation";

import { isLocale, LOCALES, REGIONS } from "@/lib/locales";

// This layout checks the region and language in the URL, so its pages wait for the URL on navigation.
// They are all static, so that wait is short; this opts the segment out of instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return REGIONS.flatMap((region) => LOCALES.map((l) => ({ region, lang: l.id })));
}

export default async function RegionLayout({ children, params }: LayoutProps<"/[region]/[lang]">) {
  const { region, lang } = await params;
  if (!(REGIONS as readonly string[]).includes(region) || !isLocale(lang)) notFound();
  return children;
}
