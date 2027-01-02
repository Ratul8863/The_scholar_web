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

const principles = [
  {
    title: "Start with the source",
    text: "Each listing says where its information came from and when it was last checked. Listings still awaiting verification are marked as such.",
  },
  {
    title: "Say when we do not know",
    text: "If funding, dates or eligibility are unclear, the page says unknown. We do not guess.",
  },
  {
    title: "Keep advertising separate",
    text: "Paid placements are labelled and never change the order of results.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header
        data-opening="midnight"
        className="on-inverse bg-surface-midnight text-foreground-inverse"
      >
        <Container className="pt-5 md:pt-8">
          <Breadcrumb inverse items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <h1 className="mt-4 max-w-[15ch] font-display text-[clamp(2.75rem,1.4rem+6vw,7rem)] leading-[0.98] tracking-[-0.02em]">
            About The Scholar
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted-inverse md:text-xl">
            The Scholar helps students discover global education, opportunities, leadership and
            learning resources.
          </p>
        </Container>
        <Container className="mt-10 grid grid-cols-[1fr_1.6fr] items-end gap-3 md:mt-14 md:grid-cols-[1fr_2fr_1fr] md:gap-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg">
            <Image
              src={previewImages.studentBackpackSmile.src}
              alt={previewImages.studentBackpackSmile.alt}
              fill
              sizes="(min-width: 768px) 24vw, 38vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-t-lg md:aspect-[3/2]">
            <Image
              src={previewImages.friendsReadingMap.src}
              alt={previewImages.friendsReadingMap.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 48vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="relative hidden aspect-square overflow-hidden rounded-t-lg md:block">
            <Image
              src={previewImages.libraryReadingTable.src}
              alt={previewImages.libraryReadingTable.alt}
              fill
              sizes="24vw"
              className="object-cover"
            />
          </div>
        </Container>
      </header>

      <Container className="grid gap-12 py-16 md:grid-cols-2 md:gap-20 md:py-28">
        <section aria-labelledby="mission">
          <h2 id="mission" className="text-lg text-foreground-muted">
            Our mission
          </h2>
          <p className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.15] text-primary">
            To help learners find reliable information about international education and
            opportunities.
          </p>
        </section>
        <section aria-labelledby="vision" className="md:mt-24">
          <h2 id="vision" className="text-lg text-foreground-muted">
            Our vision
          </h2>
          <p className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.15] text-primary">
            To make international learning pathways easier to discover.
          </p>
        </section>
        <p className="text-sm text-foreground-muted md:col-span-2">
          Draft copy. The mission and vision need owner approval before publication.
        </p>
      </Container>

      <section className="bg-surface-muted" aria-labelledby="how-we-work">
        <Container className="grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-[32rem]">
            <Image
              src={previewImages.studentsCollaborating.src}
              alt={previewImages.studentsCollaborating.alt}
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:py-6">
            <h2
              id="how-we-work"
              className="max-w-[14ch] font-display text-[clamp(2.125rem,1.5rem+2.4vw,3.75rem)] leading-[1.06] text-primary"
            >
              How we choose what to show
            </h2>
            <dl className="mt-8 space-y-7">
              {principles.map((item) => (
                <div key={item.title}>
                  <dt className="text-xl font-semibold text-primary">{item.title}</dt>
                  <dd className="mt-1 max-w-lg text-[1.0625rem] leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <section aria-labelledby="what-we-do">
          <h2
            id="what-we-do"
            className="max-w-[16ch] font-display text-[clamp(2.125rem,1.5rem+2.4vw,3.75rem)] leading-[1.06] text-primary"
          >
            What you can find here
          </h2>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(discoveryDestinations).map(([label, href]) => (
              <li key={label}>
                <Link
                  prefetch={false}
                  href={href}
                  className="inline-flex min-h-12 items-center text-lg font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              prefetch={false}
              href="/scholarships"
              className="inline-flex min-h-12 items-center rounded-sm bg-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Explore Scholarships
            </Link>
            <Link
              prefetch={false}
              href="/contact"
              className="inline-flex min-h-12 items-center font-semibold text-primary underline underline-offset-4"
            >
              Send us a question
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
