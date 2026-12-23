import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type { ArticleCategory, ArticleRecord, Visibility } from "@/shared/domain/public-content";
import { articleCategories } from "@/shared/domain/taxonomy";

/** Synthetic articles for private frontend previews. */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  tags: string[];
  author: string;
  publishedAt: string;
  featured?: boolean;
  image?: PreviewImageKey | undefined;
  language?: "en" | "bn";
  visibility?: Visibility;
};

const seeds: Seed[] = [
  {
    slug: "sample-guide-preparing-scholarship-applications",
    title: "Preparing a scholarship application: a sample guide",
    summary:
      "A synthetic guide that walks through documents, references and timelines when planning an application.",
    category: "Guides",
    tags: ["applications", "scholarships"],
    author: "Sample Editorial Team",
    publishedAt: "2026-12-10T06:00:00Z",
    featured: true,
    image: "libraryStudyTogether",
  },
  {
    slug: "sample-article-choosing-a-study-destination",
    title: "Questions to ask when choosing a study destination",
    summary: "A synthetic article about comparing courses, costs and living arrangements.",
    category: "Articles",
    tags: ["study abroad"],
    author: "Sample Author",
    publishedAt: "2026-12-04T06:00:00Z",
    image: "studentsWithBooks",
  },
  {
    slug: "sample-announcement-learning-resources",
    title: "Sample announcement: new learning resources",
    summary: "A synthetic announcement used to demonstrate the announcements category.",
    category: "Announcements",
    tags: ["learning"],
    author: "Sample Editorial Team",
    publishedAt: "2026-11-28T06:00:00Z",
    image: "stackOfBooks",
  },
  {
    slug: "sample-educational-resource-academic-writing",
    title: "Academic writing basics for new students",
    summary: "A synthetic educational resource about structure, citation and revision.",
    category: "Educational Resources",
    tags: ["writing"],
    author: "Sample Author",
    publishedAt: "2026-11-20T06:00:00Z",
    image: "studentWriting",
  },
  {
    slug: "sample-bangla-article",
    title: "নমুনা নিবন্ধ: বিদেশে পড়াশোনার প্রস্তুতি",
    summary: "উন্নয়ন পর্যালোচনার জন্য একটি নমুনা বাংলা নিবন্ধ।",
    category: "Articles",
    tags: ["বাংলা"],
    author: "নমুনা লেখক",
    publishedAt: "2026-11-12T06:00:00Z",
    language: "bn",
    image: "libraryShelves",
  },
  {
    slug: "sample-article-without-thumbnail",
    title: "Sample article without a thumbnail image",
    summary: "A synthetic article used to check the missing-image treatment.",
    category: "Articles",
    tags: ["layout"],
    author: "Sample Author",
    publishedAt: "2026-11-02T06:00:00Z",
  },
  {
    slug: "sample-draft-article",
    title: "Sample draft article",
    summary: "A synthetic draft that must not appear publicly.",
    category: "Articles",
    tags: [],
    author: "Sample Author",
    publishedAt: "2026-11-01T06:00:00Z",
    visibility: "DRAFT_ONLY",
  },
];

for (let index = 0; index < 10; index++) {
  const category = articleCategories[index % articleCategories.length]!;
  seeds.push({
    slug: `sample-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    title: `Sample ${category.replace(/s$/, "")} ${index + 1}: notes for students`,
    summary: `A synthetic item in the ${category} category.`,
    category,
    tags: ["students", index % 2 === 0 ? "planning" : "resources"],
    author: "Sample Author",
    publishedAt: `2026-${String(10 - (index % 9)).padStart(2, "0")}-15T06:00:00Z`,
    image: index % 3 === 0 ? "libraryReadingTable" : index % 3 === 1 ? "booksOnTable" : undefined,
  });
}

export const articleRecords: ArticleRecord[] = seeds.map((seed, index) => ({
  id: `art-${String(index + 1).padStart(3, "0")}`,
  slug: seed.slug,
  title: seed.title,
  summary: seed.summary,
  visibility: seed.visibility ?? "PUBLISHED",
  deleted: false,
  featured: seed.featured ?? false,
  sortPriority: 100 + index,
  publishedAt: seed.publishedAt,
  ...(seed.image ? { image: previewImages[seed.image] } : {}),
  synthetic: true,
  category: seed.category,
  tags: seed.tags,
  authorName: seed.author,
  language: seed.language ?? "en",
  ...(seed.slug === "sample-guide-preparing-scholarship-applications"
    ? { oldSlugs: ["sample-scholarship-guide-old"] }
    : {}),
  body:
    seed.language === "bn"
      ? [
          "এই নিবন্ধটি উন্নয়ন পর্যালোচনার জন্য তৈরি একটি নমুনা। এটি কোনো বাস্তব কর্মসূচি, প্রতিষ্ঠান বা সুযোগের বর্ণনা নয়।",
          "## প্রস্তুতি শুরু করুন",
          "পড়াশোনার লক্ষ্য, পছন্দের বিষয় এবং সম্ভাব্য গন্তব্য আগে থেকে লিখে রাখলে পরবর্তী সিদ্ধান্তগুলো সহজ হয়।",
          "প্রয়োজনীয় কাগজপত্রের একটি তালিকা তৈরি করুন এবং প্রতিটি কাজের জন্য সময় নির্ধারণ করুন।",
          "## তথ্য যাচাই করুন",
          "আবেদনের আগে প্রতিটি সুযোগের মূল উৎস থেকে যোগ্যতা, সময়সীমা এবং প্রয়োজনীয় নথি যাচাই করা উচিত।",
          "অজানা তথ্যকে নিশ্চিত তথ্য হিসেবে ধরে নেওয়া উচিত নয়।",
          "## সময় পরিকল্পনা",
          "সুপারিশপত্র, লেখা ও নথি প্রস্তুত করতে কয়েক সপ্তাহ লাগতে পারে। তাই সময়সীমার আগেই কাজ ভাগ করে নেওয়া সহায়ক।",
        ]
      : [
          "This is synthetic article text prepared for development review of the reading layout.",
          "It does not describe a real program, institution or opportunity.",
          "## Start with a clear plan",
          "Write down your study goals, preferred subjects and the kinds of opportunities you want to compare. A short plan makes later choices easier to review.",
          "Keep a list of documents, questions and dates in one place so that preparation stays organized.",
          "## Check the original information",
          "Before relying on a listing, review the original source for eligibility, deadlines and required documents. Information can change, and an unknown detail should remain marked as unknown.",
          "Compare funding descriptions carefully. Funding described as fully funded, partially funded or unknown should be read according to the information that is actually provided.",
          "## Leave time for preparation",
          "References, written statements and supporting documents can take several weeks to prepare. Dividing the work into smaller steps helps you avoid leaving everything until the deadline.",
          "Review each draft for clarity, and ask someone you trust to read it before submission.",
        ],
}));
