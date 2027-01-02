import "server-only";
import { z } from "zod";
import type {
  AdvertisementScenario,
  ArticleCardDto,
  EventCardDto,
  HomepageContent,
  LearningCardDto,
  ListQuery,
  ListResult,
  OpportunityCardDto,
  PublicContentQueries,
  ScholarshipCardDto,
  SearchQueryResult,
  SlugResult,
} from "@/modules/catalog/application/public-queries";
import {
  applicationStatus,
  isActiveForHomepage,
  isPubliclyVisible,
} from "@/modules/catalog/application/visibility";
import {
  byFeaturedOrder,
  eventHasEnded,
  eventStartTime,
  toArticleCard,
  toEventCard,
  toLearningCard,
  toOpportunityCard,
  toScholarshipCard,
} from "@/modules/catalog/mock/mapping";
import { advertisements } from "@/modules/ads/mock/advertisement-data";
import { articleRecords } from "@/modules/articles/mock/article-data";
import { eventRecords } from "@/modules/events/mock/event-data";
import { fallbackHero, heroSlides } from "@/modules/hero/mock/hero-data";
import { learningRecords } from "@/modules/learning/mock/learning-data";
import { opportunityRecords } from "@/modules/opportunities/mock/opportunity-data";
import { scholarshipRecords } from "@/modules/scholarships/mock/scholarship-data";
import { homepageLimits, publicSettings } from "@/modules/settings/mock/settings-data";
import { countries } from "@/modules/taxonomy/mock/taxonomy-data";
import { InvalidCursorError, paginate, queryFingerprint } from "@/shared/domain/pagination";
import {
  searchContentTypes,
  type AdvertisementPlacement,
  type GlobeResponse,
  type SearchContentType,
  type SearchResult,
} from "@/shared/domain/public-content";
import { normalizeGlobeFilter } from "@/shared/domain/globe-filters";
import {
  academicLevelSlugs,
  applicationStatusQuerySlugs,
  articleCategoryQuerySlugs,
  deadlineRangeQueryParameters,
  degreeTypeSlugs,
  eventCategoryQuerySlugs,
  fundingTypeSlugs,
  ieltsQueryValues,
  learningAccessQuerySlugs,
  learningTypeQuerySlugs,
  opportunityCategoryDisplayLabel,
  opportunityCategoryQuerySlugs,
} from "@/shared/domain/query-slugs";
import { articlePath, articleSection } from "@/shared/domain/taxonomy";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const iso2Pattern = /^[A-Za-z]{2}$/;

function values(value: string | string[] | number | undefined): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value)) return value.flatMap((item) => item.split(",")).filter(Boolean);
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function single(value: string | string[] | number | undefined): string | undefined {
  const list = values(value);
  return list[0];
}

function checkEnum(
  name: string,
  selected: string[],
  allowed: Record<string, unknown> | readonly string[],
  issues: string[],
): string[] {
  const keys = Array.isArray(allowed) ? allowed : Object.keys(allowed);
  for (const value of selected) {
    if (!keys.includes(value)) issues.push(`${name}: unsupported value "${value}"`);
  }
  return selected;
}

function checkDate(name: string, value: string | undefined, issues: string[]) {
  if (value !== undefined && (!datePattern.test(value) || Number.isNaN(Date.parse(value)))) {
    issues.push(`${name}: use the format YYYY-MM-DD`);
  }
}

function checkIso2(name: string, selected: string[], issues: string[]) {
  for (const value of selected) {
    if (!iso2Pattern.test(value)) issues.push(`${name}: use a two-letter country code`);
  }
  return selected.map((value) => value.toUpperCase());
}

const queryTextSchema = z.string().trim().min(2).max(100);

function validateQueryText(q: string | undefined, issues: string[]): string | undefined {
  if (q === undefined || q === "") return undefined;
  const result = queryTextSchema.safeParse(q);
  if (!result.success) {
    issues.push(
      q.trim().length < 2
        ? "q: enter at least 2 characters"
        : "q: enter no more than 100 characters",
    );
    return undefined;
  }
  return result.data.toLowerCase();
}

function matchesText(q: string | undefined, fields: (string | undefined)[]): boolean {
  if (!q) return true;
  const haystack = fields.filter(Boolean).join(" ").toLowerCase();
  return q.split(/\s+/).every((term) => haystack.includes(term));
}

function withinDeadline(
  deadlineAt: string | undefined,
  from: string | undefined,
  to: string | undefined,
): boolean {
  if (!from && !to) return true;
  if (!deadlineAt) return false;
  const day = deadlineAt.slice(0, 10);
  if (from && day < from) return false;
  if (to && day > to) return false;
  return true;
}

function paginateResult<T extends { id: string }>(
  items: T[],
  query: ListQuery,
  fingerprintParts: Record<string, unknown>,
): ListResult<T> {
  try {
    return {
      state: "ok",
      page: paginate(items, {
        cursor: single(query.cursor),
        limit: query.limit,
        fingerprint: queryFingerprint(fingerprintParts),
      }),
    };
  } catch (error) {
    if (error instanceof InvalidCursorError) return { state: "invalid-cursor" };
    throw error;
  }
}

function limitOf(query: ListQuery, issues: string[]): number | undefined {
  if (query.limit === undefined) return undefined;
  const value = Number(query.limit);
  if (!Number.isInteger(value) || value < 1 || value > 24) {
    issues.push("limit: use a whole number from 1 to 24");
    return undefined;
  }
  return value;
}

function publicScholarships(now: Date) {
  return scholarshipRecords.filter((record) => isPubliclyVisible(record, now));
}
function publicOpportunities(now: Date) {
  return opportunityRecords.filter((record) => isPubliclyVisible(record, now));
}
function publicEvents(now: Date) {
  return eventRecords.filter((record) => isPubliclyVisible(record, now));
}
function publicLearning(now: Date) {
  return learningRecords.filter((record) => isPubliclyVisible(record, now));
}
function publicArticles(now: Date) {
  return articleRecords.filter((record) => isPubliclyVisible(record, now));
}

function slugLookup<T extends { slug: string; oldSlugs?: string[] }>(
  records: T[],
  all: T[],
  slug: string,
): SlugResult<T> {
  const record = records.find((item) => item.slug === slug);
  if (record) return { state: "found", record };
  const alias = all.find((item) => item.oldSlugs?.includes(slug));
  if (alias && records.includes(alias)) return { state: "redirect", slug: alias.slug };
  return { state: "not-found" };
}

const globeFilters: Record<string, (category: string) => boolean> = {
  ALL: () => true,
  scholarships: (category) => category === "Scholarships",
  internships: (category) => category === "Internships",
  fellowships: (category) => category === "Fellowships",
  research: (category) => category === "Research Opportunities",
  events: (category) => category === "Events",
  other: (category) =>
    !["Scholarships", "Internships", "Fellowships", "Research Opportunities", "Events"].includes(
      category,
    ),
};

export { normalizeGlobeFilter };

function globeCountries(type: string, now: Date): GlobeResponse {
  const filter = globeFilters[normalizeGlobeFilter(type)] ?? globeFilters.ALL!;
  const entries = new Map<string, { ids: Set<string>; categories: Set<string> }>();
  const add = (iso2: string | undefined, id: string, category: string) => {
    if (!iso2 || !filter(category)) return;
    const entry = entries.get(iso2) ?? { ids: new Set<string>(), categories: new Set<string>() };
    entry.ids.add(id);
    entry.categories.add(category);
    entries.set(iso2, entry);
  };

  for (const record of publicScholarships(now)) {
    if (isActiveForHomepage(applicationStatus(record.deadline, now))) {
      add(record.country.iso2, `scholarship:${record.id}`, "Scholarships");
    }
  }
  for (const record of publicOpportunities(now)) {
    if (record.locationType !== "COUNTRY") continue;
    if (isActiveForHomepage(applicationStatus(record.deadline, now))) {
      add(
        record.country?.iso2,
        `opportunity:${record.id}`,
        opportunityCategoryDisplayLabel(record.category),
      );
    }
  }
  for (const record of publicEvents(now)) {
    if (record.status === "cancelled" || record.status === "completed") continue;
    if (eventHasEnded(record, now)) continue;
    add(record.country?.iso2, `event:${record.id}`, "Events");
  }

  const result = [...entries.entries()]
    .map(([iso2, entry]) => {
      const country = countries.find((item) => item.iso2 === iso2);
      if (!country || !country.active) return null;
      return {
        iso2,
        name: country.name,
        lat: country.lat,
        lng: country.lng,
        count: entry.ids.size,
        categories: [...entry.categories].sort(),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => {
      if (a.iso2 === "BD") return -1;
      if (b.iso2 === "BD") return 1;
      return b.count - a.count || a.name.localeCompare(b.name);
    });

  return { countries: result, asOf: now.toISOString() };
}

function advertisement(placement: AdvertisementPlacement, scenario: AdvertisementScenario) {
  if (!publicSettings.adsEnabled || scenario === "inactive") return null;
  const creative = advertisements.find((item) => item.placement === placement);
  if (!creative) return null;
  if (placement === "homepage-secondary") {
    return scenario === "secondary" ? { ...creative, enabled: true } : null;
  }
  return creative.enabled ? creative : null;
}

function upcomingEvents(now: Date) {
  return publicEvents(now)
    .filter(
      (record) =>
        record.status !== "completed" &&
        record.status !== "cancelled" &&
        !eventHasEnded(record, now),
    )
    .sort((a, b) => eventStartTime(a) - eventStartTime(b) || a.id.localeCompare(b.id));
}

function searchCandidates(now: Date): Record<SearchContentType, SearchResult[]> {
  return {
    scholarship: publicScholarships(now).map((record) => ({
      id: record.id,
      type: "scholarship",
      title: record.title,
      summary: record.summary,
      slug: record.slug,
      href: `/scholarships/${record.slug}`,
      ...(record.country.iso2 ? { countryName: record.country.name } : {}),
      text: [
        record.title,
        record.summary,
        record.organization.name,
        record.country.name,
        record.destination,
        record.sourceStatus,
      ].join(" "),
    })),
    opportunity: publicOpportunities(now).map((record) => ({
      id: record.id,
      type: "opportunity",
      title: record.title,
      summary: record.summary,
      slug: record.slug,
      href: `/opportunities/${record.slug}`,
      ...(record.country ? { countryName: record.country.name } : {}),
      text: [
        record.title,
        record.summary,
        record.organization.name,
        record.country?.name,
        record.host,
        record.fundingDetails,
        opportunityCategoryDisplayLabel(record.category),
      ].join(" "),
    })),
    event: publicEvents(now).map((record) => ({
      id: record.id,
      type: "event",
      title: record.title,
      summary: record.summary,
      slug: record.slug,
      href: `/events/${record.slug}`,
      ...(record.country ? { countryName: record.country.name } : {}),
      text: [
        record.title,
        record.summary,
        record.category,
        record.country?.name,
        record.organizer,
        ...record.speakers.map((speaker) => speaker.name),
      ].join(" "),
    })),
    learning: publicLearning(now).map((record) => ({
      id: record.id,
      type: "learning",
      title: record.title,
      summary: record.summary,
      slug: record.slug,
      href: `/learning/${record.slug}`,
      text: [record.title, record.summary, record.category, record.authorPublisher].join(" "),
    })),
    article: publicArticles(now).map((record) => ({
      id: record.id,
      type: "article",
      title: record.title,
      summary: record.summary,
      slug: record.slug,
      href: articlePath(record.slug, record.category),
      text: [record.title, record.summary, record.category, record.tags.join(" ")].join(" "),
    })),
  } as unknown as Record<SearchContentType, SearchResult[]>;
}

function stripText(result: SearchResult & { text?: string }): SearchResult {
  const { text: _text, ...rest } = result;
  void _text;
  return rest;
}

export const mockPublicContentQueries: PublicContentQueries = {
  async getHomepage(options = {}): Promise<HomepageContent> {
    const now = new Date();
    const scenario = options.advertisements ?? "default";

    const opportunities = publicOpportunities(now)
      .filter(
        (record) => record.featured && isActiveForHomepage(applicationStatus(record.deadline, now)),
      )
      .sort(byFeaturedOrder)
      .slice(0, homepageLimits.opportunities)
      .map((record) => toOpportunityCard(record, now));

    const activeScholarships = publicScholarships(now).filter((record) =>
      isActiveForHomepage(applicationStatus(record.deadline, now)),
    );
    const featuredScholarships = activeScholarships.filter((record) => record.featured);
    const scholarships = (
      featuredScholarships.length > 0 ? featuredScholarships : activeScholarships
    )
      .sort(byFeaturedOrder)
      .slice(0, homepageLimits.scholarships)
      .map((record) => toScholarshipCard(record, now));

    const upcoming = upcomingEvents(now)
      .sort((a, b) => byFeaturedOrder(a, b) || eventStartTime(a) - eventStartTime(b))
      .slice(0, homepageLimits.events)
      .sort((a, b) => eventStartTime(a) - eventStartTime(b));
    const recentPast = publicEvents(now)
      .filter(
        (record) =>
          record.status !== "cancelled" &&
          (record.status === "completed" || eventHasEnded(record, now)),
      )
      .sort((a, b) => byFeaturedOrder(a, b) || eventStartTime(b) - eventStartTime(a))
      .slice(0, homepageLimits.events);
    const events = (upcoming.length > 0 ? upcoming : recentPast).map(toEventCard);

    const learning = publicLearning(now)
      .filter((record) => record.featured)
      .sort(byFeaturedOrder)
      .slice(0, homepageLimits.learning)
      .map(toLearningCard);

    const articles = publicArticles(now)
      .filter((record) => articleSection(record.category) === "resources")
      .sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
      )
      .slice(0, homepageLimits.articles)
      .map(toArticleCard);

    return {
      heroSlides: heroSlides
        .filter((slide) => slide.enabled)
        .sort((a, b) => a.priority - b.priority),
      fallbackHero,
      opportunities,
      events,
      scholarships,
      learning,
      articles,
      globe: globeCountries("ALL", now),
      advertisements: {
        banner: advertisement("homepage-banner", scenario),
        secondary: advertisement("homepage-secondary", scenario),
      },
      newsletterEnabled: publicSettings.newsletterEnabled,
      newsletterPolicyVersion: publicSettings.newsletterPolicyVersion,
      visibility: { ...publicSettings.homepageVisibility },
    };
  },

  async listScholarships(query) {
    const now = new Date();
    const issues: string[] = [];
    const q = validateQueryText(single(query.q), issues);
    const country = checkIso2("country", values(query.country), issues);
    const nationality = checkIso2("nationality", values(query.nationality), issues);
    const organization = values(query.organization);
    const subject = values(query.subject);
    const level = checkEnum("level", values(query.level), academicLevelSlugs, issues);
    const degree = checkEnum("degree", values(query.degree), degreeTypeSlugs, issues);
    const funding = checkEnum("funding", values(query.funding), fundingTypeSlugs, issues);
    const ielts = checkEnum("ielts", values(query.ielts), ieltsQueryValues, issues);
    const status = checkEnum("status", values(query.status), applicationStatusQuerySlugs, issues);
    const from = single(query[deadlineRangeQueryParameters.from]);
    const to = single(query[deadlineRangeQueryParameters.to]);
    checkDate(deadlineRangeQueryParameters.from, from, issues);
    checkDate(deadlineRangeQueryParameters.to, to, issues);
    if (from && to && from > to) issues.push("deadlineFrom: must not be after deadlineTo");
    const sort = single(query.sort) ?? (q ? "relevance" : "newest");
    if (!["relevance", "newest", "deadline"].includes(sort)) issues.push(`sort: unsupported value`);
    const limit = limitOf(query, issues);
    if (issues.length > 0) return { state: "invalid-filter", issues };

    let records = publicScholarships(now).filter(
      (record) =>
        matchesText(q, [
          record.title,
          record.summary,
          record.organization.name,
          record.country.name,
          record.destination,
          record.sourceStatus,
          record.subjectsNote,
          ...record.subjects.map((item) => item.name),
        ]) &&
        (country.length === 0 || country.includes(record.country.iso2)) &&
        (nationality.length === 0 ||
          record.nationalities.length === 0 ||
          nationality.some((code) => record.nationalities.includes(code))) &&
        (organization.length === 0 || organization.includes(record.organization.slug)) &&
        (subject.length === 0 || record.subjects.some((item) => subject.includes(item.slug))) &&
        (level.length === 0 ||
          record.academicLevels.some((item) =>
            level.includes(item.toLowerCase().replace(/['’]/g, "")),
          )) &&
        (degree.length === 0 ||
          record.degreeTypes.some((item) =>
            degree.includes(item.toLowerCase().replace(/['’]/g, "")),
          )) &&
        (funding.length === 0 ||
          funding.some((slug) => fundingTypeSlugs[slug] === record.fundingType)) &&
        (ielts.length === 0 || ielts.includes(record.ielts.requirement)) &&
        (status.length === 0 ||
          status.some((slug) => slug === applicationStatus(record.deadline, now))) &&
        withinDeadline(record.deadline.deadlineAt, from, to),
    );

    records = [...records].sort((a, b) => {
      if (sort === "deadline") {
        const left = a.deadline.deadlineAt ? Date.parse(a.deadline.deadlineAt) : Infinity;
        const right = b.deadline.deadlineAt ? Date.parse(b.deadline.deadlineAt) : Infinity;
        return left - right || a.id.localeCompare(b.id);
      }
      return Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id);
    });

    const items: ScholarshipCardDto[] = records.map((record) => toScholarshipCard(record, now));
    return paginateResult(
      items,
      { ...query, limit },
      { type: "scholarships", ...query, cursor: undefined, limit: undefined },
    );
  },

  async getScholarshipBySlug(slug) {
    return slugLookup(publicScholarships(new Date()), scholarshipRecords, slug);
  },

  async listOpportunities(query) {
    const now = new Date();
    const issues: string[] = [];
    const q = validateQueryText(single(query.q), issues);
    const category = checkEnum(
      "category",
      values(query.category),
      opportunityCategoryQuerySlugs,
      issues,
    );
    const level = checkEnum("level", values(query.level), academicLevelSlugs, issues);
    const country = checkIso2("country", values(query.country), issues);
    const organization = values(query.organization);
    const subject = values(query.subject);
    const funding = checkEnum("funding", values(query.funding), fundingTypeSlugs, issues);
    const status = checkEnum("status", values(query.status), applicationStatusQuerySlugs, issues);
    const from = single(query[deadlineRangeQueryParameters.from]);
    const to = single(query[deadlineRangeQueryParameters.to]);
    checkDate(deadlineRangeQueryParameters.from, from, issues);
    checkDate(deadlineRangeQueryParameters.to, to, issues);
    const sort = single(query.sort) ?? (q ? "relevance" : "newest");
    if (!["relevance", "newest", "deadline"].includes(sort)) issues.push("sort: unsupported value");
    const limit = limitOf(query, issues);
    if (issues.length > 0) return { state: "invalid-filter", issues };

    let records = publicOpportunities(now).filter(
      (record) =>
        matchesText(q, [
          record.title,
          record.summary,
          record.organization.name,
          record.country?.name,
          record.host,
          record.duration,
          record.fundingDetails,
          record.nationalityNote,
          opportunityCategoryDisplayLabel(record.category),
        ]) &&
        (category.length === 0 ||
          category.some((slug) => opportunityCategoryQuerySlugs[slug] === record.category)) &&
        (level.length === 0 ||
          record.levels.some((item) => level.includes(item.toLowerCase().replace(/['’]/g, "")))) &&
        (country.length === 0 ||
          (record.country ? country.includes(record.country.iso2) : false)) &&
        (organization.length === 0 || organization.includes(record.organization.slug)) &&
        (subject.length === 0 || record.subjects.some((item) => subject.includes(item.slug))) &&
        (funding.length === 0 ||
          funding.some((slug) => fundingTypeSlugs[slug] === record.fundingType)) &&
        (status.length === 0 || status.includes(applicationStatus(record.deadline, now))) &&
        withinDeadline(record.deadline.deadlineAt, from, to),
    );
    records = [...records].sort((a, b) => {
      if (sort === "deadline") {
        const left = a.deadline.deadlineAt ? Date.parse(a.deadline.deadlineAt) : Infinity;
        const right = b.deadline.deadlineAt ? Date.parse(b.deadline.deadlineAt) : Infinity;
        return left - right || a.id.localeCompare(b.id);
      }
      return Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id);
    });
    const items: OpportunityCardDto[] = records.map((record) => toOpportunityCard(record, now));
    return paginateResult(
      items,
      { ...query, limit },
      { type: "opportunities", ...query, cursor: undefined, limit: undefined },
    );
  },

  async getOpportunityBySlug(slug) {
    return slugLookup(publicOpportunities(new Date()), opportunityRecords, slug);
  },

  async listEvents(query) {
    const now = new Date();
    const issues: string[] = [];
    const q = validateQueryText(single(query.q), issues);
    const tab = single(query.tab) ?? "upcoming";
    if (!["upcoming", "past", "featured"].includes(tab)) issues.push("tab: unsupported value");
    const category = checkEnum("category", values(query.category), eventCategoryQuerySlugs, issues);
    const limit = limitOf(query, issues);
    if (issues.length > 0) return { state: "invalid-filter", issues };

    let records = publicEvents(now).filter((record) => {
      const ended = eventHasEnded(record, now);
      if (tab === "past" && !ended) return false;
      if (tab === "upcoming" && ended) return false;
      if (tab === "featured" && !record.featured) return false;
      return (
        matchesText(q, [record.title, record.summary, record.category]) &&
        (category.length === 0 ||
          category.some((slug) => eventCategoryQuerySlugs[slug] === record.category))
      );
    });
    records = [...records].sort((a, b) =>
      tab === "past"
        ? eventStartTime(b) - eventStartTime(a)
        : eventStartTime(a) - eventStartTime(b),
    );
    const items: EventCardDto[] = records.map(toEventCard);
    return paginateResult(
      items,
      { ...query, limit },
      { type: "events", ...query, cursor: undefined, limit: undefined },
    );
  },

  async getEventBySlug(slug) {
    return slugLookup(publicEvents(new Date()), eventRecords, slug);
  },

  async listLearning(query) {
    const now = new Date();
    const issues: string[] = [];
    const q = validateQueryText(single(query.q), issues);
    const type = checkEnum("type", values(query.type), learningTypeQuerySlugs, issues);
    const access = checkEnum("access", values(query.access), learningAccessQuerySlugs, issues);
    const category = values(query.category);
    const limit = limitOf(query, issues);
    if (issues.length > 0) return { state: "invalid-filter", issues };
    const records = publicLearning(now)
      .filter(
        (record) =>
          matchesText(q, [record.title, record.summary, record.authorPublisher, record.category]) &&
          (type.length === 0 ||
            type.some((slug) => learningTypeQuerySlugs[slug] === record.type)) &&
          (access.length === 0 ||
            access.some((slug) => learningAccessQuerySlugs[slug] === record.accessType)) &&
          (category.length === 0 ||
            category.some(
              (slug) => slug === record.category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            )),
      )
      .sort(byFeaturedOrder);
    const items: LearningCardDto[] = records.map(toLearningCard);
    return paginateResult(
      items,
      { ...query, limit },
      { type: "learning", ...query, cursor: undefined, limit: undefined },
    );
  },

  async getLearningBySlug(slug) {
    return slugLookup(publicLearning(new Date()), learningRecords, slug);
  },

  async listArticles(query) {
    const now = new Date();
    const issues: string[] = [];
    const q = validateQueryText(single(query.q), issues);
    const category = checkEnum(
      "category",
      values(query.category),
      articleCategoryQuerySlugs,
      issues,
    );
    const tag = values(query.tag);
    const section = single(query.section);
    if (section !== undefined && section !== "news" && section !== "resources") {
      issues.push("section: unsupported value");
    }
    const limit = limitOf(query, issues);
    if (issues.length > 0) return { state: "invalid-filter", issues };
    const records = publicArticles(now)
      .filter(
        (record) =>
          (section === undefined || articleSection(record.category) === section) &&
          matchesText(q, [record.title, record.summary, ...record.tags, record.body.join(" ")]) &&
          (category.length === 0 ||
            category.some((slug) => articleCategoryQuerySlugs[slug] === record.category)) &&
          (tag.length === 0 || record.tags.some((item) => tag.includes(item))),
      )
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    const items: ArticleCardDto[] = records.map(toArticleCard);
    return paginateResult(
      items,
      { ...query, limit },
      { type: "articles", ...query, cursor: undefined, limit: undefined },
    );
  },

  async getArticleBySlug(slug) {
    return slugLookup(publicArticles(new Date()), articleRecords, slug);
  },

  /**
   * API02 behavior: the All tab returns up to three results per content type.
   * An individual type tab returns cursor pages.
   */
  async searchPublicContent(query): Promise<SearchQueryResult> {
    const now = new Date();
    const raw = query.q?.trim() ?? "";
    if (raw === "unavailable-preview") return { state: "unavailable" };
    if (raw.length === 0) {
      return {
        state: "invalid-query",
        message: "Search scholarships, opportunities, events, learning resources and articles.",
      };
    }
    if (raw.length < 2) return { state: "invalid-query", message: "Enter at least 2 characters." };
    if (raw.length > 100) {
      return { state: "invalid-query", message: "Enter no more than 100 characters." };
    }
    const q = raw.toLowerCase();
    const candidates = searchCandidates(now);
    const match = (type: SearchContentType) =>
      (candidates[type] as (SearchResult & { text: string })[])
        .filter((item) => matchesText(q, [item.text]))
        .map(stripText);

    const type = query.type && query.type !== "all" ? query.type : undefined;
    if (type === undefined) {
      return {
        state: "grouped",
        groups: searchContentTypes.map((contentType) => {
          const items = match(contentType);
          return { type: contentType, items: items.slice(0, 3), hasMore: items.length > 3 };
        }),
      };
    }
    if (!(searchContentTypes as readonly string[]).includes(type)) {
      return { state: "invalid-query", message: "Choose a supported content type." };
    }
    const contentType = type as SearchContentType;
    try {
      return {
        state: "typed",
        type: contentType,
        page: paginate(match(contentType), {
          cursor: query.cursor,
          limit: query.limit,
          fingerprint: queryFingerprint({ search: q, type: contentType }),
        }),
      };
    } catch (error) {
      if (error instanceof InvalidCursorError) return { state: "invalid-cursor" };
      throw error;
    }
  },

  async getGlobeCountries(type) {
    return globeCountries(type ?? "ALL", new Date());
  },

  async getAdvertisement(placement, scenario = "default") {
    return advertisement(placement, scenario);
  },
};
