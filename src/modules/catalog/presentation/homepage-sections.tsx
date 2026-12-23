import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type {
  ArticleCardDto,
  EventCardDto,
  LearningCardDto,
  OpportunityCardDto,
  ScholarshipCardDto,
} from "@/modules/catalog/application/public-queries";
import { statusLabels } from "@/modules/catalog/application/visibility";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import { discoveryDestinations, learningCategoryDestinations } from "@/shared/domain/query-slugs";
import { discoveryCategories, fundingLabel, learningCategories } from "@/shared/domain/taxonomy";
import { Container, Section, SectionHeading } from "@/shared/ui/layout";
import { SectionLink } from "@/shared/ui/section-link";
import { cn } from "@/shared/ui/lib/cn";

const discoveryDescriptions: Record<(typeof discoveryCategories)[number], string> = {
  Scholarships: "Funding for study at different academic levels",
  Internships: "Practical experience with organizations",
  Fellowships: "Supported study, research and professional programs",
  "Exchange Programs": "Study and learning experiences abroad",
  "Research Opportunities": "Research projects, grants and placements",
  Competitions: "Academic and creative challenges",
  Conferences: "Academic meetings and presentations",
  "Online Learning": "Courses and learning resources online",
};

const discoveryImages: Record<(typeof discoveryCategories)[number], PreviewImageKey> = {
  Scholarships: "historicQuadrangle",
  Internships: "professionalsCollaborating",
  Fellowships: "libraryReadingTable",
  "Exchange Programs": "studentsWithBooks",
  "Research Opportunities": "libraryShelves",
  Competitions: "studentsCollaborating",
  Conferences: "conferenceAudience",
  "Online Learning": "studentWriting",
};

function Photo({
  image,
  className,
  sizes,
  fallback,
  position,
}: {
  image?: { src: string; alt: string } | undefined;
  className?: string;
  sizes: string;
  fallback: string;
  position?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
            position,
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={`${fallback}: image unavailable`}
          className="flex size-full min-h-24 items-end bg-surface-inverse p-3"
        >
          <span className="text-xs text-foreground-muted-inverse">Image unavailable</span>
        </div>
      )}
    </div>
  );
}

export function DiscoverySection() {
  return (
    <Section aria-labelledby="discovery-heading" className="py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeading
          id="discovery-heading"
          eyebrow="Explore by category"
          title="Find the right opportunity for you"
          action={
            <p className="max-w-sm text-base leading-relaxed text-foreground-muted md:text-right">
              Browse scholarships, international opportunities and learning resources.
            </p>
          }
        />
        <nav aria-label="Explore by category" className="mt-8 md:mt-10">
          <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-12">
            {discoveryCategories.map((category, index) => {
              const image = previewImages[discoveryImages[category]];
              const lead = index === 0;
              const desktopSpan = [
                "lg:col-span-6 lg:row-span-2",
                "lg:col-span-3",
                "lg:col-span-3",
                "lg:col-span-3",
                "lg:col-span-3",
                "lg:col-span-4",
                "lg:col-span-4",
                "lg:col-span-4",
              ][index];
              return (
                <li
                  key={category}
                  className={cn(
                    (lead || index === discoveryCategories.length - 1) && "col-span-2",
                    desktopSpan,
                  )}
                >
                  <Link
                    prefetch={false}
                    href={discoveryDestinations[category]}
                    className={cn(
                      "group on-inverse relative flex overflow-hidden bg-surface-inverse",
                      lead
                        ? "aspect-[2/1] sm:aspect-[16/7] lg:aspect-auto lg:h-full lg:min-h-[30rem]"
                        : index === discoveryCategories.length - 1
                          ? "aspect-[2/1] sm:aspect-[16/7] lg:aspect-[16/9]"
                          : index >= 5
                            ? "aspect-[4/5] sm:aspect-[5/4] lg:aspect-[16/9]"
                            : "aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[14.5rem]",
                      lead && "lg:[&_span.block.font-heading]:text-3xl",
                    )}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes={
                        lead
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : index >= 5
                            ? "(min-width: 1024px) 33vw, 50vw"
                            : "(min-width: 1024px) 25vw, 50vw"
                      }
                      className="object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_23_55/0.05)_20%,rgb(15_23_55/0.55)_55%,rgb(15_23_55/0.94)_100%)] transition-colors duration-300 group-hover:bg-[linear-gradient(180deg,rgb(31_43_91/0.15)_10%,rgb(31_43_91/0.65)_55%,rgb(23_34_71/0.96)_100%)]"
                    />
                    <span className="relative mt-auto flex w-full items-end justify-between gap-3 p-4 sm:p-5">
                      <span className="min-w-0">
                        <span className="block font-heading text-lg leading-tight font-bold text-white sm:text-xl">
                          {category}
                        </span>
                        <span className="mt-1.5 block text-sm leading-snug text-white/85">
                          {discoveryDescriptions[category]}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mb-1 size-5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </Section>
  );
}

export function FeaturedOpportunities({ items }: { items: OpportunityCardDto[] }) {
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <Section
      tone="muted"
      aria-labelledby="opportunities-heading"
      className="py-12 md:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="opportunities-heading"
          eyebrow="Featured opportunities"
          title="Opportunities beyond the classroom"
          action={<SectionLink href="/opportunities">View All Opportunities</SectionLink>}
        />
        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <article className="group relative lg:col-span-7">
            <Photo
              image={lead.image}
              fallback={lead.title}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]"
            />
            <div className="relative -mt-12 mr-0 ml-4 bg-background px-5 py-6 shadow-md sm:ml-8 sm:px-8 sm:py-7 lg:-mt-20 lg:mr-[-3rem] lg:ml-10">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                {lead.category}
                <span className="font-normal text-foreground-muted">· {lead.location}</span>
              </p>
              <h3 className="mt-2 font-heading text-2xl leading-tight font-bold tracking-[-0.02em] text-primary md:text-[2rem]">
                <Link
                  prefetch={false}
                  href={lead.href}
                  className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
                >
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-xl text-foreground-muted">{lead.summary}</p>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-foreground-muted">Organization</dt>
                  <dd className="mt-0.5 font-semibold text-foreground">{lead.organization}</dd>
                </div>
                <div>
                  <dt className="text-xs text-foreground-muted">Funding</dt>
                  <dd className="mt-0.5 font-semibold text-foreground">
                    {fundingLabel(lead.funding)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-foreground-muted">Deadline</dt>
                  <dd className="mt-0.5 font-semibold text-foreground">{lead.deadline}</dd>
                </div>
              </dl>
            </div>
          </article>
          <ul className="flex flex-col lg:col-span-5 lg:pl-4">
            {rest.map((item, index) => (
              <li
                key={item.id}
                className={cn(
                  "group relative flex-1",
                  index > 0 && "border-t border-border",
                  index === 0 && "border-t-2 border-primary",
                )}
              >
                <Link
                  prefetch={false}
                  href={item.href}
                  className={cn(
                    "grid h-full items-center gap-4 py-4 sm:gap-5 lg:py-3",
                    item.image
                      ? "grid-cols-[6.5rem_minmax(0,1fr)] sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                      : "grid-cols-1",
                  )}
                >
                  {item.image ? (
                    <Photo
                      image={item.image}
                      fallback={item.title}
                      sizes="136px"
                      className="aspect-[4/3] w-full"
                    />
                  ) : null}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground-muted">
                      {item.category}
                      <span className="font-medium"> · {item.location}</span>
                    </span>
                    <span className="mt-1.5 block font-heading text-lg leading-snug font-bold text-primary group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4 lg:text-xl">
                      {item.title}
                    </span>
                    <span className="mt-1.5 flex items-center justify-between gap-3 text-sm text-foreground-muted">
                      <span>Deadline: {item.deadline}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

function EventDate({ event, className }: { event: EventCardDto; className?: string }) {
  return (
    <time
      dateTime={event.startsAt}
      className={cn(
        "flex flex-col items-center justify-center bg-surface-inverse px-3 py-2 text-center text-foreground-inverse",
        className,
      )}
    >
      <span className="text-[0.6875rem] font-semibold tracking-[0.16em] text-accent uppercase">
        {event.month}
      </span>
      <span className="font-heading text-2xl leading-none font-bold">{event.day}</span>
    </time>
  );
}

export function UpcomingEvents({ items }: { items: EventCardDto[] }) {
  if (items.length === 0) return null;
  return (
    <Section aria-labelledby="events-heading" className="py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeading
          id="events-heading"
          eyebrow="Upcoming events"
          title="Join events and learning sessions"
          action={<SectionLink href="/events">View All Events</SectionLink>}
        />
        <ol className="mt-8 grid gap-x-6 gap-y-2 md:mt-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
          {items.map((event) => (
            <li key={event.id} className="border-b border-border md:border-b-0">
              <article className="group relative grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 py-5 md:flex md:flex-col md:gap-0 md:py-0">
                <div className="relative hidden aspect-[4/3] w-full overflow-hidden bg-surface-inverse md:block">
                  {event.image ? (
                    <Image
                      src={event.image.src}
                      alt={event.image.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 overflow-hidden bg-surface-inverse"
                    >
                      <span className="absolute top-10 left-5 font-display text-[2.75rem] leading-none text-white/90">
                        {event.category}
                      </span>
                      <span className="absolute right-5 bottom-5 font-heading text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                        {event.format}
                      </span>
                    </div>
                  )}
                  <EventDate event={event} className="absolute bottom-0 left-0 min-w-[4.5rem]" />
                </div>
                <EventDate event={event} className="min-w-[4rem] md:hidden" />
                {event.image ? (
                  <div className="relative order-3 hidden aspect-[4/3] w-20 overflow-hidden min-[360px]:block md:hidden">
                    <Image
                      src={event.image.src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="min-w-0 md:flex md:flex-1 md:flex-col md:pt-5 md:pb-2">
                  <p className="text-sm font-semibold text-primary">
                    {event.category}
                    <span className="font-normal text-foreground-muted"> · {event.format}</span>
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg leading-snug font-bold text-primary md:text-xl">
                    <Link
                      prefetch={false}
                      href={event.href}
                      className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
                    >
                      {event.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-foreground-muted">{event.summary}</p>
                  <div className="mt-3 md:mt-auto md:pt-4">
                    <p className="text-sm text-foreground">{event.dateTimeLabel}</p>
                    {event.registrationDeadline ? (
                      <p className="mt-0.5 text-sm text-foreground-muted">
                        Registration closes {event.registrationDeadline}
                      </p>
                    ) : null}
                    {event.status === "cancelled" ? (
                      <p className="mt-1 text-sm font-semibold text-danger">Cancelled</p>
                    ) : null}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 hidden h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 md:block"
                />
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function ScholarshipDetails({
  item,
  inverse = false,
}: {
  item: ScholarshipCardDto;
  inverse?: boolean;
}) {
  return (
    <dl
      className={cn(
        "mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm",
        inverse ? "text-foreground-inverse" : "text-foreground",
      )}
    >
      <div>
        <dt
          className={cn(
            "text-xs",
            inverse ? "text-foreground-muted-inverse" : "text-foreground-muted",
          )}
        >
          Academic level
        </dt>
        <dd className="font-medium">{item.academicLevels.join(", ") || "Unknown"}</dd>
      </div>
      <div>
        <dt
          className={cn(
            "text-xs",
            inverse ? "text-foreground-muted-inverse" : "text-foreground-muted",
          )}
        >
          Deadline
        </dt>
        <dd className="font-medium">{item.deadline}</dd>
      </div>
      <div>
        <dt
          className={cn(
            "text-xs",
            inverse ? "text-foreground-muted-inverse" : "text-foreground-muted",
          )}
        >
          Status
        </dt>
        <dd className="font-medium">{statusLabels[item.status]}</dd>
      </div>
    </dl>
  );
}

export function ScholarshipHighlights({ items }: { items: ScholarshipCardDto[] }) {
  if (items.length === 0) return null;
  const asymmetric = items.length === 5;
  return (
    <Section
      tone="muted"
      aria-labelledby="scholarships-heading"
      className="py-12 md:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="scholarships-heading"
          eyebrow="Featured scholarships"
          title="Handpicked scholarships"
          action={<SectionLink href="/scholarships">View All Scholarships</SectionLink>}
        />
        <ul
          className={cn(
            "mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6",
            asymmetric ? "lg:grid-cols-4 lg:grid-rows-2" : "lg:grid-cols-3",
          )}
        >
          {items.map((item, index) => {
            const feature = asymmetric && index === 0;
            return (
              <li
                key={item.id}
                className={cn("col-span-1", feature && "md:col-span-2 lg:col-span-2 lg:row-span-2")}
              >
                <article
                  className={cn(
                    "group relative flex h-full overflow-hidden bg-background",
                    feature ? "flex-col" : "flex-row md:flex-col",
                  )}
                >
                  <div
                    className={cn(
                      "relative shrink-0",
                      feature
                        ? "aspect-[16/10] w-full lg:aspect-auto lg:min-h-0 lg:flex-1"
                        : "aspect-[4/3] w-32 self-start sm:w-40 md:aspect-[16/9] md:w-full",
                    )}
                  >
                    <Photo
                      image={item.image}
                      fallback={item.title}
                      sizes={
                        feature
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 160px"
                      }
                      className="absolute inset-0"
                    />
                    <span
                      className={cn(
                        "absolute top-2 left-2 max-w-[calc(100%-1rem)] bg-surface px-2 py-1 text-[0.6875rem] leading-snug font-semibold text-primary shadow-sm sm:top-3 sm:left-3 sm:text-xs",
                        !feature && "hidden md:block",
                      )}
                    >
                      {fundingLabel(item.funding)}
                    </span>
                    {feature ? (
                      <div className="absolute inset-x-0 bottom-0 hidden bg-[linear-gradient(180deg,transparent,rgb(15_23_55/0.92))] px-8 pt-24 pb-7 text-foreground-inverse lg:block">
                        <p className="text-sm text-foreground-muted-inverse">
                          {item.organization} · {item.country}
                        </p>
                        <h3 className="mt-1 max-w-xl font-heading text-3xl leading-tight font-bold">
                          <Link
                            prefetch={false}
                            href={item.href}
                            className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
                          >
                            {item.title}
                          </Link>
                        </h3>
                        <p className="mt-3 max-w-lg text-foreground-muted-inverse">
                          {item.summary}
                        </p>
                        <ScholarshipDetails item={item} inverse />
                      </div>
                    ) : null}
                  </div>
                  <div
                    className={cn(
                      "flex min-w-0 flex-1 flex-col p-4 sm:p-5",
                      feature && "lg:hidden",
                    )}
                  >
                    {!feature ? (
                      <p className="mb-1 text-xs font-semibold text-primary md:hidden">
                        {fundingLabel(item.funding)}
                      </p>
                    ) : null}
                    <p className="text-sm text-foreground-muted">
                      {item.organization} · {item.country}
                    </p>
                    <h3
                      className={cn(
                        "mt-1 font-heading leading-snug font-bold text-primary",
                        feature ? "text-2xl" : "text-lg",
                      )}
                    >
                      <Link
                        prefetch={false}
                        href={item.href}
                        className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    {item.summary ? (
                      <p
                        className={cn(
                          "mt-2 text-foreground-muted",
                          !feature && "line-clamp-2 text-sm",
                        )}
                      >
                        {item.summary}
                      </p>
                    ) : null}
                    <div className="mt-auto pt-3">
                      <ScholarshipDetails item={item} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

export function FreeLearningSection({ items }: { items: LearningCardDto[] }) {
  const featured = items.slice(0, 2);
  return (
    <Section
      tone="navy"
      aria-labelledby="learning-heading"
      className="relative overflow-hidden py-12 md:py-16 lg:py-0"
    >
      <div className="relative mx-auto grid max-w-[75rem] lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.72fr)]">
        <div className="flex flex-col justify-center px-4 sm:px-6 lg:py-16 lg:pr-10 lg:pl-8">
          <SectionHeading
            id="learning-heading"
            inverse
            eyebrow="Free learning"
            title="Learn, prepare and grow your skills"
            description="Access free e-books, learning guides, online courses and study materials."
            className="md:flex-col md:items-start"
          />
          <Link
            prefetch={false}
            href="/learning"
            className="group mt-7 inline-flex min-h-12 w-fit items-center justify-center gap-3 rounded-sm border border-accent bg-accent px-6 text-sm font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
          >
            Browse Free Learning
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
          {featured.length > 0 ? (
            <ul className="mt-8 grid gap-4 border-t border-border-inverse pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {featured.map((item) => (
                <li key={item.id} className="relative">
                  <p className="text-sm font-semibold text-accent">{item.type}</p>
                  <p className="mt-1 font-heading text-base leading-snug font-semibold text-foreground-inverse">
                    <Link
                      prefetch={false}
                      href={item.href}
                      className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-accent hover:underline-offset-4"
                      lang={item.language}
                    >
                      {item.title}
                    </Link>
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted-inverse">{item.accessLabel}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <nav
          aria-label="Free learning resources"
          className="flex items-center px-4 pt-8 sm:px-6 lg:px-6 lg:py-16"
        >
          <ul className="grid w-full border-t border-border-inverse sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
            {learningCategories.map((label) => (
              <li key={label} className="border-b border-border-inverse">
                <Link
                  prefetch={false}
                  href={learningCategoryDestinations[label]}
                  className="group flex min-h-14 items-center gap-4 py-3 text-foreground-inverse transition-colors duration-150 hover:text-accent lg:min-h-16"
                >
                  <span className="flex-1 font-heading text-lg font-semibold lg:text-xl">
                    {label}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-foreground-muted-inverse transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative mt-10 aspect-[16/8] overflow-hidden lg:mt-0 lg:aspect-auto lg:w-[calc(100%+max(0px,(100vw-75rem)/2))] lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src={previewImages.stackOfBooks.src}
            alt={previewImages.stackOfBooks.alt}
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover object-[60%_45%]"
          />
        </div>
      </div>
    </Section>
  );
}

export function LatestResources({ items }: { items: ArticleCardDto[] }) {
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <Section aria-labelledby="resources-heading" className="py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeading
          id="resources-heading"
          eyebrow="Latest resources"
          title="Guides and articles for your next step"
          action={<SectionLink href="/resources">View All Resources</SectionLink>}
        />
        <article className="group relative mt-8 grid overflow-hidden bg-surface-muted md:mt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <Photo
            image={lead.image ?? previewImages.libraryShelves}
            fallback={lead.title}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]"
          />
          <div className="flex flex-col justify-center px-5 py-7 sm:px-8 lg:px-12 lg:py-10">
            <p className="flex items-center gap-2 text-sm text-foreground-muted">
              <span className="font-semibold text-primary">{lead.category}</span> ·{" "}
              <time dateTime={lead.publishedAt}>{lead.dateLabel}</time>
            </p>
            <h3
              lang={lead.language}
              className="mt-3 font-heading text-2xl leading-tight font-bold tracking-[-0.02em] text-primary md:text-[2.125rem]"
            >
              <Link
                prefetch={false}
                href={lead.href}
                className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
              >
                {lead.title}
              </Link>
            </h3>
            <p lang={lead.language} className="mt-4 max-w-xl text-foreground-muted">
              {lead.summary}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Read more
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          </div>
        </article>
        {rest.length > 0 ? (
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {rest.map((item) => (
              <li key={item.id} className="group relative border-t-2 border-primary pt-5">
                <div className="grid grid-cols-[minmax(0,1fr)_5.5rem] gap-4 sm:block">
                  {item.image ? (
                    <Photo
                      image={item.image}
                      fallback={item.title}
                      sizes="(min-width: 640px) 33vw, 88px"
                      className="order-2 aspect-square sm:mb-5 sm:aspect-[16/9]"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="text-sm text-foreground-muted">
                      <span className="font-semibold text-primary">{item.category}</span> ·{" "}
                      <time dateTime={item.publishedAt}>{item.dateLabel}</time>
                    </p>
                    <h3
                      lang={item.language}
                      className="mt-2 font-heading text-xl leading-snug font-bold text-primary"
                    >
                      <Link
                        prefetch={false}
                        href={item.href}
                        className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p
                      lang={item.language}
                      className="mt-2 line-clamp-2 hidden text-sm text-foreground-muted sm:block"
                    >
                      {item.summary}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </Section>
  );
}
