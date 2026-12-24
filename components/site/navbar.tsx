"use client";

import Image from "next/image";
import Link from "@/components/site/local-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown, CaretRight, Check, DownloadSimple } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { GlassSurface } from "@/components/site/glass";
import { glassClass } from "@/lib/glass";
import { LOCALES, useLocale, useT } from "@/lib/locale";
import { GET_APP, NAV, WEB_APP_URL } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

function LanguageMenu() {
  const { locale, setLocale } = useLocale();
  const t = useT();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Nigeria, ${LOCALES.find((l) => l.id === locale)?.native}. ${t("lang.choose")}`}
        onClick={() => setOpen(!open)}
        className="title-4 flex h-10 items-center gap-2 rounded-full px-2 text-white transition-colors duration-200 ease-out hover:bg-navy-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
        <span aria-hidden className="flex size-6 overflow-hidden rounded-full ring-2 ring-white/20">
          <span className="flex-1 bg-[#008751]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#008751]" />
        </span>
        <span aria-hidden className="caption-3 -ml-3 flex size-6 items-center justify-center rounded-full bg-white font-mono text-[10px] uppercase text-navy ring-2 ring-navy">
          {locale === "pcm" ? "PI" : locale}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="flex size-4 items-center justify-center text-white/70">
          <CaretDown size={12} weight="bold" aria-hidden />
        </motion.span>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            role="listbox"
            aria-label={t("lang.choose")}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="absolute right-0 top-12 z-50 w-72 origin-top-right rounded-2xl border border-line bg-white p-2 shadow-[0_24px_48px_rgba(4,31,60,0.18)]">
            <p className="caption-3 px-3 pb-2 pt-3 text-slate">{t("lang.choose")}</p>
            {LOCALES.map((l) => (
              <button
                key={l.id}
                type="button"
                role="option"
                aria-selected={l.id === locale}
                onClick={() => {
                  setLocale(l.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors duration-300 ease-base hover:bg-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember",
                  l.id === locale && "bg-soft",
                )}>
                <span>
                  <span className="title-3 block text-ink">{l.native}</span>
                  <span className="caption-5 block text-slate">{l.english}</span>
                </span>
                {l.id === locale ? <Check size={20} className="text-ember" aria-hidden /> : null}
              </button>
            ))}
            <p className="caption-5 mt-1 border-t border-line px-3 py-3 text-slate">{t("lang.note")}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

// A 3D icon for each page in the phone menu.
const MENU_ICON: Record<string, string> = {
  "/": "/img/3d/pin.png",
  "/ride": "/img/3d/car.png",
  "/send": "/img/3d/box.png",
  "/business": "/img/3d/taxi-pin.png",
  "/drive": "/img/3d/motorcycle.png",
  "/prices": "/img/3d/wallet.png",
  "/about": "/img/3d/shield.png",
};

// Two lines that turn into a cross.
function MenuIcon({ open }: { open: boolean }) {
  const t = { duration: 0.5, ease: EASE };
  return (
    <span className="relative block size-5" aria-hidden>
      <motion.span className="absolute left-0.5 right-0.5 top-[6px] h-0.5 rounded-full bg-white" animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }} transition={t} />
      <motion.span className="absolute left-0.5 right-0.5 top-[12px] h-0.5 rounded-full bg-white" animate={open ? { y: -2, rotate: -45 } : { y: 0, rotate: 0 }} transition={t} />
    </span>
  );
}

export function Navbar() {
  const path = usePathname();
  const t = useT();
  const { href } = useLocale();
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [lastPath, setLastPath] = useState(path);

  // Close the menu on navigation.
  if (path !== lastPath) {
    setLastPath(path);
    if (menu) setMenu(false);
  }

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Top band. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-2 bg-navy" />
        <div className="relative mx-auto flex w-fit max-w-full justify-center px-3">
          <div id="site-tab" className="relative flex items-center gap-1.5 rounded-b-[24px] bg-navy px-2 pb-2 pt-2 shadow-[0_14px_32px_rgba(4,31,60,0.24)] md:gap-2 md:rounded-b-[26px] md:px-2.5 md:pb-2.5">
            {/* Concave shoulders. */}
            <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute -left-5 top-2 size-5"><path d="M0 0H24V24A24 24 0 0 0 0 0Z" fill="#041f3c" /></svg>
            <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute -right-5 top-2 size-5"><path d="M0 0H24A24 24 0 0 0 0 24Z" fill="#041f3c" /></svg>
            <Link
              href="/"
              aria-label="MERUS home"
              className="flex h-10 items-center gap-1.5 rounded-full bg-white pl-2.5 pr-3.5 text-navy transition-colors duration-200 ease-out hover:bg-ember-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
              <Image src="/img/brand/logo.png" alt="" width={32} height={20} className="h-5 w-8 object-contain" priority />
              <span className="title-3 font-bold tracking-tight">MERUS</span>
            </Link>
            <nav aria-label="Main" className="relative hidden items-center gap-0.5 px-1 lg:flex">
              {NAV.map((n) => {
                const on = path === href(n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "caption-1 relative rounded-full px-3 py-2 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember",
                      on ? "text-navy" : "text-white/75 hover:text-white",
                    )}>
                    {on ? <motion.span layoutId="nav-on" className="absolute inset-0 rounded-full bg-white" transition={{ duration: 0.5, ease: EASE }} /> : null}
                    <span className="relative">{t(n.key)}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="hidden rounded-full bg-navy-2 sm:block">
              <LanguageMenu />
            </div>
            <Link href={GET_APP} className={cn(glassClass("smoke", "sm"), "hidden xl:inline-flex")}>
              <GlassSurface tone="smoke" radius={20} bend={false} />
              <DownloadSimple size={16} weight="bold" aria-hidden />
              Download app
            </Link>
            <a href={WEB_APP_URL} className={cn(glassClass("ember", "sm"), "hidden sm:inline-flex")}>
              <GlassSurface tone="ember" radius={20} bend={false} />
              {t("cta.webapp")}
            </a>
            <button
              type="button"
              aria-label={menu ? t("nav.close") : t("nav.menu")}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu(!menu)}
              className="flex size-10 items-center justify-center rounded-full bg-navy-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember lg:hidden">
              <MenuIcon open={menu} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 40px) 28px)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 40px) 28px)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0px at calc(100% - 40px) 28px)" }}
            transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[35] flex flex-col overflow-y-auto bg-[#03182f] px-5 pb-8 pt-28 text-white lg:hidden">
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "url(/img/hero/noise.png)", backgroundSize: "1024px 1024px" }} />
            <nav aria-label="Main" className="relative flex flex-col gap-1.5">
              {[{ href: "/", key: "home" as const }, ...NAV].map((n, i) => {
                const on = path === href(n.href);
                return (
                  <motion.div
                    key={n.href}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: reduce ? 0 : 0.12 + i * 0.045 }}>
                    <Link
                      href={n.href}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember active:scale-[0.98]",
                        on ? "bg-white/10" : "hover:bg-white/5",
                      )}>
                      <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-[#0d2c4d]">
                        <Image src={MENU_ICON[n.href] ?? "/img/3d/pin.png"} alt="" width={30} height={30} className="size-[30px] object-contain" />
                      </span>
                      <span className={cn("title-1 flex-1", on ? "text-white" : "text-mist")}>{n.key === "home" ? "Home" : t(n.key)}</span>
                      {on ? <span className="caption-4 rounded-full bg-ember px-2 py-0.5 text-white">Here</span> : null}
                      <CaretRight size={18} className="text-haze transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: reduce ? 0 : 0.45 }}
              className="relative mt-auto flex flex-col gap-3 pt-8">
              <div className="flex items-center justify-between gap-3">
                <div className="w-fit rounded-full bg-[#0d2c4d]">
                  <LanguageMenu />
                </div>
                <a href={WEB_APP_URL} className={cn(glassClass("ember"), "flex flex-1")}>
                  <GlassSurface tone="ember" />
                  {t("cta.webapp")}
                </a>
              </div>
              <Link href={GET_APP} className="button-md flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-white active:scale-[0.98]">
                <DownloadSimple size={18} weight="bold" aria-hidden />
                Download the app
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
