import "server-only";
import type {
  ArticleCardDto,
  EventCardDto,
  LearningCardDto,
  OpportunityCardDto,
  ScholarshipCardDto,
} from "@/modules/catalog/application/public-queries";
import { applicationStatus, deadlineLabel } from "@/modules/catalog/application/visibility";
import type {
  ArticleRecord,
  EventRecord,
  LearningRecord,
  OpportunityRecord,
  ScholarshipRecord,
} from "@/shared/domain/public-content";
import { opportunityCategoryDisplayLabel } from "@/shared/domain/query-slugs";
import { articlePath } from "@/shared/domain/taxonomy";

export function byFeaturedOrder<T extends { featured: boolean; sortPriority: number; id: string }>(
  a: T,
  b: T,
): number {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  if (a.sortPriority !== b.sortPriority) return a.sortPriority - b.sortPriority;
  return a.id.localeCompare(b.id);
}

export function toScholarshipCard(record: ScholarshipRecord, now: Date): ScholarshipCardDto {
  return {
    id: record.id,
    slug: record.slug,
    href: `/scholarships/${record.slug}`,
    title: record.title,
    summary: record.summary,
    organization: record.organization.name,
    country: record.country.name || "Multiple countries",
    countryIso2: record.country.iso2,
    academicLevels: record.academicLevels,
    degreeTypes: record.degreeTypes,
    funding: record.fundingType,
    deadline: deadlineLabel(record.deadline),
    ...(record.deadline.deadlineAt ? { deadlineAt: record.deadline.deadlineAt } : {}),
    status: applicationStatus(record.deadline, now),
    ...(record.image ? { image: record.image } : {}),
    featured: record.featured,
  };
}

export function toOpportunityCard(record: OpportunityRecord, now: Date): OpportunityCardDto {
  const location =
    record.location ||
    (record.locationType === "COUNTRY"
      ? (record.country?.name ?? "Unknown")
      : record.locationType === "ONLINE"
        ? "Online"
        : "Global");
  return {
    id: record.id,
    slug: record.slug,
    href: `/opportunities/${record.slug}`,
    title: record.title,
    summary: record.summary,
    category: opportunityCategoryDisplayLabel(record.category),
    organization: record.organization.name,
    location,
    ...(record.country && record.locationType === "COUNTRY"
      ? { countryIso2: record.country.iso2 }
      : {}),
    levels: record.levels,
    funding: record.fundingType,
    deadline: deadlineLabel(record.deadline),
    ...(record.deadline.deadlineAt ? { deadlineAt: record.deadline.deadlineAt } : {}),
    status: applicationStatus(record.deadline, now),
    ...(record.image ? { image: record.image } : {}),
    featured: record.featured,
  };
}

const formatLabels = { ONLINE: "Online", OFFLINE: "In person", HYBRID: "Hybrid" } as const;

export function eventStartTime(record: Pick<EventRecord, "startsAt">): number {
  return record.startsAt ? Date.parse(record.startsAt) : Number.POSITIVE_INFINITY;
}

export function eventHasEnded(record: Pick<EventRecord, "endsAt" | "status">, now: Date): boolean {
  if (record.status === "completed") return true;
  if (!record.endsAt) return false;
  return Date.parse(record.endsAt) < now.getTime();
}

export function toEventCard(record: EventRecord): EventCardDto {
  const timezone = record.timezone;
  const scheduled = Boolean(record.startsAt && timezone);
  const start = scheduled && record.startsAt ? new Date(record.startsAt) : null;
  const day =
    start && timezone
      ? new Intl.DateTimeFormat("en-GB", {
          day: "2-digit",
          timeZone: timezone,
        }).format(start)
      : "";
  const month =
    start && timezone
      ? new Intl.DateTimeFormat("en-GB", {
          month: "short",
          timeZone: timezone,
        }).format(start)
      : "Date not listed";
  const date =
    start && timezone
      ? new Intl.DateTimeFormat("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: timezone,
        }).format(start)
      : undefined;
  const time =
    start && timezone
      ? new Intl.DateTimeFormat("en-GB", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: timezone,
        }).format(start)
      : undefined;
  const registration =
    record.registrationDeadline && record.timezone
      ? new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: record.timezone,
        }).format(new Date(record.registrationDeadline))
      : undefined;

  return {
    id: record.id,
    slug: record.slug,
    href: `/events/${record.slug}`,
    title: record.title,
    summary: record.summary,
    category: record.category,
    ...(record.startsAt ? { startsAt: record.startsAt } : {}),
    day,
    month,
    dateTimeLabel:
      date && time && record.timezone
        ? `${date}, ${time} (${record.timezone})`
        : (record.scheduleNote ?? "Date not listed"),
    timezone: record.timezone ?? "",
    format: record.format ? formatLabels[record.format] : "Format not listed",
    status: record.status ?? "unknown",
    ...(registration ? { registrationDeadline: registration } : {}),
    ...(record.image ? { image: record.image } : {}),
  };
}

export function learningAccessLabel(record: LearningRecord): string {
  if (record.accessType === "Webinar Exclusive") return "Available for Webinar Participants";
  if (record.accessType === "External Resource") return "External resource";
  return "Public access";
}

export function toLearningCard(record: LearningRecord): LearningCardDto {
  return {
    id: record.id,
    slug: record.slug,
    href: `/learning/${record.slug}`,
    title: record.title,
    summary: record.summary,
    type: record.type,
    category: record.category,
    ...(record.authorPublisher ? { author: record.authorPublisher } : {}),
    accessType: record.accessType,
    accessLabel: learningAccessLabel(record),
    language: record.language,
    ...(record.image ? { image: record.image } : {}),
  };
}

export function toArticleCard(record: ArticleRecord): ArticleCardDto {
  return {
    id: record.id,
    slug: record.slug,
    href: articlePath(record.slug, record.category),
    title: record.title,
    summary: record.summary,
    category: record.category,
    tags: record.tags,
    author: record.authorName,
    publishedAt: record.publishedAt,
    dateLabel: new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(record.publishedAt)),
    language: record.language,
    featured: record.featured,
    ...(record.image ? { image: record.image } : {}),
  };
}
