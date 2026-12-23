"use client";

import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { messages } from "@/shared/content/messages";
import { primaryNavigation } from "@/shared/domain/taxonomy";
import { BrandLogo } from "@/shared/ui/brand-logo";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DrawerContent,
} from "@/shared/ui/dialog";
import { clsx as cn } from "clsx";
import { SearchForm } from "@/shared/ui/search-input";

function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label={messages.navigation.primaryLabel} className="hidden lg:block">
      <ul className="flex items-center xl:gap-1">
        {primaryNavigation.map((item) => {
          const current = isCurrent(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                prefetch={false}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center px-2 text-sm font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-150 after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:origin-left after:bg-accent after:transition-transform after:duration-150 xl:px-3.5 xl:text-[0.9375rem] xl:after:inset-x-3.5",
                  current
                    ? "text-foreground-inverse after:scale-x-100"
                    : "text-foreground-inverse/90 after:scale-x-0 hover:text-foreground-inverse hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-sm text-foreground-inverse transition-colors duration-150 hover:bg-inverse-hover lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
          <span className="sr-only">{messages.navigation.openMenu}</span>
        </button>
      </DialogTrigger>
      <DrawerContent inverse aria-describedby="mobile-navigation-description">
        <div className="flex items-center border-b border-border-inverse px-5 py-4">
          <BrandLogo surface="dark" linked={false} placement="drawer" />
          <DialogTitle className="sr-only">{messages.navigation.menuTitle}</DialogTitle>
          <DialogDescription id="mobile-navigation-description" className="sr-only">
            {messages.navigation.primaryLabel}
          </DialogDescription>
        </div>
        <div className="px-5 py-5">
          <SearchForm id="mobile-menu-search" placeholder={messages.navigation.search} />
        </div>
        <nav aria-label={messages.navigation.mobileLabel} className="px-5 pb-6">
          <ul className="divide-y divide-border-inverse border-y border-border-inverse">
            {primaryNavigation.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <DialogClose asChild>
                    <Link
                      prefetch={false}
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center border-l-2 px-3 font-heading text-lg font-semibold",
                        current
                          ? "border-accent text-accent"
                          : "border-transparent text-foreground-inverse hover:text-accent",
                      )}
                    >
                      {item.label}
                    </Link>
                  </DialogClose>
                </li>
              );
            })}
          </ul>
          <DialogClose asChild>
            <Link
              prefetch={false}
              href="/opportunities"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-accent px-5 text-sm font-semibold text-accent-foreground hover:bg-accent-hover"
            >
              {messages.navigation.explore}
            </Link>
          </DialogClose>
        </nav>
      </DrawerContent>
    </Dialog>
  );
}

export function SearchEntry() {
  return (
    <Link
      prefetch={false}
      href="/search"
      className="inline-flex size-11 items-center justify-center rounded-sm text-foreground-inverse transition-colors duration-150 hover:bg-inverse-hover hover:text-accent"
    >
      <Search aria-hidden="true" className="size-5" />
      <span className="sr-only">{messages.navigation.search}</span>
    </Link>
  );
}
