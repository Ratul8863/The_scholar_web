import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  EventCategory,
  EventRecord,
  EventStatus,
  Visibility,
} from "@/shared/domain/public-content";
import { eventCategories } from "@/shared/domain/taxonomy";
import { countryByIso2 } from "@/modules/taxonomy/mock/taxonomy-data";

/** Synthetic events for private frontend previews. Names and dates are development examples. */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  category: EventCategory;
  startsAt: string;
  endsAt: string;
  format: "ONLINE" | "OFFLINE" | "HYBRID";
  country?: string;
  status: EventStatus;
  featured?: boolean;
  priority?: number;
  image?: PreviewImageKey | undefined;
  registrationDeadline?: string;
  registrationEnabled?: boolean;
  speakers?: { name: string; designation?: string }[];
  visibility?: Visibility;
  timezone?: string;
};

const seeds: Seed[] = [
  {
    slug: "sample-scholarship-application-webinar",
    title: "Sample Scholarship Application Webinar",
    summary: "A synthetic online session about preparing scholarship applications.",
    category: "Webinars",
    startsAt: "2027-01-15T14:00:00Z",
    endsAt: "2027-01-15T15:30:00Z",
    format: "ONLINE",
    status: "registration-open",
    featured: true,
    priority: 1,
    image: "seminarAudience",
    registrationDeadline: "2027-01-14T17:00:00Z",
    speakers: [{ name: "Sample Speaker", designation: "Synthetic profile" }],
  },
  {
    slug: "sample-research-opportunities-seminar",
    title: "Sample Research Opportunities Seminar",
    summary: "A synthetic seminar introducing research pathways.",
    category: "Seminars",
    startsAt: "2027-01-22T10:00:00Z",
    endsAt: "2027-01-22T12:00:00Z",
    format: "HYBRID",
    country: "BD",
    status: "registration-open",
    featured: true,
    priority: 2,
    image: "lectureHall",
    registrationDeadline: "2027-01-20T17:00:00Z",
  },
  {
    slug: "sample-study-skills-workshop",
    title: "Sample Study Skills Workshop",
    summary: "A synthetic workshop on study planning and academic writing.",
    category: "Workshops",
    startsAt: "2027-02-05T09:00:00Z",
    endsAt: "2027-02-05T13:00:00Z",
    format: "OFFLINE",
    country: "BD",
    status: "upcoming",
    priority: 3,
    image: "libraryStudyTogether",
    registrationEnabled: false,
  },
  {
    slug: "sample-career-pathways-event",
    title: "Sample Career Pathways Event",
    summary: "A synthetic career event about international career options.",
    category: "Career Events",
    startsAt: "2027-02-18T11:00:00Z",
    endsAt: "2027-02-18T14:00:00Z",
    format: "ONLINE",
    status: "registration-closed",
    priority: 4,
    image: "professionalsCollaborating",
  },
  {
    slug: "sample-cancelled-information-session",
    title: "Sample Cancelled Information Session",
    summary: "A synthetic event used to show the cancelled status.",
    category: "Online Sessions",
    startsAt: "2027-03-02T12:00:00Z",
    endsAt: "2027-03-02T13:00:00Z",
    format: "ONLINE",
    status: "cancelled",
    priority: 20,
  },
  {
    slug: "sample-past-education-conference",
    title: "Sample Past Education Conference",
    summary: "A synthetic completed conference used for the past events view.",
    category: "Conferences",
    startsAt: "2026-09-10T04:00:00Z",
    endsAt: "2026-09-11T11:00:00Z",
    format: "OFFLINE",
    country: "MY",
    status: "completed",
    priority: 30,
    image: "conferenceAudience",
  },
  {
    slug: "sample-draft-event",
    title: "Sample Draft Event",
    summary: "A synthetic draft event that must not appear publicly.",
    category: "Webinars",
    startsAt: "2027-04-01T10:00:00Z",
    endsAt: "2027-04-01T11:00:00Z",
    format: "ONLINE",
    status: "upcoming",
    visibility: "DRAFT_ONLY",
  },
];

for (let index = 0; index < 12; index++) {
  const category = eventCategories[index % eventCategories.length]!;
  const day = String((index % 25) + 1).padStart(2, "0");
  const month = index < 8 ? "03" : "08";
  const past = index >= 8;
  seeds.push({
    slug: `sample-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    title: `Sample ${category.replace(/s$/, "")} Session ${index + 1}`,
    summary: `A synthetic event example in the ${category} category.`,
    category,
    startsAt: `${past ? "2026" : "2027"}-${past ? "0" + ((index % 6) + 1) : month}-${day}T${String(8 + (index % 6)).padStart(2, "0")}:00:00Z`,
    endsAt: `${past ? "2026" : "2027"}-${past ? "0" + ((index % 6) + 1) : month}-${day}T${String(10 + (index % 6)).padStart(2, "0")}:00:00Z`,
    format: index % 3 === 0 ? "ONLINE" : index % 3 === 1 ? "OFFLINE" : "HYBRID",
    ...(index % 3 === 0 ? {} : { country: ["BD", "GB", "IN", "MY"][index % 4]! }),
    status: past ? "completed" : index % 4 === 1 ? "registration-open" : "upcoming",
    featured: index === 2,
    image: index % 3 === 0 ? "seminarAudience" : index % 3 === 1 ? "lectureHall" : undefined,
  });
}

export const eventRecords: EventRecord[] = seeds.map((seed, index) => {
  const country = seed.country ? countryByIso2(seed.country) : undefined;
  return {
    id: `evt-${String(index + 1).padStart(3, "0")}`,
    slug: seed.slug,
    title: seed.title,
    summary: seed.summary,
    visibility: seed.visibility ?? "PUBLISHED",
    deleted: false,
    featured: seed.featured ?? false,
    sortPriority: seed.priority ?? 100 + index,
    publishedAt: "2026-10-01T00:00:00Z",
    ...(seed.image ? { image: previewImages[seed.image] } : {}),
    synthetic: true,
    category: seed.category,
    ...(country ? { country: { iso2: country.iso2, name: country.name } } : {}),
    startsAt: seed.startsAt,
    endsAt: seed.endsAt,
    timezone: seed.timezone ?? "Asia/Dhaka",
    format: seed.format,
    ...(seed.format === "ONLINE" ? { venue: "Online" } : { venue: "Sample venue" }),
    organizer: "Sample Organizer",
    speakers: seed.speakers ?? [],
    ...(seed.registrationDeadline ? { registrationDeadline: seed.registrationDeadline } : {}),
    ...(seed.status === "registration-open"
      ? { registrationUrl: "https://example.com/synthetic-registration" }
      : {}),
    registrationEnabled: seed.registrationEnabled ?? seed.status === "registration-open",
    status: seed.status,
    ...(seed.slug === "sample-scholarship-application-webinar"
      ? { oldSlugs: ["sample-scholarship-webinar-old"] }
      : {}),
  };
});
