# 24 — Reusable component inventory

21 December 2026. Phase 02 — Design System & Core Frontend.

**Status:** Implemented for owner review. Tokens and usage rules are in [23 — Design system reference](23_DESIGN_SYSTEM.md). Phase 02A refinements are recorded in [25 — Phase 02A refinement report](25_PHASE_02A_REFINEMENT_REPORT.md). Phase 02 remains awaiting owner review.

Updated on 22 December 2026 to include the Phase 02A component changes.

Components are in `src/shared/ui/`. They follow shadcn/ui conventions: source-owned components, Radix UI primitives for dialogs and labels, `class-variance-authority` variants, `clsx` with `tailwind-merge` through `cn`, and Lucide icons. `components.json` records the shadcn/ui configuration and aliases. Components receive data through props and do not access the database.


> **Updated on 23 December 2026.** The premium redesign removed `cards.tsx`, `fixtures.ts` and `advertisement-creative.tsx`; the rows below that name them are historical. Their replacements are:
>
> | Component | File |
> |---|---|
> | `ScholarshipResult`, `OpportunityResult`, `EventResult`, `LearningResult`, `ArticleResult`, `ListingHeader`, `SectionTabs` | `src/shared/ui/listing.tsx` |
> | `BookCover` | `src/shared/ui/book-cover.tsx` |
> | `HomepageAdvertisement`, `RailAdvertisement`, `InlineAdvertisement`, `DetailAdvertisement` | `src/shared/ui/ad-creative.tsx` |
> | `DetailIntro`, `DetailLayout`, `Requirements`, `Steps`, `RelatedContent` | `src/modules/catalog/presentation/detail-parts.tsx` |
> | `NotFoundContent` | `src/shared/ui/not-found-content.tsx` |

## Components

| Requirement | Component | File | Rendering | Notes |
|---|---|---|---|---|
| Buttons | `Button`, `buttonVariants` | `button.tsx` | Server | Variants: primary, accent, outline, ghost, inverse, link, danger. Sizes: sm, md, lg, icon. `asChild` renders links with button styling. Minimum height 44px |
| Icon buttons | `Button size="icon"` | `button.tsx` | Server | Requires an accessible name through `aria-label` or visually hidden text. 44×44px |
| Inputs and form controls | `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Field` | `form-controls.tsx` | Server | Native controls. `Field` connects labels, hints and error messages. Invalid state uses `aria-invalid`. Select uses a Lucide chevron |
| Search controls | `SearchInput`, `SearchForm` | `search-input.tsx` | Server | Search form submits `q` with GET to `/search`. Query length is limited to 2–100 characters, matching the listing query contract. Label is available to screen readers. `joined` places the input and button inside one shared border. Below 640px, the Search button is placed below the input so the placeholder remains fully visible |
| Select and filter controls | `Select`, `Checkbox`, `FilterGroup`, `FilterPanel`, `FilterDrawer`, `Tabs` | `form-controls.tsx`, `filter-controls.tsx` | Server; `FilterDrawer` is a Client Component | Filter groups use `fieldset` and `legend`. Panels include Apply and Clear. The mobile drawer includes Apply and Clear. Tabs are links with `aria-current` |
| Content cards | `ContentCard` | `cards.tsx` | Server | Shared listing row used by content-specific cards. Supports row and stacked layouts, optional image, category, metadata and synthetic fixture note. When an image is expected and missing, the placeholder shows an image icon and, from 640px, “Image unavailable”. Its accessible label ends in “: no image” |
| Scholarship cards | `ScholarshipCard` | `cards.tsx` | Server | Shows organization, country, status, academic level, degree type, funding and deadline. Missing values display “Unknown” |
| Opportunity cards | `OpportunityCard` | `cards.tsx` | Server | Shows category, organization, country, funding, deadline and status |
| Event cards | `EventCard` | `cards.tsx` | Server | Stacked layout with category, date, format and status |
| Article cards | `ArticleCard` | `cards.tsx` | Server | Stacked layout with category, author, date and “Read” action. Supports Bangla content |
| E-book cards | `EbookCard` | `cards.tsx` | Server | Stacked layout with author and access type |
| Category cards | `CategoryCard` | `cards.tsx` | Server | Editorial row with a link covering the row. Accepts optional `index`, `description` and `icon`. The number and description are hidden below 640px |
| External link label | `ExternalLinkLabel` | `cards.tsx` | Server | Icon with visually hidden text identifying an external link |
| Status and category badges | `Badge`, `CategoryBadge`, `StatusBadge` | `badge.tsx` | Server | Statuses include open, closing soon, upcoming, closed, unknown, rolling, cancelled, completed, ongoing, registration open, registration closed, verified and sponsored. Status badges include an icon and text |
| Breadcrumbs | `Breadcrumb` | `breadcrumb.tsx` | Server | Navigation landmark with an ordered list. Current page uses `aria-current="page"` |
| Pagination | `Pagination` | `pagination.tsx` | Server | Previous and Next links for cursor pagination. Unavailable directions are shown as disabled text. Cursor logic belongs to later listing phases |
| Dialogs | `Dialog`, `DialogTrigger`, `DialogClose`, `DialogTitle`, `DialogDescription`, `DialogContent` | `dialog.tsx` | Client | Radix dialog with overlay, close button, focus trapping and Escape dismissal |
| Drawers | `DrawerContent` | `dialog.tsx` | Client | Side panel based on the same dialog primitive. Used by mobile navigation and mobile filters |
| Loading skeletons | `Skeleton`, `CardSkeleton` | `states.tsx` | Server | `CardSkeleton` announces “Loading” through `role="status"` |
| Empty states | `EmptyState`, `UnavailableState` | `states.tsx` | Server | `role="status"` with optional action |
| Error states | `ErrorState` | `states.tsx` | Server | `role="alert"` with optional retry action |
| Section headings | `SectionHeading` | `layout.tsx` | Server | Eyebrow with gold rule, heading level option, description and action. Supports navy backgrounds |
| Responsive containers | `Container`, `Section` | `layout.tsx` | Server | Content and reading widths. Section tones: white, muted and navy |
| Skip link | `SkipLink` | `layout.tsx` | Server | Links to `#main-content` |

## Layout and brand components

| Component | File | Rendering | Notes |
|---|---|---|---|
| `BrandLogo` | `brand-logo.tsx` | Server | Original logo. White plate on navy surfaces. `placement="header"` makes the plate fill the header height with a 3px gold lower edge |
| `SiteHeader` | `site-header.tsx` | Server | Navy header with logo, navigation, search entry and “Explore Opportunities”. The logo uses the full-height header plate |
| `DesktopNavigation`, `MobileNavigation`, `SearchEntry` | `site-navigation.tsx` | Client | Current-page state uses the pathname. Mobile menu is a drawer below 1024px and closes when a link is selected |
| `SiteFooter` | `site-footer.tsx` | Server | Logo, tagline, description, Explore links, Organization links and copyright year. Uses the darker `--surface-footer` background with a 3px gold top border and uppercase column headings with gold rules. Social links and contact details are omitted |
| `PageHeader` | `page-layouts.tsx` | Server | Breadcrumbs, page title, description and actions |
| `ListingLayout` | `page-layouts.tsx` | Server | Filters beside results on large screens, filter drawer on smaller screens, toolbar, pagination and advertisement placements |
| `DetailLayout` | `page-layouts.tsx` | Server | Main content with optional side content and breadcrumbs |
| `ReadingLayout` | `page-layouts.tsx` | Server | Narrow reading column for articles and pages |
| `AdvertisementSlot` | `advertisement-slot.tsx` | Server | Layout foundation for the right-rail and inline mobile placements named under D09. Renders nothing without content. Labelled “Sponsored”. The landmark name defaults to “Advertisement, right rail” or “Advertisement, inline”. The optional `label` prop gives a distinct name when a page shows more than one slot of the same placement. Advertisement delivery belongs to Phase 09 |

## Preview and fixtures

| Item | File | Notes |
|---|---|---|
| Design-system preview | `app/(public)/design-system/page.tsx` | Shows brand, colors, typography, Bangla text, components, taxonomy labels, listing layout, overlays and states. Marked `noindex, nofollow`. Available only when `ENVIRONMENT` is `development` or `test`. The page calls `notFound()` in other environments |
| Preview access control | `proxy.ts`, `src/shared/design-system-preview.ts` | In staging, production and any environment other than development or test, `proxy.ts` rewrites `/design-system` and its nested paths to the unmatched route `/design-system-not-found` before rendering. Those requests return HTTP 404 with the not-found page. Regression tests are in `tests/unit/design-system-preview.test.ts` |
| Synthetic fixtures | `src/shared/ui/fixtures.ts` | Titles begin with “Sample” or “নমুনা”. Each card displays “Development fixture. Synthetic content, not a real listing.” |
| Dialog preview | `dialog-demo.tsx` | Client Component used only to demonstrate the dialog on the preview page |

## Shared styling utility

`src/shared/ui/lib/cn.ts` combines `clsx` and `tailwind-merge`.
