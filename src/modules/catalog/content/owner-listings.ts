import "server-only";
import listings from "@/modules/catalog/content/owner-listings.json";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  DegreeType,
  IeltsRequirement,
  OpportunityRecord,
  PublicDeadline,
  ScholarshipRecord,
} from "@/shared/domain/public-content";
import type { FundingType } from "@/shared/domain/taxonomy";

type OwnerDeadline = PublicDeadline & { note?: string };

type OwnerScholarship = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  organization: string;
  organizationSlug: string;
  country: { iso2: string; name: string } | null;
  destination: string;
  levels: AcademicLevel[];
  degrees: DegreeType[];
  subjects: { slug: string; name: string }[];
  fundingType: FundingType;
  coverage: string;
  nationalities: string[];
  ielts: { requirement: IeltsRequirement; minBand?: number };
  eligibility: string;
  overview: string[];
  documents: string[];
  process: string[];
  deadline: OwnerDeadline;
  sourceLabel: string;
  image: PreviewImageKey;
  featured: boolean;
  sortPriority: number;
};

type OwnerInternship = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  organization: string;
  organizationSlug: string;
  country: { iso2: string; name: string } | null;
  locationType: "COUNTRY" | "GLOBAL" | "ONLINE";
  location: string;
  levels: AcademicLevel[];
  subjects: { slug: string; name: string }[];
  fundingType: FundingType;
  benefits: string;
  eligibility: string;
  overview: string[];
  documents: string[];
  process: string[];
  deadline: OwnerDeadline;
  sourceLabel: string;
  image: PreviewImageKey;
  featured: boolean;
  sortPriority: number;
};

function deadlineOf(deadline: OwnerDeadline): PublicDeadline {
  return {
    mode: deadline.mode,
    datePrecision: deadline.datePrecision,
    timezone: deadline.timezone,
    ...(deadline.deadlineAt ? { deadlineAt: deadline.deadlineAt } : {}),
    ...(deadline.note ? { note: deadline.note } : {}),
  };
}

export const ownerScholarshipRecords: ScholarshipRecord[] = (
  listings.scholarships as OwnerScholarship[]
).map((item) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2026-12-24T00:00:00Z",
  image: previewImages[item.image],
  synthetic: false,
  country: item.country ?? { iso2: "", name: item.destination },
  organization: { slug: item.organizationSlug, name: item.organization },
  academicLevels: item.levels,
  degreeTypes: item.degrees,
  subjects: item.subjects,
  fundingType: item.fundingType,
  ...(item.coverage ? { coverage: item.coverage } : {}),
  nationalities: item.nationalities,
  ielts: item.ielts,
  eligibility: item.eligibility,
  ...(item.overview.length > 0 ? { overview: item.overview } : {}),
  ...(item.documents.length > 0 ? { documents: item.documents } : {}),
  ...(item.process.length > 0 ? { process: item.process } : {}),
  deadline: deadlineOf(item.deadline),
  officialUrl: "",
  sourceUrl: "",
  ...(item.sourceLabel ? { sourceLabel: item.sourceLabel } : {}),
  verification: { status: "NEEDS_REVIEW" },
}));

export const ownerInternshipRecords: OpportunityRecord[] = (
  listings.internships as OwnerInternship[]
).map((item) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2026-12-24T00:00:00Z",
  image: previewImages[item.image],
  synthetic: false,
  category: "Internships",
  ...(item.country ? { country: item.country } : {}),
  locationType: item.locationType,
  ...(item.locationType === "COUNTRY" ? {} : { location: item.location }),
  organization: { slug: item.organizationSlug, name: item.organization },
  levels: item.levels,
  subjects: item.subjects,
  fundingType: item.fundingType,
  ...(item.benefits ? { benefits: item.benefits } : {}),
  eligibility: item.eligibility,
  ...(item.overview.length > 0 ? { overview: item.overview } : {}),
  ...(item.documents.length > 0 ? { documents: item.documents } : {}),
  ...(item.process.length > 0 ? { process: item.process } : {}),
  deadline: deadlineOf(item.deadline),
  officialUrl: "",
  sourceUrl: "",
  ...(item.sourceLabel ? { sourceLabel: item.sourceLabel } : {}),
  verification: { status: "NEEDS_REVIEW" },
}));
