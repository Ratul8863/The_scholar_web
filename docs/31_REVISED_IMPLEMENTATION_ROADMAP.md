# 31 — Revised implementation roadmap

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

**Status:** Proposed sequence. The owner has requested planning for this sequence. Approval to begin Phase 02C has not been given.

[12 — Delivery roadmap and gates](12_ROADMAP.md) remains unchanged as the historical roadmap. This document records the proposed revision separately.

Phase 02 and Phase 02A remain IMPLEMENTED — AWAITING OWNER REVIEW. T01–T52 remain NOT_RUN. D05–D20 remain pending.

## 1. Proposed sequence

| Order | Phase | Scope | Gate |
|---|---|---|---|
| 1 | Phase 02B — Complete Frontend Master Planning | Planning documents for the complete public frontend | Owner approval of the plan |
| 2 | Phase 02C — Complete Public Frontend Implementation | Public pages, mock data and mock interactions, in controlled batches | Batch reviews and implementation report |
| 3 | Phase 02D — Visual, Functional, Responsive, Accessibility and Performance Verification | Verification of the complete mock public frontend | Verification evidence |
| 4 | Phase 02E — Owner Approval and Git Checkpoint | Owner review and Git checkpoint if requested | Explicit owner approval; commit only if explicitly requested |
| 5 | Phase 03 — Authentication, Backend and Admin CMS | Staff authentication, authorization, admin foundation, editorial workflow, settings, media and taxonomy | Original Phase 03 exit evidence and decisions |
| 6 | Phases 04–09 — Feature APIs, Database Operations and Frontend Integration | Replace mock providers with production services and implement feature backends, globe data, advertisements and analytics | Feature acceptance tests |
| 7 | Phase 10 — Final Verification, Production Deployment and Domain Connection | Production verification, deployment and domain connection | Production acceptance and owner approval |

The revision changes implementation order. It preserves approved architecture and functional scope.

## 2. Relationship to the original roadmap

| Original phase in document 12 | Original scope | Treatment under proposed sequence |
|---|---|---|
| 02 | Public UI system, navigation, footer, responsive prototype, cards, filters and loading | Existing Phase 02 and 02A work is preserved and awaits review |
| 03 | Authentication, admin, workflow, settings, media, taxonomy and jobs | Remains backend and admin work after the frontend phases |
| 04 | Scholarships and opportunities, including lists and details | Public frontend implemented with mock data in Phase 02C; backend and integration in Phase 04 |
| 05 | Events | Public frontend in Phase 02C; backend and integration in Phase 05 |
| 06 | E-book and coupon system | Public interface and simulated states in Phase 02C; secure backend in Phase 06 |
| 07 | Learning, articles, pages, hero, homepage, search, newsletter and contact | Public frontend in Phase 02C; backend and integration in Phase 07 |
| 08 | Globe | Public globe interface and fallback in Phase 02C; production data integration in Phase 08 |
| 09 | Advertisements, reporting and analytics | Advertisement presentation and states in Phase 02C; campaign management and analytics in Phase 09 |
| 10 | SEO, QA, security, performance and deployment | Final production verification and deployment remain in Phase 10 |

## 3. Phase 02C batches

### Batch 01 — Shared visual foundation

Scope:

- Design tokens and typography according to approved decisions.
- Layout system and responsive containers.
- Header and navigation.
- Footer.
- Shared components requiring refinement.
- Mock data architecture and provider interfaces.
- Synthetic content notice.
- Base advertisement component support for planned placements.

Dependencies:

- Approval of Phase 02B plan.
- Decision on typography, P02B-03.
- Decision on synthetic notice, P02B-08.

Exit evidence:

- Shared components render consistently.
- Mock providers return typed synthetic data.
- Existing checks pass.
- Header and footer links have planned destinations, implemented as their batches complete.

### Batch 02 — Complete homepage

Scope:

- All eleven homepage sections.
- Hero with photography area, search and suggestions.
- Eight discovery categories.
- Featured opportunities, events, scholarships, learning and resources.
- Globe section structure and accessible country list.
- Newsletter interface.
- Homepage advertisement previews.
- Responsive homepage layouts.

Dependencies:

- Batch 01.
- Homepage order decision, P02B-02.
- Advertisement decision, P02B-04.
- Photography availability, P02B-07.
- Globe dependency decision, P02B-06, for interactive visual enhancement. Country list can proceed without it.

Exit evidence:

- Required sections present in approved order.
- Section links work.
- Homepage screenshots at required widths.

The interactive globe enhancement can be completed in Batch 08 if its dependency decision is unresolved during Batch 02. The accessible country list is included with the homepage section.

### Batch 03 — Scholarships and opportunities

Scope:

- Scholarship listing and details.
- Opportunity listing and details.
- Search, filters, sorting and pagination.
- URL synchronization.
- Category navigation.
- Listing and detail advertisement layouts.
- Loading, empty, invalid and error states.

Dependencies:

- Batch 01 mock data and shared listing components.
- Category destination decision for Conferences, P02B-05.

Exit evidence:

- All scholarship filters and opportunity categories operate with mock data.
- Detail pages show content-specific information.
- Unknown slugs return 404.

### Batch 04 — Events

Scope:

- Event listing with upcoming, featured and past views.
- Event details.
- Status presentation, including cancelled events.
- Mock registration interface.
- Related e-book link.

Dependencies:

- Batch 01.
- Event mock data.
- Learning detail route for related e-book link can be completed in Batch 05; link target is planned here.

Exit evidence:

- Event views, filters and statuses work.
- Registration interface is identified as a demonstration.

### Batch 05 — Free Learning and e-books

Scope:

- Learning listing and filters.
- Learning details for public, external and webinar-exclusive resources.
- E-book presentation.
- Simulated coupon input and unlock states.
- Safe demonstration download state.

Dependencies:

- Batch 01.
- Batch 04 event relationship for related webinar links.

Exit evidence:

- Access types display correctly.
- Coupon demonstration states are available and labelled.
- No protected file or authorization is simulated as real.

### Batch 06 — Resources and global search

Scope:

- Article listing.
- Article details.
- Sharing and copy link.
- Global search across five content types.
- Related content.

Dependencies:

- Batches 03–05 provide detail destinations for all searchable content types.

Exit evidence:

- Article pages and search results link to existing detail pages.
- Search states work with mock data.

### Batch 07 — Organization and utility pages

Scope:

- About.
- Contact and simulated contact form.
- Privacy and Terms layouts with pending-content state.
- Newsletter confirmation and unsubscribe pages.
- Not-found and error pages.
- Sitemap and robots output planning and implementation appropriate to development.
- Old-slug redirect behavior.

Dependencies:

- Batch 01.
- Legal content decision D16 remains pending; layouts use pending state.
- Contact information remains omitted until approved.

Exit evidence:

- Utility routes respond as planned.
- Forms show demonstration states.
- Legal pages do not present unapproved policy text.

### Batch 08 — Cross-page integration

Scope:

- Navigation consistency.
- Mock data consistency across homepage, listings, details, search and globe.
- Responsive consistency.
- Advertisement active and inactive states.
- Interactive globe enhancement, subject to dependency approval.
- Form states.
- Loading, empty and error states.
- Removal of links to unimplemented public destinations.

Dependencies:

- Batches 01–07.
- Globe dependency decision.

Exit evidence:

- Cross-page links and data agree.
- All public routes are implemented.
- Phase 02C implementation report lists completed and incomplete items.

## 4. Dependency validation

The proposed batch order follows dependencies:

- Shared foundation precedes pages that use it.
- Search follows implementation of the content types it returns.
- Related e-book links connect events and learning.
- Cross-page integration follows individual pages.
- Globe data depends on scholarship, opportunity and event datasets, so final globe integration belongs after those datasets exist.

No dependency requires changing the proposed batch sequence. Globe enhancement timing depends on P02B-06.

## 5. Phase gates

| Gate | Condition |
|---|---|
| Start Phase 02C | Explicit owner approval of Phase 02B and authorization of Phase 02C |
| Advance between Phase 02C batches | Follow owner instructions on batch review. If the owner requires approval per batch, wait before the next batch |
| Start Phase 02D | Phase 02C implementation reported and owner authorization to verify |
| Phase 02E | Owner approval of frontend and explicit request for any Git checkpoint |
| Start Phase 03 | Explicit owner authorization after frontend approval |
| Commit, push or deploy | Only when explicitly requested |

## 6. Phase 02C exit criteria

- All 18 public page routes in document 27 are implemented with mock data.
- Not-found and error states are available.
- Sitemap, robots and old-slug behavior are implemented as planned for the frontend phase.
- All eleven homepage sections are present according to the approved order decision.
- Public navigation links resolve to implemented destinations.
- Mock interactions listed in document 29 work.
- Advertisement active and inactive states are available.
- Synthetic content is identified.
- Application builds, and formatting, linting, type checking, boundary checks and existing tests pass.
- Incomplete items are listed.
- T01–T52 remain NOT_RUN.
- No backend, authentication, Admin CMS, schema or API contract changes are made.

## 7. Phase 02D exit criteria

- Verification in document 34 is executed and recorded.
- Every public route and detail template is checked.
- Required viewport widths are checked.
- Accessibility, performance, console and build results are recorded honestly.
- Failures and unexecuted checks remain identified.
- Mock verification is distinguished from production acceptance.
- T01–T52 are not marked passed because mock frontend behavior works.

## 8. Phase 02E exit criteria

- Owner reviews Phase 02C and Phase 02D.
- Owner approves or requests changes.
- Git checkpoint occurs only if the owner explicitly requests a commit.
- No push or deployment occurs without explicit request.

## 9. Later-phase preservation

Later phases continue to own:

- Authentication and authorization.
- Admin CMS.
- Database operations.
- Production APIs.
- Secure coupon redemption and downloads.
- Email delivery.
- Production search and BR-41 verification.
- Advertisement campaign management and tracking.
- Analytics.
- Production deployment and domain connection.

Frontend integration in those phases replaces mock providers with production services.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.