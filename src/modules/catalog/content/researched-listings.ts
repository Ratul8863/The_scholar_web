import "server-only";
import researched from "@/modules/catalog/content/researched-opportunities.json";
import { listingImage } from "@/shared/content/listing-images";
import type { PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  OpportunityCategory,
  OpportunityRecord,
  PublicDeadline,
} from "@/shared/domain/public-content";
import type { FundingType } from "@/shared/domain/taxonomy";

type ResearchedDeadline = PublicDeadline & { note?: string };

type ResearchedOpportunity = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: OpportunityCategory;
  country: { iso2: string; name: string } | null;
  locationType: "COUNTRY" | "GLOBAL" | "ONLINE";
  location: string;
  organization: string;
  organizationSlug: string;
  levels: AcademicLevel[];
  subjects: { slug: string; name: string }[];
  fundingType: FundingType;
  benefits: string;
  fundingDetails: string;
  eligibility: string;
  overview: string[];
  documents: string[];
  process: string[];
  deadline: ResearchedDeadline;
  officialUrl: string;
  sourceUrl: string;
  sourceLabel: string;
  nationalityNote: string;
  host: string;
  duration: string;
  image: PreviewImageKey;
  featured: boolean;
  sortPriority: number;
};

function deadlineOf(deadline: ResearchedDeadline): PublicDeadline {
  return {
    mode: deadline.mode,
    datePrecision: deadline.datePrecision,
    timezone: deadline.timezone,
    ...(deadline.opensAt ? { opensAt: deadline.opensAt } : {}),
    ...(deadline.deadlineAt ? { deadlineAt: deadline.deadlineAt } : {}),
    ...(deadline.note ? { note: deadline.note } : {}),
  };
}

function opportunityImageText(item: ResearchedOpportunity): string {
  return [
    item.title,
    item.organization,
    item.slug,
    item.host,
    item.location,
    ...item.subjects.map((subject) => subject.name),
  ].join(" ");
}

/** Opportunity listings researched from official pages. They are separate from the owner source notes. */
export const researchedOpportunityRecords: OpportunityRecord[] = (
  researched.opportunities as ResearchedOpportunity[]
).map((item, index) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2027-01-02T00:00:00Z",
  image: listingImage({
    kind: "opportunity",
    index,
    text: opportunityImageText(item),
    preferred: item.image,
  }),
  synthetic: false,
  category: item.category,
  ...(item.country ? { country: item.country } : {}),
  locationType: item.locationType,
  location: item.location,
  organization: { slug: item.organizationSlug, name: item.organization },
  levels: item.levels,
  subjects: item.subjects,
  fundingType: item.fundingType,
  benefits: item.benefits,
  eligibility: item.eligibility,
  overview: item.overview,
  ...(item.documents.length > 0 ? { documents: item.documents } : {}),
  process: item.process,
  deadline: deadlineOf(item.deadline),
  officialUrl: item.officialUrl,
  sourceUrl: item.sourceUrl,
  sourceLabel: item.sourceLabel,
  nationalityNote: item.nationalityNote,
  fundingDetails: item.fundingDetails,
  host: item.host,
  duration: item.duration,
  verification: { status: "NEEDS_REVIEW" },
}));
