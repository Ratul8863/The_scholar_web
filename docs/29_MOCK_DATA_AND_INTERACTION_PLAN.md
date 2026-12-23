# 29 — Mock data and interaction plan

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

This document plans the mock data used by the public frontend in Phase 02C. No mock data layer is implemented during Phase 02B.

Mock frontend behavior does not verify production database operations, Atlas Search, BR-41, coupon security, email delivery or authorization. T01–T52 remain NOT_RUN.

## 1. Objectives

- Supply realistic synthetic content to every public page.
- Keep data centralized and strongly typed.
- Align mock records with approved domain models and public API response shapes.
- Separate data providers from presentation components.
- Allow later replacement by application services without redesigning the frontend.
- Cover variations needed for filters, sorting, pagination and interface states.
- Identify synthetic content clearly.

## 2. Alignment with approved models

Approved sources:

- [04 — Database architecture](04_DATABASE_ARCHITECTURE.md): collection fields.
- [05 — API contracts](05_API_CONTRACTS.md): public response shapes and pagination.
- [02 — Business rules](02_BUSINESS_RULES.md): visibility, status and access rules.
- `src/shared/domain/taxonomy.ts`: approved presentation labels.

Mock records represent the public projection of published content. They do not reproduce draft versions, review information, internal notes, storage keys, coupon digests or audit data.

Public list responses use the contract shape:

```ts
type Page<T> = {
  items: T[];
  nextCursor: string | null;
  pageSize: number;
  hasMore: boolean;
  count?: number;
};
```

`count` is optional in the API contract. Mock listings can calculate it from the complete synthetic dataset. Production count behavior follows BR-41 and the API contract.

Global search results use the API02 fields: `id`, `type`, `title`, `summary`, `slug` and optional `countryName`.

Globe results use the API04 shape: countries with `iso2`, `name`, `lat`, `lng`, `count` and `categories`, plus `asOf`.

No second incompatible domain model is created. Database schemas and API contracts remain unchanged.

## 3. Proposed module placement

**Proposal:** Place mock providers inside the existing feature module directories, behind query interfaces that future services can implement.

```text
src/modules/
  catalog/
    application/       public query interfaces and visibility rules
  scholarships/
    application/       scholarship query interface
    mock/              synthetic scholarships and mock provider
    presentation/      scholarship DTO mapping
  opportunities/
  events/
  learning/
  articles/
  taxonomy/
  hero/
  ads/
  settings/
  search/
  newsletter/
  contact/
  coupons/
src/shared/domain/
  taxonomy.ts          existing approved labels
```

The exact filenames are implementation details for Phase 02C. Module boundaries from document 03 remain:

- Presentation components receive DTOs through props or page-level data loading.
- UI components do not import database infrastructure.
- A module does not import another module’s repository infrastructure.
- Cross-feature reads use a service or explicit read-model interface.
- Server-only modules remain server-only.

Mock providers are read on the server by Server Components. They are not fetched through new browser API routes.

## 4. Provider interfaces

Each feature exposes query functions with inputs and outputs matching future public services.

| Interface | Responsibility |
|---|---|
| `getHomepage()` | Hero, section visibility, featured content and homepage limits |
| `listScholarships(query)` | Validated filters, sorting and cursor page |
| `getScholarshipBySlug(slug)` | Public detail, redirect alias or not found |
| `listOpportunities(query)` | Category and other filters, sorting and cursor page |
| `getOpportunityBySlug(slug)` | Public detail, redirect alias or not found |
| `listEvents(query)` | Tab, category, search and cursor page |
| `getEventBySlug(slug)` | Event detail and related e-book |
| `listLearning(query)` | Type, category, access and cursor page |
| `getLearningBySlug(slug)` | Learning detail and access type |
| `listArticles(query)` | Category, tag, search and cursor page |
| `getArticleBySlug(slug)` | Article detail and related resources |
| `searchPublicContent(query)` | Grouped or typed results across five content types |
| `getGlobeCountries(type)` | Country counts derived from eligible mock records |
| `getAdvertisements(placement, state)` | Active synthetic creatives or none |
| `getPage(key)` | About, Contact, Privacy and Terms content |
| `getPublicSettings()` | Public brand, footer and availability settings |
| `getTaxonomies()` | Countries, categories, organizations and subjects |

Query inputs are validated with Zod, which is already installed. Invalid filters produce the invalid-filter state.

## 5. Replacement strategy

1. Pages and components depend on query interfaces and public DTOs.
2. During Phase 02C, mock providers implement those interfaces using synthetic records.
3. During later backend phases, MongoDB-backed services implement the same interfaces.
4. Composition code selects the provider. Presentation components remain unchanged.
5. Mock providers and synthetic datasets are excluded from production data paths before production release.
6. Production must not display seed or synthetic listings as real content, as document 06 states: “No seed data on real production.”

**Proposal:** Enable mock providers only in development and designated preview environments. Staging and production behavior for unfinished features must be decided before deployment. This plan does not authorize deployment.

## 6. Synthetic content identification

- Dataset records carry `synthetic: true` internally.
- **Proposal P02B-08:** Mock frontend pages display one persistent notice: “Preview content: synthetic examples for development.”
- Titles and organizations use fictional names, such as “Sample International Scholarship” and “Sample University”.
- Names resembling real scholarship programs in the mockup, including University of Toronto, Erasmus+ and DAAD, are not used as synthetic listings.
- Synthetic deadlines are development dates and are not presented as official deadlines.
- Synthetic advertisement brands use fictional names and display “Advertisement”.
- Demonstration submissions state that no real action occurred.

## 7. Dataset plan

Counts below are proposed minimums for demonstrating interface behavior.

### Scholarships

Minimum 30 records, enough for three pages at the default page size of 12.

Variations:

- All academic levels: Undergraduate, Master's, PhD, Postdoctoral and Other.
- Degree types: Bachelor's, Master's and PhD.
- All funding types: Fully Funded, Partially Funded, Tuition Waiver, Professor Funded, Self-Funded / Financial Aid and Unknown.
- IELTS requirements: REQUIRED, NOT_REQUIRED and UNKNOWN.
- Deadline modes: fixed, rolling and unknown.
- Statuses: open, closing soon, upcoming, closed and unknown.
- Multiple countries, organizations, subjects and nationality eligibility values.
- Featured and non-featured records.
- Missing optional image.
- Missing optional funding details, allowance and accommodation.
- Long titles.
- At least one old-slug alias.
- Unpublished and archived records present in the dataset but excluded from public results, to demonstrate visibility filtering in the mock provider.

### Opportunities

Minimum 30 records covering all ten opportunity categories:

- Internships
- Fellowships
- Exchange Programs
- Research Grants
- Competitions
- Conferences
- Training Programs
- Leadership Programs
- Volunteer Opportunities
- Other International Opportunities

Variations include country, global and online location types; funding types; levels; deadline statuses; featured records; missing images; and missing optional benefits.

### Events

Minimum 18 records covering eight event categories.

Variations:

- Upcoming, featured and past events.
- Statuses: upcoming, registration open, registration closed, ongoing, completed and cancelled.
- Formats: online, offline and hybrid.
- Registration deadline present and absent.
- Speakers present and absent.
- Related webinar-exclusive e-book.
- Missing cover image.
- Timezones including Asia/Dhaka.

### Learning resources and e-books

Minimum 20 records covering:

- E-books
- Learning Guides
- Online Courses
- Study Materials
- Career Resources
- External Learning Platforms

Access types:

- Public
- Webinar Exclusive
- External Resource

Variations include external course cost and certificate values of known and unknown status, related event, missing cover, featured resources, and locked and unlocked demonstration states for exclusive e-books.

### Articles

Minimum 16 records covering Articles, Guides, Announcements and Educational Resources. Include tags, authors, publication dates, featured article, missing thumbnail, long title and at least one Bangla article.

### Taxonomy

| Dataset | Contents |
|---|---|
| Countries | Bangladesh and additional countries used by mock records, with ISO2 codes and coordinates for globe display |
| Organizations | Fictional universities and organizations, with slugs and countries |
| Subjects | Fictional subject selections with slugs |
| Categories | Discovery, opportunity, event, learning and article categories using approved labels |

Country coordinates are reference geography used to position markers. They do not represent opportunity claims.

### Advertisements

Synthetic creatives for:

- Homepage horizontal banner.
- Optional second homepage placement.
- Desktop right rail.
- Mobile inline banner.
- Detail-page placement.

Each creative has fictional advertiser name, alternative text, destination behavior, placement, dimensions and active state. Scenario data supports active and inactive placements.

### Homepage content

- At least two hero slides to demonstrate controls, plus a fallback configuration with no active slide.
- Featured selections within document 06 limits: opportunities up to 6, events up to 4, scholarships up to 6, learning up to 4 and articles up to 4.
- Section visibility settings for optional sections.

### Site settings and pages

- Brand name, tagline and footer description using existing approved text.
- Contact email and social links absent.
- Newsletter enabled for interface demonstration.
- About draft content.
- Contact page content without contact details.
- Privacy and Terms pending-content state.

## 8. Globe data

Globe country counts are calculated from eligible synthetic scholarships, opportunities and upcoming events, following document 06:

- Combine eligible scholarships and opportunities with upcoming events that have a country.
- Avoid duplicated items.
- Exclude online or global opportunities from forced location markers.
- Active eligibility follows BR-10 for homepage and globe: published and open or closing soon, plus explicitly rolling open. Unknown and upcoming are excluded by default.

Initial view focuses on Bangladesh. Arcs connect Bangladesh visually to countries with relevant mock opportunities.

## 9. Functional mock interactions

| Interaction | Planned behavior | Limitation |
|---|---|---|
| Navigation | All header, footer, category and content links resolve to implemented public pages | None beyond mock content |
| Dynamic detail routes | Slug resolves to synthetic detail; unknown slug returns 404; alias redirects | No CMS publication workflow |
| Global search | Searches five content types and supports type tabs and pagination | Local matching; not Atlas Search or BR-41 verification |
| Category discovery | Links apply category filters | Query slug values proposed |
| Scholarship filters | Ten filters combine and update URL | Local filtering |
| Opportunity filters | Category and other filters combine and update URL | Local filtering |
| Sorting | Sort changes order and URL | Local ordering |
| Pagination | Previous and Next traverse cursor pages | Mock cursor; production lookahead rules remain for later verification |
| URL synchronization | Query, filters, sort and cursor are represented in URL; back and forward restore state | — |
| Mobile navigation | Drawer opens, traps focus, closes with Escape and after navigation | — |
| Mobile filter drawers | Apply and Clear update results | — |
| Event registration interface | Shows registration availability and demonstration action | No registration submitted; external destination not contacted |
| E-book coupon input | Demonstration inputs produce locked, unlocked and error states | No coupon validation, grant or redemption |
| Simulated unlock | Shows unlocked interface with demonstration notice | No authorization |
| Safe demo download | Shows demonstration message; no protected file delivered | No signed URL |
| Interactive globe | Country selection, summary, filters and listing links | Library dependency requires approval |
| Newsletter form | Validates email and consent; shows demonstration success or failure | No subscription or email |
| Contact form | Validates fields; shows demonstration success or failure | No storage or email |
| Newsletter token pages | Demonstration confirmation and unsubscribe states | No token verification or subscription change |
| Advertisement states | Active and inactive scenarios | No campaign delivery or tracking |
| Loading states | Route loading boundaries and skeletons | — |
| Empty states | Filters that match no records; empty datasets through scenario configuration | — |
| Error states | Scenario configuration for listing, search and form failures | — |
| Form validation | Client feedback and server-side validation of submitted values where forms post to the server | — |
| Responsive interactions | Drawers, menus and controls at required widths | — |
| Article sharing | Copy link and sharing controls | No analytics |

## 10. Demonstration scenarios

**Proposal:** Use deterministic synthetic scenarios so reviewers can inspect states.

| Scenario | Trigger |
|---|---|
| Coupon unlocked demonstration | A documented demonstration code designated for the preview |
| Coupon invalid | Any other code |
| Coupon expired, inactive, exhausted or wrong book | Separate documented demonstration codes |
| Form failure | A documented demonstration email address or query scenario |
| Listing error | Query scenario available only in development |
| Search unavailable | Query scenario available only in development |
| Advertisement inactive | Scenario configuration or inactive creative data |

Demonstration codes are interface fixtures. They are not credentials and do not implement security. The interface states that results are demonstrations.

Scenario query parameters used only for review are excluded from canonical URLs and are unavailable in production.

## 11. Actions excluded from the mock frontend

- Real authentication.
- Real database mutations.
- Real coupon redemption.
- Real protected PDF authorization.
- Real email delivery.
- Real event registration.
- Real newsletter subscription.
- Production analytics.
- Real advertising tracking.
- Fake security mechanisms that could be mistaken for production authorization.

## 12. Pagination behavior in mock data

- Default page size 12; maximum 24.
- Cursor identifies continuation within the normalized query, filters and sort.
- Cursor from a different query or filter set is rejected.
- Changing filters, query or sort resets the cursor.
- Duplicate IDs do not appear.
- Previous navigation returns to the preceding page.

Production search pagination must later follow BR-41, including canonical revalidation and lookahead behavior. Mock pagination can reproduce visible page continuity, and that result remains mock verification only.

## 13. Acceptance criteria for the mock data layer

- All datasets are centralized.
- Page components do not contain duplicated content records.
- Types match approved public fields and taxonomy values.
- Required variations are present.
- Non-public records are excluded from public mock results.
- Synthetic content is identified.
- Providers can be replaced by future services through the same interfaces.
- No database schema or API contract changes are required.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.