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
      {featured ? (
        <Container className="pt-10 md:pt-14">
          <article className="group relative grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
            {featured.image ? (
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-surface-sand">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div>
              <h2
                lang={featured.language}
                className="font-display text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] leading-[1.05] text-primary"
              >
                <Link
                  prefetch={false}
                  href={featured.href}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
                >
                  {featured.title}
                </Link>
              </h2>
              <p lang={featured.language} className="mt-4 text-lg text-foreground-muted">
                {featured.summary}
              </p>
              <p className="mt-5 text-[0.9375rem]">
                {featured.author},{" "}
                <time dateTime={featured.publishedAt} className="text-foreground-muted">
                  {featured.dateLabel}
                </time>
              </p>
            </div>
          </article>
        </Container>
      ) : null}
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
