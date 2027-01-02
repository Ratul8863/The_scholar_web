import "server-only";
import listings from "@/modules/catalog/content/owner-listings.json";
import calendar from "@/modules/catalog/content/owner-calendar-2027.json";
import ownerOpportunities from "@/modules/catalog/content/owner-opportunities.json";
import researchedOpportunities from "@/modules/catalog/content/researched-opportunities.json";
import { countries, subjects } from "@/modules/taxonomy/mock/taxonomy-data";
import {
  academicLevelSlugs,
  applicationStatusQuerySlugs,
  articleCategoryQuerySlugs,
  degreeTypeSlugs,
  eventCategoryQuerySlugs,
  fundingTypeSlugs,
  learningAccessQuerySlugs,
  learningTypeQuerySlugs,
  opportunityCategoryDisplayLabel,
  opportunityCategoryQuerySlugs,
} from "@/shared/domain/query-slugs";
import { articleSection } from "@/shared/domain/taxonomy";
import type { FilterDefinition } from "@/shared/ui/listing";

function fromMap(
  map: Record<string, string>,
  transform: (label: string) => string = (label) => label,
) {
  return Object.entries(map).map(([value, label]) => ({ value, label: transform(label) }));
}

const countryOptions = countries.map((country) => ({ value: country.iso2, label: country.name }));
const ownerOrganizations = [
  ...(listings.scholarships as { organizationSlug: string; organization: string }[]).map(
    (item) => ({
      slug: item.organizationSlug,
      name: item.organization,
    }),
  ),
  ...calendar.scholarships.map((item) => ({
    slug: item.organizationSlug,
    name: item.organization,
  })),
  ...listings.internships.map((item) => ({
    slug: item.organizationSlug,
    name: item.organization,
  })),
  ...ownerOpportunities.opportunities.map((item) => ({
    slug: item.organizationSlug,
    name: item.organization,
  })),
  ...researchedOpportunities.opportunities.map((item) => ({
    slug: item.organizationSlug,
    name: item.organization,
  })),
].filter(
  (organization, index, all) => all.findIndex((item) => item.slug === organization.slug) === index,
);
const organizationOptions = ownerOrganizations.map((organization) => ({
  value: organization.slug,
  label: organization.name,
}));
const subjectOptions = subjects.map((subject) => ({ value: subject.slug, label: subject.name }));

export const scholarshipFilters: FilterDefinition[] = [
  { name: "country", label: "Country", options: countryOptions },
  { name: "organization", label: "University or organization", options: organizationOptions },
  { name: "level", label: "Academic level", options: fromMap(academicLevelSlugs) },
  { name: "degree", label: "Degree type", options: fromMap(degreeTypeSlugs) },
  { name: "subject", label: "Subject", options: subjectOptions },
  { name: "funding", label: "Funding type", options: fromMap(fundingTypeSlugs) },
  {
    name: "ielts",
    label: "IELTS requirement",
    options: [
      { value: "REQUIRED", label: "Required" },
      { value: "NOT_REQUIRED", label: "Not required" },
      { value: "UNKNOWN", label: "Unknown" },
    ],
  },
  { name: "deadlineFrom", label: "Deadline from", options: [], type: "date" },
  { name: "deadlineTo", label: "Deadline to", options: [], type: "date" },
  { name: "nationality", label: "Nationality eligibility", options: countryOptions },
  { name: "status", label: "Application status", options: fromMap(applicationStatusQuerySlugs) },
];

export const opportunityFilters: FilterDefinition[] = [
  {
    name: "category",
    label: "Category",
    options: fromMap(opportunityCategoryQuerySlugs, opportunityCategoryDisplayLabel),
  },
  { name: "country", label: "Country", options: countryOptions },
  { name: "organization", label: "Organization", options: organizationOptions },
  { name: "level", label: "Academic level", options: fromMap(academicLevelSlugs) },
  { name: "subject", label: "Subject", options: subjectOptions },
  { name: "funding", label: "Funding type", options: fromMap(fundingTypeSlugs) },
  { name: "status", label: "Application status", options: fromMap(applicationStatusQuerySlugs) },
  { name: "deadlineFrom", label: "Deadline from", options: [], type: "date" },
  { name: "deadlineTo", label: "Deadline to", options: [], type: "date" },
];

export const eventFilters: FilterDefinition[] = [
  { name: "category", label: "Event category", options: fromMap(eventCategoryQuerySlugs) },
];

export const learningFilters: FilterDefinition[] = [
  { name: "type", label: "Resource type", options: fromMap(learningTypeQuerySlugs) },
  {
    name: "category",
    label: "Learning category",
    options: [
      "E-books",
      "Learning Guides",
      "Online Courses",
      "Study Materials",
      "Career Resources",
      "External Learning Platforms",
    ].map((label) => ({
      value: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      label,
    })),
  },
  {
    name: "access",
    label: "Access",
    options: Object.entries(learningAccessQuerySlugs).map(([value, label]) => ({
      value,
      label: label === "Webinar Exclusive" ? "Available for Webinar Participants" : label,
    })),
  },
];

export const articleFilters: FilterDefinition[] = [
  {
    name: "category",
    label: "Category",
    options: fromMap(articleCategoryQuerySlugs).filter(
      (option) => articleSection(option.label) === "resources",
    ),
  },
  {
    name: "tag",
    label: "Tag",
    options: [
      "applications",
      "scholarships",
      "study abroad",
      "learning",
      "writing",
      "বাংলা",
      "students",
      "planning",
      "resources",
    ].map((tag) => ({ value: tag, label: tag })),
  },
];

export const newsFilters: FilterDefinition[] = [
  {
    name: "tag",
    label: "Topic",
    options: ["Site updates", "Listings", "Community"].map((tag) => ({ value: tag, label: tag })),
  },
];

export const opportunityCategoryLinks = fromMap(
  opportunityCategoryQuerySlugs,
  opportunityCategoryDisplayLabel,
);

export function filterLabels(definitions: FilterDefinition[]) {
  return Object.fromEntries(
    definitions.map((definition) => [
      definition.name,
      {
        label: definition.label,
        values: Object.fromEntries(
          definition.options.map((option) => [option.value, option.label]),
        ),
      },
    ]),
  );
}
