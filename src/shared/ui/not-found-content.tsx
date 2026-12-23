import Image from "next/image";
import Link from "next/link";
import { messages } from "@/shared/content/messages";
import { previewImages } from "@/shared/content/preview-images";
import { Container } from "@/shared/ui/layout";

export function NotFoundContent() {
  return (
    <div
      data-opening="midnight"
      className="on-inverse relative overflow-hidden bg-surface-midnight text-foreground-inverse"
    >
      <Image
        src={previewImages.heroNightSkyline.src}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <Container className="relative flex min-h-[34rem] flex-col justify-center py-16 md:min-h-[40rem] md:py-24">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(6rem,3rem+14vw,15rem)] leading-[0.8] text-accent"
        >
          404
        </p>
        <h1 className="mt-8 font-display text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] leading-[1.05]">
          {messages.states.notFoundTitle}
        </h1>
        <p className="mt-4 max-w-xl text-lg">{messages.states.notFoundDescription}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            prefetch={false}
            href="/"
            className="inline-flex min-h-12 items-center rounded-sm bg-accent px-6 text-[0.9375rem] font-semibold text-accent-foreground hover:bg-accent-hover"
          >
            {messages.states.backHome}
          </Link>
          <Link
            prefetch={false}
            href="/search"
            className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
          >
            {messages.states.searchSite}
          </Link>
          <Link
            prefetch={false}
            href="/scholarships"
            className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
          >
            Browse scholarships
          </Link>
        </div>
      </Container>
    </div>
  );
}
