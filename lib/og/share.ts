/** Title, description and preview tags for a page, so a shared link reads right. */
export function share(title: string, description: string) {
  // Names that already say MERUS are not repeated, in the tab or the preview.
  const named = title.includes("MERUS");
  const full = named ? title : `${title} · MERUS`;
  return {
    title: named ? { absolute: title } : title,
    description,
    openGraph: { type: "website" as const, siteName: "MERUS", locale: "en_NG", title: full, description },
    twitter: { card: "summary_large_image" as const, title: full, description },
  };
}
