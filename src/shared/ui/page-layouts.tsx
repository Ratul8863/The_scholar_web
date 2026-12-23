import type { ReactNode } from "react";
import { AdvertisementSlot } from "@/shared/ui/advertisement-slot";
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/breadcrumb";
import { Container, SectionHeading } from "@/shared/ui/layout";

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: {
  title: string;
  description?: ReactNode | undefined;
  breadcrumbs?: readonly BreadcrumbItem[] | undefined;
  actions?: ReactNode | undefined;
}) {
  return (
    <div className="border-b border-border bg-surface-muted">
      <Container className="py-8 md:py-12">
        {breadcrumbs ? <Breadcrumb items={breadcrumbs} /> : null}
        <SectionHeading
          as="h1"
          title={title}
          description={description}
          action={actions}
          className={breadcrumbs ? "mt-2" : undefined}
        />
      </Container>
    </div>
  );
}

/**
 * Listing layout: filters beside results on large screens, a filter drawer on
 * smaller screens, and an optional right-rail advertisement placement.
 */
export function ListingLayout({
  filters,
  mobileFilters,
  toolbar,
  children,
  pagination,
  advertisement,
  mobileAdvertisement,
}: {
  filters?: ReactNode | undefined;
  mobileFilters?: ReactNode | undefined;
  toolbar?: ReactNode | undefined;
  children: ReactNode;
  pagination?: ReactNode | undefined;
  advertisement?: ReactNode | undefined;
  mobileAdvertisement?: ReactNode | undefined;
}) {
  return (
    <Container className="py-8 md:py-12">
      <div
        className={
          advertisement
            ? "grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_15rem]"
            : "grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]"
        }
      >
        {filters ? <aside className="hidden lg:block">{filters}</aside> : null}
        <div className="min-w-0">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {mobileFilters}
            {toolbar}
          </div>
          <AdvertisementSlot placement="inline-mobile" className="mb-6">
            {mobileAdvertisement}
          </AdvertisementSlot>
          {children}
          {pagination ? <div className="mt-8 border-t border-border pt-6">{pagination}</div> : null}
        </div>
        {advertisement ? (
          <AdvertisementSlot placement="right-rail">{advertisement}</AdvertisementSlot>
        ) : null}
      </div>
    </Container>
  );
}

export function DetailLayout({
  children,
  aside,
  breadcrumbs,
}: {
  children: ReactNode;
  aside?: ReactNode | undefined;
  breadcrumbs?: readonly BreadcrumbItem[] | undefined;
}) {
  return (
    <Container className="py-8 md:py-12">
      {breadcrumbs ? <Breadcrumb items={breadcrumbs} /> : null}
      <div className={aside ? "mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]" : "mt-4"}>
        <div className="min-w-0">{children}</div>
        {aside ? (
          <aside className="min-w-0 lg:border-l lg:border-border lg:pl-8">{aside}</aside>
        ) : null}
      </div>
    </Container>
  );
}

export function ReadingLayout({
  children,
  breadcrumbs,
}: {
  children: ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[] | undefined;
}) {
  return (
    <Container width="reading" className="py-8 md:py-12">
      {breadcrumbs ? <Breadcrumb items={breadcrumbs} /> : null}
      <article className="mt-4">{children}</article>
    </Container>
  );
}
