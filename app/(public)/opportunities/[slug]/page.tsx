import { detailOpenGraph } from "@/shared/content/open-graph";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  applicationStatus,
  deadlineLabel,
  statusLabels,
} from "@/modules/catalog/application/visibility";
import {
  BulletList,
  DetailIntro,
  DetailLayout,
  DetailSection,
  ExternalAction,
  Facts,
  formatDate,
  Paragraphs,
  RelatedContent,
  Requirements,
  selectRelated,
  SourceAndVerification,
  Steps,
} from "@/modules/catalog/presentation/detail-parts";
import { getPublicContentQueries } from "@/server/public-content";
import { opportunityCategoryDisplayLabel, slugForLabel } from "@/shared/domain/query-slugs";
import { fundingLabel } from "@/shared/domain/taxonomy";
import { Container } from "@/shared/ui/layout";
import { DetailAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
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
    openGraph: detailOpenGraph(result.record.image),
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
    record.host ||
    (record.locationType === "COUNTRY"
      ? (record.location ?? record.country?.name ?? "Unknown")
      : record.locationType === "ONLINE"
        ? "Online"
        : (record.location ?? "Global"));
  const nationality =
    record.nationalityNote ||
    (record.nationalities && record.nationalities.length > 0
      ? record.nationalities.join(", ")
      : "See eligibility");
  const scenario = mock ? advertisementScenario(query) : "inactive";
  const [related, moreOpportunities, advertisement, sidebarAdvertisement] = await Promise.all([
    queries.listOpportunities({ category: categorySlug, limit: 6 }),
    queries.listOpportunities({ limit: 12 }),
    queries.getAdvertisement("detail-banner", scenario),
    queries.getAdvertisement("right-rail", scenario),
  ]);
  const relatedItems = selectRelated(record.slug, [related, moreOpportunities]);

  return (
    <>
      <DetailIntro
        variant="wide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Opportunities", href: "/opportunities" },
          { label: category, href: `/opportunities?category=${categorySlug}` },
          { label: record.title },
        ]}
        label={`${category}, ${location}`}
        title={record.title}
        summary={record.summary}
        image={record.image}
      />
      <DetailLayout
        sidebar={
          <>
            <section aria-labelledby="key-facts" className="rounded-lg bg-surface-muted p-6 md:p-7">
              <h2 id="key-facts" className="font-display text-2xl text-primary">
                Key facts
              </h2>
              <div className="mt-3">
                <Facts
                  items={[
                    { label: "Deadline", value: deadlineLabel(record.deadline) },
                    { label: "Status", value: statusLabels[status] },
                    { label: "Funding", value: fundingLabel(record.fundingType) },
                    { label: "Location", value: location },
                    ...(record.duration ? [{ label: "Duration", value: record.duration }] : []),
                    { label: "Organization", value: record.organization.name },
                    { label: "Category", value: category },
                    { label: "Academic level", value: record.levels.join(", ") || "Unknown" },
                  ]}
                />
              </div>
              <div className="mt-5">
                <ExternalAction
                  href={record.officialUrl || undefined}
                  label="Apply Through Official Website"
                  officialNote={
                    record.id.startsWith("opp-real-")
                      ? "This opens the official application route named in the source notes. Confirm the current call before you apply."
                      : "This opens the official programme page. Confirm the current call before you apply."
                  }
                  disabledMessage={
                    status === "closed"
                      ? "Applications are closed"
                      : record.officialUrl
                        ? undefined
                        : record.id.startsWith("opp-real-")
                          ? "The source notes name the official route, but they do not include an application link."
                          : "No official application link is listed yet."
                  }
                />
              </div>
            </section>
            <RailAdvertisement advertisement={sidebarAdvertisement} context="detail" />
          </>
        }
      >
        <DetailSection id="overview" title="About the program">
          {(record.overview ?? [record.summary]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DetailSection>
        <DetailSection id="benefits" title="What you receive">
          <p>{record.benefits ?? "Benefits are unknown."}</p>
        </DetailSection>
        <DetailSection id="funding-details" title="Funding details">
          <p>
            {record.fundingDetails ??
              "Funding details are not listed separately from the benefits."}
          </p>
        </DetailSection>
        <DetailSection id="eligibility" title="Who can take part">
          <Paragraphs text={record.eligibility} />
          <Requirements
            items={[
              { label: "Nationality", value: nationality },
              { label: "Academic level", value: record.levels.join(", ") || "Unknown" },
              {
                label: "Subjects",
                value: record.subjects.map((subject) => subject.name).join(", ") || "Unknown",
              },
            ]}
          />
        </DetailSection>
        <DetailSection id="documents" title="Required documents">
          {record.documents ? <BulletList items={record.documents} /> : <p>Unknown</p>}
        </DetailSection>
        <DetailSection id="process" title="How to apply">
          {record.process ? <Steps items={record.process} /> : <p>Unknown</p>}
        </DetailSection>
        <DetailSection id="dates" title="Dates">
          <Requirements
            items={[
              {
                label: "Applications open",
                value: formatDate(record.deadline.opensAt) ?? "Unknown",
              },
              { label: "Deadline", value: deadlineLabel(record.deadline) },
              ...(record.deadline.note
                ? [{ label: "Deadline note", value: record.deadline.note }]
                : []),
              { label: "Time zone", value: record.deadline.timezone || "Unknown" },
            ]}
          />
        </DetailSection>
        <DetailSection id="source" title="Source and verification">
          <SourceAndVerification
            status={record.verification.status}
            verifiedAt={record.verification.verifiedAt}
            sourceUrl={record.sourceUrl}
            officialUrl={record.officialUrl}
            sourceLabel={record.sourceLabel}
            fromSourceNotes={record.id.startsWith("opp-real-")}
          />
        </DetailSection>
        <DetailAdvertisement advertisement={advertisement} />
      </DetailLayout>
      <RelatedContent
        title="Related opportunities"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category}, ${item.location}`,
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
