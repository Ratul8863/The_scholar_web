import "server-only";
import listings from "@/modules/catalog/content/owner-listings.json";
import calendar from "@/modules/catalog/content/owner-calendar-2027.json";
import events from "@/modules/catalog/content/owner-events.json";
import opportunities from "@/modules/catalog/content/owner-opportunities.json";
import { careerReadinessWebinarPoster } from "@/shared/content/owner-event-images";
import { listingImage } from "@/shared/content/listing-images";
import type { PreviewImageKey } from "@/shared/content/preview-images";
import type {
  AcademicLevel,
  DegreeType,
  EventCategory,
  EventRecord,
  EventStatus,
  IeltsRequirement,
  OpportunityCategory,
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
  levelNote?: string;
  subjectsNote?: string;
  bangladeshEligibility?: string;
  languageRequirements?: string;
  openingNote?: string;
  applicantNotes?: string;
  sourceStatus?: string;
  sourceUpdated?: string;
  officialUrl?: string;
  sourceUrl?: string;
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
  nationalities?: string[];
  nationalityNote?: string;
  fundingDetails?: string;
  host?: string;
  duration?: string;
};

type OwnerOpportunity = {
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
  deadline: OwnerDeadline;
  sourceLabel: string;
  image: PreviewImageKey;
  featured: boolean;
  sortPriority: number;
  nationalities?: string[];
  nationalityNote?: string;
  host?: string;
  duration?: string;
};

type OwnerEvent = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: EventCategory;
  organizer: string;
  overview: string[];
  agenda?: string[];
  speakers: { name: string; designation?: string }[];
  startsAt?: string;
  timezone?: string;
  format?: "ONLINE" | "OFFLINE" | "HYBRID";
  venue?: string;
  status?: EventStatus;
  recordingUrl: string;
  scheduleNote: string;
  formatNote: string;
  statusNote: string;
  venueNote: string;
  image: PreviewImageKey;
  featured: boolean;
  sortPriority: number;
  sourceLabel: string;
};

function deadlineOf(deadline: OwnerDeadline): PublicDeadline {
  return {
    mode: deadline.mode,
    datePrecision: deadline.datePrecision,
    timezone: deadline.timezone,
    ...(deadline.opensAt ? { opensAt: deadline.opensAt } : {}),
    ...(deadline.deadlineAt ? { deadlineAt: deadline.deadlineAt } : {}),
    ...(deadline.note ? { note: deadline.note } : {}),
  };
}

function scholarshipImageText(item: OwnerScholarship): string {
  return [item.title, item.organization, item.slug, item.destination].join(" ");
}

function opportunityImageText(item: OwnerOpportunity): string {
  return [
    item.title,
    item.organization,
    item.slug,
    item.host ?? "",
    item.location,
    ...item.subjects.map((subject) => subject.name),
  ].join(" ");
}

function internshipImageText(item: OwnerInternship): string {
  return [
    item.title,
    item.organization,
    item.slug,
    item.host ?? "",
    item.location,
    ...item.subjects.map((subject) => subject.name),
  ].join(" ");
}

function mapScholarship(
  item: OwnerScholarship,
  publishedAt: string,
  index: number,
): ScholarshipRecord {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    visibility: "PUBLISHED",
    deleted: false,
    featured: item.featured,
    sortPriority: item.sortPriority,
    publishedAt,
    image: listingImage({
      kind: "scholarship",
      index,
      text: scholarshipImageText(item),
      preferred: item.image,
    }),
    synthetic: false,
    country: item.country ?? { iso2: "", name: item.destination },
    destination: item.destination,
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
    officialUrl: item.officialUrl ?? "",
    sourceUrl: item.sourceUrl ?? "",
    ...(item.sourceLabel ? { sourceLabel: item.sourceLabel } : {}),
    ...(item.levelNote ? { levelNote: item.levelNote } : {}),
    ...(item.subjectsNote ? { subjectsNote: item.subjectsNote } : {}),
    ...(item.bangladeshEligibility ? { bangladeshEligibility: item.bangladeshEligibility } : {}),
    ...(item.languageRequirements ? { languageRequirements: item.languageRequirements } : {}),
    ...(item.openingNote ? { openingNote: item.openingNote } : {}),
    ...(item.applicantNotes ? { applicantNotes: item.applicantNotes } : {}),
    ...(item.sourceStatus ? { sourceStatus: item.sourceStatus } : {}),
    ...(item.sourceUpdated ? { sourceUpdated: item.sourceUpdated } : {}),
    verification: { status: "NEEDS_REVIEW" },
  };
}

export const ownerScholarshipRecords: ScholarshipRecord[] = [
  ...(listings.scholarships as OwnerScholarship[]).map((item, index) =>
    mapScholarship(item, "2026-12-24T00:00:00Z", index),
  ),
  ...(calendar.scholarships as OwnerScholarship[]).map((item, index) =>
    mapScholarship(item, "2026-12-31T00:00:00Z", index + listings.scholarships.length),
  ),
];

export const ownerInternshipRecords: OpportunityRecord[] = (
  listings.internships as OwnerInternship[]
).map((item, index) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2026-12-24T00:00:00Z",
  image: listingImage({
    kind: "internship",
    index,
    text: internshipImageText(item),
    preferred: item.image,
  }),
  synthetic: false,
  category: "Internships",
  ...(item.country ? { country: item.country } : {}),
  locationType: item.locationType,
  ...(item.location ? { location: item.location } : {}),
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
  ...(item.nationalities ? { nationalities: item.nationalities } : {}),
  ...(item.nationalityNote ? { nationalityNote: item.nationalityNote } : {}),
  ...(item.fundingDetails ? { fundingDetails: item.fundingDetails } : {}),
  ...(item.host ? { host: item.host } : {}),
  ...(item.duration ? { duration: item.duration } : {}),
  verification: { status: "NEEDS_REVIEW" },
}));

export const ownerOpportunityRecords: OpportunityRecord[] = (
  opportunities.opportunities as OwnerOpportunity[]
).map((item, index) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2026-12-31T00:00:00Z",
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
  ...(item.location ? { location: item.location } : {}),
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
  ...(item.nationalities ? { nationalities: item.nationalities } : {}),
  ...(item.nationalityNote ? { nationalityNote: item.nationalityNote } : {}),
  ...(item.fundingDetails ? { fundingDetails: item.fundingDetails } : {}),
  ...(item.host ? { host: item.host } : {}),
  ...(item.duration ? { duration: item.duration } : {}),
  verification: { status: "NEEDS_REVIEW" },
}));

export const ownerEventRecords: EventRecord[] = (events.events as OwnerEvent[]).map((item) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  visibility: "PUBLISHED",
  deleted: false,
  featured: item.featured,
  sortPriority: item.sortPriority,
  publishedAt: "2026-12-31T00:00:00Z",
  image: careerReadinessWebinarPoster,
  synthetic: false,
  category: item.category,
  organizer: item.organizer,
  overview: item.overview,
  ...(item.agenda ? { agenda: item.agenda } : {}),
  speakers: item.speakers,
  ...(item.startsAt ? { startsAt: item.startsAt } : {}),
  ...(item.timezone ? { timezone: item.timezone } : {}),
  ...(item.format ? { format: item.format } : {}),
  ...(item.venue ? { venue: item.venue } : {}),
  ...(item.status ? { status: item.status } : {}),
  registrationEnabled: false,
  recordingUrl: item.recordingUrl,
  scheduleNote: item.scheduleNote,
  formatNote: item.formatNote,
  statusNote: item.statusNote,
  venueNote: item.venueNote,
  sourceLabel: item.sourceLabel,
  verification: { status: "NEEDS_REVIEW" },
}));
