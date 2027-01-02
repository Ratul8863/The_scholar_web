import type { PublicImage } from "@/shared/domain/public-content";

/**
 * Poster extracted from the owner-supplied Event.pdf, then saved as JPEG.
 * The original PDF stays in Docs and srs/Event/Event.pdf.
 */
export const careerReadinessWebinarPoster: PublicImage = {
  src: "/media/events/career-readiness-and-linkedin-mastery-webinar-2026.jpg",
  alt: "Poster for Career Readiness and LinkedIn Mastery Webinar 2026",
  width: 1672,
  height: 941,
};

export function showsFullEventPoster(src: string | undefined): boolean {
  return src === careerReadinessWebinarPoster.src;
}
