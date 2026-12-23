"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/shared/ui/lib/cn";

/**
 * A list that scrolls sideways when it does not fit. Instead of the browser scrollbar, the cut edge
 * fades and mouse users get arrows. Touch, trackpad and keyboard scrolling stay native.
 * Pass `current` to keep the item marked with aria-current in view.
 */
export function ScrollRow({
  children,
  current,
  className,
  listClassName,
}: {
  children: ReactNode;
  current?: string | undefined;
  className?: string;
  listClassName?: string;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ before: false, after: false });

  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const update = () => {
      const before = row.scrollLeft > 4;
      const after = row.scrollLeft < row.scrollWidth - row.clientWidth - 4;
      setMore((now) => (now.before === before && now.after === after ? now : { before, after }));
    };
    const resize = new ResizeObserver(update);
    resize.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const row = list.current;
    const item = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !item) return;
    const itemBox = item.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    row.scrollLeft += itemBox.left + itemBox.width / 2 - (rowBox.left + rowBox.width / 2);
  }, [current]);

  function move(direction: 1 | -1) {
    const row = list.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row?.scrollBy({
      left: direction * row.clientWidth * 0.6,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  const mask =
    more.before || more.after
      ? `linear-gradient(to right, ${more.before ? "transparent, #000 4rem" : "#000 0"}, ${
          more.after ? "#000 calc(100% - 4rem), transparent" : "#000 100%"
        })`
      : undefined;

  // The links are already reachable by keyboard, so the arrows are for the mouse only.
  const arrow = (direction: 1 | -1) => {
    const Icon = direction === 1 ? ChevronRight : ChevronLeft;
    return (
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        data-scroll-arrow={direction === 1 ? "next" : "previous"}
        onClick={() => move(direction)}
        className={cn(
          "absolute top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors duration-150 hover:border-primary hover:bg-primary hover:text-primary-foreground [@media(hover:hover)]:inline-flex",
          direction === 1 ? "right-0" : "left-0",
        )}
      >
        <Icon className="size-5" />
      </button>
    );
  };

  return (
    <div className={cn("relative", className)}>
      <ul
        ref={list}
        style={{ maskImage: mask }}
        className={cn("flex overflow-x-auto [scrollbar-width:none]", listClassName)}
      >
        {children}
      </ul>
      {more.before ? arrow(-1) : null}
      {more.after ? arrow(1) : null}
    </div>
  );
}
