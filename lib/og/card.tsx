/* eslint-disable @next/next/no-img-element -- Images inside a generated preview card must be plain img tags. */
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { getServiceAreas } from "@/lib/areas";
import { joinNames } from "@/lib/area-types";
import { SITE_URL } from "@/lib/site";

/** The link preview every page shares on WhatsApp and other apps: 1200 by 630. */
export const OG_SIZE = { width: 1200, height: 630 };
// JPEG keeps it well under the size WhatsApp will show.
export const OG_TYPE = "image/jpeg";

export type OgCard = {
  eyebrow: string;
  /** Use \n to choose where the headline breaks. */
  title: string;
  sub: string;
  /** A real photo from public/img, shown on the right. */
  photo: string;
  /** Which part of the photo to keep in view, as CSS object-position. */
  focus?: string;
  /** The small app card that floats on the photo. `{where}` becomes the live areas. */
  card: { icon: string; title: string; sub: string; progress?: number };
};

const NAVY = "#041F3C";
const EMBER = "#F66001";
const MIST = "#B9C5D4";

const file = (p: string) => readFile(join(process.cwd(), p));
const dataUrl = async (p: string) => {
  const type = p.endsWith(".png") ? "png" : "jpeg";
  return `data:image/${type};base64,${(await file(`public${p}`)).toString("base64")}`;
};

export async function renderOg({ eyebrow, title, sub, photo, focus = "center", card }: OgCard) {
  const [w500, w700, w800, logo, pic, icon, areas] = await Promise.all([
    file("lib/og/manrope-500.woff"),
    file("lib/og/manrope-700.woff"),
    file("lib/og/manrope-800.woff"),
    dataUrl("/img/brand/logo.png"),
    dataUrl(photo),
    dataUrl(`/img/3d/${card.icon}.png`),
    getServiceAreas().catch(() => []),
  ]);
  const where = areas.length ? joinNames(areas) : "";
  const fill = (s: string) => s.replace("{live}", where ? `Live in ${where}` : "Live now").replace("{where}", where || "our cities");
  const host = new URL(SITE_URL).host;

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: NAVY, fontFamily: "Manrope", color: "white" }}>
        {/* The photo, full height on the right, melting into the navy. */}
        <img alt="" src={pic} width={760} height={630} style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, objectFit: "cover", objectPosition: focus }} />
        <div style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, display: "flex", backgroundImage: `linear-gradient(90deg, ${NAVY} 0%, rgba(4,31,60,0.82) 16%, rgba(4,31,60,0.25) 42%, rgba(4,31,60,0) 62%)` }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 760, height: 200, display: "flex", backgroundImage: "linear-gradient(0deg, rgba(4,31,60,0.45), rgba(4,31,60,0))" }} />

        {/* A small card from the app, floating on the photo. */}
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 40,
            width: 372,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "white",
            borderRadius: 26,
            padding: "18px 20px 20px",
            color: NAVY,
            boxShadow: "0 24px 48px rgba(1,13,28,0.35)",
          }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 58, height: 58, borderRadius: 18, backgroundColor: "#F1F4F8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img alt="" src={icon} width={42} height={42} style={{ objectFit: "contain" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.4 }}>{fill(card.title)}</span>
              <span style={{ fontSize: 17, fontWeight: 500, color: "#5B6B7F", marginTop: 2 }}>{fill(card.sub)}</span>
            </div>
          </div>
          <div style={{ display: "flex", height: 6, borderRadius: 9999, backgroundColor: "#E6EBF1", marginTop: 16 }}>
            <div style={{ display: "flex", width: `${Math.round((card.progress ?? 0.62) * 100)}%`, height: 6, borderRadius: 9999, backgroundColor: EMBER }} />
          </div>
        </div>

        {/* Words. */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px 0 54px 64px", width: 560, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", alignSelf: "flex-start", gap: 10, backgroundColor: "white", borderRadius: 9999, padding: "10px 20px 10px 16px", color: NAVY }}>
            <img alt="" src={logo} width={40} height={24} />
            <span style={{ fontSize: 25, fontWeight: 800, letterSpacing: -0.4 }}>MERUS</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 4, borderRadius: 9999, backgroundColor: EMBER }} />
              <span style={{ fontSize: 22, fontWeight: 700, color: "#FF9A4D" }}>{eyebrow}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 16 }}>
              {title.split("\n").map((line) => (
                <span key={line} style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1.8 }}>
                  {line}
                </span>
              ))}
            </div>
            <span style={{ fontSize: 23, fontWeight: 500, lineHeight: 1.4, color: MIST, marginTop: 18, maxWidth: 470 }}>{sub}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {where ? (
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#22C55E" }} />
                <span style={{ fontSize: 19, fontWeight: 700 }}>{`Live in ${where}`}</span>
              </div>
            ) : null}
            {where ? <span style={{ fontSize: 19, color: "#5E7391" }}>·</span> : null}
            <span style={{ fontSize: 19, fontWeight: 700, color: "#8FA0B5" }}>{host}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Manrope", data: w500, weight: 500, style: "normal" },
        { name: "Manrope", data: w700, weight: 700, style: "normal" },
        { name: "Manrope", data: w800, weight: 800, style: "normal" },
      ],
    },
  );
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": OG_TYPE, "Cache-Control": "public, max-age=86400, immutable" } });
}
