import { renderOg } from "@/lib/og/card";
import { OG_CARDS, type OgCardId } from "@/lib/og/cards";

export function generateStaticParams() {
  return Object.keys(OG_CARDS).map((card) => ({ card }));
}

/** The share picture for a page. It lives outside the region and language so page metadata never waits for the URL. */
export async function GET(_: Request, { params }: RouteContext<"/og/[card]">) {
  const { card } = await params;
  if (!Object.hasOwn(OG_CARDS, card)) return new Response("Not found", { status: 404 });
  return renderOg(OG_CARDS[card as OgCardId]);
}
