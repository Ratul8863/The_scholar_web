"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { NavigationMenu } from "@/shared/content/navigation-menus";
import { messages } from "@/shared/content/messages";
import { BrandLogo } from "@/shared/ui/brand-logo";
import { HeaderSearch, HeaderSearchPanel } from "@/shared/ui/header-search";
import { DesktopNavigation, MobileNavigation, SearchEntry } from "@/shared/ui/site-navigation";

export function HeaderBar({ menus }: { menus: Record<string, NavigationMenu> }) {
  const pathname = usePathname();
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [wide, setWide] = useState(false);
  const open = openedOn === pathname;

  const close = useCallback(() => {
    setOpenedOn(null);
    setQuery("");
  }, []);

  useLayoutEffect(() => {
    const media = window.matchMedia("(min-width: 64rem)");
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const header = document.querySelector(".site-header");
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  const searchField = open ? (
    <HeaderSearch query={query} onQueryChange={setQuery} onClose={close} />
  ) : null;

  return (
    <>
      <div className="container-content flex min-h-[var(--header-height)] items-stretch justify-between gap-3 sm:gap-4">
        <BrandLogo surface="dark" placement="header" priority />
        <div className="flex min-w-0 flex-1 items-stretch justify-end gap-0.5 xl:gap-2">
          {open && !wide ? (
            <div className="flex min-w-0 flex-1 items-center">{searchField}</div>
          ) : null}
          <div className="hidden self-stretch lg:grid">
            <div
              className={
                open ? "invisible col-start-1 row-start-1 h-full" : "col-start-1 row-start-1 h-full"
              }
              inert={open}
            >
              <DesktopNavigation menus={menus} />
            </div>
            {open && wide ? (
              <div className="col-start-1 row-start-1 flex items-center">{searchField}</div>
            ) : null}
          </div>
          {open ? (
            <button
              type="button"
              aria-expanded="true"
              aria-controls="header-search-panel"
              onClick={close}
              className="inline-flex size-11 shrink-0 items-center justify-center self-center rounded-sm text-foreground-inverse transition-colors duration-150 hover:bg-inverse-hover hover:text-accent"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">{messages.navigation.closeSearch}</span>
            </button>
          ) : (
            <SearchEntry
              onOpen={() => {
                setQuery("");
                setOpenedOn(pathname);
              }}
            />
          )}
          <Link
            prefetch={false}
            href="/opportunities"
            className="ml-2 hidden min-h-11 items-center self-center rounded-sm bg-accent px-5 text-[0.9375rem] font-semibold whitespace-nowrap text-accent-foreground transition-colors duration-150 hover:bg-accent-hover xl:inline-flex"
          >
            {messages.navigation.explore}
          </Link>
          {open ? null : <MobileNavigation />}
        </div>
      </div>
      {open ? <HeaderSearchPanel query={query} /> : null}
    </>
  );
}
