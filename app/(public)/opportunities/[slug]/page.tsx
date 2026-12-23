import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  applicationStatus,
  deadlineLabel,
  statusLabels,
} from "@/modules/catalog/application/visibility";
import {
  DetailIntro,
  DetailSection,
  ExternalAction,
  Facts,
  formatDate,
  RelatedContent,
  selectRelated,
} from "@/modules/catalog/presentation/detail-parts";
import { getPublicContentQueries } from "@/server/public-content";
import { opportunityCategoryDisplayLabel, slugForLabel } from "@/shared/domain/query-slugs";
import { Container } from "@/shared/ui/layout";
import { DetailAdvertisement } from "@/shared/ui/listing";
import { advertisementScenario, type SearchParams } from "@/shared/ui/query-params";
import { CardSkeleton } from "@/shared/ui/states";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { queries } = await getPublicContentQueries();
  const result = await queries.getOpportunityBySlug(slug);
  if (result.state !== "found")
    return { title: "Opportunity", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/opportunities/${result.record.slug}` },
  };
}

async function OpportunityDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getOpportunityBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/opportunities/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const category = opportunityCategoryDisplayLabel(record.category);
  const categorySlug = slugForLabel(record.category);
  const status = applicationStatus(record.deadline, new Date());
  const location =
    record.locationType === "COUNTRY"
      ? (record.country?.name ?? "Unknown")
      : record.locationType === "ONLINE"
        ? "Online"
        : "Global";
  const [related, moreOpportunities, advertisement] = await Promise.all([
    queries.listOpportunities({ category: categorySlug, limit: 6 }),
    queries.listOpportunities({ limit: 12 }),
    queries.getAdvertisement("detail-banner", mock ? advertisementScenario(query) : "inactive"),
  ]);
  const relatedItems = selectRelated(record.slug, [related, moreOpportunities]);

  return (
    <>
      <DetailIntro
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Opportunities", href: "/opportunities" },
          { label: category, href: `/opportunities?category=${categorySlug}` },
          { label: record.title },
        ]}
        label={category}
        title={record.title}
        summary={record.summary}
        image={record.image}
      />
      <Container className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-14">
        <div className="min-w-0">
          <DetailSection id="overview" title="Overview">
            <p>{record.summary}</p>
            <p>
              This is a synthetic opportunity prepared for development review. It does not describe
              a verified program or an official partnership.
            </p>
          </DetailSection>
          <DetailSection id="eligibility" title="Eligibility">
            <p>{record.eligibility}</p>
          </DetailSection>
          <DetailSection id="benefits" title="Benefits">
            <p>{record.benefits ?? "Benefits are not specified in this synthetic record."}</p>
          </DetailSection>
          <DetailSection id="funding" title="Funding details">
            <p>Funding type: {record.fundingType}.</p>
          </DetailSection>
          <DetailSection id="documents" title="Required documents">
            <p>Document requirements are not specified in this synthetic record.</p>
          </DetailSection>
          <DetailSection id="process" title="Application process">
            <p>
              Applications for this example would be submitted through the official website. This
              preview does not submit an application.
            </p>
          </DetailSection>
          <DetailSection id="dates" title="Opening date and deadline">
            <p>Opening date: {formatDate(record.deadline.opensAt) ?? "Unknown"}.</p>
            <p>Deadline: {deadlineLabel(record.deadline)}.</p>
            <p>Timezone: {record.deadline.timezone}.</p>
          </DetailSection>
          <DetailSection id="source" title="Source and verification">
            <p>
              Verification status:{" "}
              {record.verification.status === "VERIFIED"
                ? "Verified"
                : record.verification.status === "NEEDS_REVIEW"
                  ? "Needs review"
                  : "Unverified"}
              .
            </p>
            <p>Last verified: {formatDate(record.verification.verifiedAt) ?? "Unknown"}.</p>
            <p>
              <a
                href={record.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Official source
                <span className="sr-only">
                  {" "}
                  (opens in a new tab; synthetic demonstration address)
                </span>
              </a>
            </p>
          </DetailSection>
          <DetailAdvertisement advertisement={advertisement} />
        </div>
        <aside
          aria-label="Key facts and application"
          className="h-fit bg-surface-muted p-6 lg:sticky lg:top-6"
        >
          <h2 className="font-heading text-xl font-bold text-primary">Key facts</h2>
          <div className="mt-3">
            <Facts
              items={[
                { label: "Category", value: category },
                { label: "Organization", value: record.organization.name },
                { label: "Location", value: location },
                { label: "Academic level", value: record.levels.join(", ") || "Unknown" },
                {
                  label: "Subject",
                  value: record.subjects.map((subject) => subject.name).join(", ") || "Unknown",
                },
                { label: "Funding", value: record.fundingType },
                { label: "Status", value: statusLabels[status] },
                { label: "Deadline", value: deadlineLabel(record.deadline) },
              ]}
            />
          </div>
          <div className="mt-6">
            <ExternalAction
              href={record.officialUrl}
              label="Apply Through Official Website"
              disabledMessage={status === "closed" ? "Applications are closed" : undefined}
            />
          </div>
        </aside>
      </Container>
      <RelatedContent
        title="Related opportunities"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category} · ${item.location}`,
          image: item.image,
        }))}
      />
    </>
  );
}

export default function OpportunityDetailPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading opportunity
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <OpportunityDetail {...props} />
    </Suspense>
  );
}
