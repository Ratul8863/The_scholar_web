"use client";

import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { GetForm } from "@/shared/ui/get-form";
import { useId, type ReactNode } from "react";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DrawerContent,
} from "@/shared/ui/dialog";

export function ListingFilterDrawer({
  children,
  action,
  clearHref,
}: {
  children: ReactNode;
  action: string;
  clearHref: string;
}) {
  const descriptionId = useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface px-5 text-sm font-semibold whitespace-nowrap text-primary transition-colors duration-150 ease-standard hover:border-primary hover:bg-surface-muted [&_svg]:size-4 [&_svg]:shrink-0"
        >
          <SlidersHorizontal aria-hidden="true" />
          Open filters
        </button>
      </DialogTrigger>
      <DrawerContent side="left" aria-describedby={descriptionId}>
        <div className="border-b border-border px-5 py-4 pr-16">
          <DialogTitle className="font-display text-2xl text-primary">Filters</DialogTitle>
          <DialogDescription id={descriptionId} className="sr-only">
            Choose filters, then apply or clear them.
          </DialogDescription>
        </div>
        <GetForm action={action} label="Filters" className="px-5 py-4">
          {children}
          <div className="mt-5 flex gap-3 pb-6">
            <button
              type="submit"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground"
            >
              Apply filters
            </button>
            <Link
              prefetch={false}
              href={clearHref}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm border border-border-strong px-4 text-sm font-semibold text-primary"
            >
              Clear
            </Link>
          </div>
        </GetForm>
      </DrawerContent>
    </Dialog>
  );
}
