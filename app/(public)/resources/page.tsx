import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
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
  InlineAdvertisement,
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
    queries.listArticles(toListQuery(params)),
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
        image={previewImages.libraryShelves}
      >
        <ListingSearch
          id="resource-search"
          action="/resources"
          value={firstParam(params.q)}
          placeholder="Search resources"
          hidden={params}
        />
      </ListingHeader>
      {featured ? (
        <Container className="pt-10">
          <article className="group relative grid overflow-hidden bg-surface-muted lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            {featured.image ? (
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:py-12">
              <p className="text-sm text-foreground-muted">
                Featured · {featured.category} ·{" "}
                <time dateTime={featured.publishedAt}>{featured.dateLabel}</time>
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.875rem,1.4rem+1.4vw,2.75rem)] leading-[1.08] text-primary">
                <Link
                  prefetch={false}
                  href={featured.href}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-foreground-muted">{featured.summary}</p>
              <p className="mt-4 text-sm text-foreground-muted">By {featured.author}</p>
              <span className="mt-6 text-sm font-semibold text-primary">Read article</span>
            </div>
          </article>
        </Container>
      ) : null}
      <ListingShell
        filters={
          <>
            <h2 className="mb-4 font-heading text-xl font-bold text-primary">Filters</h2>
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
