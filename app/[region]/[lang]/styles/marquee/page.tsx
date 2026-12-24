import type { Metadata } from "next";

import { ParticleShowcase } from "@/components/home/particle-showcase";
import { CircularBadge } from "@/components/site/circular-badge";
import { MarqueeGallery } from "@/components/site/marquee-gallery";
import { Eyebrow } from "@/components/site/ui";
import { MARQUEE_STYLE } from "@/lib/site";

export const metadata: Metadata = { title: "Design styles", robots: { index: false, follow: false } };

const LOOKS = [
  { id: "ink" as const, name: "1 · Ink", note: "Navy dots on white. Used on the home page." },
  { id: "ember" as const, name: "2 · Ember", note: "Larger orange dots on navy." },
  { id: "fine" as const, name: "3 · Fine", note: "Small, dense dots on a soft grey." },
];

export default function StylesPage() {
  return (
    <div className="px-4 pb-24 pt-12 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow>Design review</Eyebrow>
        <h1 className="text-gradient heading-2 md:heading-1">Pick your styles.</h1>
        <p className="body-7 mt-6 max-w-[680px] text-slate">
          Every marquee shows the live service areas from the MERUS platform. The header uses <b className="font-semibold text-ink">{MARQUEE_STYLE}</b> today.
        </p>
        <h2 className="heading-4 mt-16 text-ink">Header marquee</h2>
      </div>
      <MarqueeGallery current={MARQUEE_STYLE} />
      <div className="mx-auto mt-20 max-w-[1200px]">
        <h2 className="heading-4 text-ink">Particle morph</h2>
        <p className="body-3 mt-2 text-slate">The dots change shape every few seconds and scatter under your pointer.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {LOOKS.map((l) => (
            <div key={l.id}>
              <ParticleShowcase look={l.id} compact className="border border-line" />
              <p className="title-3 mt-4 text-ink">{l.name}</p>
              <p className="body-6 text-slate">{l.note}</p>
            </div>
          ))}
        </div>
        <h2 className="heading-4 mt-20 text-ink">Live area ring</h2>
        <p className="body-3 mt-2 text-slate">A turning ring of the live service areas. It sits on the corner of the home hero card.</p>
        <div className="mt-8 flex flex-wrap items-center gap-10 rounded-3xl bg-soft p-10">
          <CircularBadge size={132} />
          <CircularBadge size={132} tone="white" />
          <CircularBadge size={96} />
        </div>
      </div>
    </div>
  );
}
