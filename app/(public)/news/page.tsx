import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FeaturedArticle } from "@/modules/articles/presentation/featured-article";
import { filterLabels, newsFilters } from "@/modules/catalog/presentation/filter-options";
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
import { CardSkeleton, EmptyState } from "@/shared/ui/states";
import {
  advertisementScenario,
  firstParam,
  toListQuery,
  type SearchParams,
} from "@/shared/ui/query-params";

const description = "Updates from The Scholar about the site, its listings and its community.";

export const metadata: Metadata = {
  title: "News",
  description,
  alternates: { canonical: "/news" },
};

async function NewsListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listArticles({ ...toListQuery(params), section: "news", category: undefined }),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const unfiltered = !params.q && !params.tag && !params.cursor;
  const fields = (prefix: string) => (
    <FilterFields
      definitions={newsFilters}
      params={params}
      idPrefix={prefix}
      preserve={["q", "ads"]}
    />
  );

  const items = result.state === "ok" ? result.page.items : [];
  const featured = unfiltered ? items.find((item) => item.featured) : undefined;
  const listed = featured ? items.filter((item) => item.id !== featured.id) : items;
  const noNews = unfiltered && result.state === "ok" && items.length === 0;

  return (
    <>
      <ListingHeader
        title="News"
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
        image={previewImages.libraryReadingTable}
      >
        <ListingSearch
          id="news-search"
          action="/news"
          value={firstParam(params.q)}
          placeholder="Search news"
          hidden={params}
        />
      </ListingHeader>
      {featured ? <FeaturedArticle item={featured} /> : null}
      <ListingShell
        filters={
          <>
            <h2 className="mb-5 text-xl font-semibold text-primary">Filters</h2>
            <FilterForm action="/news" clearHref="/news" label="News filters">
              {fields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer action="/news" clearHref="/news">
            {fields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters path="/news" params={params} labels={filterLabels(newsFilters)} />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/news"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle="No news matches your search"
          />
        ) : (
          <>
            <ResultsToolbar
              path="/news"
              params={params}
              count={result.page.count}
              noun="news items"
            />
            {noNews ? (
              <EmptyState
                title="No news yet"
                description="Updates from The Scholar will appear here."
                action={
                  <Link
                    prefetch={false}
                    href="/resources"
                    className="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 text-[0.9375rem] font-semibold text-primary-foreground"
                  >
                    Read resources
                  </Link>
                }
              />
            ) : result.page.items.length === 0 ? (
              <ListingState state="empty" path="/news" emptyTitle="No news matches your search" />
            ) : (
              <div>
                {withInlineAd(
                  listed,
                  (item) => (
                    <ArticleResult key={item.id} item={item} label={item.tags[0] ?? "News"} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                )}
              </div>
            )}
            <CursorPagination
              path="/news"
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

export default function NewsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading news
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <NewsListing searchParams={searchParams} />
    </Suspense>
  );
}
