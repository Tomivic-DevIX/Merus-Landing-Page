export const LOCALES = [
  { id: "en", native: "English", english: "English" },
  { id: "yo", native: "Yorùbá", english: "Yoruba" },
  { id: "ha", native: "Hausa", english: "Hausa" },
  { id: "ig", native: "Igbo", english: "Igbo" },
  { id: "pcm", native: "Naija", english: "Nigerian Pidgin" },
] as const;

export type Locale = (typeof LOCALES)[number]["id"];

export const REGIONS = ["ng"] as const;
export const DEFAULT_REGION = "ng";
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(v: string): v is Locale {
  return LOCALES.some((l) => l.id === v);
}
