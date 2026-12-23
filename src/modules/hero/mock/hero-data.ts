import "server-only";
import { previewImages } from "@/shared/content/preview-images";
import type { HeroSlide } from "@/shared/domain/public-content";

/** Synthetic hero slides for the private frontend preview. */
export const heroSlides: HeroSlide[] = [
  {
    id: "hero-1",
    title: "Global education and opportunities for",
    emphasis: "ambitious learners",
    subtitle:
      "Find scholarships, exchange programs, research opportunities and learning resources to take your next step worldwide.",
    desktopImage: previewImages.heroStudentsBuilding,
    mobileImage: previewImages.heroStudentsBuilding,
    ctaLabel: "Explore Scholarships",
    ctaUrl: "/scholarships",
    priority: 1,
    enabled: true,
  },
  {
    id: "hero-2",
    title: "Learning resources and guidance for",
    emphasis: "your next step",
    subtitle:
      "Browse free e-books, learning guides, online courses and articles prepared to support your studies.",
    desktopImage: previewImages.heroCampusCourtyard,
    mobileImage: previewImages.heroCampusCourtyard,
    ctaLabel: "Browse Free Learning",
    ctaUrl: "/learning",
    priority: 2,
    enabled: true,
  },
];

/** Fallback used when no hero slide is active. */
export const fallbackHero = {
  title: "Global education and opportunities for",
  emphasis: "ambitious learners",
  subtitle:
    "Find scholarships, exchange programs, research opportunities and learning resources to take your next step worldwide.",
};
