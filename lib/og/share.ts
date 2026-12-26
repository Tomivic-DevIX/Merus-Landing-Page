import { OG_CARDS, type OgCardId } from "./cards";

/** The 1200 by 630 picture shown with a shared link. */
export const shareImage = (card: OgCardId) => ({ url: `/og/${card}`, width: 1200, height: 630, type: "image/jpeg", alt: OG_CARDS[card].alt });

/** Title, description and preview tags for a page, so a shared link reads right. */
export function share(title: string, description: string, card: OgCardId = "home") {
  // Names that already say MERUS are not repeated, in the tab or the preview.
  const named = title.includes("MERUS");
  const full = named ? title : `${title} · MERUS`;
  const images = [shareImage(card)];
  return {
    title: named ? { absolute: title } : title,
    description,
    openGraph: { type: "website" as const, siteName: "MERUS", locale: "en_NG", title: full, description, images },
    twitter: { card: "summary_large_image" as const, title: full, description, images },
  };
}
