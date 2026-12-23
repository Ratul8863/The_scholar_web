import type { Metadata } from "next";
import Link from "next/link";
import { messages } from "@/shared/content/messages";
import { Container } from "@/shared/ui/layout";

export const metadata: Metadata = {
  title: messages.states.notFoundTitle,
  robots: { index: false, follow: false },
};

export default function PublicNotFound() {
  return (
    <Container className="grid gap-10 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:py-24">
      <p
        aria-hidden="true"
        className="font-display text-[clamp(6rem,4rem+12vw,13rem)] leading-[0.8] text-primary"
      >
        404
      </p>
      <div>
        <h1 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-tight text-primary">
          {messages.states.notFoundTitle}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-foreground-muted">
          {messages.states.notFoundDescription}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            prefetch={false}
            href="/"
            className="inline-flex min-h-12 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            {messages.states.backHome}
          </Link>
          <Link
            prefetch={false}
            href="/search"
            className="inline-flex min-h-12 items-center border border-border-strong px-5 text-sm font-semibold text-primary"
          >
            {messages.states.searchSite}
          </Link>
          <Link
            prefetch={false}
            href="/scholarships"
            className="inline-flex min-h-12 items-center px-3 text-sm font-semibold text-primary underline underline-offset-4"
          >
            Browse scholarships
          </Link>
        </div>
      </div>
    </Container>
  );
}
