import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { messages } from "@/shared/content/messages";
import { cn } from "@/shared/ui/lib/cn";

type PaginationProps = {
  previousHref?: string | null | undefined;
  nextHref?: string | null | undefined;
  label?: string | undefined;
  className?: string | undefined;
};

const itemClass =
  "inline-flex min-h-11 items-center gap-2 rounded-sm border px-4 text-sm font-semibold transition-colors duration-150";

function PaginationLink({
  href,
  direction,
}: {
  href?: string | null | undefined;
  direction: "previous" | "next";
}) {
  const text = direction === "previous" ? messages.common.previous : messages.common.next;
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  const content = (
    <>
      {direction === "previous" ? <Icon aria-hidden="true" className="size-4" /> : null}
      {text}
      {direction === "next" ? <Icon aria-hidden="true" className="size-4" /> : null}
    </>
  );
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={cn(itemClass, "border-border bg-surface-muted text-foreground-muted")}
      >
        {content}
      </span>
    );
  }
  return (
    <Link
      prefetch={false}
      href={href}
      rel={direction}
      className={cn(
        itemClass,
        "border-border-strong bg-surface text-primary hover:border-primary hover:bg-surface-muted",
      )}
    >
      {content}
    </Link>
  );
}

/** Cursor pagination controls. Links are supplied by the listing that owns the cursor. */
export function Pagination({
  previousHref,
  nextHref,
  label = messages.common.pagination,
  className,
}: PaginationProps) {
  return (
    <nav aria-label={label} className={cn("flex items-center justify-between gap-3", className)}>
      <PaginationLink href={previousHref} direction="previous" />
      <PaginationLink href={nextHref} direction="next" />
    </nav>
  );
}
