import type { Metadata } from "next";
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
  ListingHeader,
  ListingSearch,
  ListingShell,
  ListingState,
  OpportunityResult,
  ResultsToolbar,
  SectionTabs,
  withInlineAd,
} from "@/shared/ui/listing";
import { InlineAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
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
        image={previewImages.travellersWhiteWall}
      >
        <ListingSearch
          id="opportunity-search"
          action="/opportunities"
          value={firstParam(params.q)}
          placeholder="Search opportunities"
          hidden={params}
        />
      </ListingHeader>
      <SectionTabs
        label="Opportunity categories"
        items={[
          {
            label: "All opportunities",
            href: "/opportunities",
            current: selectedCategories.length === 0,
          },
          ...opportunityCategoryLinks.map((category) => ({
            label: category.label,
            href: `/opportunities?category=${category.value}`,
            current: selectedCategories.includes(category.value),
          })),
        ]}
      />
      <ListingShell
        filters={
          <>
            <h2 className="mb-5 text-xl font-semibold text-primary">Filters</h2>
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
              <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 sm:gap-y-12">
                {withInlineAd(
                  result.page.items,
                  (item) => (
                    <OpportunityResult key={item.id} item={item} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                  "sm:col-span-2",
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
