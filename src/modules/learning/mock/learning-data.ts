import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  LearningAccessType,
  LearningRecord,
  LearningType,
  Visibility,
} from "@/shared/domain/public-content";
import { learningDetail } from "@/modules/catalog/mock/detail-content";

/** Synthetic learning resources and e-books for private frontend previews. */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  type: LearningType;
  category: string;
  access: LearningAccessType;
  author?: string;
  featured?: boolean;
  priority?: number;
  image?: PreviewImageKey | undefined;
  language?: "en" | "bn";
  cost?: "FREE" | "PAID" | "UNKNOWN";
  certificate?: "YES" | "NO" | "UNKNOWN";
  eventSlug?: string;
  visibility?: Visibility;
  platform?: string;
};

const seeds: Seed[] = [
  {
    slug: "sample-scholarship-application-ebook",
    title: "The Honest Application",
    summary: "A short, practical book on planning, writing and checking a scholarship application.",
    type: "E-book",
    category: "E-books",
    access: "Public",
    author: "Nadia Rahman",
    featured: true,
    priority: 1,
    image: "stackOfBooks",
  },
  {
    slug: "sample-webinar-ebook",
    title: "Your Story, Clearly Told",
    summary:
      "The companion e-book for webinar participants, with exercises for each part of a personal statement.",
    type: "E-book",
    category: "E-books",
    access: "Webinar Exclusive",
    author: "Tomas Lindqvist",
    featured: true,
    priority: 2,
    image: "booksOnTable",
    eventSlug: "sample-scholarship-application-webinar",
  },
  {
    slug: "sample-study-abroad-guide",
    title: "First Months Abroad",
    summary: "A guide to housing, budgets, paperwork and making friends in a new country.",
    type: "Guide",
    category: "Learning Guides",
    access: "Public",
    author: "The Scholar editors",
    featured: true,
    priority: 3,
    image: "libraryStudyTogether",
  },
  {
    slug: "sample-academic-writing-course",
    title: "Academic Writing, Step by Step",
    summary: "A self-paced course that takes one essay from first question to final edit.",
    type: "Course",
    category: "Online Courses",
    access: "External Resource",
    platform: "Openfold Learning",
    featured: true,
    priority: 4,
    image: "studentHeadphones",
    cost: "FREE",
    certificate: "UNKNOWN",
  },
  {
    slug: "sample-bangla-study-material",
    title: "গবেষণা শুরুর সহজ পাঠ",
    summary: "গবেষণার প্রশ্ন, তথ্যসূত্র এবং নোট নেওয়ার নিয়ম নিয়ে একটি সংক্ষিপ্ত অধ্যয়ন সামগ্রী।",
    type: "Study Material",
    category: "Study Materials",
    access: "Public",
    author: "ফারহান কবির",
    language: "bn",
    image: "libraryShelves",
  },
  {
    slug: "sample-draft-learning-resource",
    title: "Draft Learning Record",
    summary: "A synthetic draft that must not appear publicly.",
    type: "Guide",
    category: "Learning Guides",
    access: "Public",
    visibility: "DRAFT_ONLY",
  },
];

const typeCycle: { type: LearningType; category: string }[] = [
  { type: "E-book", category: "E-books" },
  { type: "Guide", category: "Learning Guides" },
  { type: "Course", category: "Online Courses" },
  { type: "Study Material", category: "Study Materials" },
  { type: "Career", category: "Career Resources" },
  { type: "Platform", category: "External Learning Platforms" },
];
const accessCycle: LearningAccessType[] = ["Public", "External Resource", "Webinar Exclusive"];
const extras: { title: string; summary: string; author: string; image: PreviewImageKey }[] = [
  {
    title: "Reading Hard Books Slowly",
    summary: "How to read demanding texts without losing the thread.",
    author: "Elise Moreau",
    image: "booksOnTable",
  },
  {
    title: "Planning a Study Budget",
    summary: "Worked examples for rent, food, travel and the unexpected.",
    author: "Arif Chowdhury",
    image: "deskBlueNotebook",
  },
  {
    title: "Introduction to Research Methods",
    summary: "A gentle course on questions, evidence and sources.",
    author: "Openfold Learning",
    image: "researcherMicroscope",
  },
  {
    title: "Statistics Practice Sheets",
    summary: "Forty short problems with full explanations.",
    author: "Mina Okafor",
    image: "studyNotes",
  },
  {
    title: "Writing a First Academic CV",
    summary: "Turn coursework, volunteering and projects into a clear page.",
    author: "Jonas Weber",
    image: "internWithLaptop",
  },
  {
    title: "Openfold Course Library",
    summary: "A platform with short courses in science, writing and design.",
    author: "Openfold Learning",
    image: "learnerHeadphones",
  },
  {
    title: "The Quiet Interview",
    summary: "Prepare for interviews when you do not enjoy talking about yourself.",
    author: "Hana Sato",
    image: "deskYellowNotebook",
  },
  {
    title: "Choosing a Supervisor",
    summary: "Questions to ask before you commit to a research group.",
    author: "Farhan Kabir",
    image: "libraryStudyTogether",
  },
  {
    title: "Everyday Data Skills",
    summary: "Clean, chart and explain a small dataset.",
    author: "Lakelight Courses",
    image: "studentStepsLaptop",
  },
  {
    title: "Vocabulary for University Seminars",
    summary: "Useful phrases for agreeing, doubting and asking.",
    author: "Grace Albright",
    image: "discussionCircle",
  },
  {
    title: "Your First International Job Search",
    summary: "A week-by-week plan for searching across borders.",
    author: "Jonas Weber",
    image: "officeTeam",
  },
  {
    title: "Lakelight Open Lectures",
    summary: "Recorded lectures with transcripts and reading lists.",
    author: "Lakelight Courses",
    image: "lectureTheatre",
  },
  {
    title: "Notes from the Field",
    summary: "Six researchers on interviews, weather and patience.",
    author: "Mina Okafor",
    image: "friendsReadingMap",
  },
  {
    title: "A Guide to Reference Letters",
    summary: "Who to ask, when to ask, and what to send them.",
    author: "Nadia Rahman",
    image: "handsWriting",
  },
  {
    title: "Public Speaking for Researchers",
    summary: "Short lessons on structure, slides and nerves.",
    author: "Openfold Learning",
    image: "speakerOnStage",
  },
];

for (const [index, extra] of extras.entries()) {
  const entry = typeCycle[index % typeCycle.length]!;
  const access =
    entry.type === "Platform"
      ? "External Resource"
      : entry.type === "E-book"
        ? accessCycle[index % accessCycle.length]!
        : index % 3 === 1
          ? "External Resource"
          : "Public";
  seeds.push({
    slug: extra.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: extra.title,
    summary: extra.summary,
    type: entry.type,
    category: entry.category,
    access,
    author: extra.author,
    image: extra.image,
    ...(access === "Webinar Exclusive"
      ? { eventSlug: "sample-scholarship-application-webinar" }
      : {}),
    ...(entry.type === "Course" || entry.type === "Platform"
      ? {
          cost: (["FREE", "PAID", "UNKNOWN"] as const)[index % 3],
          certificate: (["YES", "NO", "UNKNOWN"] as const)[index % 3],
          platform: extra.author,
        }
      : {}),
  });
}

export const learningRecords: LearningRecord[] = seeds.map((seed, index) => ({
  id: `lrn-${String(index + 1).padStart(3, "0")}`,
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
  type: seed.type,
  category: seed.category,
  ...learningDetail(seed.type, seed.language ?? "en"),
  ...(seed.author ? { authorPublisher: seed.author } : {}),
  ...(seed.platform ? { platform: seed.platform } : {}),
  accessType: seed.access,
  cost: seed.cost ?? "FREE",
  certificate: seed.certificate ?? "UNKNOWN",
  language: seed.language ?? "en",
  ...(seed.eventSlug ? { eventSlug: seed.eventSlug } : {}),
  ...(seed.slug === "sample-scholarship-application-ebook"
    ? { oldSlugs: ["sample-scholarship-ebook-old"] }
    : {}),
}));
