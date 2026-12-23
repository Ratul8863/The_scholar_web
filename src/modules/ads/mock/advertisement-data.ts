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
    advertiser: "Tandem & Tide Languages",
    placement: "homepage-banner",
    headline: "Speak with confidence before your first seminar",
    description: "Small-group academic English practice, taught live online in the evenings.",
    actionLabel: "See class times",
    image: previewImages.learnerHeadphones,
    theme: { surface: "#0d4a43", ink: "#ffffff", accent: "#ff9b71" },
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-home-secondary",
    name: "Homepage secondary preview",
    advertiser: "Wayfare Luggage",
    placement: "homepage-secondary",
    headline: "One suitcase. A whole semester.",
    description: "Lightweight luggage made for long stays and short connections.",
    actionLabel: "View the collection",
    image: previewImages.airportFriends,
    theme: { surface: "#8f2f1b", ink: "#ffffff", accent: "#ffd3b0" },
    enabled: false,
    synthetic: true,
  },
  {
    id: "ad-right-rail",
    name: "Listing right rail and detail sidebar preview",
    advertiser: "Foxglove Paper",
    placement: "right-rail",
    headline: "Notebooks made for long reading lists",
    description: "Lay-flat binding and 120 gsm paper.",
    actionLabel: "Browse notebooks",
    image: previewImages.deskGlassesNotebook,
    theme: { surface: "#e3d6ee", ink: "#35143f", accent: "#7a2f8f" },
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-inline-mobile",
    name: "Listing inline preview",
    advertiser: "Pencil & Proof",
    placement: "inline-mobile",
    headline: "A second reader for your personal statement",
    description: "Line-by-line feedback within three days.",
    actionLabel: "How it works",
    image: previewImages.pencilDrawing,
    theme: { surface: "#f7d9cb", ink: "#44190c", accent: "#c2461f" },
    enabled: true,
    synthetic: true,
  },
  {
    id: "ad-detail-banner",
    name: "Detail page preview",
    advertiser: "Weekday Planner",
    placement: "detail-banner",
    headline: "Every deadline on one calm page",
    description: "A paper planner for application season.",
    actionLabel: "See inside",
    image: previewImages.deskBlueNotebook,
    theme: { surface: "#cfe8ee", ink: "#0a3947", accent: "#0f7f9b" },
    enabled: true,
    synthetic: true,
  },
];
