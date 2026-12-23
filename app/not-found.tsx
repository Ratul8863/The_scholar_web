import type { Metadata } from "next";
import Link from "next/link";
import { messages } from "@/shared/content/messages";
import { Button } from "@/shared/ui/button";
import { Container, SkipLink } from "@/shared/ui/layout";
import { SiteFooter } from "@/shared/ui/site-footer";
import { SiteHeader } from "@/shared/ui/site-header";

export const metadata: Metadata = {
  title: messages.states.notFoundTitle,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Container className="py-14 md:py-20">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(5rem,3rem+10vw,10rem)] leading-none text-primary"
          >
            404
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] leading-tight text-primary">
            {messages.states.notFoundTitle}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-foreground-muted">
            {messages.states.notFoundDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link prefetch={false} href="/">
                {messages.states.backHome}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link prefetch={false} href="/search">
                {messages.states.searchSite}
              </Link>
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
