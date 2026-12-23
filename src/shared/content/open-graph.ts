import type { Metadata } from "next";
import type { PublicImage } from "@/shared/domain/public-content";

/** Open Graph fields for a detail page. Title and description come from the page metadata. */
export function detailOpenGraph(
  image: PublicImage | undefined,
  type: "website" | "article" = "website",
): NonNullable<Metadata["openGraph"]> {
  return {
    siteName: "The Scholar",
    type,
    ...(image ? { images: [{ url: image.src, alt: image.alt }] } : {}),
  };
}
