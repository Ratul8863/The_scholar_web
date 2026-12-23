import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Advertisement } from "@/shared/domain/public-content";
import { AdvertisementSlot } from "@/shared/ui/advertisement-slot";
import { cn } from "@/shared/ui/lib/cn";

/**
 * Static demonstration creatives. Advertisers are fictional.
 * Each creative carries its own colors, so it never looks like editorial content.
 * Links use the reserved example.com address.
 */
function Creative({
  advertisement,
  format,
}: {
  advertisement: Advertisement;
  format: "wide" | "tall" | "compact";
}) {
  const { theme, image } = advertisement;
  return (
    <a
      href="https://example.com/synthetic-advertiser"
      target="_blank"
      rel="sponsored noopener noreferrer"
      style={{ backgroundColor: theme.surface, color: theme.ink }}
      className={cn(
        "group grid overflow-hidden rounded-md",
        format === "wide" && image && "md:grid-cols-[minmax(0,1fr)_minmax(0,38%)]",
        format === "compact" && image && "grid-cols-[minmax(0,1fr)_34%]",
      )}
    >
      <span
        className={cn(
          "flex min-w-0 flex-col",
          format === "wide" && "px-6 py-7 md:px-10 md:py-9",
          format === "tall" && "order-2 px-5 pt-5 pb-6",
          format === "compact" && "px-5 py-5",
        )}
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.accent }}
            className="size-3 rounded-full"
          />
          {advertisement.advertiser}
        </span>
        <span
          className={cn(
            "mt-3 block font-bold tracking-[-0.02em] text-balance",
            format === "wide"
              ? "max-w-[24ch] text-[1.625rem] leading-[1.15] md:text-[2.125rem]"
              : "text-xl leading-snug",
          )}
        >
          {advertisement.headline}
        </span>
        <span className={cn("mt-2 block text-sm", format === "wide" && "max-w-md md:text-base")}>
          {advertisement.description}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4",
            format === "compact" ? "mt-3" : "mt-5",
          )}
        >
          {advertisement.actionLabel}
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only"> (opens a demonstration address in a new tab)</span>
        </span>
      </span>
      {image ? (
        <span
          className={cn(
            "relative block",
            format === "wide" && "hidden min-h-56 md:block",
            format === "tall" && "order-1 aspect-[5/4]",
          )}
        >
          <Image
            src={image.src}
            alt=""
            fill
            sizes={
              format === "wide"
                ? "(min-width: 1280px) 470px, 38vw"
                : format === "tall"
                  ? "320px"
                  : "240px"
            }
            className="object-cover"
          />
        </span>
      ) : null}
    </a>
  );
}

export function HomepageAdvertisement({
  advertisement,
  placement,
}: {
  advertisement: Advertisement | null;
  placement: "homepage-banner" | "homepage-secondary";
}) {
  if (!advertisement) return null;
  return (
    <AdvertisementSlot placement={placement}>
      <Creative advertisement={advertisement} format="wide" />
    </AdvertisementSlot>
  );
}

export function RailAdvertisement({
  advertisement,
  context = "listing",
}: {
  advertisement: Advertisement | null;
  context?: "listing" | "detail";
}) {
  if (!advertisement) return null;
  return (
    <AdvertisementSlot
      placement="right-rail"
      className={
        context === "detail" ? "sticky top-6 hidden lg:block" : "sticky top-6 hidden xl:block"
      }
    >
      <Creative advertisement={advertisement} format="tall" />
    </AdvertisementSlot>
  );
}

export function InlineAdvertisement({ advertisement }: { advertisement: Advertisement | null }) {
  if (!advertisement) return null;
  return (
    <AdvertisementSlot placement="inline-mobile" className="py-6">
      <Creative advertisement={advertisement} format="compact" />
    </AdvertisementSlot>
  );
}

/** Follows the main content on small screens, where the sidebar placement is not shown. */
export function DetailAdvertisement({ advertisement }: { advertisement: Advertisement | null }) {
  if (!advertisement) return null;
  return (
    <AdvertisementSlot placement="detail-banner" className="lg:hidden">
      <Creative advertisement={advertisement} format="wide" />
    </AdvertisementSlot>
  );
}
