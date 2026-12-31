import Image from "next/image";
import Link from "next/link";
import type { ArticleCardDto } from "@/modules/catalog/application/public-queries";
import { Container } from "@/shared/ui/layout";

export function FeaturedArticle({ item }: { item: ArticleCardDto }) {
  return (
    <Container className="pt-10 md:pt-14">
      <article className="group relative grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
        {item.image ? (
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-surface-sand">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div>
          <h2
            lang={item.language}
            className="font-display text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] leading-[1.05] text-primary"
          >
            <Link
              prefetch={false}
              href={item.href}
              className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
            >
              {item.title}
            </Link>
          </h2>
          <p lang={item.language} className="mt-4 text-lg text-foreground-muted">
            {item.summary}
          </p>
          <p className="mt-5 text-[0.9375rem]">
            {item.author},{" "}
            <time dateTime={item.publishedAt} className="text-foreground-muted">
              {item.dateLabel}
            </time>
          </p>
        </div>
      </article>
    </Container>
  );
}
