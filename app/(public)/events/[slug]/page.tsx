import { detailOpenGraph } from "@/shared/content/open-graph";
import { SubmitButton } from "@/shared/ui/submit-button";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  DetailIntro,
  DetailLayout,
  DetailSection,
  Facts,
  formatDate,
  formatDateTime,
  RelatedContent,
  selectRelated,
  SourceAndVerification,
  SourceLink,
  Steps,
} from "@/modules/catalog/presentation/detail-parts";
import { registerForEventPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { getPublicContentQueries } from "@/server/public-content";
import { slugForLabel } from "@/shared/domain/query-slugs";
import { BookCover } from "@/shared/ui/book-cover";
import { Field, Input } from "@/shared/ui/form-controls";
import { Container } from "@/shared/ui/layout";
import { DetailAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
import { advertisementScenario, firstParam, type SearchParams } from "@/shared/ui/query-params";
import { CardSkeleton } from "@/shared/ui/states";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

const statusLabels = {
  upcoming: "Upcoming",
  "registration-open": "Registration open",
  "registration-closed": "Registration closed",
  ongoing: "Ongoing",
  completed: "Completed",
  cancelled: "Cancelled",
  unknown: "Status not listed",
} as const;

const formatLabels = { ONLINE: "Online", OFFLINE: "In person", HYBRID: "Hybrid" } as const;

function datePart(value: string, timeZone: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone }).format(new Date(value));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { queries } = await getPublicContentQueries();
  const result = await queries.getEventBySlug(slug);
  if (result.state !== "found") return { title: "Event", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/events/${result.record.slug}` },
    openGraph: detailOpenGraph(result.record.image),
  };
}

async function EventDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getEventBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/events/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const scenario = mock ? advertisementScenario(query) : "inactive";
  const [related, moreEvents, pastEvents, learning, advertisement, sidebarAdvertisement] =
    await Promise.all([
      queries.listEvents({ category: slugForLabel(record.category), limit: 6 }),
      queries.listEvents({ limit: 12 }),
      queries.listEvents({ tab: "past", limit: 12 }),
      queries.listLearning({ limit: 24 }),
      queries.getAdvertisement("detail-banner", scenario),
      queries.getAdvertisement("right-rail", scenario),
    ]);
  const relatedEbook =
    learning.state === "ok"
      ? learning.page.items.find(
          (item) =>
            item.accessType === "Webinar Exclusive" &&
            item.slug === "sample-webinar-ebook" &&
            record.slug === "sample-scholarship-application-webinar",
        )
      : undefined;
  const relatedItems = selectRelated(record.slug, [related, moreEvents, pastEvents]);
  const registration = firstParam(query.registration);
  const canRegister =
    record.status === "registration-open" &&
    record.registrationEnabled &&
    Boolean(record.registrationUrl) &&
    record.status === "registration-open";
  const registrationMessage =
    record.status === "cancelled"
      ? "This event has been cancelled"
      : record.status === "completed"
        ? "This event has ended"
        : record.status === "ongoing"
          ? "This event is in progress"
          : record.recordingUrl
            ? "The source notes include a recording link and do not include a registration form."
            : record.status === "registration-closed" || !canRegister
              ? record.status === "upcoming"
                ? "Registration is not open yet"
                : record.statusNote || "Registration is closed"
              : undefined;
  const scheduled = Boolean(record.startsAt && record.timezone);

  return (
    <>
      <DetailIntro
        variant="date"
        {...(scheduled
          ? {
              date: {
                iso: record.startsAt!,
                day: datePart(record.startsAt!, record.timezone!, { day: "numeric" }),
                month: datePart(record.startsAt!, record.timezone!, { month: "long" }),
              },
            }
          : {})}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
          { label: record.title },
        ]}
        label={`${record.category}, ${(record.format ? formatLabels[record.format] : "format not listed").toLowerCase()}`}
        title={record.title}
        summary={record.summary}
        image={record.image}
      >
        {record.status === "cancelled" ? (
          <p
            role="status"
            className="mt-6 w-fit rounded-sm bg-surface px-4 py-3 font-semibold text-danger"
          >
            This event has been cancelled
          </p>
        ) : null}
      </DetailIntro>
      <DetailLayout
        sidebar={
          <>
            <section aria-labelledby="schedule">
              <h2 id="schedule" className="font-display text-2xl text-primary">
                Schedule
              </h2>
              <div className="mt-3">
                <Facts
                  items={[
                    { label: "Starts", value: formatDateTime(record.startsAt, record.timezone) },
                    { label: "Ends", value: formatDateTime(record.endsAt, record.timezone) },
                    { label: "Time zone", value: record.timezone || "Not listed" },
                    {
                      label: "Format",
                      value: record.format ? formatLabels[record.format] : "Not listed",
                    },
                    { label: "Venue", value: record.venue ?? record.venueNote ?? "Unknown" },
                    ...(record.country ? [{ label: "Country", value: record.country.name }] : []),
                    {
                      label: "Status",
                      value: record.status ? statusLabels[record.status] : "Status not listed",
                    },
                    {
                      label: "Register by",
                      value:
                        formatDate(record.registrationDeadline, record.timezone) ?? "Not listed",
                    },
                    ...(record.scheduleNote
                      ? [{ label: "Schedule note", value: record.scheduleNote }]
                      : []),
                  ]}
                />
              </div>
            </section>
            <section
              id="registration"
              aria-labelledby="registration-heading"
              className="scroll-mt-6 rounded-lg bg-surface-muted p-6 md:p-7"
            >
              <h2 id="registration-heading" className="font-display text-2xl text-primary">
                Registration
              </h2>
              {registrationMessage ? (
                <p className="mt-3 rounded-sm bg-surface px-4 py-3 font-semibold">
                  {registrationMessage}
                </p>
              ) : (
                <form action={registerForEventPreview} className="mt-4 space-y-4">
                  <input type="hidden" name="slug" value={record.slug} />
                  <p className="text-sm text-foreground-muted">
                    Demonstration only. No registration is submitted.
                  </p>
                  <Field
                    id="registration-name"
                    label="Name"
                    error={
                      registration === "invalid"
                        ? "Enter your name and a valid email address."
                        : undefined
                    }
                  >
                    {(describedBy, invalid) => (
                      <Input
                        id="registration-name"
                        name="name"
                        autoComplete="name"
                        aria-describedby={describedBy}
                        aria-invalid={invalid}
                        required
                      />
                    )}
                  </Field>
                  <Field id="registration-email" label="Email">
                    {() => (
                      <Input
                        id="registration-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                      />
                    )}
                  </Field>
                  <SubmitButton
                    pendingLabel="Registering…"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-primary px-5 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary-hover"
                  >
                    Register for this event
                  </SubmitButton>
                </form>
              )}
              {registration === "success" ? (
                <p role="status" className="mt-4 rounded-sm bg-surface px-4 py-3 text-sm">
                  Demonstration only. No registration is submitted.
                </p>
              ) : null}
              {registration === "error" ? (
                <p role="alert" className="mt-4 text-sm text-danger">
                  Demonstration only. The registration could not be completed.
                </p>
              ) : null}
              {registration === "unavailable" ? (
                <p role="status" className="mt-4 text-sm">
                  Registration demonstration is unavailable.
                </p>
              ) : null}
            </section>
            <RailAdvertisement advertisement={sidebarAdvertisement} context="detail" />
          </>
        }
      >
        {record.status === "cancelled" ? (
          <DetailSection id="cancellation" title="This session will not take place">
            <p>
              The organizer has cancelled this event, and registration is unavailable. Related
              events are listed at the end of this page.
            </p>
          </DetailSection>
        ) : null}
        <DetailSection id="description" title="About this event">
          {(record.overview ?? [record.summary]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DetailSection>
        {record.agenda ? (
          <DetailSection id="agenda" title="Agenda">
            <Steps items={record.agenda} />
          </DetailSection>
        ) : null}
        {record.speakers.length > 0 ? (
          <DetailSection id="speakers" title="Speakers">
            <ul className="grid gap-6 sm:grid-cols-2">
              {record.speakers.map((speaker) => (
                <li key={speaker.name}>
                  <p className="text-xl leading-snug font-semibold text-primary">{speaker.name}</p>
                  {speaker.designation ? (
                    <p className="text-foreground-muted">{speaker.designation}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </DetailSection>
        ) : null}
        <DetailSection id="instructions" title="How to take part">
          {record.formatNote ? <p>{record.formatNote}</p> : null}
          {record.statusNote ? <p>{record.statusNote}</p> : null}
          {record.scheduleNote ? <p>{record.scheduleNote}</p> : null}
          {record.venueNote ? <p>{record.venueNote}</p> : null}
          {record.format === "ONLINE" ? (
            <p>
              This event takes place online. Registered participants would receive a joining link by
              email.
            </p>
          ) : null}
          {record.format === "HYBRID" ? (
            <p>Join online, or attend in person at {record.venue ?? "the venue"}.</p>
          ) : null}
          {record.format === "OFFLINE" ? (
            <p>
              This event takes place in person at {record.venue ?? "the venue"}. Doors open 20
              minutes before the start.
            </p>
          ) : null}
          {record.recordingUrl ? (
            <p>
              Recording: <SourceLink href={record.recordingUrl} label="Watch the recording" />
            </p>
          ) : null}
          <p>Organized by {record.organizer}.</p>
        </DetailSection>
        {record.sourceLabel || record.verification ? (
          <DetailSection id="source" title="Source and verification">
            <SourceAndVerification
              status={record.verification?.status ?? "NEEDS_REVIEW"}
              verifiedAt={record.verification?.verifiedAt}
              sourceUrl={record.sourceUrl ?? ""}
              sourceLabel={record.sourceLabel}
              fromSourceNotes={!record.synthetic}
            />
          </DetailSection>
        ) : null}
        {relatedEbook ? (
          <DetailSection id="related-ebook" title="Related e-book">
            <div className="group relative flex items-center gap-6">
              <BookCover
                id={relatedEbook.id}
                title={relatedEbook.title}
                author={relatedEbook.author}
                language={relatedEbook.language}
                className="w-28 shrink-0 sm:w-36"
              />
              <div>
                <p className="text-xl leading-snug font-semibold text-primary">
                  <Link
                    prefetch={false}
                    href={relatedEbook.href}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4"
                  >
                    {relatedEbook.title}
                  </Link>
                </p>
                <p className="mt-1 text-foreground-muted">Available for Webinar Participants</p>
              </div>
            </div>
          </DetailSection>
        ) : null}
        <DetailAdvertisement advertisement={advertisement} />
      </DetailLayout>
      <RelatedContent
        title="Related events"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category}, ${item.dateTimeLabel}`,
          image: item.image,
        }))}
      />
    </>
  );
}

export default function EventDetailPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading event
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <EventDetail {...props} />
    </Suspense>
  );
}
