import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { PublicImage } from "@/shared/domain/public-content";
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";

export function DetailIntro({
  breadcrumbs,
  label,
  title,
  summary,
  image,
  language,
  children,
}: {
  breadcrumbs: BreadcrumbItem[];
  label?: string | undefined;
  title: string;
  summary: string;
  image?: PublicImage | undefined;
  language?: string | undefined;
  children?: ReactNode;
}) {
  return (
    <header className="bg-surface-muted">
      <Container className="py-6 md:py-10">
        <Breadcrumb items={breadcrumbs} />
        <div
          className={cn(
            "mt-3 grid gap-8",
            image && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center",
          )}
        >
          <div className="min-w-0" lang={language}>
            {label ? (
              <p className="mb-3 text-base font-semibold text-foreground-muted">{label}</p>
            ) : null}
            <h1 className="max-w-[22ch] font-display text-[clamp(2.25rem,1.5rem+2.5vw,4rem)] leading-[1.04] text-primary">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              {summary}
            </p>
            {children}
          </div>
          {image ? (
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1200px) 504px, (min-width: 1024px) 42vw, calc(100vw - 2rem)"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </header>
  );
}

export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-border">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-3 py-3 text-sm"
        >
          <dt className="text-foreground-muted">{item.label}</dt>
          <dd className="font-medium text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailSection({
  id,
  title,
  children,
  language,
}: {
  id: string;
  title: string;
  children: ReactNode;
  language?: string;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-border py-7" lang={language}>
      <h2 id={id} className="font-display text-xl text-primary md:text-2xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-foreground">{children}</div>
    </section>
  );
}

/** Prefers items from the matching group and fills the remaining places with other public items. */
export function selectRelated<T extends { id: string; slug: string }>(
  currentSlug: string,
  groups: ({ state: "ok"; page: { items: T[] } } | { state: string })[],
  count = 3,
) {
  const candidates = groups
    .flatMap((group) => (group.state === "ok" && "page" in group ? group.page.items : []))
    .filter((item) => item.slug !== currentSlug);
  return candidates
    .filter((item, index) => candidates.findIndex((other) => other.id === item.id) === index)
    .slice(0, count);
}

export function RelatedContent({
  title,
  items,
}: {
  title: string;
  items: {
    id: string;
    href: string;
    title: string;
    meta: string;
    image?: PublicImage | undefined;
    language?: string | undefined;
  }[];
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="bg-surface-muted py-12 md:py-16">
      <Container>
        <h2
          id="related-heading"
          className="font-display text-[clamp(1.875rem,1.4rem+1.2vw,2.5rem)] leading-tight text-primary"
        >
          {title}
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="group relative">
              {item.image ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-border">
                  <Image
                    src={item.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-background text-sm text-foreground-muted ring-1 ring-border ring-inset">
                  Image unavailable
                </div>
              )}
              <p className="mt-4 text-sm text-foreground-muted">{item.meta}</p>
              <h3
                lang={item.language}
                className="mt-1 font-heading text-lg leading-snug font-bold text-primary"
              >
                <Link
                  prefetch={false}
                  href={item.href}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
                >
                  {item.title}
                </Link>
              </h3>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ExternalAction({
  href,
  label,
  disabledMessage,
}: {
  href?: string | undefined;
  label: string;
  disabledMessage?: string | undefined;
}) {
  if (!href || disabledMessage) {
    return (
      <p className="bg-surface-muted px-4 py-3 text-sm font-semibold text-foreground">
        {disabledMessage ?? label}
      </p>
    );
  }
  return (
    <div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-4 text-center text-sm leading-snug font-semibold text-primary-foreground hover:bg-primary-hover"
      >
        {label}
        <ArrowUpRight aria-hidden="true" className="size-4" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p className="mt-2 text-xs text-foreground-muted">
        Demonstration only. The destination uses the reserved example.com address and is not a real
        application.
      </p>
    </div>
  );
}

export function formatDate(value: string | undefined, timeZone = "UTC") {
  if (!value) return undefined;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(new Date(value));
}

export function formatDateTime(value: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).format(new Date(value));
}
