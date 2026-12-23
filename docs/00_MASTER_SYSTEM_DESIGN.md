# 00 — Master system design and architecture decisions

**Status:** Approved as the engineering baseline on 21 December 2026, including the BR-41 search pagination amendment. **Authority:** Source brief v2.0, user's explicit stack, and this pack's interpretations. Any scope or behavior conflict is a blocking decision: do not silently let an agent reinterpret the brief.

**Architecture approval:** ADR-01 through ADR-15 are approved as the architectural baseline, subject to their documented technical spikes, provider selections, and remaining decision gates.

**Decision approval:** D01, D02, D03 and D04 are approved. D05–D20 remain pending and are deferred to the phase gates recorded below. Pending decisions are not approved.

## Product and boundaries
Public, mobile-first discovery portal for verified scholarships, international opportunities, educational events, learning resources, articles, and event-exclusive e-books. No visitor accounts, payment, orders, ticketing, marketplace, course hosting, student dashboard, personalized recommendations or native app in MVP. Event registration and external applications redirect to verified external destinations; exclusive PDF redemption stays on The Scholar.

Actors: visitor, researcher, editor, advertisement manager, administrator. Privileged staff only. Bangladesh is the default market and globe origin; use UTC persistence and IANA display timezones; use internationalizable UI strings even if English is initial language.

## Architecture decision records
Approval: ADR-01 through ADR-15 approved by the project owner on 21 December 2026 as the architectural baseline, subject to documented technical spikes, provider selections, and remaining decision gates.

| ADR | Approved decision | Why / tradeoff |
|---|---|---|
| ADR-01 | Single Next.js App Router application, Node runtime for server modules; modular monolith | One deployment and same-origin auth; enforce boundaries so modules can later be separated |
| ADR-02 | TypeScript strict; pnpm lockfile; Tailwind CSS v4-compatible release, shadcn/ui, React Hook Form, Zod | Shared validation, consistent design; version compatibility verified at scaffold |
| ADR-03 | MongoDB Atlas replica set with official MongoDB Node driver, Zod schemas and repositories | One pooled MongoClient shared with Better Auth; no second ORM pool. Changes Claude's Mongoose suggestion; if team prefers Mongoose, document connection/session design and reapprove |
| ADR-04 | Better Auth MongoDB adapter, admin and 2FA plugins; app-owned content permissions; staff-management changes only through application commands | No custom password/session crypto; server authorizes every operation; disable public signup and direct HTTP access to Better Auth staff-management endpoints (BR-39) |
| ADR-05 | Custom MongoDB-backed CMS, no Sanity or PostgreSQL | User-selected stack, unified content and admin; additional implementation and editorial responsibility |
| ADR-06 | R2 quarantine/private public-delivery buckets; public CDN domain for approved images/public downloads only; server-only sealed copy before scan and promotion | Private draft assets and PDFs stay outside the public CDN; signed URLs are bearer credentials and a presigned upload URL can be reused until it expires, so scanned and promoted bytes are bound by SHA-256 (BR-38) |
| ADR-07 | RSC first, selective dynamic SSR and cacheable public output, CSR only interactive parts | SEO and low mobile JavaScript; explicit publication invalidation and safe stale limits |
| ADR-08 | Vercel Node hosting, Cloudflare DNS/CDN for assets, optional verified web proxy/WAF; Atlas region near compute | Reduced ops; do not assume a free plan, fixed egress IP or proxy/WAF protection |
| ADR-09 | Atlas Search for global search and for listing text search (`q`), with structured filters inside the same search stage; indexed MongoDB queries for listings without `q` | One text-search behavior; needs a capable Atlas tier locally, in CI and in production. Atlas Search is eventually consistent, so each candidate is revalidated against the canonical live record for visibility, current filters, status and text, and pagination preserves an accepted lookahead result for the next page (BR-41) |
| ADR-10 | Resend via provider interface; SMTP optional after verified configuration, environment-driven | Do not support arbitrary runtime credential editing; one provider per job unless documented failover |
| ADR-11 | Published snapshots separate from editable draft data; optimistic concurrency, review, transactional publish | Editors must not overwrite live or verified content by saving a draft |
| ADR-12 | Shared webinar coupon, expiring redemption grants, transactional counters, opaque scoped cookie | No student login; shared codes cannot prove attendance, signed links can be forwarded until expiry |
| ADR-13 | GA4 optional behind consent; first-party bounded metrics and audit trail | Accurate operational coupon counters separate from approximate page metrics |
| ADR-14 | Three.js/react-globe.gl lazy-loaded enhancement with accessible country list | Premium visualization without blocking the primary pages |
| ADR-15 | One MongoDB-backed job queue (the outbox) and one shared runner for publishing, mail, cache invalidation and cleanup; MongoDB shared rate limiter initially | Survives serverless restarts; no Redis until evidence demands; needs a reliable trigger (D18). Each claim has a lease token and fencing version so a worker whose lease expired cannot overwrite the job (BR-43) |

## Approval register
D01 and D02 were approved by the project owner on 21 December 2026. D03 and D04 were approved by the project owner on 21 December 2026 with the Phase 02 authorization; final tokens and taxonomy decisions are recorded in [22](22_PHASE_02_IMPLEMENTATION_REPORT.md). D05–D20 remain pending and deferred to their gates. P = pending; B = blocker before relevant phase.

| ID | Decision requiring confirmation | Proposed default | Gate | Approval status |
|---|---|---|---|---|
| D01 | CMS and database change from brief | Custom CMS + MongoDB approved by project owner before build | B1 | Approved on 21 December 2026: custom CMS with MongoDB Atlas and a Next.js full-stack modular monolith |
| D02 | ODM | Native driver + Zod; no Mongoose unless deliberately approved | B1 | Approved on 21 December 2026: official MongoDB Node.js native driver with Zod validation and explicit repository boundaries |
| D03 | Brand/logo, typography, official email/domain/social | Obtain authorized brand kit from owner; white/navy temporary design direction only | B2 | Approved on 21 December 2026: original logo in `public/brand/logo.ai`; navy `#1F2B5B` and gold `#F2AA1D` from the logo; Plus Jakarta Sans, Inter and Noto Sans Bengali. Official email, domain and social links not supplied and omitted |
| D04 | Language, public taxonomy and initial content | English UI; Bangla-compatible fonts/content; client supplies verified records | B2 | Approved on 21 December 2026: English public and admin interfaces; English and Bangla content; no language switcher in the MVP; “Exchange Programs” and “Research Opportunities”; Undergraduate is an academic level and Bachelor's is a degree type; unknown funding displays Unknown. Verified initial content remains required before publication |
| D05 | Role policy | Separate explicit review and publish grants; no self-approval for any editorial type; researchers work on created or assigned records; admin emergency exception audited | B3 | Pending; deferred to Phase 03 |
| D06 | Deadline conventions | 14 calendar days closing soon; UTC instants with IANA timezone; explicitly mark rolling/unknown | B4 | Pending; deferred to Phase 04 |
| D07 | E-book and campaign semantics | One learning record per e-book; one event per exclusive ebook; shared code per campaign; redemption once per grant/request, not per identifiable person | B6 | Pending; deferred to Phase 06 |
| D08 | Download grant/revocation | 30-min grant; ≤5-min URL, capped by grant/campaign expiry; disable campaign blocks new URLs; existing signed URLs may persist until expiry | B6 | Pending; deferred to Phase 06 |
| D09 | Ads | Approved right rail and inline mobile placements, no intrusive overlay; no raw scripts | B9 | Pending; deferred to Phase 09 |
| D10 | Privacy/retention/double opt-in and analytics consent | Minimize PII; conservative opt-in; proposed retention in 08; client/legal approval | B10 | Pending; deferred to Phase 07 for newsletter and contact behavior, and Phase 10 for legal approval |
| D11 | Traffic, budget, SLO | Initial workload hypothesis in 09; replace after staging observations | B1/B10 | Pending; deferred to Phase 10 for measured acceptance. Planning assumptions remain hypotheses |
| D12 | Provider region, billing, DNS control, backup | Owner accounts, aligned regions, paid tier if needed for production | B1/B10 | Pending; deferred to Phase 10 for production |
| D13 | Content review freshness | Flag >30 days without verification; not automatically assert invalid; editorial review before republish | B4 | Pending; deferred to Phase 04 |
| D14 | Admin 2FA | Mandatory for all staff after onboarding; TOTP/recovery codes | B3 | Pending; deferred to Phase 03 |
| D15 | Public removal freshness | No more than 60 s for ordinary unpublish; restricted content never publicly cached; emergency purge procedure | B3 | Pending; deferred to Phase 03 |
| D16 | Public legal pages | Approved Privacy/Terms content required; never auto-publish generic legal claims | B10 | Pending; deferred to Phase 10 |
| D17 | PDF malware scanning provider | Not selected. No PDF can be published until one is chosen and tested against the sealed-copy and checksum rules in BR-38 | B3 | Pending; deferred to Phase 03 |
| D18 | Scheduler that triggers the job runner every minute | Not selected. Vercel Pro and Enterprise document per-minute cron scheduling; Vercel Hobby limits cron jobs to once per day. An approved managed scheduler is an alternative. Confirm the plan or scheduler before Phase 03 completion | B3 | Pending; deferred to Phase 03 |
| D19 | Better Auth writes and audit atomicity, and compatibility of endpoint blocking | Spike in Phase 01; fallback is the intent/outcome audit in BR-34. Verify that blocking direct HTTP staff-management endpoints in BR-39 leaves authorized application commands able to perform the same operations | B3 | Pending verification; spike assigned to Phase 01; resolution required before Phase 03 exit |
| D20 | Enough staff for two-person review | Client names at least one author and one other reviewer | B3 | Pending; deferred to Phase 03 |

## Change governance
Every FR, BR and acceptance criterion has an ID. Changes require a decision entry plus affected document IDs, migration/tests/cost impact and owner acceptance. Never implement future scope merely because it seems useful. Choose stable supported package releases after official-doc compatibility checks, pin exact resolutions and security-patched versions; do not rely on the unverified Next.js version number in the earlier draft.

## Definition of ready
Blocking decisions for phase accepted, schema and ownership defined, mock UI/content identified as development-only, tests identified, no unknown dependency on external providers. Phase 00 is not implementation approval.

## v2.2 specification status
The seven audit findings from the v2.1 review are specified by BR-37 to BR-43. D17, D18, D19 and D20 remain pending external decisions and stay blockers for the phases named above. The readiness assessment is in [18](18_READINESS_REPORT_V2_2.md). Phase 00 approval is recorded in [19](19_PHASE_00_APPROVAL_REPORT.md).

## Outstanding specification gaps

These gaps remain open. They are tracked with the phase by which each must be clarified or verified.

| ID | Gap | Deadline |
|---|---|---|
| GAP-01 | The RBAC matrix lists country and category management and does not list organization or subject management required by FR-33 | Before Phase 03 |
| GAP-02 | No admin command is named for a reviewer to set verification status to VERIFIED | Before Phase 04 |
| GAP-03 | BR-42 does not include `subjectIds` among verification-sensitive fields | Before Phase 04 |
| GAP-04 | Newly published content can be absent from Atlas Search until the index updates | Verify in Phase 04 and Phase 07 |
