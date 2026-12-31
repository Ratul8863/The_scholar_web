import "server-only";
import { previewImages } from "@/shared/content/preview-images";
import type { HeroSlide } from "@/shared/domain/public-content";

/** Hero slides for the private frontend preview. Photography is illustrative. */
export const heroSlides: HeroSlide[] = [
  {
    id: "hero-1",
    title: "The world is yours",
    emphasis: "to explore.",
    subtitle:
      "Find scholarships, exchange programs, research opportunities and free learning, gathered in one place for students everywhere.",
    desktopImage: previewImages.heroLibraryHall,
    mobileImage: previewImages.heroGraduateSmile,
    gallery: [
      previewImages.heroNightSkyline,
      previewImages.heroFriendsSquare,
      previewImages.heroGraduateSmile,
      previewImages.heroLibraryHall,
      previewImages.heroCityCrossing,
      previewImages.heroTravellersMap,
    ],
    ctaLabel: "Explore Scholarships",
    ctaUrl: "/scholarships",
    priority: 1,
    enabled: true,
  },
  {
    id: "hero-2",
    title: "Learn something new,",
    emphasis: "wherever you are.",
    subtitle:
      "Read free e-books and guides, follow online courses and join live sessions that support your studies.",
    desktopImage: previewImages.libraryLongAisle,
    mobileImage: previewImages.studentHoodie,
    gallery: [
      previewImages.libraryLongAisle,
      previewImages.studentsCollaborating,
      previewImages.studentHoodie,
      previewImages.libraryStudyTogether,
      previewImages.studentStaircase,
      previewImages.libraryGalleries,
    ],
    ctaLabel: "Browse Free Learning",
    ctaUrl: "/learning",
    priority: 2,
    enabled: true,
  },
];

/** Fallback used when no hero slide is active. */
export const fallbackHero = {
  title: "The world is yours",
  emphasis: "to explore.",
  subtitle:
    "Find scholarships, exchange programs, research opportunities and free learning, gathered in one place for students everywhere.",
};
