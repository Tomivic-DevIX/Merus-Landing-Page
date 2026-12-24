"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth wheel scrolling for the whole site with Lenis. Touch keeps the
 * phone's own scrolling. Off for people who ask for less motion. It pauses
 * whenever a dialog or menu locks the page, and leaves maps and inner
 * scroll areas alone.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: -96 },
      autoRaf: true,
      prevent: (node) => !!node.closest?.("[data-lenis-prevent], [role='dialog'], [role='listbox'], [role='menu'], .mapboxgl-map"),
    });
    lenis.current = l;

    // Stop while a dialog or the menu has locked the page.
    const sync = () => {
      const b = document.body;
      const locked = b.style.overflow === "hidden" || document.documentElement.style.overflow === "hidden" || b.hasAttribute("data-scroll-locked");
      if (locked) l.stop();
      else l.start();
    };
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style", "data-scroll-locked"] });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    sync();

    return () => {
      mo.disconnect();
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // After a page change, start from where the browser put us, with no glide back.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const l = lenis.current;
      if (!l) return;
      l.resize();
      l.scrollTo(window.scrollY, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [path]);

  return null;
}
