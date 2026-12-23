# 27 — Public route and feature matrix

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

Approved source for routes: [06 — Pages, content and routes](06_PAGES_CONTENT_ROUTES.md) and [03 — Software architecture](03_SOFTWARE_ARCHITECTURE.md). The approved route inventory takes precedence over the proposed inventory in the Phase 02B request.

T01–T52 remain NOT_RUN. D05–D20 remain pending.

## 1. Public page inventory

Implementation status describes the repository at the time of Phase 02B planning.

| ID | Page | Route | Approved source | Current implementation | Phase 02C plan |
|---|---|---|---|---|---|
| R01 | Homepage | `/` | Document 06; brief section 5 | Partial layout foundation | Complete all eleven sections with mock data |
| R02 | Scholarship listing | `/scholarships` | Document 06; brief section 6.1 | Not implemented; link returns not found | Implement listing, search, filters, sorting and pagination |
| R03 | Scholarship details | `/scholarships/[slug]` | Document 06; brief section 6.3 | Not implemented | Implement detail template |
| R04 | Opportunity listing | `/opportunities` | Document 06; brief section 7 | Not implemented; link returns not found | Implement listing and category navigation |
| R05 | Opportunity details | `/opportunities/[slug]` | Document 06; brief section 7 | Not implemented | Implement shared opportunity detail template |
| R06 | Event listing | `/events` | Document 06; brief section 9.2 | Not implemented; link returns not found | Implement upcoming, featured and past views |
| R07 | Event details | `/events/[slug]` | Document 06; brief section 9.3 | Not implemented | Implement details and external registration interface |
| R08 | Free Learning | `/learning` | Document 06; brief section 11 | Not implemented; link returns not found | Implement learning listing and filters |
| R09 | Learning and e-book details | `/learning/[slug]` | Document 06; brief sections 8 and 11 | Not implemented | Implement access-specific detail states and simulated coupon interface |
| R10 | Resources and articles | `/resources` | Document 06; brief section 12 | Not implemented; link returns not found | Implement article listing |
| R11 | Article details | `/resources/[slug]` | Document 06; brief section 12 | Not implemented | Implement reading page |
| R12 | Global search | `/search` | Document 06; FR-19 | Not implemented; search links return not found | Implement grouped search across five content types |
| R13 | About Us | `/about` | Document 06; brief section 24 | Not implemented; link returns not found | Implement editable page layout with draft copy |
| R14 | Contact Us | `/contact` | Document 06; brief section 24 | Not implemented; link returns not found | Implement contact layout and simulated form |
| R15 | Privacy Policy | `/privacy` | Document 06; footer links to `/privacy` | Not implemented; footer link returns not found | Implement legal layout with pending-content state |
| R16 | Terms and Conditions | `/terms` | Document 06; footer links to `/terms` | Not implemented; footer link returns not found | Implement legal layout with pending-content state |
| R17 | Newsletter confirmation | `/newsletter/confirm` | Document 06; API11 | Not implemented | Implement token-state interface without sending email |
| R18 | Newsletter unsubscribe | `/newsletter/unsubscribe` | Document 06; API12 | Not implemented | Implement unsubscribe-state interface without changing subscriptions |
| R19 | Not found | Framework-level 404, including unknown paths and unpublished or unknown slugs | Document 06 | Implemented | Refine presentation if needed and keep HTTP 404 |
| R20 | Error | Framework-level error boundary | Document 06 | Implemented without public header and footer | Include public navigation and retry |
| R21 | XML sitemap | `/sitemap.xml` | Document 06; FR-28 | Not implemented | Plan public indexable URL output; production indexing policy remains later |
| R22 | Robots rules | `/robots.txt` | Document 06; FR-28 | Not implemented | Plan exclusion of private, token and API routes |
| R23 | Old slug | Explicit alias within a public route family | Document 06; BR-05 | Not implemented | Plan permanent redirect to the current live slug; otherwise 404 |

### Count

| Group | Count |
|---|---|
| Public page routes R01–R18 | 18 |
| Distinct public page templates, counting each dynamic detail route as one template | 18 |
| Framework interface states R19–R20 | 2 |
| Machine-readable outputs R21–R22 | 2 |
| Redirect behavior R23 | 1 |
| Development-only preview `/design-system` | Excluded from public production pages |

The proposed inventory in the Phase 02B request omitted `/newsletter/confirm`, `/newsletter/unsubscribe`, `/sitemap.xml`, `/robots.txt`, the error page and old-slug redirects. Those entries come from the approved document 06 and are included.

Privacy Policy is `/privacy`. Terms and Conditions is `/terms`.

Admin routes listed in document 06 are outside the public frontend and outside Phase 02C.

## 2. Category-specific discovery

**Proposal:** Use filtered listings for category discovery. Dedicated category routes would duplicate listing implementations and are not in the approved route inventory.

Proposed query values use lowercase hyphenated slugs. Final slugs must match CMS category slugs when taxonomy records exist. These query values are proposals and do not change API contracts.

| Discovery category | Approved label source | Proposed destination | Listing behavior |
|---|---|---|---|
| Scholarships | D04 discovery categories | `/scholarships` | Scholarship listing |
| Internships | D04 discovery categories | `/opportunities?category=internships` | Opportunity listing filtered to Internships |
| Fellowships | D04 discovery categories | `/opportunities?category=fellowships` | Opportunity listing filtered to Fellowships |
| Exchange Programs | D04 discovery categories | `/opportunities?category=exchange-programs` | Opportunity listing filtered to Exchange Programs |
| Research Opportunities | D04 discovery categories | `/opportunities?category=research-grants` | Opportunity listing filtered to Research Grants. Public discovery label remains Research Opportunities |
| Competitions | D04 discovery categories | `/opportunities?category=competitions` | Opportunity listing filtered to Competitions |
| Conferences | D04 discovery categories | `/opportunities?category=conferences` | Proposed: opportunity listing filtered to Conferences. Unresolved P02B-05 because events also have a Conferences category |
| Online Learning | D04 discovery categories | `/learning?type=course` | Proposed: learning listing filtered to online courses. Alternative: `/learning` without a filter. Unresolved P02B-14 |

Current homepage links send the six opportunity discovery categories to unfiltered `/opportunities`, and Online Learning to `/learning`. Phase 02C should apply the selected filters.

### Opportunity categories

All ten opportunity categories use `/opportunities` with a category filter and the shared opportunity detail template:

| Opportunity category | Proposed filtered URL |
|---|---|
| Internships | `/opportunities?category=internships` |
| Fellowships | `/opportunities?category=fellowships` |
| Exchange Programs | `/opportunities?category=exchange-programs` |
| Research Grants | `/opportunities?category=research-grants` |
| Competitions | `/opportunities?category=competitions` |
| Conferences | `/opportunities?category=conferences` |
| Training Programs | `/opportunities?category=training-programs` |
| Leadership Programs | `/opportunities?category=leadership-programs` |
| Volunteer Opportunities | `/opportunities?category=volunteer-opportunities` |
| Other International Opportunities | `/opportunities?category=other-international-opportunities` |

### Learning categories

| Learning category | Proposed filtered URL |
|---|---|
| E-books | `/learning?type=ebook` |
| Learning Guides | `/learning?type=guide` |
| Online Courses | `/learning?type=course` |
| Study Materials | `/learning?type=study-material` |
| Career Resources | `/learning?type=career` |
| External Learning Platforms | `/learning?type=platform` |

E-books are a subtype of learning records under BR-14. They use `/learning/[slug]`. No separate e-book route family is proposed.

### Event categories

Webinars, Seminars, Workshops, Career Events, Online Sessions, Conferences, Training Programs and Other Educational Events use `/events?category=...`.

## 3. Listing query parameters

Approved listing query contract from document 06:

| Parameter | Rule |
|---|---|
| `q` | 2–100 characters |
| `cursor` | Opaque continuation |
| `sort` | Relevance when `q` is present; otherwise newest or deadline for catalog; upcoming for events |
| `limit` | Default 12, maximum 24 |
| Scholarship filters | Country ISO2, organization slug, level, degree, subject slug, funding, IELTS `REQUIRED` / `NOT_REQUIRED` / `UNKNOWN`, deadline range `YYYY-MM-DD`, nationality ISO2, status |
| Opportunity filters | Category, level, country, organization, subject, funding, status, deadline |
| Event filters | Tab upcoming, past or featured; category; `q` |
| Learning filters | Type, category, access |
| Article filters | Category, tag, `q` |
| Combination | Multiple values of the same key use OR. Distinct filters use AND |
| Cursor reset | Changing a filter or `q` resets the cursor |
| Invalid values | Reject unsupported values or show invalid-filter guidance |

**Proposal:** Use `deadlineFrom` and `deadlineTo` as the URL names for the deadline range. Document 06 specifies the range format and does not name the query keys. These names are a frontend proposal and do not amend the API contract.

Global search uses `q`, `type`, `cursor` and `limit`, matching API02.

## 4. Route-to-feature-to-requirement traceability

| Route | Features and interactions | Requirements | Business rules | Future data source |
|---|---|---|---|---|
| `/` | Header, hero slides, categories, featured opportunities, events, scholarships, learning, resources, globe, newsletter, footer, advertisements | FR-01, FR-02, FR-03, FR-04, FR-20, FR-21, FR-26, FR-27 | BR-02, BR-10, BR-13, BR-21, BR-23 | Hero, catalog, events, learning, articles, globe counts, settings, ads |
| `/scholarships` | Search, ten filters, sort, cursor pagination, shareable URL, empty and error states | FR-06, FR-10, FR-19, FR-32 | BR-08, BR-09, BR-41 | API03 scholarships; public query service |
| `/scholarships/[slug]` | Details, eligibility, funding, documents, process, verification, official application, related content | FR-05, FR-07, FR-10, FR-28, FR-34 | BR-05, BR-06, BR-07, BR-08, BR-09, BR-27, BR-29 | Scholarship public DTO |
| `/opportunities` | Category navigation, search, filters, sort, pagination | FR-08, FR-09, FR-10 | BR-09, BR-41 | API03 opportunities |
| `/opportunities/[slug]` | Category-specific details, benefits, eligibility, official link, related content | FR-08, FR-09, FR-34 | BR-07, BR-08, BR-09, BR-29 | Opportunity public DTO |
| `/events` | Upcoming, featured and past tabs, category and search | FR-11, FR-12 | BR-11 | API03 events |
| `/events/[slug]` | Schedule, speakers, format, registration status, related e-book, external registration | FR-11, FR-12 | BR-11, BR-14 | Event public DTO |
| `/learning` | Type, category and access filters; e-books and courses | FR-13, FR-14 | BR-14 | API03 learning |
| `/learning/[slug]` | Public, external and webinar-exclusive access; coupon interface; simulated unlock and download states | FR-13, FR-14, FR-16, FR-17 | BR-14–BR-19, BR-37 | Learning DTO; later API05, API06, API17, API18 |
| `/resources` | Articles, guides, announcements, search, category and tag | FR-18 | BR-02 | API03 resources |
| `/resources/[slug]` | Reading content, author, date, image, related resources, sharing | FR-18, FR-28 | BR-06 | Article public DTO |
| `/search` | Query, type tabs, grouped results, pagination, empty and unavailable states | FR-19 | BR-41 | API02 |
| `/about` | Introduction, mission, vision, platform categories, approved team and social links | FR-22 | BR-30 | Pages, key ABOUT; settings |
| `/contact` | Approved contact information and contact form states | FR-22 | BR-22 | Pages, key CONTACT; settings; later API13 |
| `/privacy` | Approved privacy content | FR-35 | BR-30 | Pages, key PRIVACY |
| `/terms` | Approved terms content | FR-35 | BR-30 | Pages, key TERMS |
| `/newsletter/confirm` | Confirmation, expired and invalid token states | FR-21 | BR-21 | Later API11 |
| `/newsletter/unsubscribe` | Unsubscribe confirmation and result | FR-21 | BR-21 | Later API12 |
| `/sitemap.xml` | Live indexable canonical URLs | FR-28 | BR-02 | Published records |
| `/robots.txt` | Crawling rules | FR-28 | — | Site configuration |
| 404 | Message and links to home and search | FR-28, FR-32 | BR-27 | — |
| Error | Safe message and retry | FR-32 | — | — |
| Old slug | Permanent redirect for explicit alias | FR-28 | BR-05 | `slugRedirects` |
| All public pages | Navigation, footer, responsive layout, accessibility, metadata, advertisement states where planned | FR-01, FR-26, FR-28, FR-32; NFR-01, NFR-06, NFR-07 | BR-23 | Settings and ads |

## 5. Feature coverage summary

| Feature | Public surfaces | Mock frontend coverage planned |
|---|---|---|
| Navigation and footer | All public pages | Links, active states, mobile drawer, keyboard access |
| Hero | Homepage | Active slide presentation, multiple-slide controls, fallback |
| Category discovery | Homepage, opportunity listing, learning listing | All approved categories and filtered destinations |
| Scholarship discovery | Listing and details | Search, filters, sorting, pagination, detail content |
| Opportunity discovery | Listing and details | Ten categories, filters, detail content |
| Events | Listing, details, homepage | Tabs, statuses, cancelled state, registration interface |
| Learning and e-books | Listing, details, homepage, related event | Access types, coupon states, demo download state |
| Articles | Listing, details, homepage | Search, categories, reading layout, sharing interface |
| Global search | `/search`, header and hero search | Five content types, type filter, empty and unavailable states |
| Globe | Homepage | Country list, selection, filters, fallback, links |
| Newsletter | Homepage, confirmation and unsubscribe pages | Validation and demonstration states |
| Contact | Contact page | Validation and demonstration submission |
| Legal pages | Privacy and terms | Layout and pending-content state |
| Advertisements | Homepage, listings and details as planned | Active and inactive states with synthetic creatives |
| SEO outputs | Metadata, sitemap, robots | Interface and output planning; production indexing remains disabled while current metadata uses noindex |

## 6. Special interface states

| State | Where it appears |
|---|---|
| Loading | Listings, search, detail related content, globe enhancement |
| Empty results | Listings and search |
| Invalid filter or invalid query | Listings and search |
| Invalid cursor | Listings and search |
| Search unavailable | Search and listing text search |
| Unknown slug or unpublished item | Detail routes return 404 |
| Closed, upcoming, unknown and rolling deadlines | Scholarship and opportunity cards and details |
| Cancelled, completed, ongoing and registration-closed events | Event listing and details |
| Locked, unlocked, invalid, expired, inactive, exhausted and wrong-book coupon states | Webinar-exclusive e-book details, simulated |
| Missing image | Cards and detail covers |
| Missing optional metadata | Display Unknown where the requirement calls for an explicit unknown value; omit optional sections that have no content |
| Advertisement inactive | Placement omitted and layout reflows |
| Newsletter and contact validation, success and failure | Forms, labelled as demonstrations |
| Expired newsletter token | Confirmation page |
| Legal content pending | Privacy and terms |
| Contact information unavailable | Contact page and footer |
| Globe unavailable or WebGL unavailable | Accessible country list |
| JavaScript unavailable | Navigation links, GET search and filter forms, and content remain usable |

## 7. Routes excluded from the public frontend

- `/admin` and all admin authentication and management routes.
- `/api/auth/[...all]` and `/api/v1/*`, except that `/api/v1/health` already exists.
- `/design-system`, which is a development and test preview and returns 404 in staging and production.

These exclusions do not remove later-phase requirements.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.