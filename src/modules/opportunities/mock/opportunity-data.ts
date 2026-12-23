import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  OpportunityCategory,
  OpportunityRecord,
  PublicDeadline,
  Visibility,
} from "@/shared/domain/public-content";
import { opportunityCategories, type FundingType } from "@/shared/domain/taxonomy";
import { countryByIso2, organizations, subjects } from "@/modules/taxonomy/mock/taxonomy-data";

/** Synthetic opportunities for private frontend previews. Names are fictional. */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  category: OpportunityCategory;
  country?: string;
  locationType: "COUNTRY" | "GLOBAL" | "ONLINE";
  organization: string;
  levels: AcademicLevel[];
  subjects: string[];
  funding: FundingType;
  deadline: PublicDeadline;
  featured?: boolean;
  priority?: number;
  image?: PreviewImageKey | undefined;
  visibility?: Visibility;
  oldSlugs?: string[];
  benefits?: string;
  publishedAt?: string;
};

const fixed = (deadlineAt: string, opensAt?: string): PublicDeadline => ({
  mode: "FIXED",
  deadlineAt,
  ...(opensAt ? { opensAt } : {}),
  datePrecision: "DATE",
  timezone: "UTC",
});
const rolling: PublicDeadline = { mode: "ROLLING", datePrecision: "DATE", timezone: "UTC" };
const unknownDeadline: PublicDeadline = { mode: "UNKNOWN", datePrecision: "DATE", timezone: "UTC" };

const seeds: Seed[] = [
  {
    slug: "sample-international-internship",
    title: "Sample International Internship",
    summary: "A synthetic internship example with a fictional organization.",
    category: "Internships",
    country: "DE",
    locationType: "COUNTRY",
    organization: "lakeside-university",
    levels: ["Undergraduate", "Master's"],
    subjects: ["business"],
    funding: "Partially Funded",
    deadline: fixed("2027-03-01T00:00:00Z"),
    featured: true,
    priority: 1,
    image: "professionalsCollaborating",
    benefits: "Synthetic description of a stipend in this development example.",
  },
  {
    slug: "sample-research-fellowship",
    title: "Sample Research Fellowship",
    summary: "A synthetic fellowship example for early-career researchers.",
    category: "Fellowships",
    country: "SE",
    locationType: "COUNTRY",
    organization: "sample-research-council",
    levels: ["PhD", "Postdoctoral"],
    subjects: ["environmental-science"],
    funding: "Fully Funded",
    deadline: fixed("2027-04-15T00:00:00Z"),
    featured: true,
    priority: 2,
    image: "libraryReadingTable",
  },
  {
    slug: "sample-exchange-program",
    title: "Sample Exchange Program",
    summary: "A synthetic exchange program example for a semester of study abroad.",
    category: "Exchange Programs",
    country: "JP",
    locationType: "COUNTRY",
    organization: "fictional-exchange-network",
    levels: ["Undergraduate"],
    subjects: ["arts-and-humanities", "social-sciences"],
    funding: "Partially Funded",
    deadline: fixed("2027-02-20T00:00:00Z"),
    featured: true,
    priority: 3,
    image: "studentsWithBooks",
  },
  {
    slug: "sample-research-grant",
    title: "Sample Research Grant",
    summary: "A synthetic research grant example for collaborative projects.",
    category: "Research Grants",
    country: "CA",
    locationType: "COUNTRY",
    organization: "northbridge-institute",
    levels: ["Master's", "PhD"],
    subjects: ["public-health"],
    funding: "Fully Funded",
    deadline: fixed("2027-05-05T00:00:00Z"),
    featured: true,
    priority: 4,
    image: "studentsCollaborating",
  },
  {
    slug: "sample-innovation-competition",
    title: "Sample Innovation Competition",
    summary: "A synthetic online competition example open to students worldwide.",
    category: "Competitions",
    locationType: "ONLINE",
    organization: "example-foundation",
    levels: ["Undergraduate", "Master's"],
    subjects: ["computer-science"],
    funding: "Unknown",
    deadline: fixed("2027-03-25T00:00:00Z"),
    featured: true,
    priority: 5,
  },
  {
    slug: "sample-academic-conference-call",
    title: "Sample Academic Conference: Call for Participants",
    summary: "A synthetic conference participation opportunity.",
    category: "Conferences",
    country: "NL",
    locationType: "COUNTRY",
    organization: "harbour-institute",
    levels: ["Master's", "PhD"],
    subjects: ["education"],
    funding: "Unknown",
    deadline: rolling,
    featured: true,
    priority: 6,
    image: "conferenceAudience",
  },
  {
    slug: "sample-training-program",
    title: "Sample Training Program",
    summary: "A synthetic training program example.",
    category: "Training Programs",
    locationType: "GLOBAL",
    organization: "example-foundation",
    levels: ["Other"],
    subjects: ["education"],
    funding: "Tuition Waiver",
    deadline: fixed("2027-06-01T00:00:00Z"),
    image: "lectureHall",
  },
  {
    slug: "sample-leadership-program",
    title: "Sample Leadership Program",
    summary: "A synthetic leadership program example.",
    category: "Leadership Programs",
    country: "GB",
    locationType: "COUNTRY",
    organization: "sample-university",
    levels: ["Undergraduate"],
    subjects: ["social-sciences"],
    funding: "Partially Funded",
    deadline: fixed("2027-01-20T00:00:00Z"),
    oldSlugs: ["sample-leadership-programme"],
  },
  {
    slug: "sample-volunteer-opportunity",
    title: "Sample Volunteer Opportunity",
    summary: "A synthetic volunteer opportunity example.",
    category: "Volunteer Opportunities",
    country: "BD",
    locationType: "COUNTRY",
    organization: "example-foundation",
    levels: ["Other"],
    subjects: ["public-health"],
    funding: "Self-Funded / Financial Aid",
    deadline: unknownDeadline,
  },
  {
    slug: "sample-international-opportunity",
    title: "Sample International Opportunity",
    summary: "A synthetic opportunity example in the other international opportunities category.",
    category: "Other International Opportunities",
    country: "AU",
    locationType: "COUNTRY",
    organization: "meridian-college",
    levels: ["Master's"],
    subjects: ["engineering"],
    funding: "Professor Funded",
    deadline: fixed("2027-07-10T00:00:00Z"),
  },
  {
    slug: "sample-withdrawn-opportunity",
    title: "Sample Withdrawn Opportunity",
    summary: "A synthetic withdrawn record that must not appear in public results.",
    category: "Internships",
    country: "FR",
    locationType: "COUNTRY",
    organization: "sample-university",
    levels: ["Master's"],
    subjects: ["business"],
    funding: "Unknown",
    deadline: fixed("2027-07-10T00:00:00Z"),
    visibility: "WITHDRAWN",
  },
];

const countryCycle = ["GB", "DE", "CA", "AU", "JP", "NL", "SE", "KR", "MY", "FR", "US", "IN"];
const fundingCycle: FundingType[] = [
  "Fully Funded",
  "Partially Funded",
  "Tuition Waiver",
  "Professor Funded",
  "Self-Funded / Financial Aid",
  "Unknown",
];
const levelCycle: AcademicLevel[][] = [
  ["Undergraduate"],
  ["Master's"],
  ["PhD"],
  ["Postdoctoral"],
  ["Undergraduate", "Master's"],
  ["Other"],
];
const imageCycle: (PreviewImageKey | undefined)[] = [
  "studentsCollaborating",
  "professionalsCollaborating",
  "seminarAudience",
  undefined,
  "studentsWithBooks",
];

for (let index = 0; index < 20; index++) {
  const category = opportunityCategories[index % opportunityCategories.length]!;
  const locationType = index % 6 === 4 ? "ONLINE" : index % 6 === 5 ? "GLOBAL" : "COUNTRY";
  const month = String((index % 9) + 2).padStart(2, "0");
  seeds.push({
    slug: `sample-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    title: `Sample ${category.replace(/s$/, "")} ${index + 1}`,
    summary: `A synthetic example in the ${category} category.`,
    category,
    ...(locationType === "COUNTRY" ? { country: countryCycle[index % countryCycle.length]! } : {}),
    locationType,
    organization: organizations[index % organizations.length]!.slug,
    levels: levelCycle[index % levelCycle.length]!,
    subjects: [subjects[index % subjects.length]!.slug],
    funding: fundingCycle[index % fundingCycle.length]!,
    deadline:
      index % 8 === 2
        ? rolling
        : index % 9 === 6
          ? fixed("2025-10-01T00:00:00Z")
          : fixed(`2027-${month}-12T00:00:00Z`),
    image: imageCycle[index % imageCycle.length],
    publishedAt: `2026-${String((index % 11) + 1).padStart(2, "0")}-05T00:00:00Z`,
  });
}

export const opportunityRecords: OpportunityRecord[] = seeds.map((seed, index) => {
  const organization =
    organizations.find((item) => item.slug === seed.organization) ?? organizations[0];
  const country = seed.country ? countryByIso2(seed.country) : undefined;
  return {
    id: `opp-${String(index + 1).padStart(3, "0")}`,
    slug: seed.slug,
    title: seed.title,
    summary: seed.summary,
    visibility: seed.visibility ?? "PUBLISHED",
    deleted: false,
    featured: seed.featured ?? false,
    sortPriority: seed.priority ?? 100 + index,
    publishedAt: seed.publishedAt ?? "2026-10-01T00:00:00Z",
    ...(seed.image ? { image: previewImages[seed.image] } : {}),
    synthetic: true,
    ...(seed.oldSlugs ? { oldSlugs: seed.oldSlugs } : {}),
    category: seed.category,
    ...(country ? { country: { iso2: country.iso2, name: country.name } } : {}),
    locationType: seed.locationType,
    ...(seed.locationType === "ONLINE"
      ? { location: "Online" }
      : seed.locationType === "GLOBAL"
        ? { location: "Global" }
        : {}),
    organization: { slug: organization.slug, name: organization.name },
    levels: seed.levels,
    subjects: seed.subjects.map((slug) => {
      const subject = subjects.find((item) => item.slug === slug) ?? subjects[0];
      return { slug: subject.slug, name: subject.name };
    }),
    fundingType: seed.funding,
    ...(seed.benefits ? { benefits: seed.benefits } : {}),
    eligibility: "Synthetic eligibility text for development review.",
    deadline: seed.deadline,
    officialUrl: "https://example.com/synthetic-opportunity",
    sourceUrl: "https://example.com/synthetic-source",
    verification: { status: "UNVERIFIED" },
  };
});
