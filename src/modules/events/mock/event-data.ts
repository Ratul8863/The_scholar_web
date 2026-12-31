import "server-only";
import { listingImage } from "@/shared/content/listing-images";
import type { PreviewImageKey } from "@/shared/content/preview-images";
import type {
  EventCategory,
  EventRecord,
  EventStatus,
  Visibility,
} from "@/shared/domain/public-content";
import { eventCategories } from "@/shared/domain/taxonomy";
import { eventDetail } from "@/modules/catalog/mock/detail-content";
import { ownerEventRecords } from "@/modules/catalog/content/owner-listings";
import { countryByIso2 } from "@/modules/taxonomy/mock/taxonomy-data";

/** Synthetic events for private frontend previews. Names and dates are development examples. */

const organizers = [
  "The Scholar preview team",
  "Shapla Bridge Foundation",
  "Ashcombe University",
  "Kitahama Exchange Network",
];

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
    title: "How to Write a Scholarship Application That Sounds Like You",
    summary:
      "A practical online session on personal statements, references and planning your deadlines.",
    category: "Webinars",
    startsAt: "2027-01-15T14:00:00Z",
    endsAt: "2027-01-15T15:30:00Z",
    format: "ONLINE",
    status: "registration-open",
    featured: true,
    priority: 1,
    image: "workshopAudience",
    registrationDeadline: "2027-01-14T17:00:00Z",
    speakers: [
      { name: "Nadia Rahman", designation: "Admissions writing tutor" },
      { name: "Tomas Lindqvist", designation: "Scholarship reviewer" },
    ],
  },
  {
    slug: "sample-research-opportunities-seminar",
    title: "Finding Your First Research Project",
    summary: "Researchers explain how they found supervisors, shaped a question and joined a team.",
    category: "Seminars",
    startsAt: "2027-01-22T10:00:00Z",
    endsAt: "2027-01-22T12:00:00Z",
    format: "HYBRID",
    country: "BD",
    status: "registration-open",
    featured: true,
    priority: 2,
    speakers: [
      { name: "Farhan Kabir", designation: "Doctoral researcher, environmental science" },
      { name: "Elise Moreau", designation: "Research program coordinator" },
    ],
    image: "seminarListening",
    registrationDeadline: "2027-01-20T17:00:00Z",
  },
  {
    slug: "sample-study-skills-workshop",
    title: "Study Skills Workshop: Reading, Notes and Time",
    summary: "A morning of short exercises that make demanding reading lists easier to manage.",
    category: "Workshops",
    startsAt: "2027-02-05T09:00:00Z",
    endsAt: "2027-02-05T13:00:00Z",
    format: "OFFLINE",
    country: "BD",
    status: "upcoming",
    priority: 3,
    image: "discussionCircle",
    registrationEnabled: false,
  },
  {
    slug: "sample-career-pathways-event",
    title: "International Career Pathways Evening",
    summary: "Graduates talk about working abroad, changing direction and starting again.",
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
    title: "Exchange Program Information Session",
    summary: "An introduction to semester exchanges. The organizer has cancelled this session.",
    category: "Online Sessions",
    startsAt: "2027-03-02T12:00:00Z",
    endsAt: "2027-03-02T13:00:00Z",
    format: "ONLINE",
    status: "cancelled",
    priority: 20,
    image: "airportFriends",
  },
  {
    slug: "sample-past-education-conference",
    title: "Learning Across Borders Conference 2026",
    summary: "Two days of talks and workshops on teaching international classrooms.",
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
    title: "Draft Event Record",
    summary: "A synthetic draft event that must not appear publicly.",
    category: "Webinars",
    startsAt: "2027-04-01T10:00:00Z",
    endsAt: "2027-04-01T11:00:00Z",
    format: "ONLINE",
    status: "upcoming",
    visibility: "DRAFT_ONLY",
  },
];

const extras: { title: string; summary: string; image: PreviewImageKey }[] = [
  {
    title: "Ask an Admissions Reader",
    summary: "Bring your questions about essays, transcripts and interviews.",
    image: "lectureHall",
  },
  {
    title: "Climate Research Seminar",
    summary: "Short talks on forests, coasts and cities, followed by questions.",
    image: "seminarAudience",
  },
  {
    title: "Academic Writing Clinic",
    summary: "Work on one page of your own writing with a tutor.",
    image: "handsWriting",
  },
  {
    title: "Graduate Careers Fair",
    summary: "Meet recruiters and alumni who work across borders.",
    image: "officeTeam",
  },
  {
    title: "Visa and Housing Questions, Answered",
    summary: "A calm walkthrough of the first weeks after arrival.",
    image: "studentHeadphones",
  },
  {
    title: "Student Research Conference",
    summary: "Posters, short papers and honest feedback from other students.",
    image: "speakerOnStage",
  },
  {
    title: "Teaching with Limited Internet",
    summary: "Lesson ideas that work offline and on small screens.",
    image: "raisedHand",
  },
  {
    title: "Evening at the Old Library",
    summary: "A guided visit, followed by a talk on how collections are preserved.",
    image: "libraryDome",
  },
  {
    title: "Library Research Skills Online",
    summary: "Search better, cite correctly and keep your notes organized.",
    image: "libraryReadingTable",
  },
  {
    title: "Research Methods Seminar",
    summary: "Interviews, surveys and archives compared side by side.",
    image: "libraryReadingRoom",
  },
  {
    title: "Presentation Skills Workshop",
    summary: "Practise a three-minute talk in a small, friendly group.",
    image: "libraryStudyTogether",
  },
  {
    title: "Alumni Career Conversations",
    summary: "Four alumni describe the jobs they did not expect to have.",
    image: "engineeringTeamPortrait",
  },
];

for (const [index, extra] of extras.entries()) {
  const category = eventCategories[index % eventCategories.length]!;
  const day = String((index % 25) + 1).padStart(2, "0");
  const month = index < 8 ? "03" : "08";
  const past = index >= 8;
  const online = category === "Webinars" || category === "Online Sessions" || index % 3 === 0;
  seeds.push({
    slug: extra.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: extra.title,
    summary: extra.summary,
    category,
    startsAt: `${past ? "2026" : "2027"}-${past ? "0" + ((index % 6) + 1) : month}-${day}T${String(8 + (index % 6)).padStart(2, "0")}:00:00Z`,
    endsAt: `${past ? "2026" : "2027"}-${past ? "0" + ((index % 6) + 1) : month}-${day}T${String(10 + (index % 6)).padStart(2, "0")}:00:00Z`,
    format: online ? "ONLINE" : index % 3 === 1 ? "OFFLINE" : "HYBRID",
    ...(online ? {} : { country: ["BD", "GB", "IN", "MY"][index % 4]! }),
    status: past ? "completed" : index % 4 === 1 ? "registration-open" : "upcoming",
    featured: index === 2,
    image: extra.image,
  });
}

// The dates span several months so that the "ongoing" state stays visible during review.
seeds.push({
  slug: "sample-ongoing-writing-circle",
  title: "Winter Academic Writing Circle",
  summary: "A small online group that meets every week to write, share drafts and give feedback.",
  category: "Online Sessions",
  startsAt: "2026-12-07T13:00:00Z",
  endsAt: "2027-03-29T14:30:00Z",
  format: "ONLINE",
  status: "ongoing",
  image: "studentsCollaborating",
});

const syntheticEventRecords: EventRecord[] = seeds.map((seed, index) => {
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
    ...(seed.image
      ? {
          image: listingImage({
            kind: "event",
            index,
            text: [seed.title, seed.summary, seed.slug].join(" "),
            preferred: seed.image,
          }),
        }
      : {}),
    synthetic: true,
    category: seed.category,
    ...(country ? { country: { iso2: country.iso2, name: country.name } } : {}),
    startsAt: seed.startsAt,
    endsAt: seed.endsAt,
    timezone: seed.timezone ?? "Asia/Dhaka",
    format: seed.format,
    ...(seed.format === "ONLINE" ? { venue: "Online" } : { venue: "Main Hall, Rowan Building" }),
    organizer: organizers[index % organizers.length]!,
    ...eventDetail({ category: seed.category, format: seed.format, summary: seed.summary }),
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

/** Owner event notes replace fictional published events. Hidden draft fixtures stay for tests. */
export const eventRecords: EventRecord[] = [
  ...ownerEventRecords,
  ...syntheticEventRecords.filter((record) => record.visibility !== "PUBLISHED"),
];
