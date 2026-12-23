import type { ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { cn } from "@/shared/ui/lib/cn";

export type AdvertisementPlacementName =
  "right-rail" | "inline-mobile" | "homepage-banner" | "homepage-secondary" | "detail-banner";

type AdvertisementSlotProps = {
  placement: AdvertisementPlacementName;
  children?: ReactNode | undefined;
  className?: string | undefined;
  /** Distinguishes this landmark when a page shows more than one slot. */
  label?: string | undefined;
};

const placementNames: Record<AdvertisementPlacementName, string> = {
  "right-rail": "right rail",
  "inline-mobile": "inline",
  "homepage-banner": "homepage banner",
  "homepage-secondary": "homepage secondary placement",
  "detail-banner": "detail page",
};

/**
 * Layout foundation for advertisement placements.
 * The slot renders nothing when it has no creative, so an inactive placement disappears.
 * Campaign delivery belongs to a later phase, and production D09 remains pending.
 */
export function AdvertisementSlot({
  placement,
  children,
  className,
  label,
}: AdvertisementSlotProps) {
  if (!children) return null;
  const horizontal =
    placement === "homepage-banner" ||
    placement === "homepage-secondary" ||
    placement === "detail-banner";
  return (
    <aside
      aria-label={label ?? `${messages.common.advertisement}, ${placementNames[placement]}`}
      data-placement={placement}
      className={cn(
        horizontal ? "bg-surface-muted" : "border border-border bg-surface-muted p-3",
        placement === "right-rail" && "hidden xl:block",
        placement === "inline-mobile" && "xl:hidden",
        className,
      )}
    >
      <p
        className={cn(
          "text-[0.6875rem] font-semibold tracking-[0.14em] uppercase",
          horizontal
            ? "absolute top-3 left-5 z-10 text-foreground-muted-inverse sm:left-8 md:left-10 lg:left-12"
            : "mb-2 text-foreground-muted",
        )}
      >
        {messages.common.advertisement}
      </p>
      {children}
    </aside>
  );
}
