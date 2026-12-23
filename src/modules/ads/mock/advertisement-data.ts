import "server-only";
import { previewImages } from "@/shared/content/preview-images";
import type { Advertisement } from "@/shared/domain/public-content";

/**
 * Synthetic advertisement creatives for private frontend previews.
 * Advertisers are fictional and are not partners of The Scholar.
 * D09 remains pending for production placements.
 */
export const advertisements: Advertisement[] = [
  {
    id: "ad-home-banner",
    name: "Homepage banner preview",
    advertiser: "Sample Learning Studio",
    placement: "homepage-banner",
    headline: "Practise academic English with a sample study plan",
    description: "Synthetic advertisement creative for development review.",
    actionLabel: "Learn more",
    image: previewImages.libraryReadingTable,
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-home-secondary",
    name: "Homepage secondary preview",
    advertiser: "Harbour Language Centre",
    placement: "homepage-secondary",
    headline: "Sample language practice sessions for applicants",
    description: "Optional synthetic placement from a fictional advertiser.",
    actionLabel: "Learn more",
    image: previewImages.studentWriting,
    enabled: false,
    synthetic: true,
  },
  {
    id: "ad-right-rail",
    name: "Listing right rail preview",
    advertiser: "Northbridge Study Books",
    placement: "right-rail",
    headline: "Sample study guides for applications",
    description: "Synthetic advertisement creative from a fictional publisher.",
    actionLabel: "Learn more",
    image: previewImages.booksOnTable,
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-inline-mobile",
    name: "Listing inline preview",
    advertiser: "Meridian Writing Workshop",
    placement: "inline-mobile",
    headline: "Sample academic writing practice",
    description: "Synthetic advertisement creative from a fictional workshop.",
    actionLabel: "Learn more",
    image: previewImages.libraryStudyTogether,
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-detail-banner",
    name: "Detail banner preview",
    advertiser: "Lakeside Learning Library",
    placement: "detail-banner",
    headline: "Sample preparation resources for students",
    description: "Synthetic advertisement creative from a fictional library.",
    actionLabel: "Learn more",
    image: previewImages.libraryShelves,
    enabled: true,
    synthetic: true,
  },
];
