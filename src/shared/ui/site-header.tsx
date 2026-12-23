import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Suspense } from "react";
import { messages } from "@/shared/content/messages";
import { primaryNavigation } from "@/shared/domain/taxonomy";
import { BrandLogo } from "@/shared/ui/brand-logo";
import { DesktopNavigation, MobileNavigation, SearchEntry } from "@/shared/ui/site-navigation";

export function SiteHeader() {
  return (
    <header className="on-inverse relative z-40 bg-surface-inverse text-foreground-inverse">
      <div className="container-content flex min-h-[var(--header-height)] items-stretch justify-between gap-3 sm:gap-4">
        <BrandLogo surface="dark" placement="header" priority />
        <div className="flex items-center gap-0.5 xl:gap-3">
          <Suspense
            fallback={
              <nav aria-label={messages.navigation.primaryLabel} className="hidden lg:block">
                <ul className="flex items-center xl:gap-1">
                  {primaryNavigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        prefetch={false}
                        href={item.href}
                        className="relative inline-flex min-h-11 items-center px-2 text-sm font-medium tracking-[0.01em] whitespace-nowrap text-foreground-inverse/90 xl:px-3.5 xl:text-[0.9375rem]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            }
          >
            <DesktopNavigation />
          </Suspense>
          <SearchEntry />
          <Link
            prefetch={false}
            href="/opportunities"
            className="group ml-2 hidden min-h-11 items-center gap-2 rounded-sm border border-accent bg-accent px-4 text-sm font-semibold whitespace-nowrap text-accent-foreground transition-colors duration-150 hover:border-accent-hover hover:bg-accent-hover xl:px-5 lg:inline-flex"
          >
            {messages.navigation.explore}
            <ArrowRight
              aria-hidden="true"
              className="hidden size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none xl:block"
            />
          </Link>
          <Suspense
            fallback={
              <span className="inline-flex size-11 items-center justify-center lg:hidden">
                <Menu aria-hidden="true" className="size-6" />
                <span className="sr-only">{messages.navigation.openMenu}</span>
              </span>
            }
          >
            <MobileNavigation />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
