import type { Metadata } from "next";
import { Suspense } from "react";
import { HomepageAdvertisement } from "@/modules/ads/presentation/advertisement-creative";
import {
  DiscoverySection,
  FeaturedOpportunities,
  FreeLearningSection,
  LatestResources,
  ScholarshipHighlights,
  UpcomingEvents,
} from "@/modules/catalog/presentation/homepage-sections";
import { normalizeGlobeFilter } from "@/shared/domain/globe-filters";
import { GlobeSection } from "@/modules/globe/presentation/globe-section";
import { HomeHero } from "@/modules/hero/presentation/home-hero";
import { parseNewsletterStatus } from "@/modules/newsletter/presentation/newsletter-form";
import { NewsletterSection } from "@/modules/newsletter/presentation/newsletter-section";
import { getPublicContentQueries } from "@/server/public-content";
import { Container } from "@/shared/ui/layout";

export const metadata: Metadata = {
  title: { absolute: "The Scholar" },
  description:
    "Discover global education, scholarships, opportunities, events and learning resources.",
  alternates: { canonical: "/" },
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function flatten(params: SearchParams): Record<string, string | undefined> {
  return Object.fromEntries(Object.entries(params).map(([key, value]) => [key, first(value)]));
}

function HomeSkeleton() {
  return (
    <Container className="min-h-dvh py-16" aria-busy="true">
      <p className="sr-only" role="status">
        Loading homepage
      </p>
      <div className="grid animate-pulse gap-10 lg:grid-cols-2 motion-reduce:animate-none">
        <div className="space-y-5">
          <div className="h-3 w-40 bg-surface-muted" />
          <div className="h-12 w-full bg-surface-muted" />
          <div className="h-12 w-4/5 bg-surface-muted" />
          <div className="h-12 w-full bg-surface-muted" />
        </div>
        <div className="aspect-[5/4] bg-surface-muted" />
      </div>
    </Container>
  );
}

async function Homepage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = flatten(await searchParams);
  const { queries } = await getPublicContentQueries();
  const advertisementScenario =
    params.ads === "inactive" ? "inactive" : params.ads === "secondary" ? "secondary" : "default";
  const globeFilter = normalizeGlobeFilter(params.globe);
  const [content, globe] = await Promise.all([
    queries.getHomepage({ advertisements: advertisementScenario }),
    queries.getGlobeCountries(globeFilter),
  ]);
  const visible = (key: string) => content.visibility[key] !== false;

  const requestedSlide = Number.parseInt(params.slide ?? "1", 10);
  const activeIndex =
    Number.isFinite(requestedSlide) &&
    requestedSlide >= 1 &&
    requestedSlide <= content.heroSlides.length
      ? requestedSlide - 1
      : 0;

  return (
    <>
      <HomeHero
        slides={content.heroSlides}
        fallback={content.fallbackHero}
        activeIndex={activeIndex}
        params={params}
      />
      <DiscoverySection />
      {visible("featuredOpportunities") ? (
        <FeaturedOpportunities items={content.opportunities} />
      ) : null}
      {visible("upcomingEvents") ? <UpcomingEvents items={content.events} /> : null}
      {visible("scholarshipHighlights") ? (
        <ScholarshipHighlights items={content.scholarships} />
      ) : null}
      {content.advertisements.banner ? (
        <section
          aria-label="Homepage advertisement"
          className="bg-surface-muted pt-0 pb-12 md:pb-16"
        >
          <Container>
            <HomepageAdvertisement
              advertisement={content.advertisements.banner}
              placement="homepage-banner"
            />
          </Container>
        </section>
      ) : null}
      {visible("freeLearning") ? <FreeLearningSection items={content.learning} /> : null}
      {content.advertisements.secondary ? (
        <section
          aria-label="Optional homepage advertisement"
          className="bg-background pt-12 md:pt-16"
        >
          <Container>
            <HomepageAdvertisement
              advertisement={content.advertisements.secondary}
              placement="homepage-secondary"
            />
          </Container>
        </section>
      ) : null}
      {visible("latestResources") ? <LatestResources items={content.articles} /> : null}
      {visible("globe") ? (
        <GlobeSection
          globe={globe}
          filter={globeFilter}
          selectedIso2={params.country}
          params={params}
        />
      ) : null}
      {visible("newsletter") && content.newsletterEnabled ? (
        <NewsletterSection
          policyVersion={content.newsletterPolicyVersion}
          status={parseNewsletterStatus(params.newsletter)}
        />
      ) : null}
    </>
  );
}

export default function HomePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Homepage searchParams={searchParams} />
    </Suspense>
  );
}
