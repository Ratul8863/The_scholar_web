import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { showsFullEventPoster } from "@/shared/content/owner-event-images";
import type { PublicImage } from "@/shared/domain/public-content";
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/breadcrumb";
import { BookCover } from "@/shared/ui/book-cover";
import { Container } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";

const titleClass =
  "font-display text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1.02] tracking-[-0.015em]";

/** Vertical focus for photographs whose subject sits near the top or bottom of the frame. */
const wideFocus: Record<string, string> = {
  "intern-with-laptop": "50% 12%",
  "office-team": "50% 82%",
  "laboratory-samples": "50% 8%",
  "student-staircase": "50% 4%",
  "speaker-on-stage": "50% 4%",
  "hero-travellers-map": "50% 85%",
  "engineering-team-portrait": "50% 8%",
};

function focusFor(src: string) {
  return wideFocus[src.replace(/^.*\/|\.\w+$/g, "")] ?? "50% 35%";
}

/**
 * Three openings keep the templates distinct.
 * "split" lets the photograph reach the page edge, "wide" places it under the title,
 * and "date" leads with the day of an event.
 */
export function DetailIntro({
  variant,
  breadcrumbs,
  label,
  title,
  summary,
  image,
  date,
  children,
}: {
  variant: "split" | "wide" | "date";
  breadcrumbs: BreadcrumbItem[];
  label: string;
  title: string;
  summary: string;
  image?: PublicImage | undefined;
  date?: { iso: string; day: string; month: string } | undefined;
  children?: ReactNode;
}) {
  if (variant === "wide") {
    return (
      <header className="pt-5 md:pt-8">
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <h1 className={cn(titleClass, "max-w-[16ch] text-primary")}>{title}</h1>
            <div className="lg:pb-2">
              <p className="text-[0.9375rem] text-foreground-muted">{label}</p>
              <p className="mt-2 text-lg leading-relaxed">{summary}</p>
            </div>
          </div>
          {children}
        </Container>
        {image ? (
          <Container className="mt-8 md:mt-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-sand sm:aspect-[21/9]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                fetchPriority="high"
                quality={60}
                sizes="(min-width: 1760px) 1440px, (min-width: 1280px) calc(100vw - 6rem), calc(100vw - 2rem)"
                className="object-cover"
                style={{ objectPosition: focusFor(image.src) }}
              />
            </div>
          </Container>
        ) : null}
      </header>
    );
  }
  const dark = variant === "date";
  return (
    <header
      className={cn(
        "relative",
        dark ? "on-inverse bg-surface-inverse text-foreground-inverse" : "bg-surface-muted",
      )}
    >
      <Container className="relative z-10">
        <div
          className={cn(
            "flex flex-col justify-center py-5 pb-10 md:py-10 lg:min-h-[32rem]",
            image && !showsFullEventPoster(image.src) && "lg:w-[56%] lg:pr-14",
          )}
        >
          <Breadcrumb items={breadcrumbs} inverse={dark} />
          {date ? (
            <time
              dateTime={date.iso}
              className="mt-4 font-display text-[clamp(3rem,2rem+4vw,6rem)] leading-none text-accent"
            >
              {date.day} {date.month}
            </time>
          ) : null}
          <h1
            className={cn(
              titleClass,
              "mt-4 max-w-[18ch]",
              dark ? "text-[clamp(2rem,1.4rem+2vw,3.5rem)] leading-[1.05]" : "text-primary",
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              "mt-5 text-[0.9375rem]",
              dark ? "text-foreground-muted-inverse" : "text-foreground-muted",
            )}
          >
            {label}
          </p>
          <p
            className={cn(
              "mt-2 max-w-xl text-lg leading-relaxed",
              dark && "text-foreground-inverse",
            )}
          >
            {summary}
          </p>
          {children}
        </div>
      </Container>
      {image ? (
        showsFullEventPoster(image.src) ? (
          <Container className="relative z-10 pb-10 md:pb-14">
            <div className="relative mx-auto aspect-[1672/941] w-full max-w-4xl overflow-hidden rounded-lg bg-white">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                fetchPriority="high"
                quality={75}
                sizes="(min-width: 1024px) 56rem, calc(100vw - 2rem)"
                className="object-contain"
              />
            </div>
          </Container>
        ) : (
          <div className="relative h-64 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              fetchPriority="high"
              quality={60}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        )
      ) : null}
    </header>
  );
}

/**
 * Facts and the main action come first in the document, so small screens show them before the
 * article text. They move to the second column from the large breakpoint.
 */
export function DetailLayout({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <Container className="grid gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-20 lg:py-20">
      <div className="flex flex-col gap-12 lg:col-start-2 lg:row-start-1">{sidebar}</div>
      <div className="min-w-0 space-y-12 lg:col-start-1 lg:row-start-1 lg:space-y-14">
        {children}
      </div>
    </Container>
  );
}

export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-3 py-2.5 text-[0.9375rem]"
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
    <section aria-labelledby={id} lang={language}>
      <h2
        id={id}
        className="font-display text-[1.75rem] leading-tight text-primary md:text-[2.125rem]"
      >
        {title}
      </h2>
      <div className="mt-4 max-w-[42rem] space-y-4 text-[1.0625rem] leading-[1.7] text-foreground">
        {children}
      </div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-foreground-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Numbered steps. An item ending with a colon, such as "University Recommendation:",
 * introduces a separate route, so it is shown as a heading and numbering restarts.
 */
export function Steps({ items }: { items: string[] }) {
  const isHeading = (item: string | undefined) => item?.endsWith(":") ?? false;
  return (
    <ol className="list-decimal space-y-3 pl-6 marker:font-display marker:text-primary">
      {items.map((item, index) =>
        isHeading(item) ? (
          <li
            key={`${index}-${item}`}
            className={cn("-ml-6 block font-semibold", index > 0 && "pt-3")}
          >
            {item.slice(0, -1)}
          </li>
        ) : (
          <li
            key={`${index}-${item}`}
            value={isHeading(items[index - 1]) ? 1 : undefined}
            className="pl-2"
          >
            {item}
          </li>
        ),
      )}
    </ol>
  );
}

/** Text split into paragraphs at blank lines. */
export function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
    </>
  );
}

export function SourceAndVerification({
  status,
  verifiedAt,
  sourceUrl,
  officialUrl,
  sourceLabel,
  sourceUpdated,
  fromSourceNotes,
}: {
  status: "VERIFIED" | "NEEDS_REVIEW" | "UNVERIFIED";
  verifiedAt?: string | undefined;
  sourceUrl: string;
  officialUrl?: string | undefined;
  sourceLabel?: string | undefined;
  sourceUpdated?: string | undefined;
  fromSourceNotes: boolean;
}) {
  const labels = { VERIFIED: "Verified", NEEDS_REVIEW: "Needs review", UNVERIFIED: "Unverified" };
  return (
    <>
      <p>
        {labels[status]}. Last verified: {formatDate(verifiedAt) ?? "Unknown"}.
      </p>
      {fromSourceNotes && status !== "VERIFIED" ? (
        <p>
          This listing repeats the source notes supplied to The Scholar. It has not yet been checked
          against the official source
          {sourceUrl ? "." : ", and the notes do not include links."}
        </p>
      ) : null}
      {sourceLabel ? <p>Sources named in the notes: {sourceLabel}</p> : null}
      {sourceUpdated ? <p>Source publication or update: {sourceUpdated}</p> : null}
      {sourceUrl ? (
        <p>
          Official information: <SourceLink href={sourceUrl} label="Official information" />
        </p>
      ) : null}
      {officialUrl ? (
        <p>
          Official application route:{" "}
          <SourceLink href={officialUrl} label="Official application route" />
        </p>
      ) : null}
      <p>
        Always confirm eligibility, funding and dates with{" "}
        {sourceUrl ? <SourceLink href={sourceUrl} /> : "the official source"} before you apply.
      </p>
    </>
  );
}

/** Label and value pairs inside the reading column. */
export function Requirements({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-[0.9375rem] text-foreground-muted">{item.label}</dt>
          <dd className="mt-0.5 font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SourceLink({ href, label }: { href: string; label?: string }) {
  if (!href) {
    return (
      <span className="font-semibold text-primary">{label || "the named official source"}</span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-primary underline underline-offset-4"
    >
      {label || "Official source"}
      <span className="sr-only">
        {" "}
        (opens in a new tab
        {href.includes("example.com") ? ", demonstration address" : ""})
      </span>
    </a>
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
    /** Shows a typographic cover instead of a photograph. */
    cover?: { author?: string | undefined } | undefined;
  }[];
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="bg-surface-muted py-14 md:py-20">
      <Container>
        <h2
          id="related-heading"
          className="font-display text-[clamp(1.875rem,1.4rem+1.6vw,3rem)] leading-tight text-primary"
        >
          {title}
        </h2>
        <ul data-reveal="group" className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-3 md:mt-10">
          {items.map((item) => (
            <li
              key={item.id}
              className="group relative grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 sm:block"
            >
              {item.cover ? (
                <BookCover
                  id={item.id}
                  title={item.title}
                  author={item.cover.author}
                  language={item.language}
                  className="sm:w-2/3"
                />
              ) : (
                <div className="relative aspect-square overflow-hidden rounded-md bg-surface-sand sm:aspect-[4/3]">
                  {item.image ? (
                    <Image
                      src={item.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 30vw, 104px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-xs text-foreground-muted">
                      Image unavailable
                    </span>
                  )}
                </div>
              )}
              <div className="sm:mt-4">
                <h3
                  lang={item.language}
                  className="text-lg leading-snug font-semibold text-primary"
                >
                  <Link
                    prefetch={false}
                    href={item.href}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 text-[0.9375rem] text-foreground-muted">{item.meta}</p>
              </div>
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
  officialNote = "This opens the official application route named in the source notes. Confirm the current call before you apply.",
}: {
  href?: string | undefined;
  label: string;
  disabledMessage?: string | undefined;
  officialNote?: string;
}) {
  if (!href || disabledMessage) {
    return (
      <p className="rounded-sm bg-surface px-4 py-3 font-semibold text-foreground">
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
        className="inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-sm bg-primary px-2 text-center text-[0.9375rem] leading-snug font-semibold text-primary-foreground hover:bg-primary-hover"
      >
        {label}
        <ArrowUpRight aria-hidden="true" className="size-4" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {href.includes("example.com") ? (
        <p className="mt-3 text-sm text-foreground-muted">
          This preview opens a demonstration address, not a real application.
        </p>
      ) : (
        <p className="mt-3 text-sm text-foreground-muted">{officialNote}</p>
      )}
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

export function formatDateTime(value: string | undefined, timeZone: string | undefined) {
  if (!value || !timeZone) return "Not listed";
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
