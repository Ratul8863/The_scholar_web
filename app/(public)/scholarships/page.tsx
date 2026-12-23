import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { filterLabels, scholarshipFilters } from "@/modules/catalog/presentation/filter-options";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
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
  RailAdvertisement,
  ResultsToolbar,
  ScholarshipResult,
  withInlineAd,
} from "@/shared/ui/listing";
import { ListingFilterDrawer } from "@/shared/ui/listing-filter-drawer";
import { CardSkeleton } from "@/shared/ui/states";
import {
  advertisementScenario,
  firstParam,
  toListQuery,
  type SearchParams,
} from "@/shared/ui/query-params";
import { Container } from "@/shared/ui/layout";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "Explore scholarships by country, academic level, subject and funding.",
  alternates: { canonical: "/scholarships" },
};

function Loading() {
  return (
    <Container className="min-h-dvh py-12" aria-busy="true">
      <p className="sr-only" role="status">
        Loading scholarships
      </p>
      {Array.from({ length: 4 }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </Container>
  );
}

async function ScholarshipListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listScholarships(toListQuery(params)),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const preserve = ["q", "sort", "ads"];
  const filterFields = (prefix: string) => (
    <FilterFields
      definitions={scholarshipFilters}
      params={params}
      idPrefix={prefix}
      preserve={preserve}
    />
  );

  return (
    <>
      <ListingHeader
        title="Scholarships"
        description="Explore scholarships by country, academic level, subject and funding."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Scholarships" }]}
        image={previewImages.libraryReadingTable}
      >
        <ListingSearch
          id="scholarship-search"
          action="/scholarships"
          value={firstParam(params.q)}
          placeholder="Search scholarships"
          hidden={params}
        />
      </ListingHeader>
      <ListingShell
        filters={
          <>
            <h2 className="mb-4 font-heading text-xl font-bold text-primary">Filters</h2>
            <FilterForm
              action="/scholarships"
              clearHref="/scholarships"
              label="Scholarship filters"
            >
              {filterFields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer action="/scholarships" clearHref="/scholarships">
            {filterFields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters
          path="/scholarships"
          params={params}
          labels={filterLabels(scholarshipFilters)}
        />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/scholarships"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle="No scholarships match your search"
          />
        ) : (
          <>
            <ResultsToolbar
              path="/scholarships"
              params={params}
              count={result.page.count}
              noun="scholarships"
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
              result.page.count === 0 && Object.keys(params).length === 0 && !mock ? (
                <ListingState
                  state="unavailable"
                  path="/scholarships"
                  emptyTitle="No scholarships are available yet"
                />
              ) : (
                <ListingState
                  state="empty"
                  path="/scholarships"
                  emptyTitle={
                    Object.keys(params).some((key) => key !== "ads")
                      ? "No scholarships match your search"
                      : "No scholarships are available yet"
                  }
                />
              )
            ) : (
              <div className="border-t border-border">
                {withInlineAd(
                  result.page.items,
                  (item) => (
                    <ScholarshipResult key={item.id} item={item} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                )}
              </div>
            )}
            {result.page.items.length === 0 ? (
              <p className="mt-5 text-sm">
                <Link
                  prefetch={false}
                  href="/opportunities"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Explore opportunities
                </Link>
              </p>
            ) : null}
            <CursorPagination
              path="/scholarships"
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

export default function ScholarshipsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <ScholarshipListing searchParams={searchParams} />
    </Suspense>
  );
}
