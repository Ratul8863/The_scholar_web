import "server-only";
import type { ApplicationStatus, PublicDeadline, Visibility } from "@/shared/domain/public-content";

const DAY = 24 * 60 * 60 * 1000;
const CLOSING_SOON_DAYS = 14;

export function isPubliclyVisible(
  record: {
    visibility: Visibility;
    deleted: boolean;
    publishedAt: string;
  },
  now: Date,
): boolean {
  return (
    record.visibility === "PUBLISHED" &&
    !record.deleted &&
    Date.parse(record.publishedAt) <= now.getTime()
  );
}

/** Deadline status computed from the deadline structure at request time. */
export function applicationStatus(deadline: PublicDeadline, now: Date): ApplicationStatus {
  if (deadline.mode === "ROLLING") return "rolling";
  if (deadline.mode === "UNKNOWN") return "unknown";
  if (deadline.opensAt && Date.parse(deadline.opensAt) > now.getTime()) return "upcoming";
  if (!deadline.deadlineAt) return "unknown";
  const remaining = Date.parse(deadline.deadlineAt) - now.getTime();
  if (remaining < 0) return "closed";
  if (remaining <= CLOSING_SOON_DAYS * DAY) return "closing-soon";
  return "open";
}

/**
 * BR-10 eligibility for homepage and globe selections:
 * open or closing soon, plus explicitly rolling open records.
 * Unknown and upcoming records are excluded.
 */
export function isActiveForHomepage(status: ApplicationStatus): boolean {
  return status === "open" || status === "closing-soon" || status === "rolling";
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function deadlineLabel(deadline: PublicDeadline): string {
  if (deadline.mode === "ROLLING") return "Rolling";
  if (deadline.mode === "UNKNOWN" || !deadline.deadlineAt) return "Unknown";
  return dateFormatter.format(new Date(deadline.deadlineAt));
}

/** Whole days until a deadline, for records that are closing soon. */
export function daysLeftLabel(deadlineAt: string | undefined, now: Date): string | undefined {
  if (!deadlineAt) return undefined;
  const remaining = Date.parse(deadlineAt) - now.getTime();
  if (!(remaining >= 0)) return undefined;
  const days = Math.floor(remaining / DAY);
  if (days === 0) return "Less than a day left";
  return days === 1 ? "1 day left" : `${days} days left`;
}

export const statusLabels: Record<ApplicationStatus, string> = {
  open: "Open",
  "closing-soon": "Closing soon",
  upcoming: "Upcoming",
  closed: "Closed",
  unknown: "Unknown",
  rolling: "Rolling",
};
