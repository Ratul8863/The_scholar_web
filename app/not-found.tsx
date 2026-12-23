import type { Metadata } from "next";
import { messages } from "@/shared/content/messages";
import { SkipLink } from "@/shared/ui/layout";
import { NotFoundContent } from "@/shared/ui/not-found-content";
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
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
