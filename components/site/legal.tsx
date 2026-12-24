import type { ReactNode } from "react";

import { Eyebrow } from "./ui";

export function LegalPage({ eyebrow, title, intro, updated = "18 December 2026", children }: { eyebrow: string; title: string; intro: ReactNode; updated?: string; children: ReactNode }) {
  return (
    <article className="px-4 pb-24 pt-12 md:px-10">
      <div className="mx-auto max-w-[760px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-gradient heading-2 md:heading-1">{title}</h1>
        <p className="body-7 mt-6 text-slate">{intro}</p>
        <p className="caption-5 mt-4 text-slate">
          MERUS · Last updated {updated}
        </p>
        <div className="mt-12 flex flex-col gap-10">{children}</div>
      </div>
    </article>
  );
}

export function Clause({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="heading-5 text-ink">{title}</h2>
      <div className="body-3 mt-3 flex flex-col gap-3 text-slate [&_li]:ml-5 [&_li]:list-disc [&_ol_li]:list-decimal [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">{children}</div>
    </section>
  );
}
