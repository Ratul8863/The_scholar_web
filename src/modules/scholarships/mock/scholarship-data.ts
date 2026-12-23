import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  DegreeType,
  IeltsRequirement,
  PublicDeadline,
  ScholarshipRecord,
  Visibility,
} from "@/shared/domain/public-content";
import type { FundingType } from "@/shared/domain/taxonomy";
import { countryByIso2, organizations, subjects } from "@/modules/taxonomy/mock/taxonomy-data";

/**
 * Synthetic scholarships for private frontend previews.
 * Names are fictional. Deadlines are development dates, not official deadlines.
 */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  country: string;
  organization: string;
  levels: AcademicLevel[];
  degrees: DegreeType[];
  subjects: string[];
  funding: FundingType;
  ielts: IeltsRequirement;
  deadline: PublicDeadline;
  nationalities?: string[];
  featured?: boolean;
  priority?: number;
  image?: PreviewImageKey | undefined;
  visibility?: Visibility;
  deleted?: boolean;
  oldSlugs?: string[];
  coverage?: string;
  verified?: boolean;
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
    slug: "sample-international-scholarship",
    title: "Sample International Scholarship",
    summary:
      "A synthetic scholarship example for undergraduate study, used to review the interface.",
    country: "GB",
    organization: "sample-university",
    levels: ["Undergraduate"],
    degrees: ["Bachelor's"],
    subjects: ["engineering", "computer-science"],
    funding: "Fully Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-03-15T00:00:00Z"),
    nationalities: ["BD", "IN"],
    featured: true,
    priority: 1,
    image: "historicQuadrangle",
    coverage: "Tuition and a monthly allowance in this development example.",
    verified: true,
  },
  {
    slug: "northbridge-graduate-award",
    title: "Northbridge Graduate Award",
    summary: "A synthetic award example for master's study in business and social sciences.",
    country: "CA",
    organization: "northbridge-institute",
    levels: ["Master's"],
    degrees: ["Master's"],
    subjects: ["business", "social-sciences"],
    funding: "Partially Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-04-30T00:00:00Z"),
    featured: true,
    priority: 2,
    image: "redBrickBuilding",
    verified: true,
  },
  {
    slug: "lakeside-doctoral-fellowship-scholarship",
    title: "Lakeside Doctoral Scholarship",
    summary: "A synthetic doctoral scholarship example for research in environmental science.",
    country: "DE",
    organization: "lakeside-university",
    levels: ["PhD"],
    degrees: ["PhD"],
    subjects: ["environmental-science"],
    funding: "Professor Funded",
    ielts: "NOT_REQUIRED",
    deadline: fixed("2027-02-28T00:00:00Z"),
    featured: true,
    priority: 3,
    image: "buildingByWater",
  },
  {
    slug: "meridian-tuition-support-scholarship",
    title: "Meridian Tuition Support Scholarship",
    summary: "A synthetic tuition support example for undergraduate applicants.",
    country: "AU",
    organization: "meridian-college",
    levels: ["Undergraduate"],
    degrees: ["Bachelor's"],
    subjects: ["education", "arts-and-humanities"],
    funding: "Tuition Waiver",
    ielts: "UNKNOWN",
    deadline: fixed("2027-05-20T00:00:00Z"),
    featured: true,
    priority: 4,
    image: "modernColonnade",
  },
  {
    slug: "harbour-masters-scholarship",
    title: "Harbour Master's Scholarship",
    summary: "A synthetic master's scholarship example with rolling applications.",
    country: "NL",
    organization: "harbour-institute",
    levels: ["Master's"],
    degrees: ["Master's"],
    subjects: ["computer-science"],
    funding: "Self-Funded / Financial Aid",
    ielts: "REQUIRED",
    deadline: rolling,
    featured: true,
    priority: 5,
    image: "library-reading-table" as PreviewImageKey,
  },
  {
    slug: "example-foundation-study-grant",
    title: "Example Foundation Study Grant",
    summary: "A synthetic study grant example with funding details that are not yet known.",
    country: "BD",
    organization: "example-foundation",
    levels: ["Undergraduate", "Master's"],
    degrees: ["Bachelor's", "Master's"],
    subjects: ["public-health"],
    funding: "Unknown",
    ielts: "UNKNOWN",
    deadline: unknownDeadline,
    featured: true,
    priority: 6,
  },
  {
    slug: "sample-postdoctoral-scholarship",
    title: "Sample Postdoctoral Scholarship",
    summary: "A synthetic postdoctoral scholarship example.",
    country: "SE",
    organization: "sample-research-council",
    levels: ["Postdoctoral"],
    degrees: ["PhD"],
    subjects: ["environmental-science", "engineering"],
    funding: "Fully Funded",
    ielts: "NOT_REQUIRED",
    deadline: fixed("2027-06-10T00:00:00Z"),
    image: "libraryShelves",
  },
  {
    slug: "sample-scholarship-with-a-deliberately-long-title-for-checking-how-cards-wrap-on-narrow-screens",
    title:
      "Sample Scholarship with a Deliberately Long Title for Checking How Cards Wrap on Narrow Screens",
    summary: "A synthetic record used to check long titles in cards and detail pages.",
    country: "JP",
    organization: "fictional-exchange-network",
    levels: ["Other"],
    degrees: ["Master's"],
    subjects: ["arts-and-humanities"],
    funding: "Partially Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-01-31T00:00:00Z"),
    image: "studentWriting",
  },
  {
    slug: "sample-upcoming-scholarship",
    title: "Sample Upcoming Scholarship",
    summary: "A synthetic scholarship whose application period has not opened.",
    country: "KR",
    organization: "sample-university",
    levels: ["Master's"],
    degrees: ["Master's"],
    subjects: ["engineering"],
    funding: "Fully Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-12-01T00:00:00Z", "2027-09-01T00:00:00Z"),
  },
  {
    slug: "sample-closed-scholarship",
    title: "Sample Closed Scholarship",
    summary: "A synthetic scholarship whose development deadline has passed.",
    country: "FR",
    organization: "northbridge-institute",
    levels: ["PhD"],
    degrees: ["PhD"],
    subjects: ["social-sciences"],
    funding: "Tuition Waiver",
    ielts: "NOT_REQUIRED",
    deadline: fixed("2025-11-30T00:00:00Z"),
  },
  {
    slug: "sample-closing-soon-scholarship",
    title: "Sample Closing Soon Scholarship",
    summary: "A synthetic scholarship used to show a closing-soon deadline.",
    country: "MY",
    organization: "meridian-college",
    levels: ["Undergraduate"],
    degrees: ["Bachelor's"],
    subjects: ["business"],
    funding: "Partially Funded",
    ielts: "REQUIRED",
    deadline: fixed("2026-12-30T00:00:00Z"),
    oldSlugs: ["sample-closing-scholarship-old"],
  },
  {
    slug: "sample-draft-scholarship",
    title: "Sample Draft Scholarship",
    summary: "A synthetic draft that must not appear in public results.",
    country: "US",
    organization: "sample-university",
    levels: ["Master's"],
    degrees: ["Master's"],
    subjects: ["business"],
    funding: "Fully Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-08-01T00:00:00Z"),
    visibility: "DRAFT_ONLY",
  },
  {
    slug: "sample-archived-scholarship",
    title: "Sample Archived Scholarship",
    summary: "A synthetic archived record that must not appear in public results.",
    country: "NZ",
    organization: "lakeside-university",
    levels: ["PhD"],
    degrees: ["PhD"],
    subjects: ["education"],
    funding: "Fully Funded",
    ielts: "UNKNOWN",
    deadline: fixed("2027-08-01T00:00:00Z"),
    visibility: "ARCHIVED",
  },
];

const extraTitles = [
  "Sample Global Studies Scholarship",
  "Sample Engineering Excellence Scholarship",
  "Northbridge Access Scholarship",
  "Meridian Research Preparation Scholarship",
  "Lakeside Language Scholarship",
  "Harbour Public Health Scholarship",
  "Example Community Leadership Scholarship",
  "Sample Science Scholarship",
  "Sample Humanities Scholarship",
  "Sample Education Scholarship",
  "Northbridge Doctoral Support Scholarship",
  "Meridian International Student Scholarship",
  "Lakeside Sustainability Scholarship",
  "Harbour Technology Scholarship",
  "Example Women in Research Scholarship",
  "Sample Creative Arts Scholarship",
  "Sample Development Studies Scholarship",
  "Sample Data Science Scholarship",
  "Sample Business Leadership Scholarship",
];

const countryCycle = ["GB", "CA", "AU", "DE", "NL", "SE", "JP", "KR", "MY", "FR", "US", "NZ", "IN"];
const levelCycle: { levels: AcademicLevel[]; degrees: DegreeType[] }[] = [
  { levels: ["Undergraduate"], degrees: ["Bachelor's"] },
  { levels: ["Master's"], degrees: ["Master's"] },
  { levels: ["PhD"], degrees: ["PhD"] },
  { levels: ["Postdoctoral"], degrees: ["PhD"] },
  { levels: ["Other"], degrees: ["Bachelor's"] },
];
const fundingCycle: FundingType[] = [
  "Fully Funded",
  "Partially Funded",
  "Tuition Waiver",
  "Professor Funded",
  "Self-Funded / Financial Aid",
  "Unknown",
];
const ieltsCycle: IeltsRequirement[] = ["REQUIRED", "NOT_REQUIRED", "UNKNOWN"];
const imageCycle: (PreviewImageKey | undefined)[] = [
  "historicQuadrangle",
  "redBrickBuilding",
  "buildingByWater",
  "modernColonnade",
  "libraryReadingTable",
  undefined,
];

extraTitles.forEach((title, index) => {
  const level = levelCycle[index % levelCycle.length]!;
  const month = String((index % 9) + 3).padStart(2, "0");
  seeds.push({
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title,
    summary: `A synthetic scholarship example for ${level.levels[0]} study.`,
    country: countryCycle[index % countryCycle.length]!,
    organization: organizations[index % organizations.length]!.slug,
    levels: level.levels,
    degrees: level.degrees,
    subjects: [subjects[index % subjects.length]!.slug],
    funding: fundingCycle[index % fundingCycle.length]!,
    ielts: ieltsCycle[index % ieltsCycle.length]!,
    deadline:
      index % 7 === 3
        ? rolling
        : index % 11 === 5
          ? unknownDeadline
          : fixed(`2027-${month}-15T00:00:00Z`),
    nationalities: index % 4 === 0 ? ["BD"] : [],
    image: imageCycle[index % imageCycle.length],
    publishedAt: `2026-${String((index % 11) + 1).padStart(2, "0")}-01T00:00:00Z`,
  });
});

function organizationRef(slug: string) {
  const organization = organizations.find((item) => item.slug === slug) ?? organizations[0];
  return { slug: organization.slug, name: organization.name };
}

function subjectRefs(slugs: string[]) {
  return slugs.map((slug) => {
    const subject = subjects.find((item) => item.slug === slug) ?? subjects[0];
    return { slug: subject.slug, name: subject.name };
  });
}

export const scholarshipRecords: ScholarshipRecord[] = seeds.map((seed, index) => {
  const country = countryByIso2(seed.country) ?? countryByIso2("BD")!;
  const imageKey =
    seed.image === ("library-reading-table" as PreviewImageKey)
      ? "libraryReadingTable"
      : seed.image;
  return {
    id: `sch-${String(index + 1).padStart(3, "0")}`,
    slug: seed.slug,
    title: seed.title,
    summary: seed.summary,
    visibility: seed.visibility ?? "PUBLISHED",
    deleted: seed.deleted ?? false,
    featured: seed.featured ?? false,
    sortPriority: seed.priority ?? 100 + index,
    publishedAt: seed.publishedAt ?? "2026-10-01T00:00:00Z",
    ...(imageKey ? { image: previewImages[imageKey] } : {}),
    synthetic: true,
    ...(seed.oldSlugs ? { oldSlugs: seed.oldSlugs } : {}),
    country: { iso2: country.iso2, name: country.name },
    organization: organizationRef(seed.organization),
    academicLevels: seed.levels,
    degreeTypes: seed.degrees,
    subjects: subjectRefs(seed.subjects),
    fundingType: seed.funding,
    ...(seed.coverage ? { coverage: seed.coverage } : {}),
    nationalities: seed.nationalities ?? [],
    ielts: { requirement: seed.ielts },
    eligibility: "Synthetic eligibility text for development review.",
    deadline: seed.deadline,
    officialUrl: "https://example.com/synthetic-scholarship",
    sourceUrl: "https://example.com/synthetic-source",
    verification: seed.verified
      ? { status: "VERIFIED", verifiedAt: "2026-11-01T00:00:00Z" }
      : { status: "UNVERIFIED" },
  };
});
