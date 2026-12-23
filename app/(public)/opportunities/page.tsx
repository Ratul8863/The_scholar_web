import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  filterLabels,
  opportunityCategoryLinks,
  opportunityFilters,
} from "@/modules/catalog/presentation/filter-options";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
import { Container } from "@/shared/ui/layout";
import {
  ActiveFilters,
  CursorPagination,
  FilterFields,
  FilterForm,
  InlineAdvertisement,
  ListingHeader,
  ListingSearch,
  ListingShell,
  ListingState,
  OpportunityResult,
  RailAdvertisement,
  ResultsToolbar,
  withInlineAd,
} from "@/shared/ui/listing";
import { ListingFilterDrawer } from "@/shared/ui/listing-filter-drawer";
import { CardSkeleton } from "@/shared/ui/states";
import {
  advertisementScenario,
  firstParam,
  paramValues,
  toListQuery,
  type SearchParams,
} from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Explore internships, fellowships, exchange programs, research opportunities and more.",
  alternates: { canonical: "/opportunities" },
};

async function OpportunityListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listOpportunities(toListQuery(params)),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const selectedCategories = paramValues(params.category);
  const selectedLabel =
    selectedCategories.length === 1
      ? opportunityCategoryLinks.find((item) => item.value === selectedCategories[0])?.label
      : undefined;
  const preserve = ["q", "sort", "ads"];
  const fields = (prefix: string) => (
    <FilterFields
      definitions={opportunityFilters}
      params={params}
      idPrefix={prefix}
      preserve={preserve}
    />
  );

  return (
    <>
      <ListingHeader
        title={selectedLabel ?? "Opportunities"}
        description="Explore internships, fellowships, exchange programs, research opportunities and more."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Opportunities" }]}
        image={previewImages.studentsCollaborating}
      >
        <ListingSearch
          id="opportunity-search"
          action="/opportunities"
          value={firstParam(params.q)}
          placeholder="Search opportunities"
          hidden={params}
        />
      </ListingHeader>
      <Container className="pt-6">
        <nav aria-label="Opportunity categories">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible">
            <li className="shrink-0">
              <Link
                prefetch={false}
                href="/opportunities"
                aria-current={selectedCategories.length === 0 ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-4 text-sm font-semibold ${
                  selectedCategories.length === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-muted text-primary hover:bg-border"
                }`}
              >
                All opportunities
              </Link>
            </li>
            {opportunityCategoryLinks.map((category) => {
              const current = selectedCategories.includes(category.value);
              return (
                <li key={category.value} className="shrink-0">
                  <Link
                    prefetch={false}
                    href={`/opportunities?category=${category.value}`}
                    aria-current={current ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center px-4 text-sm font-semibold ${
                      current
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface-muted text-primary hover:bg-border"
                    }`}
                  >
                    {category.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
      <ListingShell
        filters={
          <>
            <h2 className="mb-4 font-heading text-xl font-bold text-primary">Filters</h2>
            <FilterForm
              action="/opportunities"
              clearHref="/opportunities"
              label="Opportunity filters"
            >
              {fields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer action="/opportunities" clearHref="/opportunities">
            {fields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters
          path="/opportunities"
          params={params}
          labels={filterLabels(opportunityFilters)}
        />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/opportunities"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle="No opportunities match your search"
          />
        ) : (
          <>
            <ResultsToolbar
              path="/opportunities"
              params={params}
              count={result.page.count}
              noun="opportunities"
              currentSort={
                firstParam(params.sort) ?? (firstParam(params.q) ? "relevance" : "newest")
              }
              sorts={[
                ...(firstParam(params.q) ? [{ value: "relevance", label: "Relevance" }] : []),
                { value: "newest", label: "Newest" },
                { value: "deadline", label: "Deadline" },
              ]}
            />
            {result.page.items.length === 0 ? (
              <ListingState
                state="empty"
                path="/opportunities"
                emptyTitle="No opportunities match your search"
              />
            ) : (
              <div className="border-t border-border">
                {withInlineAd(
                  result.page.items,
                  (item) => (
                    <OpportunityResult key={item.id} item={item} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                )}
              </div>
            )}
            <CursorPagination
              path="/opportunities"
              params={params}
              previousCursor={result.page.previousCursor}
              nextCursor={result.page.nextCursor}
            />
          </>
        )}
      </ListingShell>
    </>
  );
}

export default function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading opportunities
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <OpportunityListing searchParams={searchParams} />
    </Suspense>
  );
}
