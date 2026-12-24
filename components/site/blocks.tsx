import Image from "next/image";
import { UnderHeader } from "./under-header";
import type { ReactNode } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";
import { FaqList } from "./faq-list";
import { Reveal } from "./reveal";
import { Tagline } from "./tagline";
import { Eyebrow, Section, Stores } from "./ui";

export function PageHero({
  eyebrow,
  title,
  sub,
  cta,
  extra,
  visual,
  device,
  facts,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  sub: ReactNode;
  cta: ReactNode;
  extra?: ReactNode;
  visual: ReactNode;
  device?: ReactNode;
  /** Three short, true facts shown as cards under the words. */
  facts?: { value: string; label: string }[];
}) {
  return (
    <UnderHeader className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-[#03182f] text-white lg:h-[100svh]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: "url(/img/hero/noise.png)", backgroundSize: "1024px 1024px" }} />
      {/* The picture: behind the words on a phone, on the right on a wide screen, fading into the navy. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 opacity-30 lg:left-auto lg:w-[56%] lg:opacity-100"
        style={{ maskImage: "linear-gradient(90deg, transparent 0%, #000 38%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 38%)" }}>
        {visual}
        <div className="absolute inset-0 bg-[#03182f]/35" />
      </div>
      <div
        className="relative mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-10 px-4 pb-10 md:px-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-12"
        style={{ paddingTop: "calc(var(--lift) + 32px)" }}>
        <div className="max-w-[620px]">
          {eyebrow ? <div className="[&>p]:!text-[#ffb27d]">{eyebrow}</div> : null}
          <h1 className="heading-2 text-[#f5f7fa] md:heading-1">{title}</h1>
          <p className="body-3 mt-5 max-w-[540px] text-mist md:text-lg md:leading-8">{sub}</p>
          <div className="mt-8">{cta}</div>
          {extra ? <div className="[&_.text-ember-deep]:text-[#ffb27d] [&_.text-slate]:text-haze">{extra}</div> : null}
          {facts?.length ? (
            <ul className="mt-10 grid grid-cols-3 gap-2.5 md:gap-3">
              {facts.map((f) => (
                <li key={f.label} className="rounded-2xl border border-white/10 bg-[#0a2440]/80 p-3 shadow-[0_0_0_4px_#010d1c] backdrop-blur md:p-4">
                  <p className="text-lg font-semibold leading-6 tracking-[-0.02em] text-[#eef1f5] md:text-2xl md:leading-8">{f.value}</p>
                  <p className="caption-4 mt-1 text-haze md:caption-3">{f.label}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {device ? <div className="relative mx-auto hidden items-center justify-center lg:flex">{device}</div> : null}
      </div>
    </UnderHeader>
  );
}

export function Photo({ src, alt, position = "center", priority, pan }: { src: string; alt: string; position?: string; priority?: boolean; pan?: boolean }) {
  const img = <Image src={src} alt={alt} fill priority={priority} sizes={pan ? "100vw" : "(min-width: 1024px) 600px, 100vw"} className="object-cover" style={{ objectPosition: position }} />;
  if (!pan) return img;
  // Slow camera move.
  return <div className="motion-loop absolute inset-0 [animation:merus-pan_24s_cubic-bezier(0.22,1,0.36,1)_infinite_alternate]">{img}</div>;
}

export function Benefits({ title, items, eyebrow = "Why MERUS", sub }: { title: ReactNode; items: { icon: ReactNode; title: string; body: ReactNode }[]; eyebrow?: string; sub?: string }) {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="heading-3 max-w-[680px] md:heading-2">{title}</h2>
        </div>
        {sub ? <p className="body-3 max-w-[400px] text-slate">{sub}</p> : null}
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b, i) => (
          <Reveal key={b.title} delay={(i % 3) * 0.06}>
            <div className="h-full rounded-2xl border border-line bg-white p-6 transition-colors duration-300 ease-base hover:border-ember/40">
              <span className="flex size-12 items-center justify-center rounded-xl bg-ember-soft text-ember">{b.icon}</span>
              <p className="title-2 mt-6 text-ink">{b.title}</p>
              <p className="body-6 mt-2 text-slate">{b.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Steps({ title, items, eyebrow = "How it works", className, note, full }: { title: ReactNode; items: { title: string; body: string; media: ReactNode }[]; eyebrow?: string; className?: string; note?: string; full?: boolean }) {
  return (
    <Section className={cn("bg-soft", className)}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="heading-3 max-w-[680px] md:heading-2">{title}</h2>
        </div>
        {note ? <p className="body-3 max-w-[400px] text-slate">{note}</p> : null}
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {items.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <div className="flex h-full flex-col gap-8 overflow-hidden rounded-3xl bg-white px-8 pt-8">
              <div>
                <span className="caption-3 flex size-8 items-center justify-center rounded-full bg-navy font-mono text-white">{i + 1}</span>
                <p className="title-1 mt-4 text-ink">{s.title}</p>
                <p className="body-3 mt-2 text-slate">{s.body}</p>
              </div>
              <div className={cn("mt-auto flex justify-center", full ? "pb-8" : "h-[360px] items-start overflow-hidden")}>{s.media}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function VehicleCards({ eyebrow, title, cards }: { eyebrow: string; title: ReactNode; cards: { img: string; w: number; h: number; title: string; body: string; alt: string }[] }) {
  return (
    <Section>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="heading-3 max-w-[680px] md:heading-2">{title}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06}>
            <div className="group flex h-full flex-col gap-6 rounded-3xl bg-soft p-8">
              <div className="flex h-60 items-center justify-center">
                <Image src={c.img} alt={c.alt} width={c.w} height={c.h} className="max-h-60 w-auto object-contain transition-transform duration-500 ease-base group-hover:-translate-y-2" />
              </div>
              <div>
                <p className="heading-5 text-ink">{c.title}</p>
                <p className="body-3 mt-2 text-slate">{c.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function TaglineSection({ text }: { text: string }) {
  return (
    <section className="bg-soft px-4 py-24 md:px-10 md:py-32">
      <Tagline text={text} className="heading-3 md:heading-2" />
    </section>
  );
}

export function Faq({ title, items }: { title: ReactNode; items: { q: string; a: ReactNode; plain?: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.plain ?? (typeof i.a === "string" ? i.a : "") } })),
  };
  return (
    <Section id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="flex flex-col gap-12 lg:flex-row">
        <div className="lg:w-[360px] lg:flex-none">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="heading-3 md:heading-2">{title}</h2>
        </div>
        <div className="min-w-0 flex-1">
          <FaqList items={items.map((i) => ({ q: i.q, a: i.a }))} />
        </div>
      </div>
    </Section>
  );
}

export function FinalCta({ title, sub, cta, stores = true }: { title: ReactNode; sub: ReactNode; cta: ReactNode; stores?: boolean }) {
  return (
    <section className="px-4 pb-24 md:px-10">
      <div className="mx-auto max-w-[1200px] rounded-3xl bg-soft px-6 py-16 text-center md:px-10 md:py-20">
        <h2 className="text-gradient heading-3 mx-auto max-w-[680px] md:heading-2">{title}</h2>
        <p className="body-7 mx-auto mt-6 max-w-[560px] text-slate">{sub}</p>
        <div className="mt-8">{cta}</div>
        {stores ? <Stores className="mt-6 justify-center" /> : null}
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-8 flex flex-col gap-4">
      {items.map(([a, b]) => (
        <li key={a} className="body-3 flex gap-3 text-slate">
          <Check size={20} className="mt-0.5 flex-none text-ember" aria-hidden />
          <span>
            <b className="font-semibold text-ink">{a}</b>, {b}
          </span>
        </li>
      ))}
    </ul>
  );
}
