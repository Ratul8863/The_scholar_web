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
 * The label sits outside the creative, which keeps it readable on any advertiser color.
 * Campaign delivery belongs to a later phase, and production D09 remains pending.
 */
export function AdvertisementSlot({
  placement,
  children,
  className,
  label,
}: AdvertisementSlotProps) {
  if (!children) return null;
  return (
    <aside
      aria-label={label ?? `${messages.common.advertisement}, ${placementNames[placement]}`}
      data-placement={placement}
      className={cn(className)}
    >
      <p className="mb-2 flex flex-wrap justify-between gap-x-4 text-xs text-foreground-muted">
        <span className="font-semibold">{messages.common.advertisement}</span>
        <span>Fictional advertiser</span>
      </p>
      {children}
    </aside>
  );
}
