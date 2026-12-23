import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSlide } from "@/shared/domain/public-content";
import { messages } from "@/shared/content/messages";
import { SearchForm } from "@/shared/ui/search-input";
import { cn } from "@/shared/ui/lib/cn";

const popularSearches = [
  { label: "Fully funded", href: "/scholarships?funding=fully-funded" },
  { label: "Undergraduate", href: "/scholarships?level=undergraduate" },
  { label: "Master’s", href: "/scholarships?level=masters" },
  { label: "PhD", href: "/scholarships?level=phd" },
  { label: "Exchange", href: "/opportunities?category=exchange-programs" },
] as const;

/**
 * Photo row layout. Columns have different widths and each photograph sits at its
 * own height. The row is wider than the viewport, so it runs off both edges.
 */
const frames = [
  { className: "hidden lg:block lg:mt-28 lg:h-64", sizes: "15vw", delay: "120ms", drift: -60 },
  { className: "hidden lg:block lg:mt-10 lg:h-80", sizes: "22vw", delay: "60ms", drift: -130 },
  {
    className: "mt-0 h-72 sm:h-96 lg:h-[27rem]",
    sizes: "(min-width: 1024px) 19vw, 38vw",
    delay: "0ms",
    drift: -30,
  },
  {
    className: "mt-14 h-52 sm:mt-20 sm:h-72 lg:mt-16 lg:h-[22rem]",
    sizes: "(min-width: 1024px) 31vw, 52vw",
    delay: "0ms",
    drift: -90,
  },
  {
    className: "mt-5 h-64 sm:h-80 lg:mt-3 lg:h-[26rem]",
    sizes: "(min-width: 1024px) 18vw, 34vw",
    delay: "60ms",
    drift: -150,
  },
  { className: "hidden lg:block lg:mt-24 lg:h-72", sizes: "15vw", delay: "120ms", drift: -50 },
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
  const gallery = slide?.gallery ?? (slide ? [slide.desktopImage] : []);

  return (
    <section
      aria-labelledby="hero-heading"
      data-opening="midnight"
      className="on-inverse overflow-hidden bg-surface-midnight text-foreground-inverse"
    >
      <div className="container-content pt-10 md:pt-14 lg:pt-12">
        <h1
          id="hero-heading"
          className="text-[clamp(3rem,8.6vw,7.75rem)] leading-[0.98] tracking-[-0.02em]"
        >
          <span className="block animate-rise lg:inline-block">{content.title}</span>{" "}
          {content.emphasis ? (
            <span className="block animate-rise [animation-delay:90ms]">{content.emphasis}</span>
          ) : null}
        </h1>
        <div className="mt-6 grid animate-rise gap-7 [animation-delay:160ms] lg:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <p className="max-w-[34rem] text-lg leading-relaxed text-foreground-muted-inverse">
              {content.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
              <Link
                prefetch={false}
                href={slide?.ctaUrl ?? "/scholarships"}
                className="inline-flex min-h-12 items-center rounded-sm bg-accent px-6 text-[0.9375rem] font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
              >
                {slide?.ctaLabel ?? "Explore Scholarships"}
              </Link>
              <Link
                prefetch={false}
                href="/opportunities"
                className="group inline-flex min-h-12 items-center gap-2 text-[0.9375rem] font-semibold underline-offset-[6px] hover:underline"
              >
                {messages.navigation.explore}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
          <div className="lg:pt-1">
            <SearchForm id="home-search" joined placeholder="Try “public health” or “Canada”" />
            <nav aria-label="Popular searches" className="mt-2 flex flex-wrap items-center gap-x-5">
              {popularSearches.map((item) => (
                <Link
                  key={item.label}
                  prefetch={false}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm text-foreground-muted-inverse underline-offset-[5px] hover:text-foreground-inverse hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {gallery.length > 0 ? (
        <div className="-mx-[7vw] mt-10 grid grid-cols-[38fr_52fr_34fr] items-start gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-[14fr_22fr_19fr_31fr_18fr_14fr] lg:gap-5">
          {gallery.slice(0, frames.length).map((image, index) => {
            const frame = frames[index]!;
            const lead = index === 2 || index === 3;
            return (
              <div
                key={image.src}
                data-parallax={frame.drift}
                style={{ animationDelay: frame.delay }}
                className={cn(
                  "animate-rise relative overflow-hidden rounded-lg bg-surface-inverse",
                  frame.className,
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  {...(lead
                    ? { priority: true, fetchPriority: "high" as const }
                    : { loading: "eager" as const })}
                  quality={60}
                  sizes={frame.sizes}
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="container-content flex min-h-20 items-center justify-end py-4">
        {count > 1 ? (
          <div
            className="flex items-center gap-1"
            role="group"
            aria-label="Hero slides"
            data-hero-controls=""
          >
            <Link
              prefetch={false}
              href={slideHref(previous, params)}
              aria-label={`Previous slide, slide ${previous + 1} of ${count}`}
              className="inline-flex size-11 items-center justify-center rounded-sm hover:bg-inverse-hover"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Link>
            <p className="px-1 text-sm text-foreground-muted-inverse tabular-nums">
              <span className="sr-only">Slide </span>
              {activeIndex + 1} of {count}
            </p>
            <Link
              prefetch={false}
              href={slideHref(next, params)}
              aria-label={`Next slide, slide ${next + 1} of ${count}`}
              className="inline-flex size-11 items-center justify-center rounded-sm hover:bg-inverse-hover"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
