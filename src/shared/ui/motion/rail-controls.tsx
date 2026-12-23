"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/ui/lib/cn";

function readRail(section: HTMLElement) {
  const row = section.querySelector<HTMLElement>("[data-rail-track]");
  if (!row) return null;
  const distance = Math.max(0, row.scrollWidth - row.clientWidth);
  // While the motion engine drives the rail, the page position sets the progress.
  const active = section.dataset.railActive !== undefined;
  const moved = active ? -section.getBoundingClientRect().top : row.scrollLeft;
  const [first, second] = row.children as unknown as HTMLElement[];
  const step = first && second ? second.offsetLeft - first.offsetLeft : row.clientWidth;
  return { row, distance, active, step, moved: Math.min(distance, Math.max(0, moved)) };
}

/** Previous and next buttons for a data-rail section. Also fills its data-rail-progress line. */
export function RailControls({ label, className }: { label: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const section = root.current?.closest<HTMLElement>("[data-rail]");
    const row = section?.querySelector<HTMLElement>("[data-rail-track]");
    if (!section || !row) return;
    const line = section.querySelector<HTMLElement>("[data-rail-progress]");
    const update = () => {
      const rail = readRail(section);
      if (!rail) return;
      const { distance, moved } = rail;
      const fill = (row.clientWidth + moved) / (row.clientWidth + distance);
      if (line) line.style.transform = `scaleX(${fill})`;
      const start = moved <= 2;
      const end = moved >= distance - 2;
      setEdge((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    const resize = new ResizeObserver(update);
    resize.observe(section);
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: 1 | -1) {
    const section = root.current?.closest<HTMLElement>("[data-rail]");
    const rail = section ? readRail(section) : null;
    if (!rail) return;
    const target = Math.min(rail.distance, Math.max(0, rail.moved + direction * rail.step));
    const by = target - rail.moved;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduced ? "instant" : "smooth";
    if (rail.active) window.scrollBy({ top: by, behavior });
    else rail.row.scrollBy({ left: by, behavior });
  }

  const button = (atEdge: boolean) =>
    cn(
      "inline-flex size-12 items-center justify-center rounded-full border transition-colors duration-200",
      atEdge
        ? "cursor-default border-primary/20 text-primary/35"
        : "border-primary text-primary hover:bg-primary hover:text-foreground-inverse",
    );

  return (
    <div ref={root} role="group" aria-label={label} className={cn("flex gap-3", className)}>
      <button
        type="button"
        aria-label="Previous"
        aria-disabled={edge.start}
        onClick={() => move(-1)}
        className={button(edge.start)}
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Next"
        aria-disabled={edge.end}
        onClick={() => move(1)}
        className={button(edge.end)}
      >
        <ArrowRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
