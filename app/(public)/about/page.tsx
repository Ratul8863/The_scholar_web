import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { previewImages } from "@/shared/content/preview-images";
import { discoveryDestinations } from "@/shared/domain/query-slugs";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";

export const metadata: Metadata = {
  title: "About The Scholar",
  description:
    "The Scholar helps students discover global education, opportunities, leadership and learning resources.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="bg-surface-muted">
        <Container className="grid gap-8 py-6 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <h1 className="mt-3 max-w-[12ch] font-display text-[clamp(2.75rem,1.7rem+3.5vw,5rem)] leading-[1] text-primary">
              About The Scholar
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted md:text-xl">
              The Scholar helps students discover global education, opportunities, leadership and
              learning resources.
            </p>
            <p className="mt-4 text-sm text-foreground-muted">
              Draft interface copy for development. Mission and vision text requires owner approval
              before publication.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={previewImages.libraryReadingTable.src}
              alt={previewImages.libraryReadingTable.alt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </header>

      <Container className="grid gap-10 py-14 md:grid-cols-2 md:py-20">
        <section aria-labelledby="mission">
          <h2 id="mission" className="font-display text-4xl leading-tight text-primary">
            Our mission
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
            To help learners find reliable information about international education and
            opportunities.
          </p>
        </section>
        <section aria-labelledby="vision">
          <h2 id="vision" className="font-display text-4xl leading-tight text-primary">
            Our vision
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground-muted">
            To make international learning pathways easier to discover.
          </p>
        </section>
      </Container>

      <section
        className="on-inverse bg-surface-inverse py-14 text-foreground-inverse md:py-20"
        aria-labelledby="what-we-do"
      >
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <h2
            id="what-we-do"
            className="max-w-[12ch] font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-tight"
          >
            What The Scholar does
          </h2>
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground-muted-inverse">
              The Scholar brings together scholarships, opportunities, events, free learning
              resources and educational articles.
            </p>
            <ul className="mt-8 grid gap-px bg-foreground-inverse/15 sm:grid-cols-2">
              {Object.entries(discoveryDestinations).map(([label, href]) => (
                <li key={label}>
                  <Link
                    prefetch={false}
                    href={href}
                    className="flex min-h-16 items-center justify-between bg-surface-inverse px-5 font-heading text-lg font-semibold text-foreground-inverse hover:bg-inverse-hover"
                  >
                    {label}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <h2 className="max-w-[18ch] font-display text-[clamp(1.875rem,1.4rem+1.4vw,2.75rem)] leading-tight text-primary">
          Explore opportunities or send a question
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            prefetch={false}
            href="/scholarships"
            className="inline-flex min-h-12 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Explore Scholarships
          </Link>
          <Link
            prefetch={false}
            href="/opportunities"
            className="inline-flex min-h-12 items-center bg-accent px-5 text-sm font-semibold text-accent-foreground"
          >
            Explore Opportunities
          </Link>
          <Link
            prefetch={false}
            href="/contact"
            className="inline-flex min-h-12 items-center border border-border-strong px-5 text-sm font-semibold text-primary"
          >
            Contact
          </Link>
        </div>
      </Container>
    </>
  );
}
