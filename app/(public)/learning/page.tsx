import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { filterLabels, learningFilters } from "@/modules/catalog/presentation/filter-options";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
import { learningCategoryDestinations } from "@/shared/domain/query-slugs";
import { Container } from "@/shared/ui/layout";
import {
  ActiveFilters,
  CursorPagination,
  FilterFields,
  FilterForm,
  InlineAdvertisement,
  LearningResult,
  ListingHeader,
  ListingSearch,
  ListingShell,
  ListingState,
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
  title: "Free Learning",
  description:
    "Explore e-books, learning guides, online courses, study materials and career resources.",
  alternates: { canonical: "/learning" },
};

async function LearningListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listLearning(toListQuery(params)),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const selectedTypes = paramValues(params.type);
  const fields = (prefix: string) => (
    <FilterFields
      definitions={learningFilters}
      params={params}
      idPrefix={prefix}
      preserve={["q", "ads"]}
    />
  );

  return (
    <>
      <ListingHeader
        title="Free Learning"
        description="Explore e-books, learning guides, online courses, study materials and career resources."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Free Learning" }]}
        image={previewImages.stackOfBooks}
      >
        <ListingSearch
          id="learning-search"
          action="/learning"
          value={firstParam(params.q)}
          placeholder="Search learning resources"
          hidden={params}
        />
      </ListingHeader>
      <Container className="pt-6">
        <nav aria-label="Learning categories">
          <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 xl:grid-cols-6">
            {Object.entries(learningCategoryDestinations).map(([label, href]) => {
              const type = href.split("type=")[1];
              const current = type !== undefined && selectedTypes.includes(type);
              return (
                <li key={label} className="bg-surface">
                  <Link
                    prefetch={false}
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-16 items-center px-4 font-heading text-sm font-semibold ${
                      current
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface-muted text-primary hover:bg-border"
                    }`}
                  >
                    {label}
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
            <FilterForm action="/learning" clearHref="/learning" label="Learning filters">
              {fields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer action="/learning" clearHref="/learning">
            {fields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters path="/learning" params={params} labels={filterLabels(learningFilters)} />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/learning"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle="No resources match your search"
          />
        ) : (
          <>
            <ResultsToolbar
              path="/learning"
              params={params}
              count={result.page.count}
              noun="resources"
            />
            {result.page.items.length === 0 ? (
              <ListingState
                state="empty"
                path="/learning"
                emptyTitle="No resources match your search"
              />
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
                {withInlineAd(
                  result.page.items,
                  (item) => (
                    <LearningResult key={item.id} item={item} />
                  ),
                  inline ? (
                    <div className="sm:col-span-2">
                      <InlineAdvertisement advertisement={inline} />
                    </div>
                  ) : null,
                )}
              </div>
            )}
            <CursorPagination
              path="/learning"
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

export default function LearningPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading learning resources
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <LearningListing searchParams={searchParams} />
    </Suspense>
  );
}
