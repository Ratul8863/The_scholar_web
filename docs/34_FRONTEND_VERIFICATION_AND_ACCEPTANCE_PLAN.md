# 34 — Frontend verification and acceptance plan

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

This document plans verification for Phase 02C implementation and Phase 02D verification. No Phase 02C or Phase 02D verification has been executed.

Production acceptance tests T01–T52 remain NOT_RUN. Successful mock frontend checks do not change that status.

## 1. Verification levels

| Level | Scope | Meaning |
|---|---|---|
| Phase 02C implementation checks | Checks performed while implementing batches | Confirm each batch meets its planned scope |
| Phase 02D frontend verification | Complete public frontend using mock data | Confirm visual, functional, responsive, accessibility and performance behavior of the mock frontend |
| Production acceptance T01–T52 | Production behavior with backend, database, security and integrations | Remains separate and NOT_RUN until executed under its required conditions |

## 2. Route coverage

Verify every route in document 27:

| Route | Checks |
|---|---|
| `/` | Eleven sections, order, links, hero, globe, newsletter and advertisements |
| `/scholarships` | Search, ten filters, sorting, pagination, URL state and states |
| `/scholarships/[slug]` | Valid synthetic slug, content sections, official action, unknown slug 404, alias redirect |
| `/opportunities` | Ten categories, filters, sorting, pagination and states |
| `/opportunities/[slug]` | Each opportunity category represented, unknown slug 404 |
| `/events` | Upcoming, featured and past tabs, category, search and statuses |
| `/events/[slug]` | Schedule, status, cancelled state, registration interface and related e-book |
| `/learning` | Six learning categories and access filters |
| `/learning/[slug]` | Public, external and exclusive access; coupon demonstration states |
| `/resources` | Categories, tags, search and pagination |
| `/resources/[slug]` | Reading layout, Bangla content, sharing and related resources |
| `/search` | Five content types, type tabs, validation, empty and unavailable states |
| `/about` | Draft content and omitted unapproved information |
| `/contact` | Validation and demonstration submission states |
| `/privacy` | Pending-content state |
| `/terms` | Pending-content state |
| `/newsletter/confirm` | Confirmation and invalid or expired states; noindex |
| `/newsletter/unsubscribe` | Unsubscribe demonstration states; noindex |
| `/sitemap.xml` | Expected public URLs and exclusions |
| `/robots.txt` | Expected exclusions and development indexing restriction |
| Unknown route | HTTP 404 and not-found page |
| Error boundary | Safe error and retry, if an error can be triggered safely in development |
| `/design-system` | Existing environment restrictions remain: available in development and test; HTTP 404 in staging and production |

## 3. Navigation coverage

- Header links: Home, Scholarships, Opportunities, Events, Free Learning, Resources and About.
- Header search and Explore Opportunities.
- Logo links to `/`.
- Footer Explore and Organization links, including Contact, Privacy Policy and Terms & Conditions.
- Eight homepage discovery categories and their filtered destinations.
- Six homepage learning categories and their filtered destinations.
- Homepage section actions.
- Cards to detail pages.
- Breadcrumbs.
- Related content links.
- Globe country links.
- Not-found links to homepage and search.
- Mobile drawer links close the drawer after navigation.

Record any link that reaches a not-found page unexpectedly.

## 4. Interaction scenarios

| ID | Scenario | Expected result |
|---|---|---|
| FV-01 | Submit hero search with a valid query | `/search` shows matching synthetic results |
| FV-02 | Submit query shorter than 2 characters | Validation guidance |
| FV-03 | Submit query longer than 100 characters | Input limit or validation guidance |
| FV-04 | Apply each scholarship filter individually | Results match selected value |
| FV-05 | Combine scholarship filters | Results match all selected filter groups; multiple values of one filter use OR |
| FV-06 | Apply opportunity category from homepage | Opportunity listing shows selected category |
| FV-07 | Apply each opportunity filter | Results match |
| FV-08 | Remove one active filter | Other filters remain |
| FV-09 | Clear filters | Filters removed and first page shown |
| FV-10 | Change sorting | Order and URL change; cursor resets |
| FV-11 | Navigate to next and previous pages | Results continue without duplicates |
| FV-12 | Reload a filtered URL | Same filters and results restored |
| FV-13 | Use browser back and forward | Previous URL states restored |
| FV-14 | Open filtered URL with unsupported value | Invalid-filter guidance |
| FV-15 | Open invalid cursor | Safe guidance and link to first page |
| FV-16 | Filter combination with no matches | Empty state and clear action |
| FV-17 | Open mobile navigation with keyboard | Focus enters drawer, remains trapped, Escape closes and focus returns |
| FV-18 | Open mobile filter drawer | Apply and Clear work; focus behavior is accessible |
| FV-19 | Switch event tabs | Upcoming, featured and past results change |
| FV-20 | View cancelled event | Cancelled status visible; registration unavailable |
| FV-21 | Use event registration demonstration | Demonstration message; no registration |
| FV-22 | Enter demonstration coupon for unlocked state | Unlocked interface with demonstration notice |
| FV-23 | Enter invalid demonstration coupon | Invalid message |
| FV-24 | Review expired, inactive, exhausted and wrong-book coupon states | Corresponding messages |
| FV-25 | Use demonstration download | Demonstration message; no protected file |
| FV-26 | Select globe country | Country name, count, categories and listing link |
| FV-27 | Change globe filter | Country information updates |
| FV-28 | Disable WebGL or globe enhancement | Accessible country list remains usable |
| FV-29 | Submit newsletter with invalid email | Validation error |
| FV-30 | Submit newsletter without consent | Consent validation |
| FV-31 | Submit valid newsletter form | Demonstration success stating no subscription was created |
| FV-32 | Submit contact form with missing fields | Field errors |
| FV-33 | Submit valid contact form | Demonstration success stating message was not sent or stored |
| FV-34 | Open newsletter confirmation and unsubscribe states | Demonstration results; no subscription changes |
| FV-35 | Copy article link | Confirmation or failure message |
| FV-36 | Switch advertisement scenario to inactive | Placement absent without empty space |
| FV-37 | Open old-slug alias | Permanent redirect to current slug |
| FV-38 | Disable JavaScript where practical | Content, navigation links and GET forms remain usable |

## 5. Responsive coverage

Widths:

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1440px
- Larger desktop, proposed 1920px

For every major page at each width:

- No horizontal page overflow.
- No clipped text or controls.
- No overlapping elements.
- Readable typography.
- Touch targets of at least 44px where practical.
- Images cropped appropriately.
- Drawers usable.
- Advertisements fit available width.
- Spacing consistent.

NFR-07 also requires real Android and iOS smoke tests. Record them as NOT_RUN if devices are unavailable.

## 6. Advertisement coverage

- Homepage active banner.
- Homepage optional second placement, if approved.
- Homepage inactive state.
- Listing desktop rail active and inactive.
- Listing inline placement active and inactive.
- Detail-page placement active and inactive.
- Visible “Advertisement” label.
- No overlap with official application, registration, coupon or download actions.
- Reserved dimensions and layout stability.
- Synthetic creative identification.

## 7. Interface state coverage

For applicable pages:

- Loading.
- Empty.
- Error.
- Invalid input.
- Success demonstration.
- Missing image.
- Missing optional metadata displayed as Unknown where required.
- Closed and expired content.
- Cancelled events.
- Locked and unlocked e-book interface.
- Pending legal content.
- Unavailable contact information.

## 8. Accessibility verification

Target: WCAG 2.2 AA.

- Automated accessibility audit on every major page and interactive state.
- Manual keyboard traversal of navigation, drawers, filters, pagination, forms, carousel and globe country list.
- Visible focus indicators.
- Logical heading hierarchy.
- Landmarks and skip link.
- Form labels and error associations.
- Announced status messages.
- Contrast checks, including confirmation that gold is not used as text on light backgrounds.
- Alternative text.
- Reduced-motion behavior.
- Screen-reader review where available. If unavailable, record NOT_RUN.
- Dialog and drawer focus management.

## 9. Performance verification

Budgets remain those in document 09 and NFR-01:

| Metric | Target |
|---|---|
| Baseline initial JavaScript | Proposed ≤180 KiB compressed first-load route JS, excluding globe and consented third-party scripts |
| LCP | Field p75 ≤2.5s; lab measurements recorded |
| INP | Field p75 ≤200ms when field data exists |
| CLS | ≤0.10 |
| TBT | Record lab result |

Measure production builds for:

- Homepage.
- Scholarship listing.
- Scholarship detail.
- Opportunity listing.
- Event listing.
- Learning detail.
- Article detail.
- Search.
- Other public pages where practical.

Record JavaScript transfer, LCP, CLS, TBT, image transfer and console errors. Compare homepage JavaScript with the Phase 02A result of 178.8 KiB.

Globe JavaScript is measured separately because the budget excludes it.

Field metrics require field data. Lab results do not establish field compliance.

## 10. Engineering checks

Run and record:

- Dependency installation with frozen lockfile.
- Formatting check.
- Linting.
- Type checking.
- Architecture boundary check.
- Unit tests.
- Integration tests, with database availability recorded.
- Technical spike tests, with database availability recorded.
- Migration dry-run where applicable to regression of Phase 01.
- Index verification where applicable.
- Dependency audit.
- Production build.
- Browser console errors and warnings.
- HTTP status checks for routes, 404 responses and redirects.

Existing regression coverage includes the design-system preview restrictions.

## 11. Screenshot and evidence plan

Proposed location: `docs/evidence/phase-02c/` for implementation evidence and `docs/evidence/phase-02d/` for verification evidence.

| Evidence | Coverage |
|---|---|
| Homepage full page | 320, 375, 390, 768, 1024, 1440 and 1920px |
| Homepage sections | Hero, categories, opportunities, events, scholarships, advertisement, learning, resources, globe and newsletter, footer |
| Scholarship listing | Desktop with filters and rail; mobile with filter drawer; empty state |
| Scholarship detail | Desktop and mobile; closed state |
| Opportunity listing | Desktop and mobile; category filter |
| Opportunity detail | Representative categories |
| Event listing | Upcoming, featured and past |
| Event detail | Open registration and cancelled |
| Learning listing | Desktop and mobile |
| Learning detail | Public, external, locked and unlocked demonstration |
| Resources listing and article detail | Desktop and mobile; Bangla article |
| Search | Results, empty and unavailable |
| About and Contact | Desktop and mobile; contact validation and demonstration success |
| Privacy and Terms | Pending state |
| Newsletter utility pages | Result states |
| Not found and error | Desktop and mobile |
| Navigation | Desktop and open mobile drawer |
| Advertisements | Active and inactive states |
| Audits | Accessibility, Lighthouse, command output and browser checks |

Screenshots support review. Interaction verification also records actions and outcomes.

## 12. Phase 02C measurable exit criteria

| ID | Criterion |
|---|---|
| C02C-01 | 18 of 18 public page routes implemented |
| C02C-02 | Not-found and error interfaces available, with HTTP 404 for unknown routes |
| C02C-03 | Sitemap, robots and old-slug behavior implemented as planned |
| C02C-04 | Eleven homepage sections implemented in the order approved by the owner |
| C02C-05 | Eight discovery categories link to intended destinations |
| C02C-06 | Ten opportunity categories represented |
| C02C-07 | Mock interactions in document 29 implemented or listed as incomplete |
| C02C-08 | Advertisement active and inactive states implemented |
| C02C-09 | Synthetic content identified |
| C02C-10 | Build, formatting, lint, type checking, boundaries and existing tests pass, or failures are reported |
| C02C-11 | No production backend, authentication, CMS, schema or API contract changes |
| C02C-12 | T01–T52 remain NOT_RUN |

## 13. Phase 02D measurable exit criteria

| ID | Criterion |
|---|---|
| C02D-01 | Every route in section 2 checked and result recorded |
| C02D-02 | Every navigation destination in section 3 checked |
| C02D-03 | Interaction scenarios FV-01–FV-38 executed or marked NOT_RUN with reason |
| C02D-04 | Major pages checked at 320, 375, 390, 768, 1024, 1440 and 1920px |
| C02D-05 | No horizontal overflow on checked pages |
| C02D-06 | Advertisement states checked |
| C02D-07 | Loading, empty, error and success states checked |
| C02D-08 | Automated accessibility audits recorded; manual keyboard checks recorded |
| C02D-09 | Performance measurements recorded against budgets |
| C02D-10 | Browser console errors recorded |
| C02D-11 | Engineering checks recorded |
| C02D-12 | Screenshot evidence stored |
| C02D-13 | Mock verification explicitly separated from T01–T52 |
| C02D-14 | Owner review pending until approval |

## 14. Relationship to production acceptance tests

| Production tests | Mock frontend relevance | Status rule |
|---|---|---|
| T01, T02 | Homepage sections, navigation, hero and categories | Mock presentation can be reviewed; CMS behavior remains unverified |
| T03–T06, T38, T39, T50, T51 | Scholarships, opportunities, filters and search | Mock interactions do not verify publication, verification or BR-41 |
| T07 | Events | Mock statuses do not verify backend status rules |
| T08–T12, T36, T46 | Learning and e-book access | Demonstrations do not verify coupon security or downloads |
| T13, T14 | Articles and search | Mock pages do not verify publishing or index behavior |
| T15 | Globe | Mock globe does not verify production counts |
| T16, T17 | Newsletter and contact | Demonstrations do not verify delivery or storage |
| T21 | Advertisements | Visual states do not verify campaign scheduling |
| T22, T23, T27–T29 | Settings, SEO, states, taxonomy and legal | Production behavior remains unverified |
| T30–T35 | Performance, freshness, availability, security, accessibility, responsiveness and maintainability | Frontend measurements cover only executed frontend checks |
| Remaining admin and infrastructure tests | Outside public frontend | NOT_RUN |

All T01–T52 remain NOT_RUN after mock frontend verification unless individually executed under production acceptance conditions and recorded.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.