import "server-only";
import type {
  Advertisement,
  AdvertisementPlacement,
  ApplicationStatus,
  ArticleRecord,
  EventRecord,
  GlobeResponse,
  HeroSlide,
  LearningRecord,
  OpportunityRecord,
  ScholarshipRecord,
  SearchContentType,
  SearchResult,
} from "@/shared/domain/public-content";
import type { PaginatedResult } from "@/shared/domain/pagination";

/**
 * Public query interfaces consumed by pages and presentation components.
 * Mock providers implement them during Phase 02C. Production services can
 * implement the same interfaces later without changing presentation code.
 */

export type ScholarshipCardDto = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  organization: string;
  country: string;
  countryIso2: string;
  academicLevels: string[];
  degreeTypes: string[];
  funding: ScholarshipRecord["fundingType"];
  deadline: string;
  deadlineAt?: string;
  status: ApplicationStatus;
  image?: ScholarshipRecord["image"];
  featured: boolean;
};

export type OpportunityCardDto = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  category: string;
  organization: string;
  location: string;
  countryIso2?: string;
  levels: string[];
  funding: OpportunityRecord["fundingType"];
  deadline: string;
  deadlineAt?: string;
  status: ApplicationStatus;
  image?: OpportunityRecord["image"];
  featured: boolean;
};

export type EventCardDto = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  category: string;
  startsAt?: string;
  day: string;
  month: string;
  dateTimeLabel: string;
  timezone: string;
  format: string;
  status: NonNullable<EventRecord["status"]>;
  registrationDeadline?: string;
  image?: EventRecord["image"];
};

export type LearningCardDto = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  type: string;
  category: string;
  author?: string;
  accessType: LearningRecord["accessType"];
  accessLabel: string;
  language: "en" | "bn";
  image?: LearningRecord["image"];
};

export type ArticleCardDto = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  dateLabel: string;
  language: "en" | "bn";
  featured: boolean;
  image?: ArticleRecord["image"];
};

export type ListQuery = {
  q?: string | undefined;
  cursor?: string | undefined;
  limit?: number | undefined;
  sort?: string | undefined;
  [key: string]: string | string[] | number | undefined;
};

export type ListResult<T> =
  | { state: "ok"; page: PaginatedResult<T> }
  | { state: "invalid-filter"; issues: string[] }
  | { state: "invalid-cursor" }
  | { state: "unavailable" };

export type SlugResult<T> =
  { state: "found"; record: T } | { state: "redirect"; slug: string } | { state: "not-found" };

export type GroupedSearch = {
  state: "grouped";
  groups: { type: SearchContentType; items: SearchResult[]; hasMore: boolean }[];
};

export type SearchQueryResult =
  | GroupedSearch
  | { state: "typed"; type: SearchContentType; page: PaginatedResult<SearchResult> }
  | { state: "invalid-query"; message: string }
  | { state: "invalid-cursor" }
  | { state: "unavailable" };

export type HomepageContent = {
  heroSlides: HeroSlide[];
  fallbackHero: { title: string; emphasis?: string; subtitle: string };
  opportunities: OpportunityCardDto[];
  events: EventCardDto[];
  scholarships: ScholarshipCardDto[];
  learning: LearningCardDto[];
  articles: ArticleCardDto[];
  globe: GlobeResponse;
  advertisements: {
    banner: Advertisement | null;
    secondary: Advertisement | null;
  };
  newsletterEnabled: boolean;
  newsletterPolicyVersion: string;
  visibility: Record<string, boolean>;
};

export type AdvertisementScenario = "default" | "inactive" | "secondary";

export interface PublicContentQueries {
  getHomepage(options?: { advertisements?: AdvertisementScenario }): Promise<HomepageContent>;
  listScholarships(query: ListQuery): Promise<ListResult<ScholarshipCardDto>>;
  getScholarshipBySlug(slug: string): Promise<SlugResult<ScholarshipRecord>>;
  listOpportunities(query: ListQuery): Promise<ListResult<OpportunityCardDto>>;
  getOpportunityBySlug(slug: string): Promise<SlugResult<OpportunityRecord>>;
  listEvents(query: ListQuery): Promise<ListResult<EventCardDto>>;
  getEventBySlug(slug: string): Promise<SlugResult<EventRecord>>;
  listLearning(query: ListQuery): Promise<ListResult<LearningCardDto>>;
  getLearningBySlug(slug: string): Promise<SlugResult<LearningRecord>>;
  listArticles(query: ListQuery): Promise<ListResult<ArticleCardDto>>;
  getArticleBySlug(slug: string): Promise<SlugResult<ArticleRecord>>;
  searchPublicContent(query: {
    q?: string | undefined;
    type?: string | undefined;
    cursor?: string | undefined;
    limit?: number | undefined;
  }): Promise<SearchQueryResult>;
  getGlobeCountries(type?: string): Promise<GlobeResponse>;
  getAdvertisement(
    placement: AdvertisementPlacement,
    scenario?: AdvertisementScenario,
  ): Promise<Advertisement | null>;
}
