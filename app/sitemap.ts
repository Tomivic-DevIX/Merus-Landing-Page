import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/ride", "/send", "/business", "/drive", "/prices", "/about", "/get-app", "/privacy", "/terms", "/delete-account", "/accessibility"];

const LANGS = ["en", "yo", "ha", "ig", "pcm"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE_URL}/ng/en${p}`,
    changeFrequency: p ? "monthly" : "weekly",
    priority: p ? 0.7 : 1,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [`${l}-NG`, `${SITE_URL}/ng/${l}${p}`])) },
  }));
}
