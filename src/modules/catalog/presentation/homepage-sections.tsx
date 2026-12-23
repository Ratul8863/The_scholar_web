import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type {
  ArticleCardDto,
  EventCardDto,
  LearningCardDto,
  OpportunityCardDto,
  ScholarshipCardDto,
} from "@/modules/catalog/application/public-queries";
import { daysLeftLabel } from "@/modules/catalog/application/visibility";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import { discoveryDestinations, learningCategoryDestinations } from "@/shared/domain/query-slugs";
import {
  fundingLabel,
  learningCategories,
  type discoveryCategories,
} from "@/shared/domain/taxonomy";
import { BookCover, usesBookCover } from "@/shared/ui/book-cover";
import { Container, Section, SectionHeading } from "@/shared/ui/layout";
import { RailControls } from "@/shared/ui/motion/rail-controls";
import { SectionLink } from "@/shared/ui/section-link";
import { cn } from "@/shared/ui/lib/cn";
import { ScrollRow } from "@/shared/ui/scroll-row";

type DiscoveryCategory = (typeof discoveryCategories)[number];

const cardLink =
  "after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4";

function Photo({
  image,
  className,
  sizes,
  position,
}: {
  image?: { src: string; alt: string } | undefined;
  className?: string;
  sizes: string;
  position?: string | undefined;
}) {
  if (!image) return null;
  return (
    <div
      data-reveal="photo"
      className={cn("relative overflow-hidden rounded-lg bg-surface-sand", className)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
          position,
        )}
      />
    </div>
  );
}

const railCategories: {
  category: DiscoveryCategory;
  description: string;
  image: PreviewImageKey;
  className: string;
  position?: string;
}[] = [
  {
    category: "Scholarships",
    description: "Funding for every level of study",
    image: "studentBrickWall",
    className: "bg-primary text-foreground-inverse",
    position: "object-[50%_18%]",
  },
  {
    category: "Internships",
    description: "Practical experience with organizations",
    image: "internWithLaptop",
    className: "bg-surface-sand text-primary lg:translate-y-8",
    position: "object-[50%_12%]",
  },
  {
    category: "Exchange Programs",
    description: "A semester or a year abroad",
    image: "studentCampusSteps",
    className: "bg-accent text-accent-foreground",
    position: "object-[50%_20%]",
  },
  {
    category: "Research Opportunities",
    description: "Projects, grants and placements",
    image: "researcherMicroscope",
    className: "bg-surface-mist text-primary lg:translate-y-8",
    position: "object-[60%_35%]",
  },
  {
    category: "Fellowships",
    description: "Supported study and professional programs",
    image: "scholarWithNotebook",
    className: "bg-surface-midnight text-foreground-inverse",
    position: "object-[50%_20%]",
  },
  {
    category: "Competitions",
    description: "Academic and creative challenges",
    image: "engineeringTeamPortrait",
    className: "bg-surface-sand text-primary lg:translate-y-8",
    position: "object-[50%_12%]",
  },
  {
    category: "Conferences",
    description: "Meetings and presentations",
    image: "speakerOnStage",
    className: "bg-surface-mist text-primary",
    position: "object-[50%_12%]",
  },
  {
    category: "Online Learning",
    description: "Courses you can start from home",
    image: "studentHeadphones",
    className: "bg-primary text-foreground-inverse lg:translate-y-8",
    position: "object-[50%_20%]",
  },
];

/** On large screens the page scroll moves the categories sideways. Elsewhere readers swipe. */
export function DiscoverySection() {
  return (
    <Section
      tone="muted"
      aria-labelledby="discovery-heading"
      className="overflow-x-clip"
      data-rail=""
    >
      <div data-rail-stage="">
        <Container>
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
            <h2
              id="discovery-heading"
              className="max-w-[18ch] text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)] leading-[1] tracking-[-0.02em] text-primary"
            >
              Find the right opportunity for you
            </h2>
            <div className="mt-5 max-w-sm lg:mt-0">
              <p className="text-lg text-foreground-muted">
                Start with the kind of experience you are looking for, then narrow it by country,
                level and funding.
              </p>
              <RailControls label="Browse categories" className="mt-5 hidden md:flex" />
            </div>
          </div>
          <nav aria-label="Explore by category" className="mt-9 lg:mt-10">
            <ul
              data-rail-track=""
              className="mx-[calc(50%-50vw)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50vw-50%)] pb-6 [scrollbar-width:none] lg:snap-none lg:gap-6 lg:pb-14"
            >
              {railCategories.map((item) => (
                <li
                  key={item.category}
                  className="w-[72vw] max-w-72 shrink-0 snap-center lg:w-[22rem] lg:max-w-none"
                >
                  <Link
                    prefetch={false}
                    href={discoveryDestinations[item.category]}
                    className={cn(
                      "group flex h-[25rem] flex-col overflow-hidden rounded-lg lg:h-[clamp(22rem,54vh,33rem)]",
                      item.className,
                    )}
                  >
                    <span className="flex items-start justify-between gap-3 px-5 pt-5 lg:px-6 lg:pt-6">
                      <span>
                        <span className="block font-display text-[1.75rem] leading-[1.05] lg:text-[2rem]">
                          {item.category}
                        </span>
                        <span className="mt-2 block text-[0.9375rem] leading-snug">
                          {item.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1 size-6 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="relative mx-3 mt-5 mb-3 block flex-1 overflow-hidden rounded-md">
                      <Image
                        src={previewImages[item.image].src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 330px, 72vw"
                        className={cn(
                          "object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.03] motion-reduce:transition-none",
                          item.position,
                        )}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="h-0.5 overflow-hidden rounded-full bg-primary/15">
              <div data-rail-progress="" className="h-full origin-left scale-x-[0.3] bg-accent" />
            </div>
          </nav>
        </Container>
      </div>
    </Section>
  );
}

/** Keeps faces in view when upright photographs are cropped. */
const opportunityCrop: Record<string, string> = {
  [previewImages.studentStaircase.src]: "object-[50%_18%]",
  [previewImages.speakerOnStage.src]: "object-[50%_15%]",
  [previewImages.laboratorySamples.src]: "object-top",
};

function OpportunityMeta({ item }: { item: OpportunityCardDto }) {
  const daysLeft =
    item.status === "closing-soon" ? daysLeftLabel(item.deadlineAt, new Date()) : undefined;
  return (
    <>
      {item.category}, {item.location}.{" "}
      {item.funding === "Unknown" ? "Funding unknown" : item.funding}.{" "}
      <span className="lg:block">
        {item.deadline === "Rolling" ? "Rolling applications." : `Closes ${item.deadline}.`}
        {daysLeft ? <span className="font-semibold text-primary"> {daysLeft}.</span> : null}
      </span>
    </>
  );
}

/** Small screens show a thumbnail beside the text. Large screens use the given photograph shape. */
function OpportunityEntry({
  item,
  photoClassName,
  className,
}: {
  item: OpportunityCardDto;
  /** Leave out to show text only on large screens. */
  photoClassName?: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-x-4 lg:block",
        !photoClassName && "lg:border-t lg:border-primary lg:pt-4",
        className,
      )}
    >
      <Photo
        image={item.image}
        sizes="(min-width: 1024px) 38vw, 104px"
        className={cn("aspect-[4/5]", photoClassName ? cn("lg:mb-4", photoClassName) : "lg:hidden")}
        position={item.image ? opportunityCrop[item.image.src] : undefined}
      />
      <div className="col-start-2 min-w-0">
        <h3 className="font-display text-[1.375rem] leading-[1.14] font-normal text-primary xl:text-[1.625rem]">
          <Link prefetch={false} href={item.href} className={cardLink}>
            {item.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] text-foreground-muted xl:text-base">
          <OpportunityMeta item={item} />
        </p>
      </div>
    </article>
  );
}

/** A magazine spread: photographs of different sizes, with two entries set as text. */
export function FeaturedOpportunities({ items }: { items: OpportunityCardDto[] }) {
  const [lead, second, third, fourth, ...rest] = items;
  if (!lead) return null;
  return (
    <Section aria-labelledby="opportunities-heading">
      <Container>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-10">
          <div className="lg:col-span-5 lg:col-start-8 lg:pl-6">
            <h2
              id="opportunities-heading"
              className="text-[clamp(2.25rem,1.5rem+2.6vw,4rem)] leading-[1.04] tracking-[-0.01em] text-primary"
            >
              Opportunities beyond the classroom
            </h2>
            <div className="mt-4">
              <SectionLink href="/opportunities">View all opportunities</SectionLink>
            </div>
          </div>
          <article className="group relative lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Photo
              image={lead.image}
              sizes="(min-width: 1760px) 940px, (min-width: 1024px) 57vw, 100vw"
              className="aspect-[3/2]"
              position={(lead.image && opportunityCrop[lead.image.src]) ?? "object-[50%_60%]"}
            />
            <h3 className="mt-5 max-w-[24ch] font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.625rem)] leading-[1.08] font-normal text-primary">
              <Link prefetch={false} href={lead.href} className={cardLink}>
                {lead.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-xl text-lg">{lead.summary}</p>
            <p className="mt-2 text-foreground-muted">
              <OpportunityMeta item={lead} />
            </p>
          </article>
          {second ? (
            <OpportunityEntry
              item={second}
              photoClassName="lg:aspect-[4/5] lg:w-[72%]"
              className="lg:col-span-5 lg:col-start-8 lg:pl-6"
            />
          ) : null}
        </div>
        <div className="mt-8 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-6">
          {third ? (
            <OpportunityEntry
              item={third}
              photoClassName="lg:aspect-[6/7]"
              className="lg:col-span-3"
            />
          ) : null}
          {fourth ? (
            <OpportunityEntry
              item={fourth}
              photoClassName="lg:aspect-[7/4]"
              className="lg:col-span-5 lg:pt-14"
            />
          ) : null}
          {rest.length > 0 ? (
            <div className="grid content-start gap-8 lg:col-span-4 lg:pl-6">
              {rest.map((item) => (
                <OpportunityEntry key={item.id} item={item} />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

function eventAction(event: EventCardDto): string {
  return event.status === "registration-open" ? "Register" : "View details";
}

function EventStatusLine({ event }: { event: EventCardDto }) {
  if (event.registrationDeadline) return <>Registration closes {event.registrationDeadline}</>;
  if (event.status === "registration-closed") return <>Registration closed</>;
  if (event.status === "upcoming") return <>Registration opens later</>;
  return <>Registration open</>;
}

export function UpcomingEvents({ items }: { items: EventCardDto[] }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <Section tone="muted" aria-labelledby="events-heading">
      <Container>
        <SectionHeading
          id="events-heading"
          title="Join events and learning sessions"
          action={<SectionLink href="/events">View all events</SectionLink>}
        />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <article className="group on-inverse relative flex min-h-[27rem] flex-col justify-end overflow-hidden rounded-lg bg-surface-inverse text-foreground-inverse lg:min-h-full">
            {lead.image ? (
              <Image
                src={lead.image.src}
                alt={lead.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            ) : null}
            <div className="relative m-3 rounded-md bg-surface-inverse p-5 sm:p-6">
              <time
                dateTime={lead.startsAt}
                className="font-display text-4xl leading-none text-accent"
              >
                {Number(lead.day)} {lead.month}
              </time>
              <h3 className="mt-3 text-xl leading-snug font-semibold sm:text-2xl sm:leading-snug">
                <Link prefetch={false} href={lead.href} className={cardLink}>
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.9375rem] text-foreground-muted-inverse">
                {lead.category}, {lead.format.toLowerCase()}. <EventStatusLine event={lead} />.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold">
                {eventAction(lead)} <ArrowUpRight aria-hidden="true" className="size-4" />
              </p>
            </div>
          </article>
          <ol className="divide-y divide-primary/15">
            {rest.map((event) => (
              <li key={event.id} className="first:[&>article]:pt-0 last:[&>article]:pb-0">
                <article className="group relative grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-5 py-7 sm:grid-cols-[6rem_minmax(0,1fr)_11rem] sm:gap-x-7">
                  <time dateTime={event.startsAt} className="text-primary">
                    <span className="block font-display text-[3rem] leading-[0.9] sm:text-[4rem]">
                      {Number(event.day)}
                    </span>
                    <span className="mt-2 block text-[0.9375rem]">{event.month}</span>
                  </time>
                  <div className="min-w-0">
                    <p className="text-sm text-foreground-muted">
                      {event.category}, {event.format.toLowerCase()}
                    </p>
                    <h3 className="mt-1 text-xl leading-snug font-semibold text-primary">
                      <Link prefetch={false} href={event.href} className={cardLink}>
                        {event.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.9375rem] text-foreground-muted">
                      {event.dateTimeLabel}
                    </p>
                    <p className="mt-1 text-[0.9375rem] text-foreground-muted">
                      <EventStatusLine event={event} />
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-primary">
                      {eventAction(event)} <ArrowUpRight aria-hidden="true" className="size-4" />
                    </p>
                  </div>
                  <Photo
                    image={event.image}
                    sizes="176px"
                    className="hidden aspect-[4/3] self-start sm:block"
                  />
                </article>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export function ScholarshipHighlights({ items }: { items: ScholarshipCardDto[] }) {
  if (items.length === 0) return null;
  return (
    <Section aria-labelledby="scholarships-heading">
      <Container>
        <SectionHeading
          id="scholarships-heading"
          title="Handpicked scholarships"
          description="A selection across countries, levels and types of funding."
          action={<SectionLink href="/scholarships">View all scholarships</SectionLink>}
        />
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:mt-14 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="sm:row-span-3 sm:grid sm:grid-rows-subgrid">
              <article className="group relative grid grid-cols-[7rem_minmax(0,1fr)] gap-x-4 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid sm:gap-y-0">
                <Photo
                  image={item.image}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 112px"
                  className="row-span-2 aspect-[4/5] self-start sm:row-span-1 sm:aspect-[3/2]"
                />
                <div className="sm:pt-5">
                  <p className="text-sm text-foreground-muted">
                    {item.organization}, {item.country}
                  </p>
                  <h3 className="mt-1 text-lg leading-snug font-semibold text-primary sm:text-xl">
                    <Link prefetch={false} href={item.href} className={cardLink}>
                      {item.title}
                    </Link>
                  </h3>
                </div>
                <dl className="mt-2 text-sm sm:mt-4 sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-1 sm:text-[0.9375rem]">
                  <dt className="sr-only text-foreground-muted sm:not-sr-only">Funding</dt>
                  <dd className="font-medium">{fundingLabel(item.funding)}</dd>
                  <dt className="sr-only text-foreground-muted sm:not-sr-only">Level</dt>
                  <dd>{item.academicLevels.join(", ") || "Unknown"}</dd>
                  <dt className="sr-only text-foreground-muted sm:not-sr-only">Deadline</dt>
                  <dd>{item.deadline}</dd>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function FreeLearningSection({ items }: { items: LearningCardDto[] }) {
  return (
    <section
      aria-labelledby="learning-heading"
      className="on-inverse bg-surface-inverse text-foreground-inverse"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,34%)_minmax(0,1fr)]">
        <div className="relative h-64 sm:h-80 lg:h-auto">
          <Image
            src={previewImages.libraryDome.src}
            alt={previewImages.libraryDome.alt}
            fill
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-4 py-14 md:px-6 md:py-20 lg:max-w-[68rem] lg:px-16 xl:px-20 lg:py-24">
          <SectionHeading
            id="learning-heading"
            inverse
            title="A free library for ambitious learners"
            description="E-books, guides, courses and study materials you can use at your own pace."
          />
          {items.length > 0 ? (
            <ScrollRow
              className="-mx-4 mt-10 md:-mx-6 lg:mx-0"
              listClassName="gap-5 px-4 md:px-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0"
            >
              {items.map((item) => (
                <li key={item.id} className="group relative w-36 shrink-0 sm:w-44 lg:w-auto">
                  {usesBookCover(item.type) || !item.image ? (
                    <BookCover
                      id={item.id}
                      title={item.title}
                      author={item.author}
                      language={item.language}
                    />
                  ) : (
                    <div className="relative aspect-[2/3] overflow-hidden rounded-md">
                      <Image
                        src={item.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 200px, 176px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="mt-4 text-[0.9375rem] leading-snug font-semibold">
                    <Link
                      prefetch={false}
                      href={item.href}
                      lang={item.language}
                      className={cardLink}
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-foreground-muted-inverse">{item.type}</p>
                </li>
              ))}
            </ScrollRow>
          ) : null}
          <nav aria-label="Free learning resources" className="mt-10 lg:mt-14">
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-3">
              {learningCategories.map((label) => (
                <li key={label}>
                  <Link
                    prefetch={false}
                    href={learningCategoryDestinations[label]}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium underline-offset-[6px] hover:underline sm:text-base"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            prefetch={false}
            href="/learning"
            className="mt-8 inline-flex min-h-12 items-center rounded-sm bg-accent px-6 text-[0.9375rem] font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
          >
            Browse Free Learning
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LatestResources({ items }: { items: ArticleCardDto[] }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <Section aria-labelledby="resources-heading">
      <Container>
        <SectionHeading
          id="resources-heading"
          title="Guides and articles for your next step"
          action={<SectionLink href="/resources">View all resources</SectionLink>}
        />
        <article className="group relative mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-14">
          <Photo
            image={lead.image}
            sizes="(min-width: 1760px) 820px, (min-width: 1024px) 54vw, 100vw"
            className="aspect-[3/2] lg:order-2"
          />
          <div>
            <h3
              lang={lead.language}
              className="font-display text-[clamp(1.875rem,1.4rem+2vw,3.25rem)] leading-[1.06] font-normal text-primary"
            >
              <Link prefetch={false} href={lead.href} className={cardLink}>
                {lead.title}
              </Link>
            </h3>
            <p lang={lead.language} className="mt-4 max-w-md text-lg text-foreground-muted">
              {lead.summary}
            </p>
            <p className="mt-5 text-[0.9375rem]">
              {lead.author},{" "}
              <time dateTime={lead.publishedAt} className="text-foreground-muted">
                {lead.dateLabel}
              </time>
            </p>
          </div>
        </article>
        <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10 lg:mt-20">
          {rest.map((item, index) => (
            <li key={item.id} className={cn("group relative", index === 1 && "md:pt-14")}>
              <Photo
                image={item.image}
                sizes="(min-width: 768px) 30vw, 100vw"
                className={cn(
                  "mb-4 hidden md:block",
                  index === 0 ? "aspect-[4/5]" : index === 1 ? "aspect-[4/3]" : "aspect-square",
                )}
              />
              <div>
                <p className="text-sm text-foreground-muted">
                  {item.category}, <time dateTime={item.publishedAt}>{item.dateLabel}</time>
                </p>
                <h3
                  lang={item.language}
                  className="mt-1 text-xl leading-snug font-semibold text-primary"
                >
                  <Link prefetch={false} href={item.href} className={cardLink}>
                    {item.title}
                  </Link>
                </h3>
                <p lang={item.language} className="mt-2 text-[0.9375rem] text-foreground-muted">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
