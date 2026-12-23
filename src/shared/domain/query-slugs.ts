import {
  academicLevels,
  articleCategories,
  degreeTypes,
  discoveryCategories,
  eventCategories,
  fundingTypes,
  learningAccessTypes,
  learningTypes,
  opportunityCategories,
} from "@/shared/domain/taxonomy";

/**
 * Frontend URL slugs for approved taxonomy labels.
 * Slugs are lowercase and hyphenated. They are query values for public URLs
 * and do not change database schemas or API contracts.
 * Final category slugs must match CMS category slugs when those records exist.
 */

function toSlug(label: string): string {
  return label
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slugMap<const T extends readonly string[]>(labels: T): Record<string, T[number]> {
  return Object.fromEntries(labels.map((label) => [toSlug(label), label])) as Record<
    string,
    T[number]
  >;
}

export function slugForLabel(label: string): string {
  return toSlug(label);
}

export const academicLevelSlugs = slugMap(academicLevels);
export const degreeTypeSlugs = slugMap(degreeTypes);
export const fundingTypeSlugs = slugMap(fundingTypes);
export const opportunityCategoryQuerySlugs = slugMap(opportunityCategories);
export const eventCategoryQuerySlugs = slugMap(eventCategories);
export const articleCategoryQuerySlugs = slugMap(articleCategories);

/** Learning listing `type` values follow the learning resource types. */
export const learningTypeQuerySlugs: Record<string, (typeof learningTypes)[number]> = {
  ebook: "E-book",
  guide: "Guide",
  course: "Course",
  "study-material": "Study Material",
  career: "Career",
  platform: "Platform",
  other: "Other",
};

export const learningAccessQuerySlugs: Record<string, (typeof learningAccessTypes)[number]> = {
  public: "Public",
  "webinar-exclusive": "Webinar Exclusive",
  external: "External Resource",
};

export const ieltsQueryValues = ["REQUIRED", "NOT_REQUIRED", "UNKNOWN"] as const;

export const applicationStatusQuerySlugs = {
  open: "Open",
  "closing-soon": "Closing Soon",
  upcoming: "Upcoming",
  closed: "Closed",
  unknown: "Unknown",
  rolling: "Rolling",
} as const;

/**
 * Discovery category destinations approved for Phase 02C.
 * Conferences uses the opportunity listing, and Online Learning uses online courses.
 */
export const discoveryDestinations: Record<(typeof discoveryCategories)[number], string> = {
  Scholarships: "/scholarships",
  Internships: "/opportunities?category=internships",
  Fellowships: "/opportunities?category=fellowships",
  "Exchange Programs": "/opportunities?category=exchange-programs",
  "Research Opportunities": "/opportunities?category=research-grants",
  Competitions: "/opportunities?category=competitions",
  Conferences: "/opportunities?category=conferences",
  "Online Learning": "/learning?type=course",
};

/** Learning category destinations on the homepage Free Learning section. */
export const learningCategoryDestinations: Record<
  | "E-books"
  | "Learning Guides"
  | "Online Courses"
  | "Study Materials"
  | "Career Resources"
  | "External Learning Platforms",
  string
> = {
  "E-books": "/learning?type=ebook",
  "Learning Guides": "/learning?type=guide",
  "Online Courses": "/learning?type=course",
  "Study Materials": "/learning?type=study-material",
  "Career Resources": "/learning?type=career",
  "External Learning Platforms": "/learning?type=platform",
};

/**
 * Frontend URL names for the deadline range.
 * They map to the approved deadline range filter, expressed as YYYY-MM-DD.
 * These names do not amend the API contract.
 */
export const deadlineRangeQueryParameters = {
  from: "deadlineFrom",
  to: "deadlineTo",
} as const;

/** Public discovery label for the opportunity category stored as Research Grants. */
export const researchOpportunityLabel = "Research Opportunities";

export function opportunityCategoryDisplayLabel(category: string): string {
  return category === "Research Grants" ? researchOpportunityLabel : category;
}
