# 01 — Software requirements specification
Version 2.2 | Normative words: MUST = release requirement; SHOULD = target subject to approved tradeoff.

## Stakeholders and business goals
Visitors discover and act on genuine opportunities; research staff collect and verify links; editors ensure accuracy; administrators maintain brand, content and access; ad staff handle approved campaigns. Success is discovery usability, publishing speed, accurate sources, secure coupon handling and operational ownership. No fabricated metrics or content.

## Functional requirements
The acceptance column defines minimum observable behavior; detailed rules in 02, contracts in 05, route inventory in 06, tests in 10.

| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Navigation and responsive footer | Seven primary links, search, brand and footer social/legal links work; mobile keyboard/touch navigation; editable brand |
| FR-02 | CMS homepage | All eleven brief sections in order; configurable visibility of optional modules; section data comes from published records |
| FR-03 | Hero management | Desktop/mobile assets, title, subtitle, CTA, category, priority, timing, toggle, reorder and preview; valid banners only; fallback when none |
| FR-04 | Category discovery | Admin can manage categories, descriptions, icon/images, ordering and filter destinations; no deployment needed |
| FR-05 | Scholarship authoring | Validated fields from original §6.3 incl. eligibility, country, organization, subjects, funding details, application dates, official/source links and verification |
| FR-06 | Scholarship exploration | Text search plus all ten brief filters; university and subject filter by reference ID; shareable URL, stable pagination and accurate empty state. Search results reflect the canonical live record's current filters and publication status (BR-41) |
| FR-07 | Scholarship detail | Funding/eligibility/documents/process/dates/verification/source shown when known; official apply CTA only; related content |
| FR-08 | Opportunity management | Ten initial category types from brief; separate field schema and lists; same verification requirements as scholarships |
| FR-09 | Opportunity exploration | Search, category/country/level/deadline/funding/status filters combine; detail includes fields required by §7 |
| FR-10 | Deadlines | Auto status by opening/deadline/timezone; reviewed manual override with reason; no invented dates |
| FR-11 | Events CRUD | Events categories, images, dates/times, timezone, format, venue, speakers, registration URL/deadline, participation instructions and publish fields |
| FR-12 | Event browsing | Upcoming/featured/past lists and category/search filters; derived registration/ongoing/completed status, manual cancellation; official external registration |
| FR-13 | Learning resources | Public files, external learning links and exclusive e-books; resource type, cover, authors, access, publication; course cost/certificate unknown if unverified |
| FR-14 | E-book management | Upload PDF to private storage, cover, metadata, event relationship, feature/publish controls; no commerce |
| FR-15 | Coupon campaign admin | Custom or generated code, event/e-book assignment, expiry, maximum total uses, activation, usage stats; code secret not shown after creation |
| FR-16 | Guest coupon unlock | Valid code grants correct e-book access; unlocked state read from a no-store status API; invalid/expired/inactive/exhausted/wrong-book errors safe; no login. The session, redemption, unlock-status and download steps apply the shared-network limits in BR-37 |
| FR-17 | Secure download | Authorized active grant yields short-lived signed link; no permanent public URL; redemptions and download requests distinguished. Valid grants from a shared campus IP follow BR-37 |
| FR-18 | Articles | Author/category/tags, publication/SEO, featured image, rich body, preview and schedule; detail includes author/date/related/share |
| FR-19 | Global search | Query title/org/country/category across scholarships, opportunities, events, learning and articles; mobile search, result count/pagination behavior. Candidates are revalidated against canonical records under BR-41 |
| FR-20 | Globe | Initially Bangladesh; markers/arcs from active/public country records; country summary, filter, links, accessible fallback and lazy loading |
| FR-21 | Newsletter | Optional validated email, duplicate-safe submission, consent and double opt-in, unsubscribe, admin list; no access gating |
| FR-22 | About and contact | Editable mission/vision/team (when approved), social/contact info; contact form validates, throttles and persists then queues email |
| FR-23 | Admin dashboard | Real record counts, active opportunities, events, articles, e-books, active campaigns, redemptions, confirmed subscribers, pending review and aging verification |
| FR-24 | Editorial lifecycle | Draft, review, approval/schedule, publish, unpublish, archive, soft-delete/restore, preview; draft never leaks into public snapshot |
| FR-25 | Admin roles/auth | No public signup; secure staff provisioning, login/logout/reset, MFA, session revocation, ban and unban, explicit review/publish grants; server permissions and least privilege. Direct Better Auth staff-management endpoints cannot bypass these rules or their audit (BR-39) |
| FR-26 | Ads | Creative, URL, dates, advertiser, priority, placements and active toggle; labeled desktop rail and non-intrusive configured mobile slots; hide when empty |
| FR-27 | Settings | Admin changes name/logo/icon/tagline/contact/social/footer/default SEO/share image, newsletter/ads settings, section visibility; no code release |
| FR-28 | SEO | Stable paths, unique titles/descriptions, canonical, OG, sitemap, robots, appropriate structured data, breadcrumbs, alt; private pages noindex |
| FR-29 | Analytics | Page/detail views, apply/register clicks, e-book views, successful redemption, download requests, subscription and search; bounded reports, privacy-respecting |
| FR-30 | Audit and recovery | Mutations attributable to actor regardless of UI/API; secure audit detail, optimistic conflict feedback, referenced entities protected. This includes staff changes requested through any auth endpoint (BR-39) |
| FR-31 | Admin media | Authorized upload intent, direct R2 upload, server verification and safe promotion; lifecycle, alt text, reference protection. The promoted object must match the checksum of the exact sealed bytes that were scanned (BR-38) |
| FR-32 | Reliability UI | Scoped skeleton/loading/empty/error/not-found states, retries, no stale privileged UI; responsive admin navigation and forms |
| FR-33 | Reference data | Manage countries, categories, organizations (universities) and subjects; unique normalized names and aliases; preserve historical references. Names, aliases and slugs share one database-enforced reservation set (BR-40) |
| FR-34 | Editorial source verification | Source and official links, checked date/status, notes, reviewer; stale review queue; no automatic false funding assertions. Changing a verification-sensitive field resets draft verification to NEEDS_REVIEW (BR-42) |
| FR-35 | Legal and ownership | Approved Privacy and Terms pages, handover docs and organization-controlled accounts; backup and restore guide |

## Non-functional requirements (proposed targets)
| ID | Category | Release measurement |
|---|---|---|
| NFR-01 | Web performance | Field p75 mobile LCP ≤2.5s, INP ≤200ms, CLS ≤0.10 when enough data; lab prerequisites in 09 |
| NFR-02 | Backend latency | In-region warm p95 detail ≤200ms; listing ≤350ms; search ≤500ms; mutation/coupon ≤750ms excluding external scan/email. Measure cold separately |
| NFR-03 | Editorial freshness | Normal publish/unpublish/update public views ≤60s; scheduled content visible ≤5 min (job SLO); no draft/private cache. Job completion is conditional on current lease ownership (BR-43) |
| NFR-04 | Availability | 99.9% monthly proposed goal, measured with synthetic public uptime; no guarantee from spec |
| NFR-05 | Security | All privileged actions authorized server-side, including direct Better Auth endpoints; no critical/high exploitable findings unresolved; MFA, private R2, safe upload with scan-to-promotion integrity, independent abuse controls across the webinar workflow |
| NFR-06 | Accessibility | Target WCAG 2.2 AA, focus and keyboard support, contrast, labels, reduced motion, fallback for globe; manual + automated |
| NFR-07 | Responsive | 360–1440+ CSS px; 320px overflow sanity; real Android/iOS smoke tests |
| NFR-08 | Recovery | RPO ≤24h / RTO ≤4h proposed; demonstrate restore before production with selected tier |
| NFR-09 | Maintainability | Strict TS, modular boundaries, runtime validation, test and lint CI; no direct DB access from components |
| NFR-10 | Privacy | No user account required, collect only necessary data, retention & consent controls, secrets never logged |
| NFR-11 | Scale hypothesis | 25k public items, 50 simultaneous visitors, 10 staff, 100 concurrent redemption attempts; staging load-test |
| NFR-12 | Integrity | No duplicate slug, no over-redemption, no lost concurrent edit, no orphaned published references, atomic critical changes, no duplicate organization or subject name/alias reservation, no promoted file whose checksum differs from the scanned checksum, no stale job worker overwriting a reclaimed job |

## Use-case example: browse and apply
Visitor chooses country and degree filter → server validates URL params → returns only eligible public projections → detail shows original source and last verified date → visitor uses official application link. No personal application data collected. Invalid filters return helpful correction; no match returns a reset action.

## Use-case example: verify and publish
Researcher saves draft with source and verification → submits expected version → editor reviews changed fields and approval checks → valid publication transaction creates immutable public snapshot and audit/outbox → invalidation worker refreshes page/list/home/search. Invalid source, stale version or forbidden role blocks publication. A new draft after publication does not replace live content.

## Use-case example: webinar benefit
Staff uploads clean private PDF and publishes event and e-book → creates limited code → external webinar operator distributes code → visitor obtains a guest session → visitor submits code → atomic redemption records grant → unlock status confirms access → visitor requests signed download → PDF downloads. Visitors sharing one campus IP can complete this sequence within the shared-network limits in BR-37. No participant identity or payment verification is implied.
