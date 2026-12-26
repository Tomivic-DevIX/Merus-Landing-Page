import Image from "next/image";
import type { ReactNode } from "react";

import { WHY_ART, type WhyArt } from "@/lib/why-art";
import { cn } from "@/lib/utils";
import { ChatDemo } from "./chat-demo";
import { Reveal } from "./reveal";

export type WhyItem = { art: WhyArt; title: string; body: ReactNode };

/** Fits the picture inside `box` px tall without ever cropping it. */
function Art({ art, className, sizes = "300px" }: { art: WhyArt; className?: string; sizes?: string }) {
  const { w, h } = WHY_ART[art];
  return (
    <Image
      src={`/img/why/${art}.png`}
      alt=""
      width={w}
      height={h}
      sizes={sizes}
      className={cn("relative h-full w-full object-contain transition-transform duration-500 ease-base group-hover:-translate-y-1.5 group-hover:scale-[1.03]", className)}
    />
  );
}

const card = "group relative isolate h-full overflow-hidden rounded-3xl";

/** Night street: the words beside a big picture, with a route drawn behind it. */
function Scene({ art, title, body }: WhyItem) {
  return (
    <div className={cn(card, "flex flex-col justify-between gap-6 bg-navy p-7 sm:min-h-[360px] sm:flex-row sm:items-center md:p-9")}>
      <svg aria-hidden viewBox="0 0 700 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full max-sm:translate-y-[34%]" fill="none">
        <path d="M-20 40C90 40 130 150 260 130S420 40 500 150 600 330 730 300" stroke="#123a63" strokeWidth="34" strokeLinecap="round" />
        <path d="M-20 40C90 40 130 150 260 130S420 40 500 150 600 330 730 300" stroke="#f66001" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" className="motion-loop [animation:merus-flow_1.6s_linear_infinite]" />
      </svg>
      <div className="max-w-[260px] sm:self-end">
        <p className="heading-5 text-white">{title}</p>
        <p className="body-3 mt-2 text-mist">{body}</p>
      </div>
      <div className="h-52 w-full flex-none sm:h-72 sm:w-[54%]">
        <Art art={art} sizes="380px" />
      </div>
    </div>
  );
}

/** Sunrise: the picture stands in front of a large disc. */
function Disc({ art, title, body }: WhyItem) {
  return (
    <div className={cn(card, "flex min-h-[360px] flex-col justify-between gap-6 bg-[#ffe3cf] p-7 md:p-8")}>
      <span aria-hidden className="absolute left-1/2 top-[-52px] -z-10 size-[300px] -translate-x-1/2 rounded-full bg-[#ffcfae] transition-transform duration-500 ease-base group-hover:scale-105" />
      <div className="mx-auto h-48 w-full max-w-[320px]">
        <Art art={art} sizes="320px" />
      </div>
      <div>
        <p className="heading-5 text-ink">{title}</p>
        <p className="body-3 mt-2 text-[#5a4335]">{body}</p>
      </div>
    </div>
  );
}

/** Stage: words first, the picture on a round floor below. */
function Stage({ art, title, body }: WhyItem) {
  return (
    <div className={cn(card, "flex min-h-[380px] flex-col justify-between gap-6 bg-[#dfeaf6] p-7")}>
      <div>
        <p className="heading-6 text-ink">{title}</p>
        <p className="body-6 mt-2 text-[#3d5169]">{body}</p>
      </div>
      <span aria-hidden className="absolute -bottom-20 left-1/2 -z-10 h-44 w-[120%] -translate-x-1/2 rounded-[50%] bg-[#c6d9ee]" />
      <div className="mx-auto h-52 w-full">
        <Art art={art} />
      </div>
    </div>
  );
}

/** Ticket: a paper stub, torn along the dashes. */
function Ticket({ art, title, body }: WhyItem) {
  const hole = "absolute top-[232px] size-7 -translate-y-1/2 rounded-full border border-line bg-white";
  return (
    <div className={cn(card, "flex min-h-[380px] flex-col border border-line bg-white")}>
      <div className="flex h-[232px] flex-none items-center justify-center bg-soft p-7">
        <div className="h-full w-full">
          <Art art={art} />
        </div>
      </div>
      <span aria-hidden className="absolute inset-x-6 top-[232px] border-t-2 border-dashed border-[#c9d3df]" />
      <span aria-hidden className={cn(hole, "-left-3.5")} />
      <span aria-hidden className={cn(hole, "-right-3.5")} />
      <div className="p-7">
        <p className="heading-6 text-ink">{title}</p>
        <p className="body-6 mt-2 text-slate">{body}</p>
      </div>
    </div>
  );
}

/** Signal: rings spread out from the picture. */
function Rings({ art, title, body }: WhyItem) {
  return (
    <div className={cn(card, "flex min-h-[380px] flex-col justify-between gap-6 bg-[#dcf1e4] p-7")}>
      <span aria-hidden className="absolute left-1/2 top-[132px] -z-10 -translate-x-1/2 -translate-y-1/2">
        {[180, 260, 340].map((d, i) => (
          <span
            key={d}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#a9dbbd] transition-transform duration-700 ease-base group-hover:scale-110"
            style={{ width: d, height: d, opacity: 1 - i * 0.28, transitionDelay: `${i * 50}ms` }}
          />
        ))}
      </span>
      <div className="mx-auto h-52 w-full">
        <Art art={art} />
      </div>
      <div>
        <p className="heading-6 text-ink">{title}</p>
        <p className="body-6 mt-2 text-[#345445]">{body}</p>
      </div>
    </div>
  );
}

/** A real conversation in place of a picture, with the app's quick replies beside it. */
function Chat({ title, body }: WhyItem) {
  return (
    <div className={cn(card, "flex flex-col gap-3 bg-navy p-3 sm:flex-row")}>
      <div className="h-[320px] flex-none overflow-hidden rounded-2xl bg-[#e6edf6] sm:w-[54%]">
        <ChatDemo />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-8 p-4 md:p-6">
        <ul aria-hidden className="flex flex-wrap gap-2">
          {["Where are you?", "Coming out now", "I am at the gate"].map((q) => (
            <li key={q} className="caption-2 rounded-full border border-white/20 px-4 py-2 text-mist">
              {q}
            </li>
          ))}
        </ul>
        <div>
          <p className="heading-4 text-white">{title}</p>
          <p className="body-3 mt-2 max-w-[360px] text-mist">{body}</p>
        </div>
      </div>
    </div>
  );
}

/** Billboard: a bright frame with the picture on a white board. */
function Board({ art, title, body, full }: WhyItem & { full: boolean }) {
  return (
    <div className={cn(card, "flex flex-col gap-3 bg-[#c94c00] p-3 sm:min-h-[300px] sm:flex-row")}>
      <div className={cn("flex h-60 flex-none items-center justify-center rounded-2xl bg-white p-6 sm:h-auto", full ? "sm:w-[50%]" : "sm:w-[54%]")}>
        <div className="h-full max-h-64 w-full">
          <Art art={art} sizes="420px" />
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end p-4 md:p-6">
        <p className={cn("text-white", full ? "heading-4" : "heading-5")}>{title}</p>
        <p className="body-3 mt-2 max-w-[360px] text-white">{body}</p>
      </div>
    </div>
  );
}

/** Four, five or six reasons, each on its own card design. */
export function WhyCards({ items }: { items: WhyItem[] }) {
  const four = items.length === 4;
  const layout = four ? [Scene, Disc, Stage, Board] : [Scene, Disc, Stage, Ticket, Rings, Board];
  const span = four ? ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] : ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "sm:col-span-2 lg:col-span-12"];
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {items.map((item, i) => {
        const Card = item.art === "chat" ? Chat : layout[i];
        const wide = Card === Scene || Card === Board || Card === Chat;
        return (
          <Reveal key={item.title} delay={(i % 3) * 0.06} className={cn("h-full", wide && "sm:col-span-2", span[i])}>
            <Card {...item} full={!four} />
          </Reveal>
        );
      })}
    </div>
  );
}
