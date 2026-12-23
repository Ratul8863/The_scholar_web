import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  LearningAccessType,
  LearningRecord,
  LearningType,
  Visibility,
} from "@/shared/domain/public-content";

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
    title: "Sample Guide to Scholarship Applications",
    summary: "A synthetic e-book about planning scholarship applications.",
    type: "E-book",
    category: "E-books",
    access: "Public",
    author: "Sample Author",
    featured: true,
    priority: 1,
    image: "stackOfBooks",
  },
  {
    slug: "sample-webinar-ebook",
    title: "Sample Webinar Companion E-book",
    summary: "A synthetic e-book reserved for participants of a sample webinar.",
    type: "E-book",
    category: "E-books",
    access: "Webinar Exclusive",
    author: "Sample Author",
    featured: true,
    priority: 2,
    image: "booksOnTable",
    eventSlug: "sample-scholarship-application-webinar",
  },
  {
    slug: "sample-study-abroad-guide",
    title: "Sample Study Abroad Guide",
    summary: "A synthetic learning guide about preparing to study abroad.",
    type: "Guide",
    category: "Learning Guides",
    access: "Public",
    author: "Sample Editorial Team",
    featured: true,
    priority: 3,
    image: "libraryStudyTogether",
  },
  {
    slug: "sample-academic-writing-course",
    title: "Sample Academic Writing Course",
    summary: "A synthetic online course about academic writing.",
    type: "Course",
    category: "Online Courses",
    access: "External Resource",
    platform: "Sample Learning Platform",
    featured: true,
    priority: 4,
    image: "studentWriting",
    cost: "FREE",
    certificate: "UNKNOWN",
  },
  {
    slug: "sample-bangla-study-material",
    title: "নমুনা অধ্যয়ন সামগ্রী",
    summary: "উন্নয়ন পর্যালোচনার জন্য একটি নমুনা বাংলা অধ্যয়ন সামগ্রী।",
    type: "Study Material",
    category: "Study Materials",
    access: "Public",
    language: "bn",
    image: "libraryShelves",
  },
  {
    slug: "sample-draft-learning-resource",
    title: "Sample Draft Learning Resource",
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
const imageCycle: (PreviewImageKey | undefined)[] = [
  "stackOfBooks",
  "booksOnTable",
  "libraryReadingTable",
  undefined,
];

for (let index = 0; index < 15; index++) {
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
    slug: `sample-${entry.type.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    title: `Sample ${entry.category.replace(/s$/, "")} ${index + 1}`,
    summary: `A synthetic learning resource in ${entry.category}.`,
    type: entry.type,
    category: entry.category,
    access,
    author: "Sample Author",
    image: imageCycle[index % imageCycle.length],
    ...(access === "Webinar Exclusive"
      ? { eventSlug: "sample-scholarship-application-webinar" }
      : {}),
    ...(entry.type === "Course" || entry.type === "Platform"
      ? {
          cost: (["FREE", "PAID", "UNKNOWN"] as const)[index % 3],
          certificate: (["YES", "NO", "UNKNOWN"] as const)[index % 3],
          platform: "Sample Learning Platform",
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
