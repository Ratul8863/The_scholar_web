"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
} from "react";
import {
  GLOBE_RADIUS,
  GLOBE_SIZE,
  gridPath,
  landPath,
  project,
  routePath,
  turn,
  viewFor,
  type GlobeView,
} from "@/modules/globe/presentation/globe-projection";
import type { GlobeCountry } from "@/shared/domain/public-content";
import { cn } from "@/shared/ui/lib/cn";

export type ExplorerCountry = GlobeCountry & {
  /** Selects the country without client JavaScript. */
  href: string;
  links: { label: string; href: string }[];
};

/** Keeps the reader in place. Smooth scrolling would otherwise follow the #globe part of the link. */
export function GlobeFilterLink(props: ComponentProps<typeof Link>) {
  return (
    <Link {...props} prefetch={false} scroll={false} onClick={(event) => event.stopPropagation()} />
  );
}

type LandPoints = readonly (readonly [number, number])[];
type Box = { left: number; top: number; right: number; bottom: number };

const HALF = GLOBE_SIZE / 2;
const opportunities = (count: number) => (count === 1 ? "opportunity" : "opportunities");
const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

type Marker = { country: ExplorerCountry; x: number; y: number; depth: number };

/** Places country names beside their markers. Names that would collide are left out. */
function placeLabels(markers: Marker[], width: number, first: (string | undefined)[]) {
  const scale = width / GLOBE_SIZE;
  const rank = (iso2: string) => {
    const index = first.indexOf(iso2);
    return index === -1 ? first.length : index;
  };
  const taken: Box[] = [];
  const labels: { country: ExplorerCountry; left: number; top: number }[] = [];
  const ordered = [...markers].sort(
    (a, b) => rank(a.country.iso2) - rank(b.country.iso2) || b.country.count - a.country.count,
  );
  for (const { country, x, y, depth } of ordered) {
    const wanted = first.includes(country.iso2);
    if (!wanted && depth < 0.25) continue;
    const w = country.name.length * 7.4 + 34;
    const h = 26;
    const px = x * scale;
    const py = y * scale;
    const spots = [
      [px + 12, py - h / 2],
      [px - 12 - w, py - h / 2],
      [px - w / 2, py - h - 12],
      [px - w / 2, py + 12],
    ] as const;
    for (const [left, top] of spots) {
      const box = { left, top, right: left + w, bottom: top + h };
      if (left < 0 || box.right > width) continue;
      const hitsMarker = markers.some(
        (other) =>
          other.country.iso2 !== country.iso2 &&
          overlaps(box, {
            left: other.x * scale - 6,
            top: other.y * scale - 6,
            right: other.x * scale + 6,
            bottom: other.y * scale + 6,
          }),
      );
      if (taken.some((other) => overlaps(box, other)) || (hitsMarker && !wanted)) continue;
      taken.push(box);
      labels.push({ country, left, top });
      break;
    }
  }
  return labels;
}

/**
 * Turnable globe with a country panel and list. The list holds every action, so the globe itself is
 * hidden from assistive technology. Before hydration, the list links select a country by URL.
 */
export function GlobeExplorer({
  countries,
  initialIso2,
  initialView,
  initialLand,
}: {
  countries: ExplorerCountry[];
  initialIso2: string | undefined;
  initialView: GlobeView;
  initialLand: string;
}) {
  const [chosen, setChosen] = useState(initialIso2);
  const [hovered, setHovered] = useState<string>();
  const [view, setView] = useState(initialView);
  const [moving, setMoving] = useState(false);
  const [land, setLand] = useState<LandPoints | null>(null);
  const [width, setWidth] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const current = useRef(initialView);
  const drag = useRef<{ x: number; y: number; view: GlobeView; moved: boolean } | null>(null);

  const origin = countries.find((country) => country.iso2 === "BD");
  const selected = countries.find((country) => country.iso2 === chosen) ?? origin ?? countries[0];
  const target = selected ? viewFor(selected, origin) : initialView;
  const most = Math.max(1, ...countries.map((country) => country.count));

  const show = useCallback((next: GlobeView) => {
    current.current = next;
    setView(next);
  }, []);

  const loadLand = useCallback(async () => {
    const { landPoints } = await import("@/modules/globe/presentation/land-rings");
    setLand(landPoints);
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Turns to the selected country, including when a new filter changes the selection.
  const { lng: targetLng, lat: targetLat } = target;
  useEffect(() => {
    const from = current.current;
    const byLng = turn(from.lng, targetLng);
    const byLat = targetLat - from.lat;
    if (Math.abs(byLng) < 0.5 && Math.abs(byLat) < 0.5) return;
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 700 + Math.abs(byLng) * 5;
    void loadLand().then(() => {
      if (cancelled) return;
      let started: number | undefined;
      const step = (now: number) => {
        started ??= now;
        const t = duration ? Math.min(1, (now - started) / duration) : 1;
        const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        show({ lng: from.lng + byLng * eased, lat: from.lat + byLat * eased });
        setMoving(t < 1);
        if (t < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame.current);
    };
  }, [targetLng, targetLat, loadLand, show]);

  function select(country: ExplorerCountry) {
    setChosen(country.iso2);
    window.history.replaceState(null, "", country.href.replace(/#.*$/, ""));
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    void loadLand();
    drag.current = { x: event.clientX, y: event.clientY, view: current.current, moved: false };
  }

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current;
    if (!start || !land || event.buttons === 0) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      start.moved = true;
      cancelAnimationFrame(frame.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      setMoving(true);
      setHovered(undefined);
    }
    const degrees = 110 / Math.max(1, width);
    // A finger turns the globe sideways only, so vertical swipes keep scrolling the page.
    const lat = event.pointerType === "mouse" ? start.view.lat + dy * degrees : start.view.lat;
    show({ lng: start.view.lng - dx * degrees, lat: Math.min(60, Math.max(-60, lat)) });
  }

  function onPointerEnd() {
    if (drag.current?.moved) setMoving(false);
    // The click that follows a drag must not select a marker.
    const finished = drag.current;
    setTimeout(() => {
      if (drag.current === finished) drag.current = null;
    });
  }

  const markers: Marker[] = countries
    .map((country) => ({ country, ...project(country, view) }))
    .filter((marker) => marker.depth > 0.03);
  const named = [selected?.iso2, hovered];
  const labels = placeLabels(
    moving ? markers.filter((marker) => named.includes(marker.country.iso2)) : markers,
    width,
    named,
  );
  const route =
    origin && selected && origin.iso2 !== selected.iso2 ? routePath(origin, selected, view) : "";

  return (
    <div className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      <div>
        <div
          ref={stage}
          aria-hidden="true"
          className="relative mx-auto aspect-square w-full max-w-[40rem] select-none"
          onPointerEnter={() => void loadLand()}
        >
          <svg
            viewBox={`0 0 ${GLOBE_SIZE} ${GLOBE_SIZE}`}
            focusable="false"
            data-globe=""
            className="size-full cursor-grab touch-pan-y active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <defs>
              <radialGradient id="globe-sphere" cx="38%" cy="30%" r="78%">
                <stop offset="0%" stopColor="#3b4c8f" />
                <stop offset="60%" stopColor="#24326a" />
                <stop offset="100%" stopColor="#161f47" />
              </radialGradient>
            </defs>
            <circle cx={HALF} cy={HALF} r={GLOBE_RADIUS} fill="url(#globe-sphere)" />
            <path
              d={gridPath(view)}
              fill="none"
              stroke="#aeb9dc"
              strokeOpacity="0.12"
              strokeWidth="0.7"
            />
            <path
              d={land ? landPath(land, view) : initialLand}
              fill="none"
              stroke="#b9c4e6"
              strokeOpacity="0.55"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            {route ? (
              <path
                d={route}
                data-globe-route=""
                fill="none"
                stroke="#f2aa1d"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : null}
            {markers.map(({ country, x, y }) => {
              const active = country.iso2 === selected?.iso2;
              return (
                <g
                  key={country.iso2}
                  data-globe-marker={country.iso2}
                  className="cursor-pointer"
                  onPointerEnter={() => setHovered(country.iso2)}
                  onPointerLeave={() => setHovered(undefined)}
                  onClick={() => {
                    if (!drag.current?.moved) select(country);
                  }}
                >
                  <circle cx={x} cy={y} r="9" fill="transparent" />
                  {active ? (
                    <circle cx={x} cy={y} r="10" fill="#f2aa1d" fillOpacity="0.28" />
                  ) : null}
                  <circle
                    cx={x}
                    cy={y}
                    r={active ? 5.5 : hovered === country.iso2 ? 5 : 4}
                    fill={active ? "#f2aa1d" : "#ffffff"}
                    stroke="#161f47"
                    strokeWidth="1.4"
                  />
                </g>
              );
            })}
          </svg>
          {labels.map(({ country, left, top }) => {
            const active = country.iso2 === selected?.iso2;
            return (
              <span
                key={country.iso2}
                style={{ left, top }}
                className={cn(
                  "pointer-events-none absolute inline-flex h-[1.625rem] items-center gap-1.5 rounded-sm px-2 text-[0.8125rem] font-semibold whitespace-nowrap",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "bg-surface-midnight/85 text-foreground-inverse",
                )}
              >
                {country.name}
                <span className={active ? undefined : "text-accent"}>{country.count}</span>
              </span>
            );
          })}
        </div>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-foreground-muted-inverse">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-white" />
            Has opportunities
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
            Selected country
          </li>
          {origin ? (
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-accent" />
              Route from {origin.name}
            </li>
          ) : null}
        </ul>
      </div>

      <div>
        {countries.length > 0 ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-lg font-semibold text-foreground-inverse">Choose a country</h3>
              <p className="text-sm text-foreground-muted-inverse">
                Number of active opportunities
              </p>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:gap-x-8">
              {countries.map((country) => {
                const active = selected?.iso2 === country.iso2;
                return (
                  <li key={country.iso2}>
                    <Link
                      prefetch={false}
                      href={country.href}
                      aria-current={active ? "true" : undefined}
                      onClick={(event) => {
                        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                        event.preventDefault();
                        event.stopPropagation();
                        select(country);
                      }}
                      className={cn(
                        "block rounded-sm px-3 pt-2.5 pb-2 text-[0.9375rem] transition-colors duration-150",
                        active
                          ? "bg-inverse-hover font-semibold text-foreground-inverse"
                          : "text-foreground-inverse hover:bg-inverse-hover",
                      )}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span>{country.name}</span>
                        <span className={cn("tabular-nums", active && "text-accent")}>
                          {country.count}
                          <span className="sr-only"> active {opportunities(country.count)}</span>
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/10"
                      >
                        <span
                          style={{ width: `${(country.count / most) * 100}%` }}
                          className={cn(
                            "block h-full rounded-full",
                            active ? "bg-accent" : "bg-white/45",
                          )}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}

        <p className="mt-8 text-sm text-foreground-muted-inverse">
          Details for the country you chose
        </p>
        {selected ? (
          <div
            data-globe-panel=""
            aria-live="polite"
            className="mt-3 rounded-lg bg-surface-inverse px-6 py-6 sm:px-8 sm:py-7"
          >
            <h3 className="font-display text-[2.25rem] leading-tight font-normal text-foreground-inverse sm:text-[2.75rem]">
              {selected.name}
            </h3>
            <p className="mt-1 text-lg text-foreground-inverse">
              <span className="font-semibold text-accent">{selected.count}</span> active{" "}
              {opportunities(selected.count)}
            </p>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {selected.links.map((link) => (
                <li key={link.href} className="border-t border-border-inverse">
                  <Link
                    prefetch={false}
                    href={link.href}
                    className="group flex min-h-12 items-center justify-between gap-3 font-semibold text-foreground-inverse hover:text-accent"
                  >
                    {link.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-3 rounded-lg bg-surface-inverse px-6 py-5 text-foreground-muted-inverse">
            No countries have matching opportunities for this selection.
          </p>
        )}
      </div>
    </div>
  );
}
