import { Suspense, type ReactNode } from "react";
import { SkipLink } from "@/shared/ui/layout";
import { SiteMotion } from "@/shared/ui/motion/site-motion";
import { SiteFooter } from "@/shared/ui/site-footer";
import { SiteHeader } from "@/shared/ui/site-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <Suspense fallback={null}>
        <SiteMotion />
      </Suspense>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
