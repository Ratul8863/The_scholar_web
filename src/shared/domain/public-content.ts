import type {
  FundingType,
  academicLevels,
  articleCategories,
  degreeTypes,
  eventCategories,
  learningAccessTypes,
  learningTypes,
  opportunityCategories,
} from "@/shared/domain/taxonomy";

/**
 * Public projection types used by the frontend.
 * Fields follow the public content described in the database architecture and
 * the public response shapes in the API contracts. Internal editorial fields,
 * storage keys, coupon digests and audit data are excluded.
 */

export type Visibility = "DRAFT_ONLY" | "PUBLISHED" | "WITHDRAWN" | "ARCHIVED";

export type AcademicLevel = (typeof academicLevels)[number];
export type DegreeType = (typeof degreeTypes)[number];
export type OpportunityCategory = (typeof opportunityCategories)[number];
export type EventCategory = (typeof eventCategories)[number];
export type LearningType = (typeof learningTypes)[number];
export type LearningAccessType = (typeof learningAccessTypes)[number];
export type ArticleCategory = (typeof articleCategories)[number];

export type PublicImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type DeadlineMode = "FIXED" | "ROLLING" | "UNKNOWN";

export type PublicDeadline = {
  mode: DeadlineMode;
  opensAt?: string;
  deadlineAt?: string;
  datePrecision: "DATE" | "DATETIME";
  timezone: string;
  /** Source wording when the listing does not reduce to one exact date. */
  note?: string;
};

export type ApplicationStatus =
  "open" | "closing-soon" | "upcoming" | "closed" | "unknown" | "rolling";

export type IeltsRequirement = "REQUIRED" | "NOT_REQUIRED" | "UNKNOWN";

export type VerificationStatus = "UNVERIFIED" | "VERIFIED" | "NEEDS_REVIEW";

export type CountryRef = {
  iso2: string;
  name: string;
};

export type OrganizationRef = {
  slug: string;
  name: string;
};

export type SubjectRef = {
  slug: string;
  name: string;
};

type PublicRecordBase = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  visibility: Visibility;
  deleted: boolean;
  featured: boolean;
  sortPriority: number;
  publishedAt: string;
  image?: PublicImage;
  /** Internal marker. Synthetic records are development content. */
  synthetic: boolean;
  oldSlugs?: string[];
};

export type ScholarshipRecord = PublicRecordBase & {
  country: CountryRef;
  destination?: string;
  organization: OrganizationRef;
  academicLevels: AcademicLevel[];
  degreeTypes: DegreeType[];
  subjects: SubjectRef[];
  fundingType: FundingType;
  coverage?: string;
  nationalities: string[];
  ielts: { requirement: IeltsRequirement; minBand?: number };
  eligibility: string;
  overview?: string[];
  documents?: string[];
  process?: string[];
  deadline: PublicDeadline;
  officialUrl: string;
  sourceUrl: string;
  sourceLabel?: string;
  levelNote?: string;
  subjectsNote?: string;
  bangladeshEligibility?: string;
  languageRequirements?: string;
  openingNote?: string;
  applicantNotes?: string;
  sourceStatus?: string;
  sourceUpdated?: string;
  verification: { status: VerificationStatus; verifiedAt?: string };
};

export type OpportunityRecord = PublicRecordBase & {
  category: OpportunityCategory;
  country?: CountryRef;
  locationType: "COUNTRY" | "GLOBAL" | "ONLINE";
  location?: string;
  organization: OrganizationRef;
  levels: AcademicLevel[];
  subjects: SubjectRef[];
  fundingType: FundingType;
  benefits?: string;
  eligibility: string;
  overview?: string[];
  documents?: string[];
  process?: string[];
  deadline: PublicDeadline;
  officialUrl: string;
  sourceUrl: string;
  sourceLabel?: string;
  nationalities?: string[];
  nationalityNote?: string;
  fundingDetails?: string;
  host?: string;
  duration?: string;
  verification: { status: VerificationStatus; verifiedAt?: string };
};

export type EventStatus =
  | "upcoming"
  | "registration-open"
  | "registration-closed"
  | "ongoing"
  | "completed"
  | "cancelled"
  | "unknown";

export type EventRecord = PublicRecordBase & {
  category: EventCategory;
  country?: CountryRef;
  startsAt?: string;
  endsAt?: string;
  timezone?: string;
  format?: "ONLINE" | "OFFLINE" | "HYBRID";
  venue?: string;
  organizer: string;
  overview?: string[];
  agenda?: string[];
  speakers: { name: string; designation?: string }[];
  registrationDeadline?: string;
  registrationUrl?: string;
  registrationEnabled: boolean;
  status?: EventStatus;
  recordingUrl?: string;
  scheduleNote?: string;
  formatNote?: string;
  statusNote?: string;
  venueNote?: string;
  sourceLabel?: string;
  sourceUrl?: string;
  verification?: { status: VerificationStatus; verifiedAt?: string };
};

export type LearningRecord = PublicRecordBase & {
  type: LearningType;
  category: string;
  authorPublisher?: string;
  platform?: string;
  accessType: LearningAccessType;
  cost: "FREE" | "PAID" | "UNKNOWN";
  certificate: "YES" | "NO" | "UNKNOWN";
  language: "en" | "bn";
  eventSlug?: string;
  overview?: string[];
  contents?: string[];
  /** Official provider page. The Scholar does not host the resource. */
  officialUrl?: string;
};

export type ArticleRecord = PublicRecordBase & {
  category: ArticleCategory;
  tags: string[];
  authorName: string;
  language: "en" | "bn";
  body: string[];
};

/** API02 result fields. */
export type SearchResult = {
  id: string;
  type: SearchContentType;
  title: string;
  summary: string;
  slug: string;
  /** Canonical public path. Articles resolve to /news or /resources by category. */
  href: string;
  countryName?: string;
};

export const searchContentTypes = [
  "scholarship",
  "opportunity",
  "event",
  "learning",
  "article",
] as const;

export type SearchContentType = (typeof searchContentTypes)[number];

/** Paginated response shape from the API contracts. */
export type Page<T> = {
  items: T[];
  nextCursor: string | null;
  pageSize: number;
  hasMore: boolean;
  count?: number;
};

/** API04 globe response. */
export type GlobeCountry = {
  iso2: string;
  name: string;
  lat: number;
  lng: number;
  count: number;
  categories: string[];
};

export type GlobeResponse = {
  countries: GlobeCountry[];
  asOf: string;
};

export type HeroSlide = {
  id: string;
  title: string;
  emphasis?: string;
  subtitle: string;
  desktopImage: PublicImage;
  mobileImage: PublicImage;
  /** Photographs for the hero composition, in display order. */
  gallery?: PublicImage[];
  ctaLabel?: string;
  ctaUrl?: string;
  priority: number;
  enabled: boolean;
};

export type AdvertisementPlacement =
  "homepage-banner" | "homepage-secondary" | "right-rail" | "inline-mobile" | "detail-banner";

export type Advertisement = {
  id: string;
  name: string;
  advertiser: string;
  placement: AdvertisementPlacement;
  headline: string;
  description: string;
  actionLabel: string;
  image?: PublicImage;
  /** Advertiser colors. They stay separate from The Scholar palette. */
  theme: { surface: string; ink: string; accent: string };
  enabled: boolean;
  synthetic: true;
};
