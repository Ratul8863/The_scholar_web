import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
import type { SearchContentType, SearchResult } from "@/shared/domain/public-content";
import { Container } from "@/shared/ui/layout";
import { CursorPagination, ListingHeader, ListingSearch, SectionTabs } from "@/shared/ui/listing";
import { EmptyState, ErrorState, CardSkeleton } from "@/shared/ui/states";
import { buildHref, firstParam, type SearchParams } from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Search",
  description: "Search scholarships, opportunities, events, learning resources and articles.",
  robots: { index: false, follow: false },
};

const typeInfo: Record<SearchContentType, { label: string; path: string }> = {
  scholarship: { label: "Scholarships", path: "/scholarships" },
  opportunity: { label: "Opportunities", path: "/opportunities" },
  event: { label: "Events", path: "/events" },
  learning: { label: "Learning", path: "/learning" },
  article: { label: "Articles", path: "/resources" },
};

const browseLinks = [
  { label: "Scholarships", href: "/scholarships" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Events", href: "/events" },
  { label: "Free Learning", href: "/learning" },
  { label: "Resources", href: "/resources" },
];

function ResultItem({ item }: { item: SearchResult }) {
  const info = typeInfo[item.type];
  return (
    <li className="border-b border-border py-6">
      <p className="text-[0.9375rem] text-foreground-muted">
        {info.label}
        {item.countryName ? `, ${item.countryName}` : null}
      </p>
      <h3 className="mt-1 text-xl leading-snug font-semibold text-primary">
        <Link
          prefetch={false}
          href={`${info.path}/${item.slug}`}
          className="hover:underline hover:underline-offset-4"
        >
          {item.title}
        </Link>
      </h3>
      <p className="mt-2 text-foreground-muted">{item.summary}</p>
    </li>
  );
}

function Browse() {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
      {browseLinks.map((link) => (
        <li key={link.href}>
          <Link
            prefetch={false}
            href={link.href}
            className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function SearchResults({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = firstParam(params.q);
  const type = firstParam(params.type) ?? "all";
  const { queries } = await getPublicContentQueries();
  const limitValue = firstParam(params.limit);
  const result = await queries.searchPublicContent({
    q,
    type,
    cursor: firstParam(params.cursor),
    limit: limitValue === undefined ? undefined : Number(limitValue),
  });

  const tabs = [
    { value: "all", label: "All" },
    ...Object.entries(typeInfo).map(([value, info]) => ({ value, label: info.label })),
  ];

  return (
    <>
      <ListingHeader
        title="Search"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
        image={previewImages.libraryLongAisle}
      >
        <ListingSearch
          id="global-search"
          action="/search"
          value={q}
          placeholder="Search scholarships, opportunities, events..."
          hidden={{ type: params.type }}
        />
      </ListingHeader>
      <SectionTabs
        label="Search result types"
        items={tabs.map((tab) => ({
          label: tab.label,
          href: buildHref("/search", { q }, { type: tab.value === "all" ? null : tab.value }),
          current: type === tab.value,
        }))}
      />
      <Container className="py-10 md:py-14">
        <div className="max-w-4xl">
          {result.state === "invalid-query" ? (
            <div>
              <p role="status" className="text-lg text-foreground-muted">
                {result.message}
              </p>
              <Browse />
            </div>
          ) : null}
          {result.state === "unavailable" ? (
            <ErrorState
              title="Search is temporarily unavailable. You can still browse by category."
              description={<Browse />}
            />
          ) : null}
          {result.state === "invalid-cursor" ? (
            <ErrorState
              title="This page of results is no longer available"
              description="The pagination link does not match the current search."
              action={
                <Link
                  prefetch={false}
                  href={buildHref("/search", { q, type })}
                  className="font-semibold text-primary underline"
                >
                  Go to the first page
                </Link>
              }
            />
          ) : null}
          {result.state === "grouped" ? (
            <>
              <p role="status" className="mb-4 text-foreground-muted">
                Results for “{q}”. Up to three results are shown for each content type.
              </p>
              {result.groups.every((group) => group.items.length === 0) ? (
                <EmptyState
                  title="No results found"
                  description="Try another search or browse by category."
                  action={<Browse />}
                />
              ) : (
                result.groups
                  .filter((group) => group.items.length > 0)
                  .map((group) => (
                    <section
                      key={group.type}
                      aria-labelledby={`search-${group.type}`}
                      className="mt-14 first:mt-0"
                    >
                      <div className="flex items-end justify-between gap-4">
                        <h2
                          id={`search-${group.type}`}
                          className="font-display text-3xl text-primary"
                        >
                          {typeInfo[group.type].label}
                        </h2>
                        {group.hasMore ? (
                          <Link
                            prefetch={false}
                            href={buildHref("/search", { q }, { type: group.type })}
                            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
                          >
                            View all {typeInfo[group.type].label.toLowerCase()}
                          </Link>
                        ) : null}
                      </div>
                      <ul className="mt-1">
                        {group.items.map((item) => (
                          <ResultItem key={`${item.type}-${item.id}`} item={item} />
                        ))}
                      </ul>
                    </section>
                  ))
              )}
            </>
          ) : null}
          {result.state === "typed" ? (
            <>
              <p role="status" className="mb-4 text-foreground-muted">
                <span className="text-lg font-semibold text-primary">
                  {result.page.count ?? result.page.items.length}
                </span>{" "}
                {typeInfo[result.type].label.toLowerCase()} for “{q}”
              </p>
              {result.page.items.length === 0 ? (
                <EmptyState
                  title="No results found"
                  description="Try another search or browse by category."
                  action={<Browse />}
                />
              ) : (
                <ul>
                  {result.page.items.map((item) => (
                    <ResultItem key={`${item.type}-${item.id}`} item={item} />
                  ))}
                </ul>
              )}
              <CursorPagination
                path="/search"
                params={params}
                previousCursor={result.page.previousCursor}
                nextCursor={result.page.nextCursor}
              />
            </>
          ) : null}
        </div>
      </Container>
    </>
  );
}

export default function SearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading search
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}
