import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export type MotionEngine = {
  routeChanged: (options?: { resetScroll?: boolean }) => void;
  destroy: () => void;
};

const EASE = "power3.out";

/**
 * Markup hooks:
 * - data-reveal="text" | "photo" | "group": enters once when it reaches the viewport.
 * - data-parallax="<pixels>": drifts by that distance while its section scrolls past.
 * - data-rail: a tall section whose data-rail-track moves sideways on large screens.
 *
 * Elements already on screen are never hidden, so the engine cannot blank visible content.
 */
export function createMotionEngine(): MotionEngine {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const seen = new WeakSet<Element>();
  const cleanups = new Map<Element, () => void>();
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let lenis: Lenis | null = null;
  const tick = (time: number) => lenis?.raf(time * 1000);
  if (finePointer) {
    lenis = new Lenis({
      lerp: 0.12,
      anchors: { offset: -92 },
      // Open dialogs, menus and scrollable panels keep the browser's own scrolling.
      prevent: (node) =>
        document.body.hasAttribute("data-scroll-locked") ||
        node.matches('[role="dialog"], select, textarea, .overflow-y-auto'),
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  function track(element: Element, animation: gsap.core.Animation, extra?: () => void) {
    cleanups.set(element, () => {
      animation.scrollTrigger?.kill();
      animation.kill();
      extra?.();
    });
  }

  function reveal(element: HTMLElement) {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    const trigger = { trigger: element, start: "top 88%", once: true };
    const kind = element.dataset.reveal;
    const done = { ease: EASE, scrollTrigger: trigger };
    if (kind === "photo") {
      track(
        element,
        gsap.fromTo(
          element,
          { clipPath: "inset(14% 0% 0% 0% round 12px)", y: 36 },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            y: 0,
            duration: 1.1,
            clearProps: "clipPath,transform",
            ...done,
          },
        ),
      );
    } else if (kind === "group") {
      track(
        element,
        gsap.from([...element.children], {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.07,
          clearProps: "transform,opacity",
          ...done,
        }),
      );
    } else {
      track(
        element,
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          clearProps: "transform,opacity",
          ...done,
        }),
      );
    }
  }

  function parallax(element: HTMLElement) {
    track(
      element,
      gsap.to(element, {
        y: Number(element.dataset.parallax),
        ease: "none",
        scrollTrigger: {
          trigger: element.closest("section") ?? element,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }),
    );
  }

  function rail(section: HTMLElement) {
    const row = section.querySelector<HTMLElement>("[data-rail-track]");
    if (!row) return;
    // Activating changes the page height, so it only happens while the section is out of the way.
    const activate = () => {
      row.scrollLeft = 0;
      section.dataset.railActive = "";
      const distance = () => Math.max(0, row.scrollWidth - row.clientWidth);
      const size = () => section.style.setProperty("--rail-distance", `${distance()}px`);
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      const tween = gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      // Keyboard focus moves the page to the point where the focused card is visible.
      const onFocus = (event: FocusEvent) => {
        const card = (event.target as HTMLElement).closest("li");
        const trigger = tween.scrollTrigger;
        if (!card || !trigger || !(event.target as HTMLElement).matches(":focus-visible")) return;
        const offset = Math.min(distance(), Math.max(0, card.offsetLeft - row.offsetLeft - 48));
        const top = trigger.start + offset;
        if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo({ top, behavior: "instant" });
      };
      row.addEventListener("focusin", onFocus);
      return () => {
        row.removeEventListener("focusin", onFocus);
        ScrollTrigger.removeEventListener("refreshInit", size);
        tween.scrollTrigger?.kill();
        tween.kill();
        delete section.dataset.railActive;
        section.style.removeProperty("--rail-distance");
        gsap.set(row, { clearProps: "transform" });
      };
    };
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (min-height: 640px) and (hover: hover)", () => {
      if (section.getBoundingClientRect().top >= window.innerHeight * 0.5) return activate();
      // The reader is already here or further down. Until the section is below the screen again,
      // it stays an ordinary sideways scroller with its buttons.
      let deactivate: (() => void) | undefined;
      const waiting = new IntersectionObserver(([entry]) => {
        if (!entry || entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)
          return;
        waiting.disconnect();
        deactivate = activate();
        ScrollTrigger.refresh();
      });
      waiting.observe(section);
      return () => {
        waiting.disconnect();
        deactivate?.();
      };
    });
    cleanups.set(section, () => media.revert());
  }

  function scan() {
    for (const [element, cleanup] of cleanups) {
      if (element.isConnected) continue;
      cleanup();
      cleanups.delete(element);
    }
    // Rails change the page height, so they come first.
    const setups = [
      ["[data-rail]", rail],
      ["[data-reveal]", reveal],
      ["[data-parallax]", parallax],
    ] as const;
    let added = false;
    for (const [selector, setup] of setups) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        if (seen.has(element)) continue;
        seen.add(element);
        setup(element);
        added = true;
      }
    }
    if (added) ScrollTrigger.refresh();
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  const queueScan = () => {
    clearTimeout(timer);
    timer = setTimeout(scan, 80);
  };
  // Streamed sections and client navigation add content after the first scan.
  const observer = new MutationObserver(queueScan);
  const main = document.getElementById("main-content");
  if (main) observer.observe(main, { childList: true, subtree: true });
  scan();

  return {
    routeChanged(options) {
      if (options?.resetScroll) {
        // Lenis keeps its own scroll position, so a route change has to move it with the page.
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      } else {
        // Ends any remaining glide so the new page starts where the router places it.
        lenis?.stop();
        lenis?.start();
      }
      queueScan();
    },
    destroy() {
      clearTimeout(timer);
      observer.disconnect();
      for (const cleanup of cleanups.values()) cleanup();
      cleanups.clear();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    },
  };
}
