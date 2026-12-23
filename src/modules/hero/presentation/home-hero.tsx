import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSlide } from "@/shared/domain/public-content";
import { messages } from "@/shared/content/messages";
import { SearchForm } from "@/shared/ui/search-input";

const popularSearches = [
  { label: "Fully Funded", href: "/scholarships?funding=fully-funded" },
  { label: "Undergraduate", href: "/scholarships?level=undergraduate" },
  { label: "Master’s", href: "/scholarships?level=masters" },
  { label: "PhD", href: "/scholarships?level=phd" },
  { label: "Exchange", href: "/opportunities?category=exchange-programs" },
] as const;

function slideHref(index: number, params: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && key !== "slide") search.set(key, value);
  }
  if (index > 0) search.set("slide", String(index + 1));
  const query = search.toString();
  return query ? `/?${query}` : "/";
}

export function HomeHero({
  slides,
  fallback,
  activeIndex,
  params,
}: {
  slides: HeroSlide[];
  fallback: { title: string; emphasis?: string; subtitle: string };
  activeIndex: number;
  params: Record<string, string | undefined>;
}) {
  const slide = slides[activeIndex];
  const content = slide ?? fallback;
  const count = slides.length;
  const previous = (activeIndex - 1 + count) % count;
  const next = (activeIndex + 1) % count;

  const controls =
    count > 1 ? (
      <div
        className="absolute right-4 bottom-4 flex items-center bg-surface text-primary shadow-sm sm:right-6 sm:bottom-6 lg:right-24 lg:bottom-8"
        role="group"
        aria-label="Hero slides"
        data-hero-controls=""
      >
        <Link
          prefetch={false}
          href={slideHref(previous, params)}
          aria-label={`Previous slide, slide ${previous + 1} of ${count}`}
          className="inline-flex size-11 items-center justify-center transition-colors duration-150 hover:bg-surface-muted"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
        <p
          className="inline-flex min-h-11 items-center gap-2 px-2 font-heading text-sm font-semibold tabular-nums"
          aria-live="polite"
        >
          <span className="sr-only">Slide </span>
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-5 bg-accent" />
          <span className="sr-only"> of </span>
          <span className="text-foreground-muted">{String(count).padStart(2, "0")}</span>
        </p>
        <Link
          prefetch={false}
          href={slideHref(next, params)}
          aria-label={`Next slide, slide ${next + 1} of ${count}`}
          className="inline-flex size-11 items-center justify-center transition-colors duration-150 hover:bg-surface-muted"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    ) : null;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-surface-muted lg:min-h-[40rem]"
    >
      <div className="mx-auto grid max-w-[75rem] grid-cols-[minmax(0,1fr)] lg:min-h-[40rem] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <div className="relative z-10 flex min-w-0 flex-col justify-center px-4 pt-10 pb-9 sm:px-6 md:pt-14 md:pb-12 lg:py-16 lg:pr-12 lg:pl-8">
          <p className="mb-5 text-base font-medium text-foreground-muted">
            {messages.brand.tagline}
          </p>
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,1.35rem+2.2vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em] text-balance text-primary"
          >
            {content.title}{" "}
            {content.emphasis ? (
              <span className="sm:whitespace-nowrap underline decoration-accent decoration-[3px] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
                {content.emphasis}
              </span>
            ) : null}
          </h1>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-foreground-muted lg:text-lg">
            {content.subtitle}
          </p>
          <SearchForm
            id="home-search"
            joined
            className="mt-7 max-w-xl min-[375px]:flex-row min-[375px]:[&_button]:mt-0 max-[429px]:[&_button]:px-3 max-[429px]:[&_input]:pr-1 max-[429px]:[&_input]:pl-9 [&_button]:min-h-12 [&_input]:min-h-12"
            placeholder="Search scholarships"
          />
          <nav
            aria-label="Popular searches"
            className="mt-2 flex max-w-xl flex-wrap items-center gap-x-1"
          >
            <span className="mr-2 text-sm text-foreground-muted">Popular:</span>
            {popularSearches.map((item, index) => (
              <span key={item.label} className="inline-flex items-center">
                {index > 0 ? (
                  <span aria-hidden="true" className="mx-1.5 hidden size-1 bg-accent xl:block" />
                ) : null}
                <Link
                  prefetch={false}
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-0.5 text-sm font-medium text-primary underline decoration-transparent decoration-2 underline-offset-[5px] transition-colors duration-150 hover:decoration-accent"
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-1 max-[429px]:gap-x-3 max-[429px]:[&_a]:gap-1.5 max-[429px]:[&_a]:text-[13px]">
            <Link
              prefetch={false}
              href={slide?.ctaUrl ?? "/scholarships"}
              className="group inline-flex min-h-12 items-center gap-3 bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              {slide?.ctaLabel ?? "Explore Scholarships"}
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-accent transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <Link
              prefetch={false}
              href="/opportunities"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-primary"
            >
              {messages.navigation.explore}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="relative min-h-[19rem] sm:min-h-[25rem] lg:min-h-0">
          {slide ? (
            <>
              <div className="absolute inset-y-0 right-0 left-0 overflow-hidden bg-surface-muted lg:left-6 lg:w-[calc(100%-1.5rem+max(0px,(100vw-75rem)/2))]">
                <Image
                  src={slide.desktopImage.src}
                  alt={slide.desktopImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover object-[58%_45%]"
                />
              </div>
              {controls}
            </>
          ) : (
            <div className="flex h-full min-h-48 items-center bg-surface-inverse px-8 py-10">
              <p className="font-heading text-xl font-semibold text-foreground-inverse">
                Explore scholarships, opportunities and learning resources.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
