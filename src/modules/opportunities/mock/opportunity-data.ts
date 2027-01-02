import "server-only";
import { listingImage } from "@/shared/content/listing-images";
import type { PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  OpportunityCategory,
  OpportunityRecord,
  PublicDeadline,
  Visibility,
} from "@/shared/domain/public-content";
import { opportunityCategories, type FundingType } from "@/shared/domain/taxonomy";
import {
  ownerInternshipRecords,
  ownerOpportunityRecords,
} from "@/modules/catalog/content/owner-listings";
import { researchedOpportunityRecords } from "@/modules/catalog/content/researched-listings";
import { opportunityDetail } from "@/modules/catalog/mock/detail-content";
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
    title: "Product and Operations Internship in Leipzig",
    summary:
      "Spend twelve weeks with a small team that improves how a university runs its public events.",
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
    image: "officeTeam",
    benefits: "A monthly stipend, a travel pass and a dedicated mentor.",
  },
  {
    slug: "sample-research-fellowship",
    title: "Norrholm Climate Research Fellowship",
    summary:
      "Protected research time for early-career scientists studying how northern ecosystems respond to warming.",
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
    image: "laboratorySamples",
  },
  {
    slug: "sample-exchange-program",
    title: "Kitahama Semester Exchange",
    summary:
      "One semester in Japan with language classes, a host family weekend and a full course load.",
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
    image: "studentStaircase",
  },
  {
    slug: "sample-research-grant",
    title: "Northbridge Public Health Research Grant",
    summary:
      "Funding for student teams who want to test a practical idea with a local health service.",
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
    title: "Open Classroom Innovation Challenge",
    summary:
      "Design a tool that helps students learn with limited internet access. Teams take part online.",
    category: "Competitions",
    locationType: "ONLINE",
    organization: "example-foundation",
    levels: ["Undergraduate", "Master's"],
    subjects: ["computer-science"],
    funding: "Unknown",
    deadline: fixed("2027-03-25T00:00:00Z"),
    featured: true,
    priority: 5,
    image: "classroomLaptopStudy",
  },
  {
    slug: "sample-academic-conference-call",
    title: "Call for Speakers: Learning Across Borders",
    summary:
      "Share a short paper or a classroom story at a two-day conference on international education.",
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
    title: "Foundations of Community Teaching",
    summary:
      "A six-week training program for volunteers who teach reading, numeracy or digital skills.",
    category: "Training Programs",
    locationType: "GLOBAL",
    organization: "example-foundation",
    levels: ["Other"],
    subjects: ["education"],
    funding: "Tuition Waiver",
    deadline: fixed("2027-06-01T00:00:00Z"),
    image: "lecturerWhiteboard",
  },
  {
    slug: "sample-leadership-program",
    title: "Ashcombe Young Leaders Program",
    summary:
      "A residential week of workshops, coaching and a group project for undergraduate leaders.",
    category: "Leadership Programs",
    country: "GB",
    locationType: "COUNTRY",
    organization: "sample-university",
    levels: ["Undergraduate"],
    subjects: ["social-sciences"],
    funding: "Partially Funded",
    deadline: fixed("2027-01-20T00:00:00Z"),
    oldSlugs: ["sample-leadership-programme"],
    image: "heroFriendsSquare",
  },
  {
    slug: "sample-volunteer-opportunity",
    title: "Community Health Volunteer in Sylhet",
    summary: "Support health education sessions in village schools alongside trained local staff.",
    category: "Volunteer Opportunities",
    country: "BD",
    locationType: "COUNTRY",
    organization: "example-foundation",
    levels: ["Other"],
    subjects: ["public-health"],
    funding: "Self-Funded / Financial Aid",
    deadline: unknownDeadline,
    image: "volunteerSchoolboys",
  },
  {
    slug: "sample-international-opportunity",
    title: "Visiting Engineering Studio in Melbourne",
    summary:
      "Join a professor-led studio that designs low-cost water infrastructure over one term.",
    category: "Other International Opportunities",
    country: "AU",
    locationType: "COUNTRY",
    organization: "meridian-college",
    levels: ["Master's"],
    subjects: ["engineering"],
    funding: "Professor Funded",
    deadline: fixed("2027-07-10T00:00:00Z"),
    image: "designWorkshop",
  },
  {
    slug: "sample-withdrawn-opportunity",
    title: "Withdrawn Opportunity Record",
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

/** Two further records for each approved category, in taxonomy order. */
const extras: Record<
  OpportunityCategory,
  { title: string; summary: string; image: PreviewImageKey }[]
> = {
  Internships: [
    {
      title: "Museum Education Internship",
      summary: "Help plan school visits and write gallery guides for young readers.",
      image: "libraryDome",
    },
    {
      title: "Data Journalism Internship",
      summary: "Work with editors to turn public data into clear, accurate stories.",
      image: "internWithLaptop",
    },
  ],
  Fellowships: [
    {
      title: "Writers in Residence Fellowship",
      summary: "Three months of quiet writing time and two public readings.",
      image: "handsWriting",
    },
    {
      title: "Teaching Practice Fellowship",
      summary: "A year of classroom practice with weekly feedback from senior teachers.",
      image: "discussionCircle",
    },
  ],
  "Exchange Programs": [
    {
      title: "Summer Exchange in Urban Design",
      summary: "Four weeks of drawing, walking and measuring with students from partner cities.",
      image: "heroTravellersMap",
    },
    {
      title: "Nordic Autumn Exchange",
      summary: "A short autumn term focused on forests, design and shared living.",
      image: "airportWindow",
    },
  ],
  Conferences: [
    {
      title: "Student Research Conference: Poster Call",
      summary: "Present early findings and receive written comments from reviewers.",
      image: "conferenceAudience",
    },
    {
      title: "Forum on Multilingual Classrooms",
      summary: "An open forum for student teachers and language researchers.",
      image: "seminarListening",
    },
  ],
  Competitions: [
    {
      title: "Young Economists Essay Prize",
      summary: "Write 1,500 words on a problem in your own city.",
      image: "deskYellowNotebook",
    },
    {
      title: "Sustainable Materials Design Contest",
      summary: "Build and test a small object made from local waste.",
      image: "pencilDrawing",
    },
  ],
  "Research Grants": [
    {
      title: "Fieldwork Grant for Graduate Researchers",
      summary: "Support for travel, translation and interviews during fieldwork.",
      image: "friendsReadingMap",
    },
    {
      title: "Small Grants for Open Science",
      summary: "Seed funding for shared datasets, tools and methods.",
      image: "researcherMicroscope",
    },
  ],
  "Training Programs": [
    {
      title: "Laboratory Skills Training",
      summary: "Practical training in safe, repeatable laboratory work.",
      image: "chemistryBench",
    },
    {
      title: "Academic English Training Course",
      summary: "Eight weeks of writing and speaking practice before a degree begins.",
      image: "learnerHeadphones",
    },
  ],
  "Leadership Programs": [
    {
      title: "Student Government Exchange Week",
      summary: "Meet student representatives and compare how they solve campus problems.",
      image: "studentsCollaborating",
    },
    {
      title: "Women in Engineering Leadership Lab",
      summary: "Mentoring and project leadership for final-year engineers.",
      image: "engineeringTeamPortrait",
    },
  ],
  "Volunteer Opportunities": [
    {
      title: "Library Reading Partner",
      summary: "Read with children for two afternoons each week.",
      image: "libraryStudyTogether",
    },
    {
      title: "River Cleanup Coordinator",
      summary: "Organize volunteers and record what is collected along the river.",
      image: "riverCleanup",
    },
  ],
  "Other International Opportunities": [
    {
      title: "International Student Film Residency",
      summary: "Make a five-minute film with a mentor and a small crew.",
      image: "heroCityCrossing",
    },
    {
      title: "Heritage Conservation Camp",
      summary: "Two weeks of careful repair work on a historic courtyard.",
      image: "heritageRestoration",
    },
  ],
};

const extraDetails: Record<
  string,
  { subject: string; organization?: string; country?: string; funding?: FundingType }
> = {
  "Museum Education Internship": { subject: "education" },
  "Writers in Residence Fellowship": { subject: "arts-and-humanities" },
  "Summer Exchange in Urban Design": { subject: "engineering" },
  "Fieldwork Grant for Graduate Researchers": { subject: "social-sciences" },
  "Young Economists Essay Prize": { subject: "business" },
  "Student Research Conference: Poster Call": { subject: "social-sciences" },
  "Laboratory Skills Training": { subject: "public-health" },
  "Student Government Exchange Week": { subject: "social-sciences" },
  "Library Reading Partner": { subject: "education" },
  "International Student Film Residency": {
    subject: "arts-and-humanities",
    funding: "Partially Funded",
  },
  "Data Journalism Internship": { subject: "computer-science" },
  "Teaching Practice Fellowship": { subject: "education" },
  "Nordic Autumn Exchange": {
    subject: "arts-and-humanities",
    organization: "sample-research-council",
    country: "SE",
  },
  "Small Grants for Open Science": { subject: "environmental-science" },
  "Sustainable Materials Design Contest": { subject: "engineering" },
  "Forum on Multilingual Classrooms": { subject: "education" },
  "Academic English Training Course": { subject: "education" },
  "Women in Engineering Leadership Lab": { subject: "engineering" },
  "River Cleanup Coordinator": { subject: "environmental-science" },
  "Heritage Conservation Camp": { subject: "arts-and-humanities" },
};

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
for (let index = 0; index < 20; index++) {
  const category = opportunityCategories[index % opportunityCategories.length]!;
  const extra = extras[category][Math.floor(index / opportunityCategories.length)];
  if (!extra) continue;
  const detail = extraDetails[extra.title];
  const locationType = index % 6 === 4 ? "ONLINE" : index % 6 === 5 ? "GLOBAL" : "COUNTRY";
  const month = String((index % 9) + 2).padStart(2, "0");
  seeds.push({
    slug: extra.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: extra.title,
    summary: extra.summary,
    category,
    ...(locationType === "COUNTRY"
      ? { country: detail?.country ?? countryCycle[index % countryCycle.length]! }
      : {}),
    locationType,
    organization: detail?.organization ?? organizations[index % organizations.length]!.slug,
    levels: levelCycle[index % levelCycle.length]!,
    subjects: [detail?.subject ?? subjects[index % subjects.length]!.slug],
    funding: detail?.funding ?? fundingCycle[index % fundingCycle.length]!,
    deadline:
      index % 8 === 2
        ? rolling
        : index % 9 === 6
          ? fixed("2025-10-01T00:00:00Z")
          : fixed(`2027-${month}-12T00:00:00Z`),
    image: extra.image,
    publishedAt: `2026-${String((index % 11) + 1).padStart(2, "0")}-05T00:00:00Z`,
  });
}

const syntheticOpportunityRecords: OpportunityRecord[] = seeds.map((seed, index) => {
  const organization =
    organizations.find((item) => item.slug === seed.organization) ?? organizations[0];
  const country = seed.country ? countryByIso2(seed.country) : undefined;
  const subjectList = seed.subjects.map((slug) => {
    const subject = subjects.find((item) => item.slug === slug) ?? subjects[0];
    return { slug: subject.slug, name: subject.name };
  });
  const detail = opportunityDetail({
    category: seed.category,
    organization: organization.name,
    location: country?.name ?? (seed.locationType === "ONLINE" ? "online" : "several countries"),
    online: seed.locationType === "ONLINE",
    subjects: subjectList.map((subject) => subject.name),
    level: seed.levels[0] ?? "Other",
    funding: seed.funding,
  });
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
    ...(seed.image
      ? {
          image: listingImage({
            kind: seed.category === "Internships" ? "internship" : "opportunity",
            index,
            text: [
              seed.title,
              organization.name,
              seed.slug,
              ...subjectList.map((subject) => subject.name),
            ].join(" "),
            preferred: seed.image,
          }),
        }
      : {}),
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
    subjects: subjectList,
    fundingType: seed.funding,
    ...detail,
    ...(seed.benefits ? { benefits: seed.benefits } : {}),
    deadline: seed.deadline,
    officialUrl: "https://example.com/synthetic-opportunity",
    sourceUrl: "https://example.com/synthetic-source",
    verification: { status: "UNVERIFIED" },
  };
});

const publishedOpportunityCategories = new Set([
  ...ownerOpportunityRecords.map((record) => record.category),
  ...researchedOpportunityRecords.map((record) => record.category),
]);

/** Owner notes and researched listings replace fictional published opportunities in every category that now has a real listing. */
export const opportunityRecords: OpportunityRecord[] = [
  ...ownerInternshipRecords,
  ...ownerOpportunityRecords,
  ...researchedOpportunityRecords,
  ...syntheticOpportunityRecords.filter(
    (record) =>
      record.visibility !== "PUBLISHED" ||
      (record.category !== "Internships" && !publishedOpportunityCategories.has(record.category)),
  ),
];
