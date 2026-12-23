"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-sm bg-accent px-4 py-3 font-semibold text-accent-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <header className="on-inverse bg-surface-inverse">
        <div className="container-content flex min-h-[4.75rem] flex-wrap items-center justify-between gap-3">
          <Link
            prefetch={false}
            href="/"
            aria-label="The Scholar, home"
            className="inline-flex min-h-11 shrink-0 items-center"
          >
            <span className="inline-flex items-center bg-surface px-3 py-2">
              {/* A plain image keeps the image component out of the error script loaded on every route. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/the-scholar-logo.svg"
                alt=""
                width={474}
                height={235}
                className="h-10 w-auto md:h-11"
              />
            </span>
          </Link>
          <nav aria-label="Error page navigation">
            <ul className="flex flex-wrap gap-1">
              {[
                { href: "/", label: "Home" },
                { href: "/scholarships", label: "Scholarships" },
                { href: "/opportunities", label: "Opportunities" },
                { href: "/search", label: "Search" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    prefetch={false}
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-foreground-inverse"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="container-content py-16 md:py-24">
          <div role="alert" className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.75rem,1.7rem+4.2vw,5.5rem)] leading-tight text-primary">
              Something went wrong
            </h1>
            <p className="mt-4 text-lg text-foreground-muted">
              This content could not be loaded. Please try again.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 items-center rounded-sm bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Try again
              </button>
              <Link
                prefetch={false}
                href="/"
                className="inline-flex min-h-12 items-center rounded-sm border border-border-strong px-5 text-sm font-semibold text-primary"
              >
                Go to homepage
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
