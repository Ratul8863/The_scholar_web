/**
 * Public taxonomy labels approved for D04 on 21 December 2026.
 * Categories remain configurable through the CMS in later phases.
 * These constants describe labels for presentation and fixtures.
 * They do not create database records or schema changes.
 */

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Learn", href: "/learning" },
  { label: "About", href: "/about" },
] as const;

export const discoveryCategories = [
  "Scholarships",
  "Internships",
  "Fellowships",
  "Exchange Programs",
  "Research Opportunities",
  "Competitions",
  "Conferences",
  "Online Learning",
] as const;

export const opportunityCategories = [
  "Internships",
  "Fellowships",
  "Exchange Programs",
  "Research Grants",
  "Competitions",
  "Conferences",
  "Training Programs",
  "Leadership Programs",
  "Volunteer Opportunities",
  "Other International Opportunities",
] as const;

export const eventCategories = [
  "Webinars",
  "Seminars",
  "Workshops",
  "Career Events",
  "Online Sessions",
  "Conferences",
  "Training Programs",
  "Other Educational Events",
] as const;

/** Undergraduate is an academic level. Bachelor's is a degree type. */
export const academicLevels = [
  "Undergraduate",
  "Master's",
  "PhD",
  "Postdoctoral",
  "Other",
] as const;

export const degreeTypes = ["Bachelor's", "Master's", "PhD"] as const;

export const fundingTypes = [
  "Fully Funded",
  "Partially Funded",
  "Tuition Waiver",
  "Professor Funded",
  "Self-Funded / Financial Aid",
  "Unknown",
] as const;

export type FundingType = (typeof fundingTypes)[number];

/** Initial learning categories follow the learning resource types in the brief and database design. */
export const learningCategories = [
  "E-books",
  "Learning Guides",
  "Online Courses",
  "Study Materials",
  "Career Resources",
  "External Learning Platforms",
] as const;

export const learningTypes = [
  "E-book",
  "Guide",
  "Course",
  "Study Material",
  "Career",
  "Platform",
  "Other",
] as const;

export const learningAccessTypes = ["Public", "Webinar Exclusive", "External Resource"] as const;

/**
 * Initial article categories follow the resource content named in brief section 12.
 * News was added in Phase 02E. News articles use the same article record and
 * are published under /news instead of /resources.
 */
export const articleCategories = [
  "Articles",
  "Guides",
  "Announcements",
  "Educational Resources",
  "News",
] as const;

export const newsCategory = "News" satisfies (typeof articleCategories)[number];

export type ArticleSection = "news" | "resources";

/** Each article has one canonical detail URL, chosen by its category. */
export function articleSection(category: string): ArticleSection {
  return category === newsCategory ? "news" : "resources";
}

export function articlePath(slug: string, category: string): string {
  return `/${articleSection(category)}/${slug}`;
}

export function fundingLabel(value: FundingType | undefined): FundingType {
  return value ?? "Unknown";
}
