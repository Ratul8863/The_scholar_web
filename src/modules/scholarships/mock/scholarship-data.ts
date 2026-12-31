import "server-only";
import { listingImage } from "@/shared/content/listing-images";
import type { PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  DegreeType,
  IeltsRequirement,
  PublicDeadline,
  ScholarshipRecord,
  Visibility,
} from "@/shared/domain/public-content";
import type { FundingType } from "@/shared/domain/taxonomy";
import { ownerScholarshipRecords } from "@/modules/catalog/content/owner-listings";
import { scholarshipCoverage, scholarshipDetail } from "@/modules/catalog/mock/detail-content";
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
    title: "Ashcombe International Scholarship",
    summary:
      "Full support for undergraduates from South Asia who want to study engineering or computer science in the United Kingdom.",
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
    coverage: "Full tuition, a monthly living allowance and one return flight.",
  },
  {
    slug: "northbridge-graduate-award",
    title: "Northbridge Graduate Award",
    summary:
      "A partial award for master's students in business and the social sciences, with a paid teaching assistant role.",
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
    image: "campusRedModern",
  },
  {
    slug: "lakeside-doctoral-fellowship-scholarship",
    title: "Lakeside Doctoral Scholarship in Freshwater Ecology",
    summary:
      "Join a supervised research group studying lakes, rivers and wetlands, funded through the professor's project.",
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
    image: "campusYellowBuilding",
  },
  {
    slug: "meridian-tuition-support-scholarship",
    title: "Meridian Tuition Support Scholarship",
    summary:
      "A tuition waiver for future teachers and humanities students beginning a bachelor's degree in Australia.",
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
    image: "campusCourtyardLawn",
  },
  {
    slug: "harbour-masters-scholarship",
    title: "Harbour Master's Scholarship in Computing",
    summary:
      "Financial aid for computing master's students, reviewed throughout the year as places become available.",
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
    image: "campusBrickTower",
  },
  {
    slug: "example-foundation-study-grant",
    title: "Shapla Bridge Public Health Study Grant",
    summary:
      "A study grant for students in Bangladesh who plan to work in community health. Funding details are not yet confirmed.",
    country: "BD",
    organization: "example-foundation",
    levels: ["Undergraduate", "Master's"],
    degrees: ["Bachelor's", "Master's"],
    subjects: ["public-health"],
    funding: "Unknown",
    ielts: "UNKNOWN",
    deadline: unknownDeadline,
    featured: false,
    priority: 6,
    image: "studentBackpackSmile",
  },
  {
    slug: "sample-postdoctoral-scholarship",
    title: "Norrholm Postdoctoral Scholarship",
    summary:
      "Two years of independent research in climate engineering, hosted by a partner laboratory in Sweden.",
    country: "SE",
    organization: "sample-research-council",
    levels: ["Postdoctoral"],
    degrees: ["PhD"],
    subjects: ["environmental-science", "engineering"],
    funding: "Fully Funded",
    ielts: "NOT_REQUIRED",
    deadline: fixed("2027-06-10T00:00:00Z"),
    image: "campusGlassModern",
    featured: true,
    priority: 6,
  },
  {
    slug: "sample-scholarship-with-a-deliberately-long-title-for-checking-how-cards-wrap-on-narrow-screens",
    title:
      "Kitahama Scholarship for International Students of Literature, Translation and Cultural Heritage",
    summary:
      "A year of supported study in Japan for graduates who translate, teach or preserve literary heritage.",
    country: "JP",
    organization: "fictional-exchange-network",
    levels: ["Other"],
    degrees: ["Master's"],
    subjects: ["arts-and-humanities"],
    funding: "Partially Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-01-31T00:00:00Z"),
    image: "libraryDarkHall",
  },
  {
    slug: "sample-upcoming-scholarship",
    title: "Ashcombe Scholarship for Robotics Engineers",
    summary:
      "A funded master's place in robotics with study in South Korea. Applications open in September 2027.",
    country: "KR",
    organization: "sample-university",
    levels: ["Master's"],
    degrees: ["Master's"],
    subjects: ["engineering"],
    funding: "Fully Funded",
    ielts: "REQUIRED",
    deadline: fixed("2027-12-01T00:00:00Z", "2027-09-01T00:00:00Z"),
    image: "engineeringTeam",
  },
  {
    slug: "sample-closed-scholarship",
    title: "Northbridge Scholarship in Social Policy",
    summary:
      "A tuition waiver for doctoral researchers in social policy, based in France. This round has closed.",
    country: "FR",
    organization: "northbridge-institute",
    levels: ["PhD"],
    degrees: ["PhD"],
    subjects: ["social-sciences"],
    funding: "Tuition Waiver",
    ielts: "NOT_REQUIRED",
    deadline: fixed("2025-11-30T00:00:00Z"),
    image: "campusStoneFacade",
  },
  {
    slug: "sample-closing-soon-scholarship",
    title: "Meridian Business Foundation Scholarship",
    summary:
      "Partial funding for first-year business students joining the college's partner campus in Malaysia.",
    country: "MY",
    organization: "meridian-college",
    levels: ["Undergraduate"],
    degrees: ["Bachelor's"],
    subjects: ["business"],
    funding: "Partially Funded",
    ielts: "REQUIRED",
    deadline: fixed("2026-12-30T00:00:00Z"),
    oldSlugs: ["sample-closing-scholarship-old"],
    image: "studentHoodie",
  },
  {
    slug: "sample-draft-scholarship",
    title: "Draft Scholarship Record",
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
    title: "Archived Scholarship Record",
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

const extras: { title: string; summary: string; image: PreviewImageKey }[] = [
  {
    title: "Global Studies Scholarship",
    summary:
      "Study politics, history and languages together with a cohort drawn from several continents.",
    image: "campusDusk",
  },
  {
    title: "Engineering Excellence Scholarship",
    summary: "For graduate engineers who want to work on transport, water or energy systems.",
    image: "engineeringTeamPortrait",
  },
  {
    title: "Northbridge Access Scholarship",
    summary: "Tuition support for researchers returning to study after time away from university.",
    image: "libraryReadingRoom",
  },
  {
    title: "Meridian Research Preparation Scholarship",
    summary:
      "Bridging support for early researchers who are preparing their first independent project.",
    image: "deskBlueNotebook",
  },
  {
    title: "Lakeside Language Scholarship",
    summary: "Intensive language study in the Netherlands before entry to a degree program.",
    image: "discussionCircle",
  },
  {
    title: "Harbour Public Health Scholarship",
    summary: "Undergraduate study in public health with fieldwork in rural communities.",
    image: "laboratorySamples",
  },
  {
    title: "Community Leadership Scholarship",
    summary:
      "Master's study for people who already lead volunteer, youth or neighbourhood projects.",
    image: "friendsReadingMap",
  },
  {
    title: "Science Discovery Scholarship",
    summary: "Doctoral training across laboratories in the natural sciences.",
    image: "researcherMicroscope",
  },
  {
    title: "Humanities Research Scholarship",
    summary: "Archive access and writing time for researchers in the arts and humanities.",
    image: "libraryShelves",
  },
  {
    title: "Future Educators Scholarship",
    summary: "Practical teacher preparation with a placement in a partner school.",
    image: "raisedHand",
  },
  {
    title: "Northbridge Doctoral Support Scholarship",
    summary: "Completion support for doctoral students in their final year of writing.",
    image: "studentWriting",
  },
  {
    title: "Meridian International Student Scholarship",
    summary: "First-year support for international students moving to New Zealand.",
    image: "airportFriends",
  },
  {
    title: "Lakeside Sustainability Scholarship",
    summary: "Research into sustainable materials, food systems and city planning.",
    image: "campusBrickGarden",
  },
  {
    title: "Harbour Technology Scholarship",
    summary: "Computing study with a mentor from the institute's technology laboratory.",
    image: "studentStepsLaptop",
  },
  {
    title: "Women in Research Scholarship",
    summary: "Preparation and mentoring for women who plan to begin a research career.",
    image: "scholarWithNotebook",
  },
  {
    title: "Creative Arts Scholarship",
    summary: "Studio space and tuition support for undergraduate artists and designers.",
    image: "pencilDrawing",
  },
  {
    title: "Development Studies Scholarship",
    summary: "Master's study in development, with a dissertation based on field interviews.",
    image: "studentStaircase",
  },
  {
    title: "Data Science Scholarship",
    summary: "Doctoral research in data science applied to health and the environment.",
    image: "learnerHeadphones",
  },
  {
    title: "Business Leadership Scholarship",
    summary: "Supported study for early managers who want to work across borders.",
    image: "professionalsCollaborating",
  },
];

/** Keeps the awarding organization consistent with the title when the title names one. */
function organizationForTitle(title: string, index: number): string {
  const named = organizations.find((item) => title.startsWith(item.name.split(" ")[0]!));
  return named?.slug ?? organizations[index % organizations.length]!.slug;
}

const subjectByTitle: Record<string, string> = {
  "Global Studies Scholarship": "social-sciences",
  "Engineering Excellence Scholarship": "engineering",
  "Lakeside Language Scholarship": "arts-and-humanities",
  "Harbour Public Health Scholarship": "public-health",
  "Community Leadership Scholarship": "social-sciences",
  "Science Discovery Scholarship": "environmental-science",
  "Humanities Research Scholarship": "arts-and-humanities",
  "Future Educators Scholarship": "education",
  "Lakeside Sustainability Scholarship": "environmental-science",
  "Harbour Technology Scholarship": "computer-science",
  "Creative Arts Scholarship": "arts-and-humanities",
  "Development Studies Scholarship": "social-sciences",
  "Data Science Scholarship": "computer-science",
  "Business Leadership Scholarship": "business",
};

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
extras.forEach(({ title, summary, image }, index) => {
  const level = levelCycle[index % levelCycle.length]!;
  const month = String((index % 9) + 3).padStart(2, "0");
  seeds.push({
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title,
    summary,
    country: countryCycle[index % countryCycle.length]!,
    organization: organizationForTitle(title, index),
    levels: level.levels,
    degrees: level.degrees,
    subjects: [subjectByTitle[title] ?? subjects[index % subjects.length]!.slug],
    funding: fundingCycle[index % fundingCycle.length]!,
    ielts: ieltsCycle[index % ieltsCycle.length]!,
    deadline:
      index % 7 === 3
        ? rolling
        : index % 11 === 5
          ? unknownDeadline
          : fixed(`2027-${month}-15T00:00:00Z`),
    nationalities: index % 4 === 0 ? ["BD"] : [],
    image,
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

const syntheticScholarshipRecords: ScholarshipRecord[] = seeds.map((seed, index) => {
  const country = countryByIso2(seed.country) ?? countryByIso2("BD")!;
  const organization = organizationRef(seed.organization);
  const subjectList = subjectRefs(seed.subjects);
  const context = {
    organization: organization.name,
    country: country.name,
    subjects: subjectList.map((subject) => subject.name),
    level: seed.levels[0] ?? "Other",
    funding: seed.funding,
    ielts: seed.ielts,
  };
  const coverage = seed.coverage ?? scholarshipCoverage(seed.funding);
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
    ...(seed.image
      ? {
          image: listingImage({
            kind: "scholarship",
            index,
            text: [seed.title, organization.name, seed.slug, country.name].join(" "),
            preferred: seed.image,
          }),
        }
      : {}),
    synthetic: true,
    ...(seed.oldSlugs ? { oldSlugs: seed.oldSlugs } : {}),
    country: { iso2: country.iso2, name: country.name },
    organization,
    academicLevels: seed.levels,
    degreeTypes: seed.degrees,
    subjects: subjectList,
    fundingType: seed.funding,
    ...(coverage ? { coverage } : {}),
    nationalities: seed.nationalities ?? [],
    ielts: { requirement: seed.ielts },
    ...scholarshipDetail(context),
    deadline: seed.deadline,
    officialUrl: "https://example.com/synthetic-scholarship",
    sourceUrl: "https://example.com/synthetic-source",
    verification: { status: "UNVERIFIED" },
  };
});

/** Owner scholarship notes replace the fictional published scholarships. Hidden fixtures stay for tests. */
export const scholarshipRecords: ScholarshipRecord[] = [
  ...ownerScholarshipRecords,
  ...syntheticScholarshipRecords.filter((record) => record.visibility !== "PUBLISHED"),
];
