import { ArrowUpRight, X } from "lucide-react";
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
import type { Advertisement } from "@/shared/domain/public-content";
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";
import { cn } from "@/shared/ui/lib/cn";
import { Pagination } from "@/shared/ui/pagination";
import { buildHref, type SearchParams } from "@/shared/ui/query-params";
import { EmptyState, ErrorState } from "@/shared/ui/states";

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
    <header className="bg-surface-muted">
      <Container
        className={cn(
          "grid gap-8 py-8 md:py-12",
          image && "lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end",
        )}
      >
        <div className="min-w-0">
          <Breadcrumb items={breadcrumbs} />
          <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-[1.02] text-primary">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative hidden aspect-[16/10] overflow-hidden lg:block">
            <Image src={image.src} alt={image.alt} fill sizes="416px" className="object-cover" />
          </div>
        ) : null}
      </Container>
    </header>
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
      className="flex max-w-xl border border-border-strong bg-surface p-1.5"
    >
      {hidden
        ? Object.entries(hidden).flatMap(([key, item]) =>
            item === undefined || key === "q" || key === "cursor"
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
        className="inline-flex min-h-11 items-center justify-center bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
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
            <div key={definition.name} className="border-t border-border py-4">
              <label
                htmlFor={`${idPrefix}-${definition.name}`}
                className="font-heading text-sm font-bold text-primary"
              >
                {definition.label}
              </label>
              <input
                id={`${idPrefix}-${definition.name}`}
                type="date"
                name={definition.name}
                defaultValue={selected[0]}
                className="mt-2 min-h-11 w-full border border-border-strong bg-surface px-3 text-sm"
              />
            </div>
          );
        }
        if (definition.type === "select") {
          return (
            <div key={definition.name} className="border-t border-border py-4">
              <label
                htmlFor={`${idPrefix}-${definition.name}`}
                className="font-heading text-sm font-bold text-primary"
              >
                {definition.label}
              </label>
              <select
                id={`${idPrefix}-${definition.name}`}
                name={definition.name}
                defaultValue={selected[0] ?? ""}
                className="mt-2 min-h-11 w-full border border-border-strong bg-surface px-3 text-sm"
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
          <fieldset key={definition.name} className="border-t border-border py-4">
            <legend className="pr-3 font-heading text-sm font-bold text-primary">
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
    <form method="get" action={action} aria-label={label}>
      {children}
      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 flex-1 items-center justify-center bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Apply filters
        </button>
        <Link
          prefetch={false}
          href={clearHref}
          className="inline-flex min-h-11 flex-1 items-center justify-center border border-border-strong px-4 text-sm font-semibold text-primary hover:bg-surface-muted"
        >
          Clear
        </Link>
      </div>
    </form>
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
            className="inline-flex min-h-10 items-center gap-2 bg-surface-muted px-3 text-sm text-primary hover:bg-border"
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
    <div className="mb-6 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-foreground-muted" role="status" aria-live="polite">
        {count === undefined ? null : (
          <>
            <span className="font-heading text-lg font-bold text-primary">{count}</span>{" "}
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
            value === undefined || key === "sort" || key === "cursor"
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
            className="min-h-11 border border-border-strong bg-surface px-3 text-sm"
          >
            {sorts.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="min-h-11 border border-border-strong px-4 text-sm font-semibold text-primary hover:bg-surface-muted"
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
      className="inline-flex min-h-11 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground"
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

function Thumb({
  image,
  className,
  sizes,
}: {
  image?: { src: string; alt: string } | undefined;
  className?: string;
  sizes: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      {image ? (
        <Image
          src={image.src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      ) : (
        <div className="flex size-full items-center justify-center bg-surface-muted px-3 text-center text-xs text-foreground-muted ring-1 ring-border ring-inset">
          Image unavailable
        </div>
      )}
    </div>
  );
}

function Meta({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 text-sm">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-xs text-foreground-muted">{item.label}</dt>
          <dd className="font-medium break-words text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ScholarshipResult({ item }: { item: ScholarshipCardDto }) {
  return (
    <article className="group relative grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-border py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
      <Thumb
        image={item.image}
        className="aspect-[4/3] w-full self-start"
        sizes="(min-width: 640px) 176px, 104px"
      />
      <div className="min-w-0">
        <p className="text-sm text-foreground-muted">
          {item.organization} · {item.country}
        </p>
        <h2 className="mt-1 font-heading text-xl leading-snug font-bold text-primary md:text-2xl">
          <Link
            prefetch={false}
            href={item.href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
          >
            {item.title}
          </Link>
        </h2>
        <p className="mt-2 hidden text-foreground-muted sm:block">{item.summary}</p>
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

export function OpportunityResult({ item }: { item: OpportunityCardDto }) {
  return (
    <article className="group relative grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-border py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
      <Thumb
        image={item.image}
        className="aspect-[4/3] w-full self-start"
        sizes="(min-width: 640px) 176px, 104px"
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-primary">
          {item.category}
          <span className="font-normal text-foreground-muted"> · {item.location}</span>
        </p>
        <h2 className="mt-1 font-heading text-xl leading-snug font-bold text-primary md:text-2xl">
          <Link
            prefetch={false}
            href={item.href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
          >
            {item.title}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-foreground-muted">{item.organization}</p>
        <Meta
          items={[
            { label: "Academic level", value: item.levels.join(", ") || "Unknown" },
            { label: "Funding", value: item.funding },
            { label: "Deadline", value: item.deadline },
            { label: "Status", value: statusLabels[item.status] },
          ]}
        />
      </div>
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
};

export function EventResult({ item }: { item: EventCardDto }) {
  return (
    <article className="group relative grid grid-cols-[4rem_minmax(0,1fr)] gap-4 border-b border-border py-6 md:grid-cols-[5rem_minmax(0,1fr)_14rem] md:gap-6">
      <time
        dateTime={item.startsAt}
        className="flex h-[4.5rem] flex-col items-center justify-center bg-surface-inverse text-foreground-inverse"
      >
        <span className="text-xs font-semibold text-accent">{item.month}</span>
        <span className="font-heading text-2xl font-bold">{item.day}</span>
      </time>
      <div className="min-w-0">
        <p className="text-sm text-foreground-muted">
          <span className="font-semibold text-primary">{item.category}</span> · {item.format}
          {item.status === "cancelled" ? (
            <span className="ml-2 font-semibold text-danger">Cancelled</span>
          ) : null}
        </p>
        <h2 className="mt-1 font-heading text-xl leading-snug font-bold text-primary md:text-2xl">
          <Link
            prefetch={false}
            href={item.href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
          >
            {item.title}
          </Link>
        </h2>
        <p className="mt-2 text-foreground-muted">{item.summary}</p>
        <p className="mt-3 text-sm text-foreground">{item.dateTimeLabel}</p>
        <p className="mt-1 text-sm text-foreground-muted">
          {eventStatusLabels[item.status]}
          {item.registrationDeadline ? ` · Registration closes ${item.registrationDeadline}` : ""}
        </p>
      </div>
      <Thumb image={item.image} className="hidden aspect-[16/10] md:block" sizes="224px" />
    </article>
  );
}

export function LearningResult({ item }: { item: LearningCardDto }) {
  return (
    <article className="group relative flex h-full flex-col">
      <Thumb
        image={item.image}
        className="aspect-[4/3] w-full"
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-sm text-foreground-muted">
          <span className="font-semibold text-primary">{item.type}</span> · {item.accessLabel}
        </p>
        <h2
          lang={item.language}
          className="mt-1 font-heading text-xl leading-snug font-bold text-primary"
        >
          <Link
            prefetch={false}
            href={item.href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
          >
            {item.title}
          </Link>
        </h2>
        {item.author ? <p className="mt-1 text-sm text-foreground-muted">{item.author}</p> : null}
        <p lang={item.language} className="mt-2 line-clamp-3 text-sm text-foreground-muted">
          {item.summary}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-primary">
          View resource <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </article>
  );
}

export function ArticleResult({ item }: { item: ArticleCardDto }) {
  return (
    <article className="group relative grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-t border-border py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-7">
      <Thumb
        image={item.image}
        className="aspect-[4/3] w-full self-start"
        sizes="(min-width: 640px) 224px, 96px"
      />
      <div className="min-w-0">
        <p className="text-sm text-foreground-muted">
          <span className="font-semibold text-primary">{item.category}</span> ·{" "}
          <time dateTime={item.publishedAt}>{item.dateLabel}</time>
        </p>
        <h2
          lang={item.language}
          className="mt-1 font-heading text-xl leading-snug font-bold text-primary md:text-2xl"
        >
          <Link
            prefetch={false}
            href={item.href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
          >
            {item.title}
          </Link>
        </h2>
        <p lang={item.language} className="mt-2 text-foreground-muted">
          {item.summary}
        </p>
        <p className="mt-2 text-sm text-foreground-muted">By {item.author}</p>
      </div>
    </article>
  );
}

export function RailAdvertisement({ advertisement }: { advertisement: Advertisement | null }) {
  if (!advertisement) return null;
  return (
    <aside
      aria-label="Advertisement, right rail"
      data-placement="right-rail"
      className="on-inverse sticky top-6 hidden overflow-hidden bg-surface-inverse xl:block"
    >
      <div className="relative">
        {advertisement.image ? (
          <div className="relative aspect-[4/3]">
            <Image
              src={advertisement.image.src}
              alt=""
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="px-5 pt-5 pb-6 text-foreground-inverse">
          <p className="text-xs font-semibold text-foreground-muted-inverse">Advertisement</p>
          <p className="mt-3 text-xs text-foreground-muted-inverse">
            {advertisement.advertiser} · Synthetic creative
          </p>
          <p className="mt-2 font-heading text-xl leading-snug font-bold">
            {advertisement.headline}
          </p>
          <p className="mt-2 text-sm text-foreground-muted-inverse">{advertisement.description}</p>
          <span
            aria-disabled="true"
            className="mt-5 inline-flex min-h-11 items-center bg-accent px-4 text-sm font-semibold text-accent-foreground"
          >
            {advertisement.actionLabel}
          </span>
        </div>
      </div>
    </aside>
  );
}

export function InlineAdvertisement({ advertisement }: { advertisement: Advertisement | null }) {
  if (!advertisement) return null;
  return (
    <aside
      aria-label="Advertisement, inline"
      data-placement="inline-mobile"
      className="on-inverse relative my-6 overflow-hidden bg-surface-inverse"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] text-foreground-inverse sm:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="px-5 py-5">
          <p className="text-xs font-semibold text-foreground-muted-inverse">Advertisement</p>
          <p className="text-xs text-foreground-muted-inverse">
            {advertisement.advertiser} · Synthetic creative
          </p>
          <p className="mt-1 font-heading text-lg font-bold">{advertisement.headline}</p>
          <p className="mt-1 text-sm text-foreground-muted-inverse">{advertisement.description}</p>
        </div>
        {advertisement.image ? (
          <div className="relative hidden min-h-32 sm:block">
            <Image
              src={advertisement.image.src}
              alt=""
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </aside>
  );
}

export function DetailAdvertisement({ advertisement }: { advertisement: Advertisement | null }) {
  if (!advertisement) return null;
  return (
    <aside
      aria-label="Advertisement, detail page"
      data-placement="detail-banner"
      className="on-inverse relative my-12 overflow-hidden bg-surface-inverse"
    >
      <div className="grid text-foreground-inverse md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-xs font-semibold text-foreground-muted-inverse">Advertisement</p>
            <p className="text-xs text-foreground-muted-inverse">
              {advertisement.advertiser} · Synthetic creative
            </p>
            <p className="mt-1 font-heading text-xl font-bold">{advertisement.headline}</p>
            <p className="mt-1 text-sm text-foreground-muted-inverse">
              {advertisement.description}
            </p>
          </div>
          <span
            aria-disabled="true"
            className="inline-flex min-h-11 w-fit items-center border border-foreground-inverse/40 px-5 text-sm font-semibold"
          >
            {advertisement.actionLabel}
          </span>
        </div>
        {advertisement.image ? (
          <div className="relative hidden min-h-36 md:block">
            <Image
              src={advertisement.image.src}
              alt=""
              fill
              sizes="224px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </aside>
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
    <Container className="py-8 md:py-12">
      <div
        className={cn(
          "grid gap-8 lg:gap-10",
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
) {
  const position = items.length > 6 ? 6 : items.length;
  return items.flatMap((item, index) => {
    const nodes = [render(item, index)];
    if (ad && index + 1 === position) {
      nodes.push(
        <div key="inline-advertisement" className="xl:hidden">
          {ad}
        </div>,
      );
    }
    return nodes;
  });
}
