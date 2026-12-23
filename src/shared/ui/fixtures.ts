import type {
  ArticleCardProps,
  EbookCardProps,
  EventCardProps,
  OpportunityCardProps,
  ScholarshipCardProps,
} from "@/shared/ui/cards";

/**
 * Synthetic development fixtures for the design-system preview.
 * Every title identifies itself as a sample. None of these records is real.
 */
export const scholarshipFixtures: ScholarshipCardProps[] = [
  {
    title: "Sample scholarship A",
    href: "/design-system#scholarship-cards",
    summary: "Synthetic summary used only to demonstrate card layout and spacing.",
    organization: "Sample organization",
    country: "Sample country",
    academicLevel: "Undergraduate",
    degreeType: "Bachelor's",
    funding: "Fully Funded",
    deadline: "Sample deadline",
    status: "open",
    fixture: true,
  },
  {
    title: "Sample scholarship B with a longer title to check wrapping on narrow screens",
    href: "/design-system#scholarship-cards",
    summary: "Synthetic summary showing unknown funding and an unknown deadline.",
    organization: "Sample organization",
    academicLevel: "Master's",
    degreeType: "Master's",
    status: "unknown",
    fixture: true,
  },
];

export const opportunityFixtures: OpportunityCardProps[] = [
  {
    title: "Sample opportunity A",
    href: "/design-system#opportunity-cards",
    category: "Exchange Programs",
    organization: "Sample organization",
    country: "Sample country",
    funding: "Unknown",
    deadline: "Sample deadline",
    status: "closing-soon",
    fixture: true,
  },
  {
    title: "Sample opportunity B",
    href: "/design-system#opportunity-cards",
    category: "Research Grants",
    organization: "Sample organization",
    funding: "Partially Funded",
    status: "upcoming",
    fixture: true,
  },
];

export const eventFixtures: EventCardProps[] = [
  {
    title: "Sample webinar",
    href: "/design-system#event-cards",
    category: "Webinars",
    dateLabel: "Sample date and time",
    format: "Online",
    status: "registration-open",
    summary: "Synthetic event summary for layout review.",
    fixture: true,
  },
  {
    title: "Sample workshop",
    href: "/design-system#event-cards",
    category: "Workshops",
    dateLabel: "Sample date and time",
    format: "Offline",
    status: "cancelled",
    fixture: true,
  },
];

export const articleFixtures: ArticleCardProps[] = [
  {
    title: "Sample article",
    href: "/design-system#article-cards",
    category: "Guides",
    author: "Sample author",
    dateLabel: "Sample date",
    summary: "Synthetic article summary for layout review.",
    fixture: true,
  },
  {
    title: "নমুনা নিবন্ধ: বাংলা লেখা পরীক্ষা",
    href: "/design-system#article-cards",
    category: "Articles",
    summary: "এটি শুধুমাত্র বাংলা ফন্ট যাচাইয়ের জন্য একটি নমুনা লেখা।",
    fixture: true,
  },
];

export const ebookFixtures: EbookCardProps[] = [
  {
    title: "Sample e-book",
    href: "/design-system#ebook-cards",
    author: "Sample author",
    access: "Webinar Exclusive",
    summary: "Synthetic e-book summary for layout review.",
    fixture: true,
  },
  {
    title: "Sample public e-book",
    href: "/design-system#ebook-cards",
    author: "Sample author",
    access: "Public",
    fixture: true,
  },
];
