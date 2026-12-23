"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Keeps the header available while reading. It leaves when the reader scrolls down and
 * returns when they scroll up. It never leaves while it holds focus or an open menu.
 */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      header.toggleAttribute("data-scrolled", y > 8);
      const held =
        header.contains(document.activeElement) ||
        header.querySelector('[aria-expanded="true"]') !== null;
      if (y < 160 || held) header.removeAttribute("data-hidden");
      else if (Math.abs(y - last) > 6) header.toggleAttribute("data-hidden", y > last);
      last = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onFocus = () => header.removeAttribute("data-hidden");
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <header ref={ref} className="site-header on-inverse sticky top-0 z-40 text-foreground-inverse">
      {children}
    </header>
  );
}
