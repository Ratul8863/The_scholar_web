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
    engine.current?.routeChanged();
  }, [pathname]);

  return null;
}
