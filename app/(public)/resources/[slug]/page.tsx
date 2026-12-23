import { detailOpenGraph } from "@/shared/content/open-graph";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import {
  RelatedContent,
  formatDate,
  selectRelated,
} from "@/modules/catalog/presentation/detail-parts";
import { ShareControls } from "@/modules/articles/presentation/share-controls";
import { getPublicContentQueries } from "@/server/public-content";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { slugForLabel } from "@/shared/domain/query-slugs";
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
  const result = await queries.getArticleBySlug(slug);
  if (result.state !== "found")
    return { title: "Resource", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/resources/${result.record.slug}` },
    openGraph: detailOpenGraph(result.record.image, "article"),
  };
}

async function ArticleDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getArticleBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/resources/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const scenario = mock ? advertisementScenario(query) : "inactive";
  const [related, moreArticles, advertisement, sidebarAdvertisement] = await Promise.all([
    queries.listArticles({ category: slugForLabel(record.category), limit: 6 }),
    queries.listArticles({ limit: 12 }),
    queries.getAdvertisement("detail-banner", scenario),
    queries.getAdvertisement("right-rail", scenario),
  ]);
  const relatedItems = selectRelated(record.slug, [related, moreArticles]);

  return (
    <>
      <article lang={record.language}>
        <header className="bg-surface-muted pt-5 md:pt-8">
          <Container>
            <div lang="en">
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Resources", href: "/resources" },
                  { label: record.title },
                ]}
              />
            </div>
            <div className="mt-4 grid gap-6 pb-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16 lg:pb-14">
              <h1 className="max-w-[18ch] font-display text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1.04] tracking-[-0.015em] text-primary">
                {record.title}
              </h1>
              <div className="lg:pb-2">
                <p className="text-lg leading-relaxed">{record.summary}</p>
                <p className="mt-4 text-[0.9375rem]">
                  {record.authorName},{" "}
                  <time dateTime={record.publishedAt} className="text-foreground-muted">
                    {formatDate(record.publishedAt)}
                  </time>
                </p>
              </div>
            </div>
          </Container>
          {record.image ? (
            <div className="bg-[linear-gradient(to_bottom,transparent_50%,var(--background)_50%)]">
              <Container>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-sand sm:aspect-[2/1]">
                  <Image
                    src={record.image.src}
                    alt={record.image.alt}
                    fill
                    priority
                    fetchPriority="high"
                    quality={60}
                    sizes="(min-width: 1760px) 1440px, (min-width: 1280px) calc(100vw - 6rem), calc(100vw - 2rem)"
                    className="object-cover"
                  />
                </div>
              </Container>
            </div>
          ) : null}
        </header>
        <Container className="grid gap-12 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-24">
          <div className="mx-auto w-full max-w-[42rem]">
            <div className="space-y-5 text-[1.125rem] leading-[1.75] text-foreground">
              {record.body.map((block, index) =>
                block.startsWith("## ") ? (
                  <h2
                    key={index}
                    className="pt-6 font-display text-[1.75rem] leading-tight text-primary md:text-[2rem]"
                  >
                    {block.slice(3)}
                  </h2>
                ) : (
                  <p key={index}>{block}</p>
                ),
              )}
            </div>
            <div lang="en" className="mt-12 space-y-4">
              {record.tags.length > 0 ? (
                <p className="text-[0.9375rem] text-foreground-muted">
                  More about{" "}
                  {record.tags.map((tag, index) => (
                    <span key={tag}>
                      {index > 0 ? ", " : null}
                      <Link
                        prefetch={false}
                        href={`/resources?tag=${encodeURIComponent(tag)}`}
                        lang={record.language}
                        className="inline-flex min-h-6 items-center font-semibold text-primary underline underline-offset-4"
                      >
                        {tag}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
              <ShareControls title={record.title} path={`/resources/${record.slug}`} />
            </div>
          </div>
          <div lang="en" className="lg:row-span-1">
            <RailAdvertisement advertisement={sidebarAdvertisement} context="detail" />
            <DetailAdvertisement advertisement={advertisement} />
          </div>
        </Container>
      </article>
      <RelatedContent
        title="Related resources"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category}, ${item.dateLabel}`,
          image: item.image,
          language: item.language,
        }))}
      />
    </>
  );
}

export default function ArticleDetailPage(props: Props) {
  return (
    <Suspense
      fallback={
        <Container className="min-h-dvh py-12" aria-busy="true">
          <p className="sr-only" role="status">
            Loading article
          </p>
          <CardSkeleton />
        </Container>
      }
    >
      <ArticleDetail {...props} />
    </Suspense>
  );
}
