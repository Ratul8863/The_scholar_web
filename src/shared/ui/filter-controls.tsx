"use client";

import { SlidersHorizontal } from "lucide-react";
import { useId, type ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DrawerContent,
} from "@/shared/ui/dialog";
import { cn } from "@/shared/ui/lib/cn";
import { ScrollRow } from "@/shared/ui/scroll-row";

export function FilterGroup({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("border-t border-border py-4", className)}>
      <legend className="pr-3 text-sm font-semibold text-primary">{title}</legend>
      <div className="mt-1 space-y-1">{children}</div>
    </fieldset>
  );
}

export function FilterPanel({
  children,
  action,
  onClear,
  className,
  title = messages.common.filters,
  showTitle = true,
}: {
  children: ReactNode;
  action?: string | undefined;
  onClear?: (() => void) | undefined;
  className?: string | undefined;
  title?: string;
  showTitle?: boolean;
}) {
  return (
    <form
      method="get"
      {...(action ? { action } : {})}
      aria-label={title}
      className={cn("flex flex-col", className)}
    >
      {showTitle ? (
        <div className="flex items-center justify-between border-b-2 border-primary pb-3">
          <p className="font-display text-xl text-primary">{title}</p>
        </div>
      ) : null}
      {children}
      <div className="mt-5 flex gap-3">
        <Button type="submit" variant="primary" className="flex-1">
          {messages.common.apply}
        </Button>
        {onClear ? (
          <Button type="button" variant="outline" className="flex-1" onClick={onClear}>
            {messages.common.clear}
          </Button>
        ) : (
          <Button type="reset" variant="outline" className="flex-1">
            {messages.common.clear}
          </Button>
        )}
      </div>
    </form>
  );
}

/** Mobile filter drawer with Apply and Clear actions. Desktop uses FilterPanel directly. */
export function FilterDrawer({
  children,
  action,
}: {
  children: ReactNode;
  action?: string | undefined;
}) {
  const descriptionId = useId();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="lg:hidden">
          <SlidersHorizontal aria-hidden="true" />
          {messages.common.openFilters}
        </Button>
      </DialogTrigger>
      <DrawerContent side="left" aria-describedby={descriptionId}>
        <div className="border-b border-border px-5 py-4 pr-16">
          <DialogTitle className="font-display text-2xl text-primary">
            {messages.common.filters}
          </DialogTitle>
          <DialogDescription id={descriptionId} className="sr-only">
            Choose filters, then apply or clear them.
          </DialogDescription>
        </div>
        <div className="px-5 py-4">
          <FilterPanel action={action} showTitle={false}>
            {children}
          </FilterPanel>
        </div>
      </DrawerContent>
    </Dialog>
  );
}

export function Tabs({
  label,
  items,
}: {
  label: string;
  items: readonly { label: string; href: string; current?: boolean }[];
}) {
  return (
    <nav aria-label={label} className="border-b border-border">
      <ScrollRow
        current={items.find((item) => item.current)?.label}
        className="-mb-px"
        listClassName="gap-1"
      >
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center border-b-2 px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-150",
                item.current
                  ? "border-accent text-primary"
                  : "border-transparent text-foreground-muted hover:border-border-strong hover:text-primary",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ScrollRow>
    </nav>
  );
}
