import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  DetailIntro,
  DetailSection,
  Facts,
  formatDate,
  formatDateTime,
  RelatedContent,
  selectRelated,
} from "@/modules/catalog/presentation/detail-parts";
import { registerForEventPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { getPublicContentQueries } from "@/server/public-content";
import { slugForLabel } from "@/shared/domain/query-slugs";
import { Field, Input } from "@/shared/ui/form-controls";
import { Container } from "@/shared/ui/layout";
import { DetailAdvertisement } from "@/shared/ui/listing";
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
} as const;

const formatLabels = { ONLINE: "Online", OFFLINE: "In person", HYBRID: "Hybrid" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { queries } = await getPublicContentQueries();
  const result = await queries.getEventBySlug(slug);
  if (result.state !== "found") return { title: "Event", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/events/${result.record.slug}` },
  };
}

async function EventDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getEventBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/events/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const [related, moreEvents, pastEvents, learning, advertisement] = await Promise.all([
    queries.listEvents({ category: slugForLabel(record.category), limit: 6 }),
    queries.listEvents({ limit: 12 }),
    queries.listEvents({ tab: "past", limit: 12 }),
    queries.listLearning({ limit: 24 }),
    queries.getAdvertisement("detail-banner", mock ? advertisementScenario(query) : "inactive"),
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
        : record.status === "registration-closed" || !canRegister
          ? record.status === "upcoming"
            ? "Registration is not open yet"
            : "Registration is closed"
          : undefined;

  return (
    <>
      <DetailIntro
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
          { label: record.title },
        ]}
        label={`${record.category} · ${statusLabels[record.status]}`}
        title={record.title}
        summary={record.summary}
        image={record.image}
      >
        {record.status === "cancelled" ? (
          <p
            role="status"
            className="mt-5 inline-block bg-surface px-4 py-3 font-semibold text-danger"
          >
            This event has been cancelled
          </p>
        ) : null}
      </DetailIntro>
      <Container className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:py-14">
        <div className="min-w-0">
          <DetailSection id="description" title="Description">
            <p>{record.summary}</p>
            <p>
              This session is a synthetic example for development review. Speakers, venues and dates
              are fictional.
            </p>
            <p>
              Participants can review the topic, prepare questions and follow the participation
              instructions shown on this page.
            </p>
          </DetailSection>
          {record.status === "cancelled" ? (
            <DetailSection id="cancellation" title="Cancellation information">
              <p>This event has been cancelled. Registration is unavailable.</p>
            </DetailSection>
          ) : null}
          <DetailSection id="speakers" title="Speakers">
            {record.speakers.length === 0 ? (
              <p>Speaker information has not been listed for this synthetic event.</p>
            ) : (
              <ul className="space-y-4">
                {record.speakers.map((speaker) => (
                  <li key={speaker.name} className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex size-14 shrink-0 items-center justify-center bg-surface-inverse font-heading font-bold text-foreground-inverse"
                    >
                      {speaker.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <span>
                      <span className="block font-heading font-bold text-primary">
                        {speaker.name}
                      </span>
                      {speaker.designation ? (
                        <span className="block text-sm text-foreground-muted">
                          {speaker.designation}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </DetailSection>
          <DetailSection id="organizer" title="Organizer">
            <p>{record.organizer}</p>
          </DetailSection>
          <DetailSection id="instructions" title="Participation instructions">
            <p>
              {record.format === "ONLINE"
                ? "This synthetic event takes place online. Joining details would be shared with registered participants."
                : record.format === "HYBRID"
                  ? "This synthetic event is hybrid. Participants could join online or attend the sample venue."
                  : "This synthetic event takes place in person at the sample venue."}
            </p>
          </DetailSection>
          {relatedEbook ? (
            <DetailSection id="related-ebook" title="Related e-book">
              <p>Available for Webinar Participants</p>
              <p>
                <Link
                  prefetch={false}
                  href={relatedEbook.href}
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  {relatedEbook.title}
                </Link>
              </p>
            </DetailSection>
          ) : null}
          <DetailAdvertisement advertisement={advertisement} />
        </div>
        <aside className="h-fit space-y-6 lg:sticky lg:top-6">
          <div className="bg-surface-muted p-6">
            <h2 className="font-heading text-xl font-bold text-primary">Schedule</h2>
            <div className="mt-3">
              <Facts
                items={[
                  { label: "Status", value: statusLabels[record.status] },
                  {
                    label: "Starts",
                    value: `${formatDateTime(record.startsAt, record.timezone)} (${record.timezone})`,
                  },
                  {
                    label: "Ends",
                    value: `${formatDateTime(record.endsAt, record.timezone)} (${record.timezone})`,
                  },
                  { label: "Format", value: formatLabels[record.format] },
                  { label: "Venue", value: record.venue ?? "Unknown" },
                  ...(record.country ? [{ label: "Country", value: record.country.name }] : []),
                  {
                    label: "Registration deadline",
                    value: formatDate(record.registrationDeadline, record.timezone) ?? "Not listed",
                  },
                ]}
              />
            </div>
          </div>
          <div id="registration" className="scroll-mt-6 border border-border p-6">
            <h2 className="font-heading text-xl font-bold text-primary">Registration</h2>
            {registrationMessage ? (
              <p className="mt-3 bg-surface-muted px-4 py-3 font-semibold">{registrationMessage}</p>
            ) : (
              <form action={registerForEventPreview} className="mt-4 space-y-4">
                <input type="hidden" name="slug" value={record.slug} />
                <p className="text-sm text-foreground-muted">
                  Demonstration only. No registration is submitted. In production, registration uses
                  the external registration destination.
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
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Register for this event
                </button>
              </form>
            )}
            {registration === "success" ? (
              <p role="status" className="mt-4 bg-surface-muted px-4 py-3 text-sm">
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
          </div>
        </aside>
      </Container>
      <RelatedContent
        title="Related events"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category} · ${item.dateTimeLabel}`,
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
