/** The page with the stores, the QR code and the web app. App buttons across the site lead here. */
export const GET_APP = "/get-app";
export const WEB_APP_URL = process.env.NEXT_PUBLIC_WEB_APP_URL ?? "https://merus.expo.app";
/**
 * The public address of this site, used for share previews, the sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL. On Vercel it falls back to the project's production address.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://merusride.com")
).replace(/\/+$/, "");

// Store links go live once the listings are public.
export const APP_STORE_URL = "#app-store";
export const PLAY_STORE_URL = "#google-play";
// Business API docs site.
/** The MERUS docs site. Set NEXT_PUBLIC_DOCS_URL to its real address before going live. */
export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL ?? "http://localhost:3002/docs";

export const NAV = [
  { href: "/ride", key: "nav.ride" },
  { href: "/send", key: "nav.send" },
  { href: "/business", key: "nav.business" },
  { href: "/drive", key: "nav.drive" },
  { href: "/prices", key: "nav.prices" },
  { href: "/about", key: "nav.about" },
] as const;


// Header marquee design. Options: line, wrap, wave, curve, awning, ribbon, ticker, chips.
export const MARQUEE_STYLE = "line" as const;
