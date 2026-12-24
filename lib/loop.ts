/**
 * Runs `frame` once per screen refresh, but only while `el` is on screen and
 * the tab is open. It stops fully otherwise, so nothing off screen costs a frame.
 * `dt` is in milliseconds and capped, so a long pause never makes a jump.
 * Returns a function that stops it.
 */
export function runWhileVisible(el: Element, frame: (dt: number, now: number) => void, margin = "120px") {
  let raf = 0;
  let last = 0;
  let seen = false;
  const tick = (now: number) => {
    if (!seen || document.hidden) {
      raf = 0;
      return;
    }
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    frame(dt, now);
    raf = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (raf || !seen || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    ([e]) => {
      seen = e.isIntersecting;
      wake();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  document.addEventListener("visibilitychange", wake);
  return () => {
    cancelAnimationFrame(raf);
    raf = 0;
    io.disconnect();
    document.removeEventListener("visibilitychange", wake);
  };
}

/** A phone or laptop that would struggle with heavy effects. Client only. */
export function isLowEnd() {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4 || n.connection?.saveData === true;
}
