"use client";

import Link from "next/link";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-content py-16 md:py-24">
      <div role="alert" className="max-w-2xl">
        <h1 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-tight text-primary">
          Something went wrong
        </h1>
        <p className="mt-4 text-lg text-foreground-muted">
          This content could not be loaded. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <Link
            prefetch={false}
            href="/"
            className="inline-flex min-h-12 items-center border border-border-strong px-5 text-sm font-semibold text-primary"
          >
            Go to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
