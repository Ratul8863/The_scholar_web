import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { messages } from "@/shared/content/messages";

export type BreadcrumbItem = {
  label: string;
  href?: string | undefined;
};

export function Breadcrumb({
  items,
  label = messages.common.breadcrumb,
  inverse = false,
}: {
  items: readonly BreadcrumbItem[];
  label?: string;
  inverse?: boolean;
}) {
  return (
    <nav aria-label={label}>
      <ol
        className={`flex flex-wrap items-center gap-1 text-sm ${inverse ? "text-foreground-muted-inverse" : "text-foreground-muted"}`}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li className="min-w-0">
                {item.href && !last ? (
                  <Link
                    prefetch={false}
                    href={item.href}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={last ? "page" : undefined}
                    className="inline-flex min-h-11 items-center break-words"
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {last ? null : (
                <li aria-hidden="true">
                  <ChevronRight className="size-4" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
