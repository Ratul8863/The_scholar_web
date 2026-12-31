import { detailOpenGraph } from "@/shared/content/open-graph";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { DetailAdvertisement, RailAdvertisement } from "@/shared/ui/ad-creative";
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
import { organizationWithPlace } from "@/shared/domain/labels";
import {
  applicationStatus,
  deadlineLabel,
  statusLabels,
} from "@/modules/catalog/application/visibility";
import { fundingLabel } from "@/shared/domain/taxonomy";
import { countryByIso2 } from "@/modules/taxonomy/mock/taxonomy-data";
import { getPublicContentQueries } from "@/server/public-content";
import { Container } from "@/shared/ui/layout";
import { advertisementScenario, type SearchParams } from "@/shared/ui/query-params";
import { CardSkeleton } from "@/shared/ui/states";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { queries } = await getPublicContentQueries();
  const result = await queries.getScholarshipBySlug(slug);
  if (result.state !== "found")
    return { title: "Scholarship", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/scholarships/${result.record.slug}` },
    openGraph: detailOpenGraph(result.record.image),
  };
}

async function ScholarshipDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getScholarshipBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/scholarships/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const status = applicationStatus(record.deadline, new Date());
  const scenario = mock ? advertisementScenario(query) : "inactive";
  const [related, moreScholarships, advertisement, sidebarAdvertisement] = await Promise.all([
    queries.listScholarships({ country: record.country.iso2, limit: 6 }),
    queries.listScholarships({ limit: 12 }),
    queries.getAdvertisement("detail-banner", scenario),
    queries.getAdvertisement("right-rail", scenario),
  ]);
  const relatedItems = selectRelated(record.slug, [related, moreScholarships]);
  const ielts =
    record.ielts.requirement === "REQUIRED"
      ? `Required${record.ielts.minBand ? `, minimum band ${record.ielts.minBand}` : ""}`
      : record.ielts.requirement === "NOT_REQUIRED"
        ? "Not required"
        : "Unknown";
  const nationality =
    record.nationalities.length === 0
      ? "See eligibility"
      : record.nationalities.map((code) => countryByIso2(code)?.name ?? code).join(", ");

  return (
    <>
      <DetailIntro
        variant="split"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Scholarships", href: "/scholarships" },
          { label: record.title },
        ]}
        label={organizationWithPlace(
          record.organization.name,
          record.country.name || "Multiple countries",
        )}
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
                    { label: "Funding", value: fundingLabel(record.fundingType) },
                    { label: "Deadline", value: deadlineLabel(record.deadline) },
                    { label: "Status", value: record.sourceStatus ?? statusLabels[status] },
                    ...(record.sourceStatus
                      ? [{ label: "Listing status", value: statusLabels[status] }]
                      : []),
                    { label: "Organization", value: record.organization.name },
                    { label: "Country", value: record.country.name || "Multiple countries" },
                    {
                      label: "Destination",
                      value: record.destination || record.country.name || "Unknown",
                    },
                    {
                      label: "Academic level",
                      value: record.levelNote || record.academicLevels.join(", ") || "Unknown",
                    },
                    { label: "Degree type", value: record.degreeTypes.join(", ") || "Unknown" },
                  ]}
                />
              </div>
              <div className="mt-5">
                <ExternalAction
                  href={record.officialUrl || undefined}
                  label="Apply Through Official Website"
                  disabledMessage={
                    status === "closed"
                      ? "Applications are closed"
                      : record.officialUrl
                        ? undefined
                        : "The source notes name the official route, but they do not include an application link."
                  }
                />
              </div>
            </section>
            <RailAdvertisement advertisement={sidebarAdvertisement} context="detail" />
          </>
        }
      >
        <DetailSection id="overview" title="Overview">
          {(record.overview ?? [record.summary]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DetailSection>
        <DetailSection id="eligibility" title="Who can apply">
          <Paragraphs text={record.eligibility} />
          <Requirements
            items={[
              {
                label: "Nationality",
                value: record.bangladeshEligibility || nationality,
              },
              {
                label: "Subjects",
                value:
                  record.subjectsNote ||
                  record.subjects.map((subject) => subject.name).join(", ") ||
                  "Unknown",
              },
              { label: "IELTS", value: ielts },
              ...(record.languageRequirements
                ? [{ label: "Language requirements", value: record.languageRequirements }]
                : []),
            ]}
          />
        </DetailSection>
        <DetailSection id="funding" title="What the funding covers">
          <p>
            {record.coverage ??
              "The coverage is unknown. Ask the organization before you plan a budget."}
          </p>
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
                value: record.openingNote || formatDate(record.deadline.opensAt) || "Unknown",
              },
              { label: "Application deadline", value: deadlineLabel(record.deadline) },
              ...(record.deadline.note
                ? [{ label: "Deadline note", value: record.deadline.note }]
                : []),
              { label: "Time zone", value: record.deadline.timezone || "Unknown" },
            ]}
          />
        </DetailSection>
        {record.applicantNotes ? (
          <DetailSection id="applicant-notes" title="Applicant notes">
            <p>{record.applicantNotes}</p>
          </DetailSection>
        ) : null}
        <DetailSection id="source" title="Source and verification">
          <SourceAndVerification
            status={record.verification.status}
            verifiedAt={record.verification.verifiedAt}
            sourceUrl={record.sourceUrl}
            officialUrl={record.officialUrl}
            sourceLabel={record.sourceLabel}
            sourceUpdated={record.sourceUpdated}
            fromSourceNotes={!record.synthetic}
          />
        </DetailSection>
        <DetailAdvertisement advertisement={advertisement} />
      </DetailLayout>
      <RelatedContent
        title="Related scholarships"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: organizationWithPlace(item.organization, item.country),
          image: item.image,
        }))}
      />
    </>
  );
}

export default function ScholarshipDetailPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading scholarship
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <ScholarshipDetail {...props} />
    </Suspense>
  );
}
