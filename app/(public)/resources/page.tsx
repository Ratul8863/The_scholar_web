import type { Metadata } from "next";
import { Suspense } from "react";
import { FeaturedArticle } from "@/modules/articles/presentation/featured-article";
import { articleFilters, filterLabels } from "@/modules/catalog/presentation/filter-options";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
import { Container } from "@/shared/ui/layout";
import {
  ActiveFilters,
  ArticleResult,
  CursorPagination,
  FilterFields,
  FilterForm,
  ListingHeader,
  ListingSearch,
  ListingShell,
  ListingState,
  ResultsToolbar,
  withInlineAd,
} from "@/shared/ui/listing";
import { InlineAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
import { ListingFilterDrawer } from "@/shared/ui/listing-filter-drawer";
import { CardSkeleton } from "@/shared/ui/states";
import {
  advertisementScenario,
  firstParam,
  toListQuery,
  type SearchParams,
} from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Resources",
  description: "Read articles, guides and educational resources.",
  alternates: { canonical: "/resources" },
};

async function ResourceListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listArticles({ ...toListQuery(params), section: "resources" }),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const unfiltered = !params.q && !params.category && !params.tag && !params.cursor;
  const fields = (prefix: string) => (
    <FilterFields
      definitions={articleFilters}
      params={params}
      idPrefix={prefix}
      preserve={["q", "ads"]}
    />
  );

  const items = result.state === "ok" ? result.page.items : [];
  const featured = unfiltered ? items.find((item) => item.featured) : undefined;
  const listed = featured ? items.filter((item) => item.id !== featured.id) : items;

  return (
    <>
      <ListingHeader
        title="Resources"
        description="Read articles, guides and educational resources."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        image={previewImages.studyNotes}
      >
        <ListingSearch
          id="resource-search"
          action="/resources"
          value={firstParam(params.q)}
          placeholder="Search resources"
          hidden={params}
        />
      </ListingHeader>
      {featured ? <FeaturedArticle item={featured} /> : null}
      <ListingShell
        filters={
          <>
            <h2 className="mb-5 text-xl font-semibold text-primary">Filters</h2>
            <FilterForm action="/resources" clearHref="/resources" label="Resource filters">
              {fields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer action="/resources" clearHref="/resources">
            {fields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters path="/resources" params={params} labels={filterLabels(articleFilters)} />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/resources"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle="No resources match your search"
          />
        ) : (
          <>
            <ResultsToolbar
              path="/resources"
              params={params}
              count={result.page.count}
              noun="resources"
            />
            {result.page.items.length === 0 ? (
              <ListingState
                state="empty"
                path="/resources"
                emptyTitle="No resources match your search"
              />
            ) : (
              <div>
                {withInlineAd(
                  listed,
                  (item) => (
                    <ArticleResult key={item.id} item={item} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                )}
              </div>
            )}
            <CursorPagination
              path="/resources"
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

export default function ResourcesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading resources
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <ResourceListing searchParams={searchParams} />
    </Suspense>
  );
}
