import { GlobeExplorer, GlobeFilterLink } from "@/modules/globe/presentation/globe-explorer";
import { landPath, viewFor } from "@/modules/globe/presentation/globe-projection";
import { landPoints } from "@/modules/globe/presentation/land-rings";
import type { GlobeCountry, GlobeResponse } from "@/shared/domain/public-content";
import { researchOpportunityLabel, slugForLabel } from "@/shared/domain/query-slugs";
import { Container, SectionHeading, TitleMark } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";
import { ScrollRow } from "@/shared/ui/scroll-row";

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
  if (changes.country) search.set("country", changes.country);
  const query = search.toString();
  return `${query ? `/?${query}` : "/"}#globe`;
}

/** One listing link for each category the country has. The event listing has no country filter. */
function listingLinks(country: GlobeCountry) {
  return country.categories.map((category) => {
    if (category === "Scholarships") {
      return { label: category, href: `/scholarships?country=${country.iso2}` };
    }
    if (category === "Events") return { label: "Browse all events", href: "/events" };
    const slug = category === researchOpportunityLabel ? "research-grants" : slugForLabel(category);
    return { label: category, href: `/opportunities?country=${country.iso2}&category=${slug}` };
  });
}

/**
 * Country discovery. The server renders the first view, the filters and the country list as links,
 * so the section works without client JavaScript. GlobeExplorer adds turning and instant selection.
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
  const origin = globe.countries.find((country) => country.iso2 === "BD");
  const selected =
    globe.countries.find((country) => country.iso2 === selectedIso2?.toUpperCase()) ??
    origin ??
    globe.countries[0];
  const view = selected ? viewFor(selected, origin) : { lng: 90, lat: 14 };

  return (
    <section
      id="globe"
      aria-labelledby="globe-heading"
      className="on-inverse scroll-mt-6 overflow-hidden bg-surface-midnight py-16 text-foreground-inverse md:py-24"
    >
      <Container>
        <SectionHeading
          id="globe-heading"
          inverse
          title={
            <>
              Discover opportunities around the <TitleMark>globe</TitleMark>
            </>
          }
          description="Choose a country to see what is open there."
          className="md:flex-col md:items-start"
          contentClassName="max-w-none lg:[&_h2]:whitespace-nowrap"
        />
        <nav aria-label="Globe category filters" className="mt-8">
          <ScrollRow
            current={filter}
            className="-mx-4 md:mx-0"
            listClassName="gap-x-6 px-4 md:flex-wrap md:px-0"
          >
            {filters.map((item) => {
              const current = item.value === filter;
              return (
                <li key={item.value} className="shrink-0">
                  <GlobeFilterLink
                    href={globeHref(params, { globe: item.value })}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center text-base font-medium decoration-2 underline-offset-8 transition-colors duration-150",
                      current
                        ? "text-accent underline"
                        : "text-foreground-muted-inverse hover:text-foreground-inverse",
                    )}
                  >
                    {item.label}
                  </GlobeFilterLink>
                </li>
              );
            })}
          </ScrollRow>
        </nav>
        <GlobeExplorer
          countries={globe.countries.map((country) => ({
            ...country,
            href: globeHref(params, { country: country.iso2 }),
            links: listingLinks(country),
          }))}
          initialIso2={selected?.iso2}
          initialView={view}
          initialLand={landPath(landPoints, view)}
        />
      </Container>
    </section>
  );
}
