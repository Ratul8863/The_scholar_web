import type { Metadata } from "next";
import { Suspense } from "react";
import { eventFilters, filterLabels } from "@/modules/catalog/presentation/filter-options";
import { getPublicContentQueries } from "@/server/public-content";
import { previewImages } from "@/shared/content/preview-images";
import { Container } from "@/shared/ui/layout";
import {
  ActiveFilters,
  CursorPagination,
  EventResult,
  FilterFields,
  FilterForm,
  ListingHeader,
  ListingSearch,
  ListingShell,
  ListingState,
  ResultsToolbar,
  SectionTabs,
  withInlineAd,
} from "@/shared/ui/listing";
import { InlineAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
import { ListingFilterDrawer } from "@/shared/ui/listing-filter-drawer";
import { CardSkeleton } from "@/shared/ui/states";
import {
  buildHref,
  advertisementScenario,
  firstParam,
  toListQuery,
  type SearchParams,
} from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Events",
  description: "Find webinars, workshops, seminars and other learning events.",
  alternates: { canonical: "/events" },
};

async function EventListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { queries, mock } = await getPublicContentQueries();
  const scenario = mock ? advertisementScenario(params) : "inactive";
  const [result, rail, inline] = await Promise.all([
    queries.listEvents(toListQuery(params)),
    queries.getAdvertisement("right-rail", scenario),
    queries.getAdvertisement("inline-mobile", scenario),
  ]);
  const tab = firstParam(params.tab) ?? "upcoming";
  const fields = (prefix: string) => (
    <FilterFields
      definitions={eventFilters}
      params={params}
      idPrefix={prefix}
      preserve={["q", "tab", "ads"]}
    />
  );
  const emptyTitle =
    tab === "past"
      ? "No past events are available."
      : tab === "featured"
        ? "No featured events are available."
        : "No upcoming events are scheduled.";

  return (
    <>
      <ListingHeader
        title="Events"
        description="Find webinars, workshops, seminars and other learning events."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
        image={previewImages.lectureTheatre}
      >
        <ListingSearch
          id="event-search"
          action="/events"
          value={firstParam(params.q)}
          placeholder="Search events"
          hidden={params}
        />
      </ListingHeader>
      <SectionTabs
        label="Event views"
        items={[
          { value: "upcoming", label: "Upcoming" },
          { value: "featured", label: "Featured" },
          { value: "past", label: "Past" },
        ].map((item) => ({
          label: item.label,
          href: buildHref("/events", params, {
            tab: item.value === "upcoming" ? null : item.value,
          }),
          current: tab === item.value,
        }))}
      />
      <ListingShell
        filters={
          <>
            <h2 className="mb-5 text-xl font-semibold text-primary">Filters</h2>
            <FilterForm
              action="/events"
              clearHref={buildHref("/events", {}, { tab: tab === "upcoming" ? null : tab })}
              label="Event filters"
            >
              {fields("desktop")}
            </FilterForm>
          </>
        }
        mobileFilters={
          <ListingFilterDrawer
            action="/events"
            clearHref={buildHref("/events", {}, { tab: tab === "upcoming" ? null : tab })}
          >
            {fields("mobile")}
          </ListingFilterDrawer>
        }
        rail={rail ? <RailAdvertisement advertisement={rail} /> : undefined}
      >
        <ActiveFilters path="/events" params={params} labels={filterLabels(eventFilters)} />
        {result.state !== "ok" ? (
          <ListingState
            state={result.state}
            path="/events"
            issues={result.state === "invalid-filter" ? result.issues : undefined}
            emptyTitle={emptyTitle}
          />
        ) : (
          <>
            <ResultsToolbar
              path="/events"
              params={params}
              count={result.page.count}
              noun="events"
            />
            {result.page.items.length === 0 ? (
              <ListingState state="empty" path="/events" emptyTitle={emptyTitle} />
            ) : (
              <div>
                {withInlineAd(
                  result.page.items,
                  (item) => (
                    <EventResult key={item.id} item={item} />
                  ),
                  inline ? <InlineAdvertisement advertisement={inline} /> : null,
                )}
              </div>
            )}
            <CursorPagination
              path="/events"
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

export default function EventsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading events
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <EventListing searchParams={searchParams} />
    </Suspense>
  );
}
