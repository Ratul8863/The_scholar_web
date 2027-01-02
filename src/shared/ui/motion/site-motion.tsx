"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { MotionEngine } from "@/shared/ui/motion/engine";

/**
 * Loads the motion engine on the first pointer, touch, key or scroll input, so it never competes
 * with the first page load.
 * Content is complete without it. Readers who ask for reduced motion never download it.
 */
export function SiteMotion() {
  const pathname = usePathname();
  const engine = useRef<MotionEngine | null>(null);
  const previousPath = useRef<string | null>(null);
  const openAtTop = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const stopWaiting = new AbortController();
    const start = async () => {
      stopWaiting.abort();
      const { createMotionEngine } = await import("@/shared/ui/motion/engine");
      if (!cancelled) engine.current = createMotionEngine();
    };
    for (const type of ["pointermove", "wheel", "touchstart", "keydown", "scroll"]) {
      window.addEventListener(type, start, { passive: true, signal: stopWaiting.signal });
    }
    return () => {
      cancelled = true;
      stopWaiting.abort();
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    const rememberDetailNavigation = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      openAtTop.current = url.hash === "";
    };
    document.addEventListener("click", rememberDetailNavigation, true);
    return () => document.removeEventListener("click", rememberDetailNavigation, true);
  }, []);

  useEffect(() => {
    const pathChanged = previousPath.current !== null && previousPath.current !== pathname;
    previousPath.current = pathname;
    const resetScroll = pathChanged && openAtTop.current && window.location.hash === "";
    openAtTop.current = false;

    if (resetScroll) scrollPageToTop();
    engine.current?.routeChanged(resetScroll ? { resetScroll: true } : undefined);
    if (!resetScroll) return;

    // Streamed detail content can land after the first paint and leave the old scroll position.
    const frame = requestAnimationFrame(scrollPageToTop);
    const timer = window.setTimeout(scrollPageToTop, 80);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

function scrollPageToTop() {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  html.style.scrollBehavior = previous;
}
