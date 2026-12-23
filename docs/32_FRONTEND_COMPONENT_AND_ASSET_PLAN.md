# 32 — Frontend component and asset plan

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

Existing inventory: [24 — Reusable component inventory](24_COMPONENT_INVENTORY.md). Design tokens: [23 — Design system reference](23_DESIGN_SYSTEM.md).

No component or asset is changed during Phase 02B.

## 1. Component audit

### Reuse unchanged

| Component | File | Reason |
|---|---|---|
| `Button`, `buttonVariants` | `src/shared/ui/button.tsx` | Variants, sizes and touch targets meet planned actions |
| `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Field` | `src/shared/ui/form-controls.tsx` | Labelled controls and validation support forms |
| `Badge`, `CategoryBadge`, `StatusBadge` | `src/shared/ui/badge.tsx` | Statuses include required application, event, verification and sponsored states |
| `Breadcrumb` | `src/shared/ui/breadcrumb.tsx` | Suitable for listing and detail pages |
| `Dialog` components and `DrawerContent` | `src/shared/ui/dialog.tsx` | Accessible dialogs and drawers for navigation and filters |
| `Skeleton`, `CardSkeleton`, `EmptyState`, `ErrorState`, `UnavailableState` | `src/shared/ui/states.tsx` | Interface states exist; page-specific text can be supplied through props |
| `Container`, `Section`, `SectionHeading`, `SkipLink` | `src/shared/ui/layout.tsx` | Layout foundation |
| `BrandLogo` | `src/shared/ui/brand-logo.tsx` | Preserves original logo presentation |
| `ExternalLinkLabel` | `src/shared/ui/cards.tsx` | Identifies external destinations |
| `cn` | `src/shared/ui/lib/cn.ts` | Shared class utility |
| Preview access control | `proxy.ts`, `src/shared/design-system-preview.ts` | Preserve development-only preview behavior |

### Visual refinement

| Component | File | Proposed refinement |
|---|---|---|
| `SiteHeader` | `src/shared/ui/site-header.tsx` | Match mockup spacing while preserving logo, navigation, search and CTA. Logo plate can adopt the mockup’s angled edge only if the original logo artwork remains unchanged |
| `DesktopNavigation`, `MobileNavigation`, `SearchEntry` | `src/shared/ui/site-navigation.tsx` | Preserve behavior. Check spacing against mockup. Keep active and focus states |
| `SiteFooter` | `src/shared/ui/site-footer.tsx` | Preserve links and omitted contact and social information. Adjust composition only if needed for consistency |
| `SearchInput`, `SearchForm` | `src/shared/ui/search-input.tsx` | Support hero search presentation and popular suggestions nearby. Preserve query length limits and mobile placeholder visibility |
| `CategoryCard` | `src/shared/ui/cards.tsx` | Adapt editorial rows to the lightweight category presentation inspired by the mockup, with all eight categories |
| `ScholarshipCard` | `src/shared/ui/cards.tsx` | Add image-led homepage variant with funding label and discovery metadata. Keep listing-row variant for scanning |
| `OpportunityCard` | `src/shared/ui/cards.tsx` | Add homepage presentation distinct from scholarship cards, with category visible |
| `EventCard` | `src/shared/ui/cards.tsx` | Add editorial row with date block for homepage and event listing |
| `ArticleCard` | `src/shared/ui/cards.tsx` | Support featured and standard presentations |
| `EbookCard` | `src/shared/ui/cards.tsx` | Support learning resource types beyond e-books through a learning card variant, and preserve access labels |
| `ContentCard` | `src/shared/ui/cards.tsx` | Support variants without duplicating card structure |
| `PageHeader` | `src/shared/ui/page-layouts.tsx` | Apply editorial page heading treatment |
| `Pagination` | `src/shared/ui/pagination.tsx` | Connect to cursor links supplied by listings. Visual design can remain |
| `FilterPanel`, `FilterDrawer`, `FilterGroup`, `Tabs` | `src/shared/ui/filter-controls.tsx` | Support active filter indicators and URL-based GET submission. Preserve drawer accessibility |

### Structural improvement

| Component | File | Proposed improvement |
|---|---|---|
| `AdvertisementSlot` | `src/shared/ui/advertisement-slot.tsx` | Add horizontal banner placement and use visible label “Advertisement”. Preserve hidden inactive state |
| `ListingLayout` | `src/shared/ui/page-layouts.tsx` | Allow inline advertisement between result groups. Reflow when rail is inactive |
| `DetailLayout` | `src/shared/ui/page-layouts.tsx` | Support facts and action side panel and detail advertisement placement |
| Error page | `app/error.tsx` | Include public header and footer |
| Homepage | `app/(public)/page.tsx` | Compose all required sections from data providers. Update category links to filtered destinations |
| Homepage learning links | `app/(public)/page.tsx` | Link learning categories to filtered learning URLs |

### Missing shared components

| Component | Purpose |
|---|---|
| Hero section and slide controls | Homepage hero, multiple slides, fallback |
| Popular search suggestions | Links to common filtered searches |
| Active filter list | Removable active filters and clear action |
| Sort control | Listing sort selection synchronized with URL |
| Result summary | Result count where available and current query description |
| Key facts list | Detail-page metadata |
| Application action panel | Official application or registration action, separated from advertisements |
| Verification information | Source link and last-verified date |
| Related content section | Related records on detail pages |
| Newsletter form | Email, consent and demonstration states |
| Contact form | Contact fields and demonstration states |
| Coupon form | Coupon input and demonstration states |
| Share controls | Article sharing and copy link |
| Image fallback | Shared missing-image treatment, currently inside card media |
| Synthetic content notice | Persistent preview identification |
| Legal content layout | Privacy and Terms, including pending state |
| Form status message | Success and error feedback for demonstrations |
| Country list | Accessible globe alternative |
| Date block | Event date presentation |

### Page-specific components

| Component | Page |
|---|---|
| Homepage featured sections | `/` |
| Free Learning editorial section | `/` |
| Globe section and country summary | `/` |
| Scholarship filter configuration | `/scholarships` |
| Opportunity category navigation | `/opportunities` |
| Event schedule and speaker list | `/events/[slug]` |
| Learning access panel | `/learning/[slug]` |
| Article body | `/resources/[slug]` |
| Grouped search results | `/search` |
| About sections | `/about` |
| Newsletter token forms | `/newsletter/confirm`, `/newsletter/unsubscribe` |

### Consolidation and removal

- Keep `ContentCard` as the shared basis for listing cards.
- Implement learning cards as a variant that covers e-books and other learning types, while retaining `EbookCard` compatibility if existing preview uses it.
- Keep existing synthetic fixtures in `src/shared/ui/fixtures.ts` for the design-system preview. New centralized mock datasets serve public pages. Avoid two conflicting sets of domain definitions by sharing taxonomy and DTO types.
- `DialogDemo` remains limited to the development preview.
- No existing component is proposed for deletion during planning.

## 2. Component boundaries

- Shared UI stays in `src/shared/ui/`.
- Feature-specific presentation stays in the corresponding module’s `presentation` directory.
- Components receive DTOs and do not query MongoDB.
- Client Components are limited to interactions: navigation state, drawers, dialogs, carousel controls, globe interaction, coupon form, newsletter and contact forms, copy-link control and access-status interface.
- Filter and search submission can use GET forms and links, reducing client JavaScript.

## 3. Typography plan

Approved D03 typography remains the recommendation:

| Role | Font |
|---|---|
| Headings and editorial display | Plus Jakarta Sans |
| Body, listings, filters and forms | Inter |
| Bangla content | Noto Sans Bengali |

Editorial quality can come from scale, weight, spacing and line length.

A serif display font is an alternative requiring owner approval because it changes D03. If proposed later, assess font transfer, Bangla compatibility for headings containing Bangla, and fallback behavior. No font dependency is added in Phase 02B.

Gold text is not used on light backgrounds. Emphasis on light backgrounds uses navy text and gold underlines or rules. Gold text can appear on navy, where contrast is 6.78:1.

## 4. Photography inventory

No approved photography is currently available. All photography below is missing unless the owner supplies or approves it.

| ID | Use | Proposed aspect ratio | Proposed source dimensions | Cropping |
|---|---|---|---|---|
| PH-01 | Homepage hero, desktop | About 4:5 or 5:4 within right-side composition; alternatively wide background if composition changes | At least 1600px on the long edge | Keep faces and relevant academic context visible |
| PH-02 | Homepage hero, mobile | 4:3 or 3:2 | At least 900px wide | Separate mobile crop focused on subjects |
| PH-03 | Additional hero slides | Same as PH-01 and PH-02 | Same | Desktop and mobile assets per slide, as FR-03 requires |
| PH-04 | Scholarship cards | 16:9 or 3:2 | At least 960×540px | Campus or study setting |
| PH-05 | Opportunity cards | 16:9 or 3:2 | At least 960×540px | Activity relevant to opportunity type |
| PH-06 | Scholarship and opportunity detail covers | 16:9 | At least 1600×900px | Preserve subject |
| PH-07 | Event covers | 16:9 | At least 1280×720px | Event or learning context |
| PH-08 | Speaker profiles | 1:1 | At least 320×320px | Face centered; synthetic speaker images only if approved |
| PH-09 | Free Learning section | 4:3 or 3:2 | At least 1400px wide | Books or study materials, as in mockup |
| PH-10 | E-book covers | 2:3 | At least 800×1200px | Cover title readable |
| PH-11 | Learning resource covers | 3:2 or 2:3 | At least 900px wide | Resource-specific |
| PH-12 | Article featured images and thumbnails | 16:9 or 3:2 | At least 1600×900px for featured image | Subject preserved on mobile |
| PH-13 | About page | 3:2 | At least 1400px wide | Academic or learning context |
| PH-14 | Advertisement creatives | Per placement in document 30 | Per placement | Synthetic and labelled |
| PH-15 | Default social sharing image | 1.91:1 | 1200×630px | Brand presentation using original logo without altering artwork; requires approval |

Requirements:

- Use authentic-looking academic photography.
- Avoid artificial-looking academic imagery.
- Record source, license and approval status for every image.
- Temporary assets are labelled temporary.
- Missing images use the “Image unavailable” treatment.
- The original logo is not used as a generic image fallback.
- Images include width and height or reserved aspect ratios.
- Alternative text describes meaningful images. Decorative images use empty alternative text.
- Use responsive image delivery and modern formats supported by Next.js image handling.
- Only the first hero image is prioritized for loading. Other images load lazily.

## 5. Asset status

| Asset | Location | Status |
|---|---|---|
| Original logo | `public/brand/logo.ai` | Approved original, preserved |
| Full logo SVG and PNG exports | `public/brand/` | Derived assets available |
| Logo mark | `public/brand/the-scholar-mark.svg` | Derived asset available |
| Favicon and app icons | `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `public/brand/the-scholar-icon-*.png` | Available |
| Homepage mockup | `docs/evidence/phase-02b/references/the-scholar-homepage-mockup.jpg` | Primary visual reference |
| Earlier university website reference | `docs/evidence/phase-02b/references/earlier-university-website-reference.jpg` | Earlier reference titled “University of Velen”; not confirmed as Minerva University |
| Photography PH-01–PH-13 | — | Missing; approval and licensing required |
| Synthetic advertisement creatives | — | Missing; to be prepared as identified development assets in Phase 02C |
| Social sharing image | — | Missing; approval required |
| Legal content | — | Missing; D16 pending |
| Contact details and social links | — | Missing; omit until approved |

## 6. Motion plan

| Interaction | Motion |
|---|---|
| Links and buttons | Color transition, 150ms |
| Cards | Border or underline change and small arrow movement |
| Images | Optional subtle scale on hover within clipped frame, disabled for reduced motion |
| Navigation drawer and filter drawer | Existing entrance transition |
| Hero slides | Manual transition; automatic transition only with pause control and disabled for reduced motion |
| Section entrance | Optional subtle fade when entering viewport, without hiding content before JavaScript runs |
| Globe | Controlled rotation, paused when offscreen or hidden, stopped for reduced motion |

Avoid scroll hijacking, excessive parallax and animation that delays content. Essential content remains available when JavaScript or animation is unavailable.

No animation library is proposed. Existing CSS transitions are sufficient.

## 7. Acceptance criteria

- Existing reusable components are retained where suitable.
- Refinements preserve accessibility and behavior.
- New components have a defined purpose.
- Duplicate implementations are avoided.
- Original logo remains unchanged.
- Photography inventory records approval and licensing status.
- Typography changes occur only with owner approval.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.