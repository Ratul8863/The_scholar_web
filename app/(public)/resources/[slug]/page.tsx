import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { Fragment, Suspense } from "react";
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
  const result = await queries.getArticleBySlug(slug);
  if (result.state !== "found")
    return { title: "Resource", robots: { index: false, follow: false } };
  return {
    title: result.record.title,
    description: result.record.summary,
    alternates: { canonical: `/resources/${result.record.slug}` },
    openGraph: {
      title: result.record.title,
      description: result.record.summary,
      type: "article",
      ...(result.record.image
        ? { images: [{ url: result.record.image.src, alt: result.record.image.alt }] }
        : {}),
    },
  };
}

async function ArticleDetail({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { queries, mock } = await getPublicContentQueries();
  const result = await queries.getArticleBySlug(slug);
  if (result.state === "redirect") permanentRedirect(`/resources/${result.slug}`);
  if (result.state === "not-found") notFound();
  const record = result.record;
  const [related, moreArticles, advertisement] = await Promise.all([
    queries.listArticles({ category: slugForLabel(record.category), limit: 6 }),
    queries.listArticles({ limit: 12 }),
    queries.getAdvertisement("detail-banner", mock ? advertisementScenario(query) : "inactive"),
  ]);
  const relatedItems = selectRelated(record.slug, [related, moreArticles]);

  return (
    <>
      <Container width="reading" className="pt-6 md:pt-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: record.title },
          ]}
        />
        <article lang={record.language} className="mt-4">
          <header>
            <p className="text-sm font-semibold text-foreground-muted">{record.category}</p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+2.4vw,3.75rem)] leading-[1.05] text-primary">
              {record.title}
            </h1>
            <p className="mt-5 text-foreground-muted">
              By {record.authorName} ·{" "}
              <time dateTime={record.publishedAt}>{formatDate(record.publishedAt)}</time>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground-muted">{record.summary}</p>
          </header>
        </article>
      </Container>
      {record.image ? (
        <Container className="mt-8">
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
            <Image
              src={record.image.src}
              alt={record.image.alt}
              fill
              priority
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      ) : null}
      <Container width="reading" className="py-10">
        <div
          lang={record.language}
          className="space-y-5 text-[1.0625rem] leading-[1.8] text-foreground"
        >
          {record.body.map((block, index) =>
            block.startsWith("## ") ? (
              <h2
                key={index}
                className={`pt-4 text-2xl text-primary ${
                  record.language === "bn"
                    ? "font-[family-name:var(--font-bengali)] font-bold"
                    : "font-display"
                }`}
              >
                {block.slice(3)}
              </h2>
            ) : (
              <Fragment key={index}>
                <p>{block}</p>
              </Fragment>
            ),
          )}
        </div>
        {record.tags.length > 0 ? (
          <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
            {record.tags.map((tag) => (
              <li key={tag}>
                <a
                  href={`/resources?tag=${encodeURIComponent(tag)}`}
                  className="inline-flex min-h-10 items-center bg-surface-muted px-3 text-sm text-primary"
                  lang={record.language}
                >
                  {tag}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-8 border-t border-border pt-6">
          <ShareControls title={record.title} />
        </div>
        <DetailAdvertisement advertisement={advertisement} />
      </Container>
      <RelatedContent
        title="Related resources"
        items={relatedItems.map((item) => ({
          id: item.id,
          href: item.href,
          title: item.title,
          meta: `${item.category} · ${item.dateLabel}`,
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
