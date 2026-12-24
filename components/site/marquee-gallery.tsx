"use client";

import { cn } from "@/lib/utils";
import { MARQUEES, type MarqueeStyle } from "./marquees";

export function MarqueeGallery({ current }: { current: MarqueeStyle }) {
  return (
    <div className="mt-12 flex flex-col gap-12">
      {MARQUEES.map((m) => (
        <section key={m.id} aria-labelledby={`m-${m.id}`} className="mx-auto w-full max-w-[1400px]">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4 px-0 md:px-6">
            <h2 id={`m-${m.id}`} className="heading-5 text-ink">
              {m.name}
              {m.id === current ? <span className="caption-3 ml-3 rounded-full bg-ember-soft px-2 py-1 align-middle text-ember-deep">In use</span> : null}
            </h2>
            <p className="body-6 text-slate">{m.note}</p>
          </div>
          <div className={cn("overflow-hidden rounded-3xl border bg-soft", m.id === current ? "border-ember" : "border-line")}>
            {m.render()}
            <div className="h-16" />
          </div>
        </section>
      ))}
    </div>
  );
}
