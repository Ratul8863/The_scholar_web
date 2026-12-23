import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  ImageIcon,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { fundingLabel, type FundingType } from "@/shared/domain/taxonomy";
import { CategoryBadge, StatusBadge, type StatusName } from "@/shared/ui/badge";
import { cn } from "@/shared/ui/lib/cn";

export type CardImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

function Media({
  image,
  className,
  fallbackLabel,
  sizes,
  compact = false,
}: {
  image?: CardImage | undefined;
  className?: string;
  fallbackLabel: string;
  sizes: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className="size-full object-cover"
        />
      ) : (
        <div
          className={cn(
            "flex size-full items-center justify-center border border-border bg-surface-muted",
            compact ? "min-h-24" : "min-h-20",
          )}
          role="img"
          aria-label={`${fallbackLabel}: no image`}
        >
          <span className="flex flex-col items-center gap-2 text-foreground-muted">
            <ImageIcon aria-hidden="true" className="size-6" />
            <span className="hidden text-xs sm:inline">Image unavailable</span>
          </span>
        </div>
      )}
    </div>
  );
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      prefetch={false}
      href={href}
      className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
    >
      {children}
    </Link>
  );
}

function MetaItem({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {icon}
      {children}
    </span>
  );
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-foreground-muted">{label}</dt>
      <dd className="text-sm font-semibold break-words text-foreground">{value}</dd>
    </div>
  );
}

type BaseCard = {
  title: string;
  href: string;
  summary?: string | undefined;
  image?: CardImage | undefined;
  fixture?: boolean | undefined;
  className?: string | undefined;
};

function FixtureNote({ fixture }: { fixture?: boolean | undefined }) {
  if (!fixture) return null;
  return (
    <p className="mt-3 text-xs font-medium text-foreground-muted">{messages.common.synthetic}</p>
  );
}

export type ContentCardProps = BaseCard & {
  category?: string | undefined;
  meta?: string | undefined;
  actionLabel?: string;
  variant?: "row" | "stacked";
};

/** Shared listing row used by content-specific cards. */
export function ContentCard({
  title,
  href,
  summary,
  image,
  fixture,
  className,
  category,
  meta,
  actionLabel = messages.common.details,
  variant = "row",
  children,
  footer,
}: ContentCardProps & { children?: ReactNode; footer?: ReactNode }) {
  return (
    <article
      className={cn(
        "group relative border-t border-border py-6 transition-colors duration-150 hover:border-t-accent",
        variant === "row" &&
          "grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-5",
        className,
      )}
    >
      <Media
        image={image}
        fallbackLabel={title}
        sizes={
          variant === "row" ? "(min-width: 768px) 176px, 100vw" : "(min-width: 1024px) 33vw, 100vw"
        }
        className={cn(
          variant === "row" ? "aspect-[4/3]" : image ? "aspect-[16/9]" : "h-36",
          variant === "stacked" && "mb-5",
        )}
        compact={variant === "stacked"}
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          {category ? <CategoryBadge>{category}</CategoryBadge> : null}
          {meta ? <span className="text-sm text-foreground-muted">{meta}</span> : null}
        </div>
        <h3 className="mt-3 font-heading text-xl leading-snug font-bold text-primary">
          <CardLink href={href}>{title}</CardLink>
        </h3>
        {summary ? <p className="mt-2 text-foreground-muted">{summary}</p> : null}
        {children}
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {actionLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </p>
        {footer}
        <FixtureNote fixture={fixture} />
      </div>
    </article>
  );
}

export type ScholarshipCardProps = BaseCard & {
  organization?: string | undefined;
  country?: string | undefined;
  academicLevel?: string | undefined;
  degreeType?: string | undefined;
  funding?: FundingType | undefined;
  deadline?: string | undefined;
  status?: StatusName | undefined;
};

export function ScholarshipCard({
  organization,
  country,
  academicLevel,
  degreeType,
  funding,
  deadline,
  status,
  ...props
}: ScholarshipCardProps) {
  const origin = [organization, country].filter(Boolean).join(" · ");
  return (
    <ContentCard {...props} meta={origin || undefined}>
      <div className="mt-3 flex flex-wrap gap-2">
        {status ? <StatusBadge status={status} /> : null}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4">
        <Fact
          label={messages.common.academicLevel}
          value={academicLevel ?? messages.common.unknown}
        />
        <Fact label={messages.common.degreeType} value={degreeType ?? messages.common.unknown} />
        <Fact label={messages.common.funding} value={fundingLabel(funding)} />
        <Fact label={messages.common.deadline} value={deadline ?? messages.common.unknown} />
      </dl>
    </ContentCard>
  );
}

export type OpportunityCardProps = BaseCard & {
  category: string;
  organization?: string | undefined;
  country?: string | undefined;
  funding?: FundingType | undefined;
  deadline?: string | undefined;
  status?: StatusName | undefined;
};

export function OpportunityCard({
  category,
  organization,
  country,
  funding,
  deadline,
  status,
  ...props
}: OpportunityCardProps) {
  return (
    <ContentCard {...props} category={category}>
      {organization || country ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-foreground-muted">
          <MapPin aria-hidden="true" className="size-4" />
          {[organization, country].filter(Boolean).join(" · ")}
        </p>
      ) : null}
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 lg:grid-cols-3">
        <Fact label={messages.common.funding} value={fundingLabel(funding)} />
        <Fact label={messages.common.deadline} value={deadline ?? messages.common.unknown} />
        <div>
          <dt className="text-xs font-medium text-foreground-muted">Status</dt>
          <dd className="mt-0.5">
            {status ? <StatusBadge status={status} /> : messages.common.unknown}
          </dd>
        </div>
      </dl>
    </ContentCard>
  );
}

export type EventCardProps = BaseCard & {
  category?: string | undefined;
  dateLabel?: string | undefined;
  format?: string | undefined;
  status?: StatusName | undefined;
};

export function EventCard({ category, dateLabel, format, status, ...props }: EventCardProps) {
  return (
    <ContentCard {...props} category={category} variant="stacked">
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground-muted">
        {dateLabel ? (
          <MetaItem icon={<CalendarDays aria-hidden="true" className="size-4" />}>
            {dateLabel}
          </MetaItem>
        ) : null}
        {format ? <span>{format}</span> : null}
        {status ? <StatusBadge status={status} /> : null}
      </div>
    </ContentCard>
  );
}

export type ArticleCardProps = BaseCard & {
  category?: string | undefined;
  dateLabel?: string | undefined;
  author?: string | undefined;
};

export function ArticleCard({ category, dateLabel, author, ...props }: ArticleCardProps) {
  return (
    <ContentCard
      {...props}
      category={category}
      meta={[author, dateLabel].filter(Boolean).join(" · ") || undefined}
      actionLabel={messages.common.read}
      variant="stacked"
    />
  );
}

export type EbookCardProps = BaseCard & {
  author?: string | undefined;
  access?: "Public" | "Webinar Exclusive" | "External Resource" | undefined;
};

export function EbookCard({ author, access, ...props }: EbookCardProps) {
  return (
    <ContentCard
      {...props}
      category="E-book"
      meta={author}
      variant="stacked"
      footer={
        access ? (
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <BookOpen aria-hidden="true" className="size-4 text-primary" />
            Access: {access}
          </p>
        ) : null
      }
    />
  );
}

export function CategoryCard({
  title,
  href,
  description,
  index,
  icon: Icon,
}: {
  title: string;
  href: string;
  description?: string | undefined;
  index?: number | undefined;
  icon?: LucideIcon | undefined;
}) {
  return (
    <article className="group relative flex min-h-16 items-center gap-3 border-b border-border py-3 transition-colors duration-150 hover:border-b-accent focus-within:border-b-accent sm:gap-4 sm:py-4">
      {index !== undefined ? (
        <span
          aria-hidden="true"
          className="hidden w-7 shrink-0 font-heading text-xs font-bold text-foreground-muted sm:block"
        >
          {String(index).padStart(2, "0")}
        </span>
      ) : null}
      {Icon ? (
        <span
          aria-hidden="true"
          className="inline-flex size-10 shrink-0 items-center justify-center border border-border bg-surface text-primary transition-colors duration-150 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-focus-within:border-primary group-focus-within:bg-primary group-focus-within:text-primary-foreground"
        >
          <Icon className="size-5" />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-bold text-primary sm:text-lg">
          <CardLink href={href}>{title}</CardLink>
        </h3>
        {description ? (
          <p className="mt-0.5 hidden text-sm text-foreground-muted sm:block">{description}</p>
        ) : null}
      </div>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </article>
  );
}

export function ExternalLinkLabel() {
  return (
    <>
      <ExternalLink aria-hidden="true" className="size-4" />
      <span className="sr-only">({messages.common.externalLink})</span>
    </>
  );
}
