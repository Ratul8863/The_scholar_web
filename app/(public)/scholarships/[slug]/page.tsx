import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { DetailAdvertisement } from "@/shared/ui/listing";
import {
  DetailIntro,
  DetailSection,
  ExternalAction,
  Facts,
  formatDate,
  RelatedContent,
  selectRelated,
} from "@/modules/catalog/presentation/detail-parts";
import {
  applicationStatus,
  deadlineLabel,
  statusLabels,
} from "@/modules/catalog/application/visibility";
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
  const [related, moreScholarships, advertisement] = await Promise.all([
    queries.listScholarships({ country: record.country.iso2, limit: 6 }),
    queries.listScholarships({ limit: 12 }),
    queries.getAdvertisement("detail-banner", mock ? advertisementScenario(query) : "inactive"),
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
      ? "No nationality restriction is listed in this synthetic record."
      : record.nationalities.map((code) => countryByIso2(code)?.name ?? code).join(", ");

  return (
    <>
      <DetailIntro
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Scholarships", href: "/scholarships" },
          { label: record.title },
        ]}
        label={`${record.organization.name} · ${record.country.name}`}
        title={record.title}
        summary={record.summary}
        image={record.image}
      />
      <Container className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-14">
        <div className="min-w-0">
          <DetailSection id="overview" title="Overview">
            <p>{record.summary}</p>
            <p>
              This is a synthetic scholarship record prepared for development review. It does not
              describe a verified scholarship or an official university partnership.
            </p>
          </DetailSection>
          <DetailSection id="eligibility" title="Eligibility">
            <p>{record.eligibility}</p>
          </DetailSection>
          <DetailSection id="nationality" title="Nationality requirements">
            <p>{nationality}</p>
          </DetailSection>
          <DetailSection id="academic" title="Academic requirements">
            <p>
              Academic level: {record.academicLevels.join(", ") || "Unknown"}. Degree type:{" "}
              {record.degreeTypes.join(", ") || "Unknown"}.
            </p>
            <p>
              Subjects: {record.subjects.map((subject) => subject.name).join(", ") || "Unknown"}.
            </p>
          </DetailSection>
          <DetailSection id="language" title="Language and IELTS requirements">
            <p>IELTS requirement: {ielts}.</p>
          </DetailSection>
          <DetailSection id="funding" title="Funding information">
            <p>Funding type: {record.fundingType}.</p>
            <p>Coverage: {record.coverage ?? "Unknown"}.</p>
            <p>
              Tuition, living allowance and accommodation details are not provided in this synthetic
              record.
            </p>
          </DetailSection>
          <DetailSection id="documents" title="Required documents">
            <p>
              Document requirements are not specified in this synthetic record. Check the official
              source for any requirements.
            </p>
          </DetailSection>
          <DetailSection id="process" title="Application process">
            <p>
              Applications for this example would be submitted through the official website. This
              preview does not submit an application.
            </p>
          </DetailSection>
          <DetailSection id="dates" title="Opening date and application deadline">
            <p>Opening date: {formatDate(record.deadline.opensAt) ?? "Unknown"}.</p>
            <p>Application deadline: {deadlineLabel(record.deadline)}.</p>
            <p>Timezone: {record.deadline.timezone}.</p>
          </DetailSection>
          <DetailSection id="source" title="Official source and verification">
            <p>
              Verification status:{" "}
              {record.verification.status === "VERIFIED"
                ? "Verified"
                : record.verification.status === "NEEDS_REVIEW"
                  ? "Needs review"
                  : "Unverified"}
              .
            </p>
            {record.verification.verifiedAt ? (
              <p>Last verified: {formatDate(record.verification.verifiedAt)}.</p>
            ) : (
              <p>Last verified: Unknown.</p>
            )}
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
                { label: "Organization", value: record.organization.name },
                { label: "Country", value: record.country.name },
                { label: "Academic level", value: record.academicLevels.join(", ") || "Unknown" },
                { label: "Degree type", value: record.degreeTypes.join(", ") || "Unknown" },
                {
                  label: "Subjects",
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
        title="Related scholarships"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.organization} · ${item.country}`,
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
