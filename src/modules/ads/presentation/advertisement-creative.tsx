import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Advertisement } from "@/shared/domain/public-content";
import { AdvertisementSlot } from "@/shared/ui/advertisement-slot";

/**
 * Synthetic horizontal advertisement.
 * The creative is not a link during the preview, so it cannot be mistaken for
 * a campaign destination. It is distinct from content cards.
 */
export function HomepageAdvertisement({
  advertisement,
  placement,
}: {
  advertisement: Advertisement | null;
  placement: "homepage-banner" | "homepage-secondary";
}) {
  if (!advertisement) return null;
  const secondary = placement === "homepage-secondary";
  return (
    <AdvertisementSlot
      placement={placement}
      className="relative overflow-hidden bg-surface-inverse"
    >
      <div
        className={
          advertisement.image
            ? "on-inverse relative grid bg-surface-inverse text-foreground-inverse md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]"
            : "on-inverse relative grid bg-surface-inverse text-foreground-inverse"
        }
      >
        <div className="flex flex-col justify-center gap-5 px-5 pt-10 pb-7 sm:px-8 md:py-8 md:pl-10 lg:flex-row lg:items-center lg:gap-10 lg:px-12 lg:py-9">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium tracking-[0.04em] text-foreground-muted-inverse">
              {advertisement.advertiser} · Synthetic creative
            </p>
            <p className="mt-1.5 font-heading text-2xl leading-tight font-bold tracking-[-0.02em] md:text-[1.75rem]">
              {advertisement.headline}
            </p>
            <p className="mt-1.5 text-sm text-foreground-muted-inverse">
              {advertisement.description}
            </p>
          </div>
          <span
            aria-disabled="true"
            className={
              secondary
                ? "inline-flex min-h-11 w-fit items-center gap-2 border border-accent px-5 text-sm font-semibold text-foreground-inverse"
                : "inline-flex min-h-11 w-fit items-center gap-2 rounded-sm border border-accent bg-accent px-5 text-sm font-semibold text-accent-foreground"
            }
          >
            {advertisement.actionLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </span>
        </div>
        {advertisement.image ? (
          <div className="relative hidden min-h-40 md:block">
            <Image
              src={advertisement.image.src}
              alt=""
              fill
              sizes="416px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </AdvertisementSlot>
  );
}
