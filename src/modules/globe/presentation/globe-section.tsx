import Link from "next/link";
import { landPoints } from "@/modules/globe/presentation/land-rings";
import type { GlobeCountry, GlobeResponse } from "@/shared/domain/public-content";
import { Container, SectionHeading } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";

const filters = [
  { value: "ALL", label: "All" },
  { value: "scholarships", label: "Scholarships" },
  { value: "internships", label: "Internships" },
  { value: "fellowships", label: "Fellowships" },
  { value: "research", label: "Research" },
  { value: "events", label: "Events" },
  { value: "other", label: "Other opportunities" },
] as const;

type Params = Record<string, string | undefined>;

function globeHref(params: Params, changes: { country?: string | undefined; globe?: string }) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && key !== "country" && key !== "globe") search.set(key, value);
  }
  const globe = changes.globe ?? params.globe;
  if (globe && globe !== "ALL") search.set("globe", globe);
  const country = "country" in changes ? changes.country : params.country;
  if (country) search.set("country", country);
  const query = search.toString();
  return `${query ? `/?${query}` : "/"}#globe`;
}

function listingLinks(country: GlobeCountry, filter: string) {
  const code = country.iso2;
  const links: { label: string; href: string }[] = [];
  const has = (name: string) => country.categories.includes(name);
  if (filter === "ALL" || filter === "scholarships") {
    if (has("Scholarships")) {
      links.push({
        label: `Scholarships in ${country.name}`,
        href: `/scholarships?country=${code}`,
      });
    }
  }
  if (filter === "events") {
    links.push({ label: "View events", href: "/events" });
  } else if (filter !== "scholarships") {
    const category =
      filter === "internships"
        ? "internships"
        : filter === "fellowships"
          ? "fellowships"
          : filter === "research"
            ? "research-grants"
            : undefined;
    const opportunityCategories = country.categories.filter(
      (name) => name !== "Scholarships" && name !== "Events",
    );
    if (opportunityCategories.length > 0 || filter === "other") {
      links.push({
        label: `Opportunities in ${country.name}`,
        href: `/opportunities?country=${code}${category ? `&category=${category}` : ""}`,
      });
    }
    if (filter === "ALL" && has("Events")) {
      links.push({ label: "View events", href: "/events" });
    }
  }
  if (links.length === 0) {
    links.push({ label: `Scholarships in ${country.name}`, href: `/scholarships?country=${code}` });
  }
  return links;
}

const RADIUS = 170;
const CENTER = 200;
const VIEW_LNG = 30;
const VIEW_LAT = 22;
const toRad = (degrees: number) => (degrees * Math.PI) / 180;

function project(lat: number, lng: number) {
  const phi = toRad(lat);
  const lambda = toRad(lng - VIEW_LNG);
  const phi0 = toRad(VIEW_LAT);
  const cosC = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lambda);
  const x = CENTER + RADIUS * Math.cos(phi) * Math.sin(lambda);
  const y =
    CENTER -
    RADIUS * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lambda));
  return { x, y, visible: cosC >= 0 };
}

function landDots() {
  let d = "";
  for (const [lng, lat] of landPoints) {
    const point = project(lat, lng);
    if (!point.visible) continue;
    d += `M${point.x.toFixed(1)} ${point.y.toFixed(1)}h0.01 `;
  }
  return d;
}

function GlobeGraphic({
  countries,
  selected,
}: {
  countries: GlobeCountry[];
  selected: string | undefined;
}) {
  const origin = countries.find((country) => country.iso2 === "BD");
  const originPoint = origin ? project(origin.lat, origin.lng) : null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className="mx-auto h-auto w-full max-w-[30rem]"
      focusable="false"
    >
      <defs>
        <radialGradient id="globe-sphere" cx="36%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#46579a" />
          <stop offset="55%" stopColor="#26356d" />
          <stop offset="100%" stopColor="#10183a" />
        </radialGradient>
        <radialGradient id="globe-halo" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stopColor="#f2aa1d" stopOpacity="0" />
          <stop offset="88%" stopColor="#f2aa1d" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#f2aa1d" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globe-clip">
          <circle cx={CENTER} cy={CENTER} r={RADIUS} />
        </clipPath>
      </defs>
      <circle cx={CENTER} cy={CENTER} r={RADIUS + 28} fill="url(#globe-halo)" />
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RADIUS + 12}
        fill="none"
        stroke="#f2aa1d"
        strokeOpacity="0.45"
      />
      <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#globe-sphere)" />
      <g
        clipPath="url(#globe-clip)"
        fill="none"
        stroke="#aeb9dc"
        strokeOpacity="0.16"
        strokeWidth="0.8"
      >
        <ellipse cx={CENTER} cy={CENTER} rx={RADIUS * 0.33} ry={RADIUS} />
        <ellipse cx={CENTER} cy={CENTER} rx={RADIUS * 0.68} ry={RADIUS} />
        <ellipse cx={CENTER} cy={CENTER} rx={RADIUS} ry={RADIUS * 0.33} />
        <ellipse cx={CENTER} cy={CENTER - 55} rx={RADIUS * 0.95} ry={RADIUS * 0.25} />
        <ellipse cx={CENTER} cy={CENTER + 55} rx={RADIUS * 0.95} ry={RADIUS * 0.25} />
        <path d={`M${CENTER - RADIUS} ${CENTER}H${CENTER + RADIUS}`} />
      </g>
      <path
        d={landDots()}
        fill="none"
        stroke="#d7def2"
        strokeOpacity="0.72"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {originPoint?.visible
        ? countries
            .filter((country) => country.iso2 !== "BD")
            .map((country) => {
              const point = project(country.lat, country.lng);
              if (!point.visible) return null;
              const mx = (originPoint.x + point.x) / 2;
              const my =
                (originPoint.y + point.y) / 2 -
                Math.hypot(point.x - originPoint.x, point.y - originPoint.y) * 0.22;
              return (
                <path
                  key={`arc-${country.iso2}`}
                  d={`M${originPoint.x.toFixed(1)} ${originPoint.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`}
                  fill="none"
                  stroke="#f2aa1d"
                  strokeOpacity={selected && selected !== country.iso2 ? 0.25 : 0.7}
                  strokeWidth={selected === country.iso2 ? 1.8 : 1}
                />
              );
            })
        : null}
      {countries.map((country) => {
        const point = project(country.lat, country.lng);
        if (!point.visible) return null;
        const active = selected === country.iso2 || country.iso2 === "BD";
        return (
          <g key={country.iso2}>
            {active ? (
              <circle cx={point.x} cy={point.y} r="10" fill="#f2aa1d" fillOpacity="0.25" />
            ) : null}
            <circle
              cx={point.x}
              cy={point.y}
              r={country.iso2 === "BD" ? 5.5 : 4}
              fill={active ? "#f2aa1d" : "#ffffff"}
              stroke="#1f2b5b"
              strokeWidth="1"
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Globe section with a static map illustration and an accessible country list.
 * Country selection and filters use links, so they work without client JavaScript.
 * The interactive three-dimensional enhancement from ADR-14 is deferred to Batch 08.
 */
export function GlobeSection({
  globe,
  filter,
  selectedIso2,
  params,
}: {
  globe: GlobeResponse;
  filter: string;
  selectedIso2: string | undefined;
  params: Params;
}) {
  const selected =
    globe.countries.find((country) => country.iso2 === selectedIso2?.toUpperCase()) ??
    globe.countries.find((country) => country.iso2 === "BD") ??
    globe.countries[0];

  return (
    <section
      id="globe"
      aria-labelledby="globe-heading"
      className="on-inverse scroll-mt-6 bg-surface-inverse py-12 text-foreground-inverse md:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-14">
          <SectionHeading
            id="globe-heading"
            inverse
            eyebrow="Explore the world"
            title="Discover opportunities across the globe"
            description="Explore scholarships, programs and events by country."
            className="md:flex-col md:items-start"
          />
          <nav aria-label="Globe category filters" className="lg:pb-1">
            <ul className="flex flex-wrap gap-x-1 gap-y-1 border-b border-border-inverse">
              {filters.map((item) => {
                const current = item.value === filter;
                return (
                  <li key={item.value}>
                    <Link
                      prefetch={false}
                      href={globeHref(params, { globe: item.value, country: undefined })}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center border-b-2 px-3 text-sm font-semibold transition-colors duration-150",
                        current
                          ? "border-accent text-foreground-inverse"
                          : "border-transparent text-foreground-muted-inverse hover:text-foreground-inverse",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <GlobeGraphic countries={globe.countries} selected={selected?.iso2} />
            <p className="mx-auto mt-2 max-w-sm text-center text-xs text-foreground-muted-inverse">
              Map illustration centered with Bangladesh. Markers show countries with synthetic
              preview listings.
            </p>
          </div>
          <div>
            {selected ? (
              <div className="bg-surface-footer px-5 py-6 sm:px-7" aria-live="polite">
                <p className="text-sm text-foreground-muted-inverse">Selected country</p>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6">
                  <p className="font-heading text-3xl font-bold text-foreground-inverse">
                    {selected.name}
                  </p>
                  <p className="text-foreground-inverse">
                    <span className="font-heading text-2xl font-bold text-accent">
                      {selected.count}
                    </span>{" "}
                    active {selected.count === 1 ? "opportunity" : "opportunities"} in this preview
                  </p>
                </div>
                {selected.categories.length > 0 ? (
                  <p className="mt-1 text-sm text-foreground-muted-inverse">
                    {selected.categories.join(", ")}
                  </p>
                ) : null}
                <ul className="mt-3 flex flex-wrap gap-x-6">
                  {listingLinks(selected, filter).map((link) => (
                    <li key={link.href}>
                      <Link
                        prefetch={false}
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground-inverse underline decoration-accent decoration-2 underline-offset-[6px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="bg-surface-footer px-5 py-5 text-foreground-muted-inverse">
                No countries have matching opportunities for this selection.
              </p>
            )}

            <h3 className="mt-7 font-heading text-lg font-bold text-foreground-inverse">
              Countries
            </h3>
            {globe.countries.length === 0 ? (
              <p className="mt-3 text-foreground-muted-inverse">
                No countries are available for this category.
              </p>
            ) : (
              <ul className="mt-3 grid grid-cols-2 gap-x-4 border-t border-border-inverse sm:gap-x-8">
                {globe.countries.map((country) => {
                  const current = selected?.iso2 === country.iso2;
                  return (
                    <li key={country.iso2} className="border-b border-border-inverse">
                      <Link
                        prefetch={false}
                        href={globeHref(params, { country: country.iso2 })}
                        aria-current={current ? "true" : undefined}
                        className={cn(
                          "flex min-h-11 items-center justify-between gap-3 border-l-2 px-3 text-sm transition-colors duration-150",
                          current
                            ? "border-accent bg-inverse-hover font-semibold text-foreground-inverse"
                            : "border-transparent text-foreground-muted-inverse hover:bg-inverse-hover hover:text-foreground-inverse",
                        )}
                      >
                        <span>{country.name}</span>
                        <span className={current ? "text-accent" : "text-foreground-muted-inverse"}>
                          {country.count}
                          <span className="sr-only">
                            {" "}
                            active {country.count === 1 ? "opportunity" : "opportunities"}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
