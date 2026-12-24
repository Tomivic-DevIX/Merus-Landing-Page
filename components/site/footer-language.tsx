"use client";

import { Translate } from "@phosphor-icons/react";

import { LOCALES, useLocale, type Locale } from "@/lib/locale";

export function FooterLanguage() {
  const { locale, setLocale } = useLocale();
  return (
    <label className="button-sm relative flex items-center gap-2 rounded-full bg-[#0e2a47] px-3 py-2 text-white focus-within:ring-2 focus-within:ring-ember">
      <Translate size={16} aria-hidden />
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="cursor-pointer appearance-none bg-transparent pr-1 outline-none">
        {LOCALES.map((l) => (
          <option key={l.id} value={l.id} className="text-ink">
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}
