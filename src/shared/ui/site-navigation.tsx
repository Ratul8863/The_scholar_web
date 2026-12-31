"use client";

import { ArrowRight, ChevronDown, Menu, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { messages } from "@/shared/content/messages";
import { navigationMenus, type NavigationMenu } from "@/shared/content/navigation-menus";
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

function isCurrent(pathname: string, href: string, menu?: NavigationMenu): boolean {
  if (href === "/") return pathname === "/";
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  if (!menu) return false;
  return menu.groups.some((group) =>
    group.links.some((link) => pathname === link.href || pathname.startsWith(`${link.href}/`)),
  );
}

function MenuPanel({
  id,
  label,
  menu,
  onNavigate,
}: {
  id: string;
  label: string;
  menu: NavigationMenu;
  onNavigate: () => void;
}) {
  return (
    <div
      id={id}
      role="group"
      aria-label={`${label} menu`}
      className="nav-panel absolute inset-x-0 top-full bg-surface text-foreground shadow-overlay"
    >
      <div className="container-content grid grid-cols-[minmax(0,1fr)_19rem] gap-12 py-10 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-20 xl:py-12">
        <div className="flex flex-col justify-between gap-8">
          <div
            className={
              menu.groups.length === 1
                ? "grid grid-cols-1 gap-8"
                : menu.groups.length === 2
                  ? "grid grid-cols-2 gap-8"
                  : "grid grid-cols-3 gap-8"
            }
          >
            {menu.groups.map((group) => (
              <div key={group.title}>
                <p className="text-sm text-foreground-muted">{group.title}</p>
                <ul className="mt-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        prefetch={false}
                        href={link.href}
                        onClick={onNavigate}
                        className="inline-flex min-h-11 items-center text-lg font-medium text-primary underline-offset-[6px] hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            prefetch={false}
            href={menu.all.href}
            onClick={onNavigate}
            className="group inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-primary"
          >
            {menu.all.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-surface-sand">
            <Image
              src={menu.image.src}
              alt=""
              fill
              sizes="384px"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-foreground-muted">
            {menu.summary}
          </p>
        </div>
      </div>
    </div>
  );
}

export function DesktopNavigation({ menus }: { menus: Record<string, NavigationMenu> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Short delays keep the menu steady when the pointer crosses it by accident.
  const schedule = (value: string | null, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(value), delay);
  };
  const close = () => {
    clearTimeout(timer.current);
    setOpen(null);
  };
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !open) return;
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[aria-controls="menu${open.replace("/", "-")}"]`)
      ?.focus();
    close();
  };

  return (
    <nav
      aria-label={messages.navigation.primaryLabel}
      className="hidden h-full lg:block"
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <ul className="flex h-full items-center">
        {primaryNavigation.map((item) => {
          const menu = menus[item.href];
          const current = isCurrent(pathname, item.href, menu);
          const expanded = open === item.href;
          const id = `menu${item.href.replace("/", "-")}`;
          return (
            <li
              key={item.href}
              className="flex h-full items-center"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") schedule(menu ? item.href : null, 90);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") schedule(null, 180);
              }}
            >
              <Link
                prefetch={false}
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={close}
                className={cn(
                  "nav-link relative inline-flex min-h-11 items-center text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-150",
                  menu ? "pl-2.5 xl:pl-3.5" : "px-2.5 xl:px-3.5",
                  current ? "text-accent" : "text-foreground-inverse hover:text-accent",
                )}
              >
                <span>{item.label}</span>
              </Link>
              {menu ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={id}
                    onClick={() => {
                      clearTimeout(timer.current);
                      setOpen(expanded ? null : item.href);
                    }}
                    className="inline-flex h-11 w-7 items-center justify-center rounded-sm text-foreground-inverse hover:text-accent"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 transition-transform duration-200 motion-reduce:transition-none",
                        expanded && "rotate-180",
                      )}
                    />
                    <span className="sr-only">{item.label} menu</span>
                  </button>
                  {expanded ? (
                    <MenuPanel id={id} label={item.label} menu={menu} onNavigate={close} />
                  ) : null}
                </>
              ) : null}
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
          className="inline-flex size-11 items-center justify-center self-center rounded-sm text-foreground-inverse transition-colors duration-150 hover:bg-inverse-hover lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
          <span className="sr-only">{messages.navigation.openMenu}</span>
        </button>
      </DialogTrigger>
      <DrawerContent
        inverse
        fullScreen
        className="outline-none"
        aria-describedby="mobile-navigation-description"
        onOpenAutoFocus={(event) => {
          // Focusing the search field would open the keyboard over the menu.
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
      >
        <div className="flex items-center px-5 pt-4 pb-2">
          <BrandLogo surface="dark" linked={false} placement="drawer" />
          <DialogTitle className="sr-only">{messages.navigation.menuTitle}</DialogTitle>
          <DialogDescription id="mobile-navigation-description" className="sr-only">
            {messages.navigation.primaryLabel}
          </DialogDescription>
        </div>
        <nav
          aria-label={messages.navigation.mobileLabel}
          className="flex flex-1 flex-col justify-center px-5 py-4"
        >
          <ul>
            {primaryNavigation.map((item, index) => {
              const menu = navigationMenus[item.href];
              const current = isCurrent(pathname, item.href, menu);
              const childLinks =
                menu && (item.href === "/learning" || item.href === "/about")
                  ? menu.groups
                      .flatMap((group) => group.links)
                      .filter((link) => link.href !== item.href)
                  : [];
              return (
                <li
                  key={item.href}
                  className="animate-rise border-b border-border-inverse"
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <DialogClose asChild>
                    <Link
                      prefetch={false}
                      href={item.href}
                      aria-current={current && pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center font-display text-[clamp(1.75rem,8vw,2.5rem)] leading-tight",
                        current ? "text-accent" : "text-foreground-inverse hover:text-accent",
                      )}
                    >
                      {item.label}
                    </Link>
                  </DialogClose>
                  {childLinks.length > 0 ? (
                    <ul className="pb-3">
                      {childLinks.map((link) => (
                        <li key={link.href}>
                          <DialogClose asChild>
                            <Link
                              prefetch={false}
                              href={link.href}
                              aria-current={pathname === link.href ? "page" : undefined}
                              className="flex min-h-11 items-center text-base text-foreground-muted-inverse hover:text-accent"
                            >
                              {link.label}
                            </Link>
                          </DialogClose>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-4 px-5 pt-2 pb-6">
          <SearchForm id="mobile-menu-search" joined placeholder={messages.navigation.search} />
        </div>
      </DrawerContent>
    </Dialog>
  );
}

export function SearchEntry({ onOpen }: { onOpen?: () => void }) {
  return (
    <Link
      prefetch={false}
      href="/search"
      aria-expanded={onOpen ? false : undefined}
      aria-controls={onOpen ? "header-search-panel" : undefined}
      onClick={(event) => {
        if (!onOpen) return;
        event.preventDefault();
        onOpen();
      }}
      className="inline-flex size-11 items-center justify-center self-center rounded-sm text-foreground-inverse transition-colors duration-150 hover:bg-inverse-hover hover:text-accent"
    >
      <Search aria-hidden="true" className="size-5" />
      <span className="sr-only">{messages.navigation.search}</span>
    </Link>
  );
}
