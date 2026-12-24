import Link from "next/link";
import { Menu } from "lucide-react";
import { Suspense } from "react";
import { navigationMenus } from "@/shared/content/navigation-menus";
import { messages } from "@/shared/content/messages";
import { primaryNavigation } from "@/shared/domain/taxonomy";
import { BrandLogo } from "@/shared/ui/brand-logo";
import { HeaderBar } from "@/shared/ui/header-bar";
import { HeaderFrame } from "@/shared/ui/header-frame";
import { SearchEntry } from "@/shared/ui/site-navigation";

export function SiteHeader() {
  return (
    <HeaderFrame>
      <Suspense
        fallback={
          <div className="container-content flex min-h-[var(--header-height)] items-stretch justify-between gap-3 sm:gap-4">
            <BrandLogo surface="dark" placement="header" priority />
            <div className="flex items-stretch gap-0.5 xl:gap-2">
              <nav aria-label={messages.navigation.primaryLabel} className="hidden lg:block">
                <ul className="flex h-full items-center">
                  {primaryNavigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        prefetch={false}
                        href={item.href}
                        className="inline-flex min-h-11 items-center px-2.5 text-[0.9375rem] font-medium whitespace-nowrap text-foreground-inverse xl:px-3.5"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <SearchEntry />
              <span className="inline-flex size-11 items-center justify-center self-center lg:hidden">
                <Menu aria-hidden="true" className="size-6" />
                <span className="sr-only">{messages.navigation.openMenu}</span>
              </span>
            </div>
          </div>
        }
      >
        <HeaderBar menus={navigationMenus} />
      </Suspense>
    </HeaderFrame>
  );
}
