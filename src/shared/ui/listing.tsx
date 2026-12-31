import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type {
  ArticleCardDto,
  EventCardDto,
  LearningCardDto,
  OpportunityCardDto,
  ScholarshipCardDto,
} from "@/modules/catalog/application/public-queries";
import { statusLabels } from "@/modules/catalog/application/visibility";
import { showsFullEventPoster } from "@/shared/content/owner-event-images";
import { organizationWithPlace } from "@/shared/domain/labels";
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/breadcrumb";
import { BookCover, usesBookCover } from "@/shared/ui/book-cover";
import { GetForm } from "@/shared/ui/get-form";
import { Container } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";
import { Pagination } from "@/shared/ui/pagination";
import { buildHref, type SearchParams } from "@/shared/ui/query-params";
import { EmptyState, ErrorState } from "@/shared/ui/states";
import { ScrollRow } from "@/shared/ui/scroll-row";

export function ListingHeader({
  title,
  description,
  breadcrumbs,
  children,
  image,
}: {
  title: string;
  description?: ReactNode;
  breadcrumbs: readonly BreadcrumbItem[];
  children?: ReactNode;
  image?: { src: string; alt: string };
}) {
  return (
    <header className="on-inverse relative bg-surface-inverse text-foreground-inverse">
      <Container className="relative z-10">
        <div
          className={cn(
            "flex flex-col justify-center py-8 md:py-12 lg:min-h-[26rem]",
            image && "lg:w-[55%] lg:pr-12",
          )}
        >
          <Breadcrumb items={breadcrumbs} inverse />
          <h1 className="mt-3 max-w-[14ch] font-display text-[clamp(2.75rem,1.7rem+4.2vw,5.5rem)] leading-[0.98] tracking-[-0.02em]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground-muted-inverse">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </Container>
      {image ? (
        <div className="relative h-44 overflow-hidden sm:h-60 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]">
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
      ) : null}
    </header>
  );
}

/** Text tabs for categories and views. The current item carries a gold rule as its state. */
export function SectionTabs({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string; current: boolean }[];
}) {
  return (
    <nav aria-label={label} className="border-b border-border">
      <Container>
        <ScrollRow
          current={items.find((item) => item.current)?.label}
          className="-mx-4 md:mx-0"
          listClassName="gap-x-7 px-4 md:px-0"
        >
          {items.map((item) => (
            <li key={item.label} className="shrink-0">
              <Link
                prefetch={false}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-14 items-center border-b-[3px] text-[0.9375rem] font-medium transition-colors duration-150",
                  item.current
                    ? "border-accent text-primary"
                    : "border-transparent text-foreground-muted hover:text-primary",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ScrollRow>
      </Container>
    </nav>
  );
}

export function ListingSearch({
  id,
  action,
  value,
  placeholder,
  hidden,
}: {
  id: string;
  action: string;
  value?: string | undefined;
  placeholder: string;
  hidden?: Record<string, string | string[] | undefined>;
}) {
  return (
    <form
      role="search"
      action={action}
      method="get"
      className="flex max-w-xl rounded-sm border border-border-strong bg-surface p-1.5 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus in-[.on-inverse]:has-[input:focus-visible]:outline-focus-inverse"
    >
      {hidden
        ? Object.entries(hidden).flatMap(([key, item]) =>
            !item || key === "q" || key === "cursor"
              ? []
              : (Array.isArray(item) ? item : [item]).map((entry, index) => (
                  <input key={`${key}-${index}`} type="hidden" name={key} value={entry} />
                )),
          )
        : null}
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={value}
        placeholder={placeholder}
        maxLength={100}
        className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-base text-foreground outline-none placeholder:text-foreground-muted"
      />
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-5 text-[0.9375rem] font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
      >
        Search
      </button>
    </form>
  );
}

type Option = { value: string; label: string };

export type FilterDefinition = {
  name: string;
  label: string;
  options: Option[];
  type?: "checkbox" | "select" | "date";
};

function selectedValues(params: SearchParams, name: string) {
  const value = params[name];
  if (value === undefined) return [];
  return (Array.isArray(value) ? value : [value])
    .flatMap((item) => item.split(","))
    .filter(Boolean);
}

export function FilterFields({
  definitions,
  params,
  idPrefix,
  preserve = [],
}: {
  definitions: FilterDefinition[];
  params: SearchParams;
  idPrefix: string;
  preserve?: string[];
}) {
  return (
    <>
      {preserve.map((name) => {
        const value = params[name];
        if (!value) return null;
        return (Array.isArray(value) ? value : [value]).map((item, index) => (
          <input key={`${name}-${index}`} type="hidden" name={name} value={item} />
        ));
      })}
      {definitions.map((definition) => {
        const selected = selectedValues(params, definition.name);
        if (definition.type === "date") {
          return (
            <div key={definition.name} className="border-b border-border pt-1 pb-5 [&+*]:pt-5">
              <label
                htmlFor={`${idPrefix}-${definition.name}`}
                className="text-[0.9375rem] font-semibold text-primary"
              >
                {definition.label}
              </label>
              <input
                id={`${idPrefix}-${definition.name}`}
                type="date"
                name={definition.name}
                defaultValue={selected[0]}
                className="mt-2 min-h-11 w-full rounded-sm border border-border-strong bg-surface px-3 text-[0.9375rem]"
              />
            </div>
          );
        }
        if (definition.type === "select") {
          return (
            <div key={definition.name} className="border-b border-border pt-1 pb-5 [&+*]:pt-5">
              <label
                htmlFor={`${idPrefix}-${definition.name}`}
                className="text-[0.9375rem] font-semibold text-primary"
              >
                {definition.label}
              </label>
              <select
                id={`${idPrefix}-${definition.name}`}
                name={definition.name}
                defaultValue={selected[0] ?? ""}
                className="mt-2 min-h-11 w-full rounded-sm border border-border-strong bg-surface px-3 text-[0.9375rem]"
              >
                <option value="">Any</option>
                {definition.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }
        return (
          <fieldset key={definition.name} className="border-b border-border pt-1 pb-5 [&+*]:pt-5">
            <legend className="pr-3 text-[0.9375rem] font-semibold text-primary">
              {definition.label}
            </legend>
            <div className="mt-2 max-h-56 space-y-0.5 overflow-y-auto">
              {definition.options.map((option) => {
                const id = `${idPrefix}-${definition.name}-${option.value}`;
                return (
                  <label
                    key={option.value}
                    htmlFor={id}
                    className="flex min-h-10 cursor-pointer items-center gap-3 text-sm"
                  >
                    <input
                      id={id}
                      type="checkbox"
                      name={definition.name}
                      value={option.value}
                      defaultChecked={selected.includes(option.value)}
                      className="size-4 accent-[var(--primary)]"
                    />
                    {option.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </>
  );
}

export function FilterForm({
  action,
  children,
  clearHref,
  label,
}: {
  action: string;
  children: ReactNode;
  clearHref: string;
  label: string;
}) {
  return (
    <GetForm action={action} label={label}>
      {children}
      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm bg-primary px-3 text-sm whitespace-nowrap font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Apply filters
        </button>
        <Link
          prefetch={false}
          href={clearHref}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border-strong px-4 text-sm font-semibold text-primary hover:bg-surface-muted"
        >
          Clear
        </Link>
      </div>
    </GetForm>
  );
}

export function ActiveFilters({
  path,
  params,
  labels,
}: {
  path: string;
  params: SearchParams;
  labels: Record<string, { label: string; values?: Record<string, string> }>;
}) {
  const active = Object.entries(labels).flatMap(([name, definition]) =>
    selectedValues(params, name).map((value) => ({
      name,
      value,
      text: `${definition.label}: ${definition.values?.[value] ?? value}`,
    })),
  );
  if (active.length === 0) return null;
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {active.map((item) => {
        const remaining = selectedValues(params, item.name).filter((value) => value !== item.value);
        return (
          <Link
            key={`${item.name}-${item.value}`}
            prefetch={false}
            href={buildHref(path, params, { [item.name]: remaining.length ? remaining : null })}
            className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-surface-cool px-3 text-sm text-primary hover:bg-border"
          >
            {item.text}
            <X aria-hidden="true" className="size-3.5" />
            <span className="sr-only">Remove filter</span>
          </Link>
        );
      })}
      <Link
        prefetch={false}
        href={path}
        className="inline-flex min-h-10 items-center px-2 text-sm font-semibold text-primary underline underline-offset-4"
      >
        Clear all
      </Link>
    </div>
  );
}

export function ResultsToolbar({
  path,
  params,
  count,
  noun,
  sorts,
  currentSort,
}: {
  path: string;
  params: SearchParams;
  count?: number | undefined;
  noun: string;
  sorts?: { value: string; label: string }[];
  currentSort?: string;
}) {
  return (
    <div className="mb-7 flex flex-col gap-3 sm:min-h-11 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-foreground-muted" role="status" aria-live="polite">
        {count === undefined ? null : (
          <>
            <span className="text-lg font-semibold text-primary">{count}</span>{" "}
            {count === 1
              ? noun === "opportunities"
                ? "opportunity"
                : noun.replace(/s$/, "")
              : noun}
          </>
        )}
      </p>
      {sorts ? (
        <form method="get" action={path} className="flex items-center gap-2">
          {Object.entries(params).flatMap(([key, value]) =>
            !value || key === "sort" || key === "cursor"
              ? []
              : (Array.isArray(value) ? value : [value]).map((item, index) => (
                  <input key={`${key}-${index}`} type="hidden" name={key} value={item} />
                )),
          )}
          <label htmlFor={`${path}-sort`} className="text-sm text-foreground-muted">
            Sort by
          </label>
          <select
            id={`${path}-sort`}
            name="sort"
            defaultValue={currentSort}
            className="min-h-11 min-w-0 flex-1 rounded-sm border border-border-strong bg-surface px-3 text-[0.9375rem]"
          >
            {sorts.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="min-h-11 rounded-sm border border-border-strong px-4 text-sm font-semibold text-primary hover:bg-surface-muted"
          >
            Sort
          </button>
        </form>
      ) : null}
    </div>
  );
}

export function CursorPagination({
  path,
  params,
  previousCursor,
  nextCursor,
}: {
  path: string;
  params: SearchParams;
  previousCursor: string | null;
  nextCursor: string | null;
}) {
  if (!previousCursor && !nextCursor) return null;
  return (
    <Pagination
      className="mt-10"
      previousHref={previousCursor ? buildHref(path, params, { cursor: previousCursor }) : null}
      nextHref={nextCursor ? buildHref(path, params, { cursor: nextCursor }) : null}
    />
  );
}

export function ListingState({
  state,
  path,
  issues,
  emptyTitle,
}: {
  state: "invalid-filter" | "invalid-cursor" | "unavailable" | "empty";
  path: string;
  issues?: string[] | undefined;
  emptyTitle: string;
}) {
  const link = (href: string, label: string) => (
    <Link
      prefetch={false}
      href={href}
      className="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 text-[0.9375rem] font-semibold text-primary-foreground"
    >
      {label}
    </Link>
  );
  if (state === "unavailable") {
    return (
      <ErrorState
        title="This listing is unavailable"
        description="The content could not be loaded. Please try again later or browse another section."
        action={link("/", "Go to homepage")}
      />
    );
  }
  if (state === "invalid-filter") {
    return (
      <ErrorState
        title="Some filters could not be applied"
        description={
          <ul className="list-disc pl-5">
            {(issues ?? []).map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        }
        action={link(path, "Clear filters")}
      />
    );
  }
  if (state === "invalid-cursor") {
    return (
      <ErrorState
        title="This page of results is no longer available"
        description="The pagination link does not match the current search or filters."
        action={link(path, "Go to the first page")}
      />
    );
  }
  return (
    <EmptyState
      title={emptyTitle}
      description="Change or clear your filters to see more results."
      action={link(path, "Clear filters")}
    />
  );
}

const resultLink =
  "after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4";

function Thumb({
  image,
  className,
  sizes,
}: {
  image?: { src: string; alt: string } | undefined;
  className?: string;
  sizes: string;
}) {
  if (!image)
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-md bg-surface-sand p-2 text-center text-xs text-foreground-muted",
          className,
        )}
      >
        Image unavailable
      </div>
    );
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-surface-sand", className)}>
      <Image
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        className={
          showsFullEventPoster(image.src)
            ? "object-contain"
            : "object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.03] motion-reduce:transition-none"
        }
      />
    </div>
  );
}

function Meta({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.9375rem] sm:flex sm:flex-wrap sm:gap-x-8">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-sm text-foreground-muted">{item.label}</dt>
          <dd className="font-medium break-words text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Wide rows, because readers compare scholarships fact by fact. */
export function ScholarshipResult({ item }: { item: ScholarshipCardDto }) {
  return (
    <article className="group relative grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-border py-7 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-7">
      <Thumb
        image={item.image}
        className="aspect-square w-full self-start sm:aspect-[4/5]"
        sizes="(min-width: 640px) 176px, 88px"
      />
      <div className="min-w-0">
        <p className="text-[0.9375rem] text-foreground-muted">
          {organizationWithPlace(item.organization, item.country)}
        </p>
        <h2 className="mt-1 text-xl leading-snug font-semibold text-primary md:text-2xl md:leading-snug">
          <Link prefetch={false} href={item.href} className={resultLink}>
            {item.title}
          </Link>
        </h2>
        <p className="mt-2 hidden text-foreground-muted sm:block">{item.summary}</p>
        <div className="hidden sm:block">
          <Meta
            items={[
              { label: "Academic level", value: item.academicLevels.join(", ") || "Unknown" },
              { label: "Funding", value: item.funding },
              { label: "Deadline", value: item.deadline },
              { label: "Status", value: statusLabels[item.status] },
            ]}
          />
        </div>
      </div>
      <div className="col-span-2 sm:hidden">
        <Meta
          items={[
            { label: "Academic level", value: item.academicLevels.join(", ") || "Unknown" },
            { label: "Funding", value: item.funding },
            { label: "Deadline", value: item.deadline },
            { label: "Status", value: statusLabels[item.status] },
          ]}
        />
      </div>
    </article>
  );
}

/** Photo tiles aligned with subgrid so titles and facts share the same lines. */
export function OpportunityResult({ item }: { item: OpportunityCardDto }) {
  return (
    <article className="group relative grid grid-cols-[7rem_minmax(0,1fr)] gap-x-4 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid sm:gap-y-0">
      <Thumb
        image={item.image}
        className="row-span-2 aspect-[4/5] w-full self-start sm:row-span-1 sm:aspect-[3/2]"
        sizes="(min-width: 1280px) 420px, (min-width: 640px) 45vw, 112px"
      />
      <div className="min-w-0 sm:pt-4">
        <p className="text-sm text-foreground-muted">
          {item.category}, {item.location}
        </p>
        <h2 className="mt-1 text-lg leading-snug font-semibold text-primary sm:text-xl sm:leading-snug">
          <Link prefetch={false} href={item.href} className={resultLink}>
            {item.title}
          </Link>
        </h2>
        <p className="mt-1 text-[0.9375rem]">{item.organization}</p>
      </div>
      <p className="mt-2 text-sm text-foreground-muted sm:mt-3 sm:text-[0.9375rem]">
        {[
          item.funding === "Unknown" ? "Funding unknown" : item.funding,
          ...(statusLabels[item.status] === item.deadline ? [] : [statusLabels[item.status]]),
          `Deadline: ${item.deadline}`,
        ].join(". ")}
        .
      </p>
    </article>
  );
}

const eventStatusLabels: Record<EventCardDto["status"], string> = {
  upcoming: "Upcoming",
  "registration-open": "Registration open",
  "registration-closed": "Registration closed",
  ongoing: "Ongoing",
  completed: "Completed",
  cancelled: "Cancelled",
  unknown: "Status not listed",
};

function eventDayLabel(day: string) {
  const numeric = Number(day);
  return Number.isFinite(numeric) ? numeric : day;
}

/** Agenda rows led by the date. */
export function EventResult({ item }: { item: EventCardDto }) {
  return (
    <article
      className={cn(
        "group relative grid gap-x-4 border-b border-border py-8 first:pt-0 md:gap-x-7",
        item.startsAt
          ? "grid-cols-[4.25rem_minmax(0,1fr)] md:grid-cols-[6rem_minmax(0,1fr)_12rem]"
          : "grid-cols-1 md:grid-cols-[minmax(0,1fr)_12rem]",
      )}
    >
      {item.startsAt ? (
        <time dateTime={item.startsAt} className="text-primary">
          <span className="block font-display text-[3rem] leading-[0.9] md:text-[4.25rem]">
            {eventDayLabel(item.day)}
          </span>
          <span className="mt-2 block text-[0.9375rem]">{item.month}</span>
        </time>
      ) : null}
      <div className="min-w-0">
        <p className="text-[0.9375rem] text-foreground-muted">
          {item.startsAt ? null : "Date not listed, "}
          {item.category}, {item.format.toLowerCase()}
        </p>
        <h2 className="mt-1 text-xl leading-snug font-semibold text-primary md:text-2xl md:leading-snug">
          <Link prefetch={false} href={item.href} className={resultLink}>
            {item.title}
          </Link>
        </h2>
        <p className="mt-2 text-foreground-muted">{item.summary}</p>
        <p className="mt-3 text-[0.9375rem] text-foreground">{item.dateTimeLabel}</p>
        <p
          className={cn(
            "mt-1 text-[0.9375rem]",
            item.status === "cancelled" ? "font-semibold text-danger" : "text-foreground-muted",
          )}
        >
          {eventStatusLabels[item.status]}
          {item.registrationDeadline ? `, closes ${item.registrationDeadline}` : ""}
        </p>
      </div>
      <Thumb
        image={item.image}
        className={cn(
          "hidden self-start md:block",
          showsFullEventPoster(item.image?.src) ? "aspect-[1672/941] w-48" : "aspect-[4/3]",
        )}
        sizes="192px"
      />
    </article>
  );
}

/** A shelf: written resources use typographic covers, courses use photography. */
export function LearningResult({ item }: { item: LearningCardDto }) {
  return (
    <article className="group relative flex flex-col">
      {usesBookCover(item.type) || !item.image ? (
        <BookCover id={item.id} title={item.title} author={item.author} language={item.language} />
      ) : (
        <Thumb
          image={item.image}
          className="aspect-[2/3] w-full"
          sizes="(min-width: 1280px) 260px, (min-width: 640px) 28vw, 45vw"
        />
      )}
      <h2
        lang={item.language}
        className="mt-4 text-[1.0625rem] leading-snug font-semibold text-primary"
      >
        <Link prefetch={false} href={item.href} className={resultLink}>
          {item.title}
        </Link>
      </h2>
      {item.author ? <p className="mt-1 text-[0.9375rem]">{item.author}</p> : null}
      <p className="mt-1 text-sm text-foreground-muted">
        {item.type}. {item.accessLabel}.
      </p>
    </article>
  );
}

/** Magazine rows with the text first and the photograph at the end. */
export function ArticleResult({ item, label }: { item: ArticleCardDto; label?: string }) {
  return (
    <article className="group relative grid grid-cols-[minmax(0,1fr)_6.5rem] gap-x-5 border-b border-border py-7 first:pt-0 sm:grid-cols-[minmax(0,1fr)_14rem] sm:gap-x-10">
      <div className="min-w-0">
        <p className="text-[0.9375rem] text-foreground-muted">
          {label ?? item.category}, <time dateTime={item.publishedAt}>{item.dateLabel}</time>
        </p>
        <h2
          lang={item.language}
          className="mt-1 text-xl leading-snug font-semibold text-primary md:text-2xl md:leading-snug"
        >
          <Link prefetch={false} href={item.href} className={resultLink}>
            {item.title}
          </Link>
        </h2>
        <p lang={item.language} className="mt-2 text-foreground-muted">
          {item.summary}
        </p>
        <p className="mt-3 text-[0.9375rem]">{item.author}</p>
      </div>
      <Thumb
        image={item.image}
        className="aspect-square w-full self-start sm:aspect-[4/3]"
        sizes="(min-width: 640px) 224px, 104px"
      />
    </article>
  );
}

export function ListingShell({
  filters,
  mobileFilters,
  rail,
  children,
}: {
  filters?: ReactNode;
  mobileFilters?: ReactNode;
  rail?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Container className="py-10 md:py-14">
      <div
        className={cn(
          "grid gap-8 lg:gap-12",
          filters && rail
            ? "lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_15rem]"
            : filters
              ? "lg:grid-cols-[15rem_minmax(0,1fr)]"
              : rail
                ? "xl:grid-cols-[minmax(0,1fr)_15rem]"
                : "",
        )}
      >
        {filters ? (
          <aside aria-label="Filters" className="hidden lg:block">
            {filters}
          </aside>
        ) : null}
        <div className="min-w-0">
          {mobileFilters ? <div className="mb-5 lg:hidden">{mobileFilters}</div> : null}
          {children}
        </div>
        {rail ? <div className="hidden xl:block">{rail}</div> : null}
      </div>
    </Container>
  );
}

export function withInlineAd<T>(
  items: T[],
  render: (item: T, index: number) => ReactNode,
  ad: ReactNode,
  className?: string,
) {
  const position = items.length > 6 ? 6 : items.length;
  return items.flatMap((item, index) => {
    const nodes = [render(item, index)];
    if (ad && index + 1 === position) {
      nodes.push(
        <div key="inline-advertisement" className={cn("xl:hidden", className)}>
          {ad}
        </div>,
      );
    }
    return nodes;
  });
}
