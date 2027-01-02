import { detailOpenGraph } from "@/shared/content/open-graph";
import { SubmitButton } from "@/shared/ui/submit-button";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  DetailLayout,
  DetailSection,
  Facts,
  formatDate,
  RelatedContent,
  selectRelated,
  Steps,
} from "@/modules/catalog/presentation/detail-parts";
import {
  downloadPreview,
  unlockEbookPreview,
} from "@/modules/catalog/presentation/demonstration-actions";
import { learningAccessLabel } from "@/modules/catalog/mock/mapping";
import { getPublicContentQueries } from "@/server/public-content";
import { BookCover, usesBookCover } from "@/shared/ui/book-cover";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Field, Input } from "@/shared/ui/form-controls";
import { Container } from "@/shared/ui/layout";
import { DetailAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
import { advertisementScenario, firstParam, type SearchParams } from "@/shared/ui/query-params";
import { CardSkeleton } from "@/shared/ui/states";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { queries } = await getPublicContentQueries();
  const result = await queries.getLearningBySlug(slug);
  if (result.state !== "found")
    return { title: "Learning resource", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/learning/${result.record.slug}` },
    openGraph: detailOpenGraph(result.record.image),
  };
}

const couponMessages: Record<string, { text: string; error: boolean }> = {
  empty: { text: "Enter a coupon code.", error: true },
  invalid: { text: "This coupon code could not be accepted in the demonstration.", error: true },
  expired: { text: "This demonstration coupon is shown as expired.", error: true },
  inactive: { text: "This demonstration coupon is shown as inactive.", error: true },
  exhausted: { text: "This demonstration coupon is shown as exhausted.", error: true },
  "wrong-book": {
    text: "This demonstration coupon is shown as belonging to a different e-book.",
    error: true,
  },
  unavailable: { text: "The coupon demonstration is unavailable.", error: true },
  unlocked: {
    text: "Demonstration only. This preview shows the unlocked interface. No coupon was redeemed and no protected file was authorized.",
    error: false,
  },
};

const costLabels = { FREE: "Free", PAID: "Paid", UNKNOWN: "Unknown" } as const;
const certificateLabels = { YES: "Yes", NO: "No", UNKNOWN: "Unknown" } as const;

async function LearningDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getLearningBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/learning/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const scenario = mock ? advertisementScenario(query) : "inactive";
  const [related, moreLearning, event, advertisement, sidebarAdvertisement] = await Promise.all([
    queries.listLearning({
      category: record.category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      limit: 6,
    }),
    queries.listLearning({ limit: 12 }),
    record.eventSlug ? queries.getEventBySlug(record.eventSlug) : Promise.resolve(null),
    queries.getAdvertisement("detail-banner", scenario),
    queries.getAdvertisement("right-rail", scenario),
  ]);
  const external =
    record.accessType === "External Resource" ||
    record.type === "Course" ||
    record.type === "Platform";
  const unlock = firstParam(query.unlock);
  const coupon = unlock ? couponMessages[unlock] : undefined;
  const downloaded = firstParam(query.download) === "demonstration";
  const unlocked = unlock === "unlocked";
  const relatedItems = selectRelated(record.slug, [related, moreLearning]);

  return (
    <>
      <header className="bg-surface-muted">
        <Container className="py-5 pb-12 md:py-10 md:pb-16">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Free Learning", href: "/learning" },
              { label: record.title },
            ]}
          />
          <div className="mt-3 grid gap-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-start md:gap-12 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20">
            {usesBookCover(record.type) || !record.image ? (
              <BookCover
                id={record.id}
                title={record.title}
                author={record.authorPublisher}
                language={record.language}
                className="w-44 sm:w-56 md:w-full"
              />
            ) : (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-sand md:aspect-[4/5]">
                <Image
                  src={record.image.src}
                  alt={record.image.alt}
                  fill
                  priority
                  fetchPriority="high"
                  quality={60}
                  sizes="(min-width: 1024px) 384px, (min-width: 768px) 272px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="min-w-0" lang={record.language}>
              <h1 className="max-w-[16ch] font-display text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1.02] tracking-[-0.015em] text-primary">
                {record.title}
              </h1>
              {record.authorPublisher ? (
                <p className="mt-4 text-lg">{record.authorPublisher}</p>
              ) : null}
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">
                {record.summary}
              </p>

              <section
                id="access"
                aria-labelledby="access-heading"
                className="mt-8 max-w-xl scroll-mt-6 rounded-lg bg-surface p-6 sm:p-7"
              >
                <h2 id="access-heading" className="font-display text-2xl text-primary">
                  Access
                </h2>
                {record.accessType === "Public" && !record.officialUrl ? (
                  <form action={downloadPreview} className="mt-4">
                    <input type="hidden" name="slug" value={record.slug} />
                    <p className="text-sm text-foreground-muted">
                      This resource is available for public access.
                    </p>
                    <SubmitButton
                      pendingLabel="Preparing…"
                      className="mt-4 inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      Download resource
                    </SubmitButton>
                  </form>
                ) : null}
                {record.officialUrl ? (
                  <div className="mt-4">
                    <p className="text-sm text-foreground-muted">
                      This resource is published by {record.platform ?? "the provider"}.
                      Availability and any cost are determined there. The Scholar does not host the
                      file.
                    </p>
                    <a
                      href={record.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      Open official resource
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                ) : record.accessType === "External Resource" ? (
                  <div className="mt-4">
                    <p className="text-sm text-foreground-muted">
                      External resource. Availability and pricing are determined by the provider.
                    </p>
                  </div>
                ) : null}
                {record.accessType === "Webinar Exclusive" ? (
                  <div className="mt-4">
                    <p className="font-semibold text-primary">Available for Webinar Participants</p>
                    {unlocked ? (
                      <form action={downloadPreview} className="mt-4">
                        <input type="hidden" name="slug" value={record.slug} />
                        <input type="hidden" name="unlocked" value="yes" />
                        <SubmitButton
                          pendingLabel="Preparing…"
                          className="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground"
                        >
                          Download e-book
                        </SubmitButton>
                      </form>
                    ) : (
                      <form action={unlockEbookPreview} className="mt-4 space-y-4">
                        <input type="hidden" name="slug" value={record.slug} />
                        <Field
                          id="coupon"
                          label="Coupon code"
                          hint="Demonstration codes: SAMPLE-UNLOCK, SAMPLE-EXPIRED, SAMPLE-INACTIVE, SAMPLE-EXHAUSTED, SAMPLE-OTHER-BOOK."
                          error={coupon?.error ? coupon.text : undefined}
                        >
                          {(describedBy, invalid) => (
                            <Input
                              id="coupon"
                              name="coupon"
                              autoComplete="off"
                              aria-describedby={describedBy}
                              aria-invalid={invalid}
                            />
                          )}
                        </Field>
                        <SubmitButton
                          pendingLabel="Checking code…"
                          className="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary-hover"
                        >
                          Unlock e-book
                        </SubmitButton>
                      </form>
                    )}
                    {coupon && !coupon.error ? (
                      <p
                        role="status"
                        className="mt-4 rounded-sm bg-surface-muted px-4 py-3 text-sm"
                      >
                        {coupon.text}
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {downloaded ? (
                  <p role="status" className="mt-4 rounded-sm bg-surface-muted px-4 py-3 text-sm">
                    Demonstration only. No file download is provided in this preview.
                  </p>
                ) : null}
              </section>
            </div>
          </div>
        </Container>
      </header>
      <DetailLayout
        sidebar={
          <>
            <section aria-labelledby="details">
              <h2 id="details" className="font-display text-2xl text-primary">
                Details
              </h2>
              <div className="mt-3">
                <Facts
                  items={[
                    { label: "Type", value: record.type },
                    { label: "Access", value: learningAccessLabel(record) },
                    { label: "Language", value: record.language === "bn" ? "Bangla" : "English" },
                    ...(external
                      ? [
                          { label: "Platform", value: record.platform ?? "Unknown" },
                          { label: "Cost", value: costLabels[record.cost] },
                          { label: "Certificate", value: certificateLabels[record.certificate] },
                        ]
                      : []),
                    { label: "Category", value: record.category },
                    { label: "Published", value: formatDate(record.publishedAt) ?? "Unknown" },
                  ]}
                />
              </div>
            </section>
            <RailAdvertisement advertisement={sidebarAdvertisement} context="detail" />
          </>
        }
      >
        <DetailSection
          id="description"
          title={record.language === "bn" ? "পরিচিতি" : "About this resource"}
          language={record.language}
        >
          {(record.overview ?? [record.summary]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DetailSection>
        {record.contents ? (
          <DetailSection
            id="contents"
            title={record.language === "bn" ? "যা থাকছে" : "What is inside"}
            language={record.language}
          >
            <Steps items={record.contents} />
          </DetailSection>
        ) : null}
        {event?.state === "found" ? (
          <DetailSection id="related-event" title="The webinar behind it">
            <p>
              Participants of{" "}
              <Link
                prefetch={false}
                href={`/events/${event.record.slug}`}
                className="font-semibold text-primary underline underline-offset-4"
              >
                {event.record.title}
              </Link>{" "}
              receive a coupon code for this resource.
            </p>
          </DetailSection>
        ) : null}
        <DetailAdvertisement advertisement={advertisement} />
      </DetailLayout>
      <RelatedContent
        title="Related resources"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.type}. ${item.accessLabel}.`,
          cover: usesBookCover(item.type) ? { author: item.author } : undefined,
          image: item.image,
          language: item.language,
        }))}
      />
    </>
  );
}

export default function LearningDetailPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading learning resource
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <LearningDetail {...props} />
    </Suspense>
  );
}
