# 33 — Frontend API and CMS mapping

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

This document maps the planned public frontend to approved domain entities, future API contracts and Admin CMS modules. It does not implement backend services or the Admin CMS. API contracts and database schemas remain unchanged.

Sources: [03](03_SOFTWARE_ARCHITECTURE.md), [04](04_DATABASE_ARCHITECTURE.md), [05](05_API_CONTRACTS.md), [06](06_PAGES_CONTENT_ROUTES.md) and [09](09_RENDERING_PERFORMANCE.md).

## 1. Data access principles

Approved architecture:

- Public Server Components call query services directly.
- Route Handlers are used where browser interactivity, upload or signing, external integration or scheduled jobs require an HTTP endpoint.
- Admin uses typed Server Actions.
- Public DTOs use explicit allowlists under BR-29.

During Phase 02C, mock providers implement the query interfaces on the server. Later, production services replace them.

## 2. Content classification

| Classification | Meaning |
|---|---|
| Static interface text | English labels and interface messages in `src/shared/content/messages.ts` |
| CMS-managed content | Editorial content and settings editable by authorized staff |
| Domain entity content | Published records from content collections |
| User-generated input | Newsletter email, contact form fields and coupon code entered by visitors |
| Authentication or authorization dependent | Protected e-book download depends on a valid grant. Staff functions require authentication. Public browsing requires no account |
| Configuration | Site settings, section visibility and advertisement enablement |

## 3. Page mapping

| Public page | Static content | CMS-managed or domain content | User input | Future query or API | Admin CMS module | Cache tags |
|---|---|---|---|---|---|---|
| `/` | Interface labels | Hero slides, discovery categories, featured opportunities, events, scholarships, learning, articles, globe counts, newsletter settings, section visibility, advertisements | Newsletter email and consent | Server homepage queries; API04 globe; API10 newsletter | Hero Banner Management, Scholarships, Opportunities, Events, Learning, E-books, Articles, Taxonomy, Advertisement Management, Settings, Subscribers | `home:sections`, `hero:list`, `site:settings`, catalog tags, `globe:counts`, `ads:placements` |
| `/scholarships` | Labels and filter headings | Published scholarships and filter options | Search and filter selections | API03 `/api/v1/catalog/scholarships` through server query service | Scholarships; Countries; Organizations; Subjects; Advertisements | `catalog:scholarships`, `taxonomy:*`, `ads:placements` |
| `/scholarships/[slug]` | Section labels | Published scholarship snapshot and related scholarships | None | Scholarship query service | Scholarships; Media; Advertisements | `record:scholarships:{id}`, `entity-slug:scholarships:{slug}` |
| `/opportunities` | Labels | Published opportunities and categories | Search and filter selections | API03 `/api/v1/catalog/opportunities` | Opportunities; Taxonomy; Advertisements | `catalog:opportunities`, `taxonomy:category`, `ads:placements` |
| `/opportunities/[slug]` | Section labels | Published opportunity snapshot and related opportunities | None | Opportunity query service | Opportunities; Media | `record:opportunities:{id}`, `entity-slug:opportunities:{slug}` |
| `/events` | Labels and tab names | Published events | Search, tab and category | API03 `/api/v1/catalog/events` | Events; Categories; Advertisements | `catalog:events`, `ads:placements` |
| `/events/[slug]` | Labels | Published event, speakers and related e-book | Registration action follows external link | Event query service | Events; Learning; E-books; Media | `record:events:{id}`, `entity-slug:events:{slug}` |
| `/learning` | Labels | Published learning resources | Filters | API03 `/api/v1/catalog/learning` | Learning; E-books; Categories | `catalog:learning` |
| `/learning/[slug]` | Access labels and demonstration messages during mock phase | Published learning resource, access type and related event | Coupon code for exclusive e-books | Learning query service; API17, API05, API18 and API06 for exclusive access | Learning; E-books; Coupons; Events; Media | Public content: `record:learning:{id}`. Unlock status: private, no-store |
| `/resources` | Labels | Published articles, categories and tags | Search and filters | API03 `/api/v1/catalog/resources` | Articles; Categories | `catalog:articles` |
| `/resources/[slug]` | Sharing labels | Published article and related resources | Share or copy action | Article query service | Articles; Media | `record:articles:{id}`, `entity-slug:articles:{slug}` |
| `/search` | Labels | Public search results across five types | Query and type | API02 `/api/v1/search` | Published content modules and search index | Short cache only for common queries, as document 09 specifies |
| `/about` | Interface labels | About page sections, approved team and social links | None | Page query service | Pages, key ABOUT; Settings | `site:settings` and page content tags as defined during implementation |
| `/contact` | Form labels | Contact page content, approved email and social links | Name, email, subject and message | Page query service; API13 `/api/v1/contact` | Pages, key CONTACT; Settings; Messages | Page content cached; submissions no-store |
| `/privacy` | Pending notice during development | Approved privacy content | None | Page query service | Pages, key PRIVACY | Page content |
| `/terms` | Pending notice during development | Approved terms content | None | Page query service | Pages, key TERMS | Page content |
| `/newsletter/confirm` | Interface messages | Confirmation result | Token submitted by POST | API11 | Subscribers; Settings | noindex, no-store |
| `/newsletter/unsubscribe` | Interface messages | Unsubscribe result | Token submitted by POST | API12 | Subscribers | noindex, no-store |
| `/sitemap.xml` | — | Live indexable URLs | None | Sitemap generation | Published content | `sitemap` |
| `/robots.txt` | Rules | Environment configuration | None | Robots generation | Configuration | — |
| 404 and error | Interface messages | Shared settings for layout | None | — | Settings | — |
| Old slug | — | Redirect alias | None | Slug lookup | Content module slug change, A09 | Entity slug tags |

## 4. Component mapping

| Component | Data | Source entity | Future management |
|---|---|---|---|
| Header | Logo, navigation labels, CTA | `siteSettings.brand`; navigation structure | Settings. Navigation labels follow approved information architecture |
| Footer | Logo, tagline, description, links, contact, social links, copyright | `siteSettings` | Settings |
| Hero | Title, subtitle, images, CTA, priority, schedule | `heroSlides` | Hero Banner Management, A13 reorder |
| Category entries | Name, description, icon or image, order, destination | `categories`, kind discovery, including `targetType` and filter | Taxonomy categories, A11 |
| Scholarship card and detail | Scholarship public fields | `scholarships`, `organizations`, `countries`, `subjects` | Scholarships and taxonomy |
| Opportunity card and detail | Opportunity public fields | `opportunities`, categories, organizations, countries, subjects | Opportunities and taxonomy |
| Event card and detail | Event public fields and speakers | `events` | Events and Media |
| Learning card and detail | Learning fields and access type | `learning` | Learning and E-books |
| Article card and detail | Article fields | `articles` | Articles |
| Coupon interface | Access state | Coupon campaigns and grants in production | Coupons |
| Globe | Country counts and categories | Aggregate of eligible published records and `countries` | Content modules and Countries |
| Newsletter form | Enabled state and consent information | `siteSettings.newsletterEnabled`; subscribers | Settings and Subscribers |
| Contact form | Recipient configuration | Approved settings | Settings and Messages |
| Advertisement slot | Creative, label, destination, placement | `ads`; `siteSettings.adsEnabled` | Advertisement Management, A17 |
| Legal pages | Approved structured sections | `pages` | Pages |
| SEO metadata | Titles, descriptions, sharing image | Record `seo` and `siteSettings.seoDefaults` | Content modules and Settings |

## 5. Homepage section mapping

| Section | Data source | Selection rule | CMS control |
|---|---|---|---|
| Header | Settings | Public settings | Settings |
| Hero | `heroSlides` | Active published slides by priority and schedule; fallback if none | Hero management |
| Categories | Discovery categories | Active categories by priority | Category management |
| Featured opportunities | Opportunities | Live, active, featured; limit 6 | Featured flag and priority |
| Upcoming events | Events | Upcoming live events; limit 4; featured selection allowed | Featured flag |
| Scholarship highlights | Scholarships | Live, active, selected; limit 6 | Featured selection |
| Free Learning | Learning | Published featured learning; limit 4 | Featured flag |
| Latest resources | Articles | Published articles; limit 4 | Publication and featured status |
| Globe | Eligible published records | Active counts by country | Derived from published content |
| Newsletter | Settings | Enabled setting | Newsletter settings |
| Footer | Settings | Public settings | Settings |
| Advertisement | Ads | Active placement and dates | Advertisement management |

Homepage section visibility is controlled by `siteSettings.homepageVisibility`. Limits are proposed UI caps in document 06 and configurable within safe maxima.

## 6. Authorization dependencies

| Feature | Production dependency | Mock frontend behavior |
|---|---|---|
| Public browsing | Anonymous | Available |
| Webinar-exclusive e-book unlock | Guest session API17, redemption API05, status API18 | Demonstration states only |
| Exclusive download | Valid grant and API06 | Demonstration message; no file |
| Public learning download | Approved public asset | Demonstration access state |
| Newsletter | Consent and double opt-in | Demonstration submission |
| Contact | Validation, spam protection and storage | Demonstration submission |
| Admin CMS | Staff authentication, MFA and permissions | Not implemented |

## 7. CMS readiness

The future Admin CMS modules listed in document 06 cover the dynamic public content:

- Hero
- Scholarships
- Opportunities
- Events
- Learning
- E-books
- Articles
- Pages
- Countries
- Categories
- Organizations
- Subjects
- Coupons
- Advertisements
- Subscribers
- Messages
- Media
- Settings

Ordinary content updates, including text, images, featured selections, category descriptions, hero slides, footer information, legal content and section visibility, can be managed through these modules without frontend code changes.

Frontend code changes remain necessary for new layout structures or new content types outside the approved model.

## 8. Rendering strategy to preserve

| Route | Strategy from document 09 |
|---|---|
| `/` | Prerendered or cached public shell with server section queries; stream noncritical sections; client carousel only |
| Detail pages | Cacheable server render for public DTO; related content streamed |
| Listings | Dynamic server rendering from validated search parameters with Suspense |
| `/search` | Server-rendered results on direct route |
| `/learning/[slug]` | Public shell and client unlock island; unlock status no-store |
| About, Contact and legal | Cached published content; contact form client interaction |
| Globe | Country list server-rendered; 3D enhancement lazy and client-only |

Mock implementation should follow these boundaries so replacement by production services preserves rendering behavior.

## 9. Integration acceptance criteria for later phases

- Production services return the DTO shapes consumed by frontend components.
- Mock providers are removed from production paths.
- CMS changes appear publicly according to cache and freshness requirements.
- Draft and private data remain excluded from public output.
- Search integration follows BR-41.
- Coupon and download integration follows approved security rules.
- Production acceptance tests are executed separately and recorded according to actual results.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.