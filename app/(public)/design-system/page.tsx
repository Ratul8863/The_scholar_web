import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRight, Download } from "lucide-react";
import { getServerEnv } from "@/server/env";
import { isDesignSystemPreviewAvailable } from "@/shared/design-system-preview";
import {
  academicLevels,
  articleCategories,
  degreeTypes,
  discoveryCategories,
  eventCategories,
  fundingTypes,
  learningCategories,
  opportunityCategories,
} from "@/shared/domain/taxonomy";
import { messages } from "@/shared/content/messages";
import { AdvertisementSlot } from "@/shared/ui/advertisement-slot";
import { Badge, CategoryBadge, StatusBadge, type StatusName } from "@/shared/ui/badge";
import { BrandLogo } from "@/shared/ui/brand-logo";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Button } from "@/shared/ui/button";
import {
  ArticleCard,
  EbookCard,
  EventCard,
  OpportunityCard,
  ScholarshipCard,
} from "@/shared/ui/cards";
import { DialogDemo } from "@/shared/ui/dialog-demo";
import { FilterDrawer, FilterGroup, FilterPanel, Tabs } from "@/shared/ui/filter-controls";
import { Checkbox, Field, Input, Select, Textarea } from "@/shared/ui/form-controls";
import {
  articleFixtures,
  ebookFixtures,
  eventFixtures,
  opportunityFixtures,
  scholarshipFixtures,
} from "@/shared/ui/fixtures";
import { Container, Section, SectionHeading } from "@/shared/ui/layout";
import { ListingLayout, PageHeader } from "@/shared/ui/page-layouts";
import { Pagination } from "@/shared/ui/pagination";
import { SearchForm, SearchInput } from "@/shared/ui/search-input";
import { CardSkeleton, EmptyState, ErrorState, Skeleton } from "@/shared/ui/states";

export const instant = false;

export const metadata: Metadata = {
  title: "Design system preview",
  robots: { index: false, follow: false },
};

const statuses: StatusName[] = [
  "open",
  "closing-soon",
  "upcoming",
  "closed",
  "unknown",
  "rolling",
  "registration-open",
  "registration-closed",
  "ongoing",
  "completed",
  "cancelled",
  "verified",
  "sponsored",
];

const colors = [
  ["Primary Navy", "bg-navy", "#1F2B5B"],
  ["Brand Gold", "bg-gold", "#F2AA1D"],
  ["Background", "bg-background", "#FFFFFF"],
  ["Secondary Background", "bg-surface-muted", "#F7F8FC"],
  ["Primary Text", "bg-foreground", "#111827"],
  ["Secondary Text", "bg-foreground-muted", "#5B677A"],
  ["Border", "bg-border", "#E2E8F0"],
  ["Control Border", "bg-border-strong", "#7C8798"],
] as const;

function PreviewSection({
  id,
  title,
  children,
  tone = "white",
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  tone?: "white" | "muted";
}) {
  return (
    <Section
      id={id}
      tone={tone}
      aria-labelledby={`${id}-heading`}
      className="border-t border-border"
    >
      <Container>
        <SectionHeading id={`${id}-heading`} title={title} />
        <div className="mt-8">{children}</div>
      </Container>
    </Section>
  );
}

function FilterFields({ prefix }: { prefix: string }) {
  return (
    <>
      <FilterGroup title="Opportunity category">
        {opportunityCategories.slice(0, 4).map((category) => (
          <Checkbox
            key={category}
            id={`${prefix}-${category.toLowerCase().replaceAll(" ", "-")}`}
            name="category"
            value={category}
            label={category}
          />
        ))}
      </FilterGroup>
      <FilterGroup title={messages.common.academicLevel}>
        <Select
          id={`${prefix}-level`}
          name="level"
          aria-label={messages.common.academicLevel}
          defaultValue=""
        >
          <option value="">Any level</option>
          {academicLevels.map((level) => (
            <option key={level}>{level}</option>
          ))}
        </Select>
      </FilterGroup>
      <FilterGroup title={messages.common.degreeType}>
        <Select
          id={`${prefix}-degree`}
          name="degree"
          aria-label={messages.common.degreeType}
          defaultValue=""
        >
          <option value="">Any degree type</option>
          {degreeTypes.map((degree) => (
            <option key={degree}>{degree}</option>
          ))}
        </Select>
      </FilterGroup>
      <FilterGroup title={messages.common.funding}>
        <Select
          id={`${prefix}-funding`}
          name="funding"
          aria-label={messages.common.funding}
          defaultValue=""
        >
          <option value="">Any funding type</option>
          {fundingTypes.map((funding) => (
            <option key={funding}>{funding}</option>
          ))}
        </Select>
      </FilterGroup>
    </>
  );
}

/**
 * Development preview. Production and staging requests are rewritten by proxy.ts
 * to the not-found page with HTTP 404 before rendering starts.
 * This page repeats the environment check so the fixtures are not rendered if
 * a request reaches the page without passing through that rewrite.
 */
export default async function DesignSystemPage() {
  await connection();
  if (!isDesignSystemPreviewAvailable(getServerEnv().ENVIRONMENT)) notFound();

  return (
    <>
      <PageHeader
        title="Design system preview"
        description="Development preview of the Phase 02 design system. All listing examples are synthetic fixtures and are not real scholarships, opportunities, events or resources."
        breadcrumbs={[
          { label: messages.common.home, href: "/" },
          { label: "Design system preview" },
        ]}
      />

      <PreviewSection id="brand" title="Brand and colors">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-center justify-center border border-border bg-surface p-8">
            <BrandLogo linked={false} className="h-20 md:h-24" />
          </div>
          <div className="on-inverse flex items-center justify-center bg-surface-inverse p-8">
            <BrandLogo surface="dark" linked={false} className="h-20 md:h-24" />
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map(([name, background, value]) => (
            <li key={name} className="border border-border">
              <div className={`h-16 ${background}`} />
              <div className="p-3">
                <p className="text-sm font-semibold">{name}</p>
                <p className="text-xs text-foreground-muted">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      </PreviewSection>

      <PreviewSection id="typography" title="Typography" tone="muted">
        <div className="space-y-5">
          <p className="font-heading text-display font-extrabold text-primary">Display heading</p>
          <p className="font-heading text-5xl font-bold text-primary">Page heading</p>
          <p className="font-heading text-4xl font-bold text-primary">Section heading</p>
          <p className="font-heading text-xl font-bold text-primary">Card title</p>
          <p className="max-w-2xl">
            Body text uses Inter. It should remain readable on mobile screens and support long
            descriptions of scholarships and opportunities.
          </p>
          <p className="text-sm text-foreground-muted">Metadata uses secondary text.</p>
          <p lang="bn" className="max-w-2xl text-lg">
            বাংলা লেখা: শিক্ষার্থীরা বৃত্তি, আন্তর্জাতিক সুযোগ এবং শিক্ষামূলক উপকরণ খুঁজে পেতে পারে।
          </p>
        </div>
      </PreviewSection>

      <PreviewSection id="buttons" title="Buttons and icon buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="accent">
            Accent
            <ArrowRight aria-hidden="true" />
          </Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="link">Text link</Button>
          <Button disabled>Disabled</Button>
          <Button size="icon" variant="outline" aria-label="Download sample">
            <Download aria-hidden="true" />
          </Button>
        </div>
        <div className="on-inverse mt-6 flex flex-wrap gap-3 bg-surface-inverse p-6">
          <Button variant="accent">Accent on navy</Button>
          <Button variant="inverse">Inverse outline</Button>
        </div>
      </PreviewSection>

      <PreviewSection id="forms" title="Inputs, form controls and search" tone="muted">
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="sample-name" label="Name">
            {(describedBy) => <Input id="sample-name" aria-describedby={describedBy} />}
          </Field>
          <Field id="sample-email" label="Email" error="Enter a valid email address.">
            {(describedBy, invalid) => (
              <Input
                id="sample-email"
                type="email"
                aria-describedby={describedBy}
                aria-invalid={invalid}
                defaultValue="invalid"
              />
            )}
          </Field>
          <Field id="sample-select" label="Category" hint="Choose one category.">
            {(describedBy) => (
              <Select id="sample-select" aria-describedby={describedBy} defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                {eventCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id="sample-message" label="Message">
            {(describedBy) => <Textarea id="sample-message" aria-describedby={describedBy} />}
          </Field>
          <Checkbox id="sample-consent" label="Sample checkbox option" />
          <SearchInput id="sample-search" hideLabel={false} />
        </div>
        <SearchForm id="sample-search-form" className="mt-6 max-w-xl" />
      </PreviewSection>

      <PreviewSection id="badges" title="Status and category badges">
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {discoveryCategories.map((category) => (
            <CategoryBadge key={category}>{category}</CategoryBadge>
          ))}
          <Badge tone="navy">Navy</Badge>
        </div>
      </PreviewSection>

      <PreviewSection id="taxonomy" title="Approved taxonomy labels" tone="muted">
        <dl className="grid gap-6 md:grid-cols-2">
          {[
            ["Opportunity categories", opportunityCategories],
            ["Event categories", eventCategories],
            ["Academic levels", academicLevels],
            ["Degree types", degreeTypes],
            ["Funding types", fundingTypes],
            ["Learning categories", learningCategories],
            ["Article categories", articleCategories],
          ].map(([label, values]) => (
            <div key={label as string}>
              <dt className="font-heading font-bold text-primary">{label as string}</dt>
              <dd className="mt-1 text-foreground-muted">
                {(values as readonly string[]).join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </PreviewSection>

      <section id="listing" aria-labelledby="listing-heading" className="border-t border-border">
        <Container className="pt-14">
          <SectionHeading id="listing-heading" title="Listing layout, filters and pagination" />
          <Tabs
            label="Sample event tabs"
            items={[
              { label: "Upcoming", href: "/design-system#listing", current: true },
              { label: "Featured", href: "/design-system#listing-featured" },
              { label: "Past", href: "/design-system#listing-past" },
            ]}
          />
        </Container>
        <ListingLayout
          filters={
            <FilterPanel>
              <FilterFields prefix="desktop" />
            </FilterPanel>
          }
          mobileFilters={
            <FilterDrawer>
              <FilterFields prefix="mobile" />
            </FilterDrawer>
          }
          toolbar={<SearchInput id="listing-search" className="w-full sm:max-w-sm" />}
          pagination={<Pagination previousHref={null} nextHref="/design-system#listing" />}
          advertisement={
            <p className="flex min-h-48 items-center justify-center text-center text-sm text-foreground-muted">
              Sample placement area. No advertisement is shown.
            </p>
          }
          mobileAdvertisement={
            <p className="flex min-h-20 items-center justify-center text-center text-sm text-foreground-muted">
              Sample placement area. No advertisement is shown.
            </p>
          }
        >
          <div id="scholarship-cards">
            <h2 className="font-heading text-lg font-bold text-primary">Scholarship cards</h2>
            {scholarshipFixtures.map((item) => (
              <ScholarshipCard key={item.title} {...item} />
            ))}
          </div>
          <div id="opportunity-cards" className="mt-10">
            <h2 className="font-heading text-lg font-bold text-primary">Opportunity cards</h2>
            {opportunityFixtures.map((item) => (
              <OpportunityCard key={item.title} {...item} />
            ))}
          </div>
        </ListingLayout>
      </section>

      <PreviewSection id="event-cards" title="Event cards" tone="muted">
        <div className="grid gap-8 md:grid-cols-2">
          {eventFixtures.map((item) => (
            <EventCard key={item.title} {...item} />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection id="article-cards" title="Article cards">
        <div className="grid gap-8 md:grid-cols-2">
          {articleFixtures.map((item) => (
            <div key={item.title} lang={item.title.startsWith("নমুনা") ? "bn" : undefined}>
              <ArticleCard {...item} />
            </div>
          ))}
        </div>
      </PreviewSection>

      <PreviewSection id="ebook-cards" title="E-book cards" tone="muted">
        <div className="grid gap-8 md:grid-cols-2">
          {ebookFixtures.map((item) => (
            <EbookCard key={item.title} {...item} />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection id="overlays" title="Dialogs and drawers">
        <div className="flex flex-wrap gap-3">
          <DialogDemo />
          <FilterDrawer>
            <FilterFields prefix="overlay" />
          </FilterDrawer>
          <p className="basis-full text-sm text-foreground-muted">
            The mobile navigation drawer opens from the menu button in the header on screens
            narrower than 1024 pixels.
          </p>
        </div>
        <AdvertisementSlot
          placement="inline-mobile"
          className="mt-6"
          label={`${messages.common.advertisement}, inline overlay example`}
        >
          <p className="text-sm text-foreground-muted">
            Sample inline placement. Advertisement delivery is outside Phase 02.
          </p>
        </AdvertisementSlot>
      </PreviewSection>

      <PreviewSection id="states" title="Loading, empty and error states" tone="muted">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <CardSkeleton />
            <div className="mt-4 flex gap-3">
              <Skeleton className="h-11 w-32" />
              <Skeleton className="h-11 w-32" />
            </div>
          </div>
          <div className="space-y-6">
            <EmptyState
              action={
                <Button variant="outline" type="button">
                  {messages.common.clear} filters
                </Button>
              }
            />
            <ErrorState
              action={
                <Button variant="outline" type="button">
                  {messages.common.retry}
                </Button>
              }
            />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection id="breadcrumbs" title="Breadcrumbs">
        <Breadcrumb
          label="Breadcrumb example"
          items={[
            { label: "Home", href: "/" },
            { label: "Scholarships", href: "/scholarships" },
            { label: "Sample scholarship A" },
          ]}
        />
      </PreviewSection>
    </>
  );
}
