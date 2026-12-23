# 14 — Implementation and acceptance tracker

**Baseline:** The Scholar Engineering Pack v2.2, approved by the project owner on 21 December 2026, including the BR-41 search pagination amendment. Update after actual verification, never infer execution.
| Phase | Status | Evidence | Owner approval |
|---|---|---|---|
| 00 | COMPLETE | engineering pack v2.2; readiness report in 18; Phase 00 approval report in 19. Exit criteria recorded in 19 | Approved on 21 December 2026. D01 and D02 approved. ADR-01–ADR-15 approved subject to spikes, provider selections and remaining gates. D03 and D04 approved later with Phase 02. D05–D20 pending |
| 01 | COMPLETE | Authorized on 21 December 2026. Foundation implemented in `The Scholar Project`. Evidence in [20](20_PHASE_01_IMPLEMENTATION_REPORT.md). Local Git baseline commit created after approval | Approved on 21 December 2026, subject to the documented limitations |
| 02 | IMPLEMENTED — AWAITING OWNER REVIEW | Authorized on 21 December 2026 with approval of D03 and D04. Planning in [21](21_PHASE_02_PLANNING_REPORT.md). Evidence in [22](22_PHASE_02_IMPLEMENTATION_REPORT.md), design system in [23](23_DESIGN_SYSTEM.md), component inventory in [24](24_COMPONENT_INVENTORY.md). Phase 02A visual refinement and final verification are recorded in [25](25_PHASE_02A_REFINEMENT_REPORT.md), with evidence in `docs/evidence/phase-02a/`. Changes are uncommitted | Pending owner design approval |
| 02B | APPROVED | Planning baseline in documents [26](26_PHASE_02B_FRONTEND_MASTER_PLAN.md)–[34](34_FRONTEND_VERIFICATION_AND_ACCEPTANCE_PLAN.md). Owner decisions and corrections are recorded in document 26, section 25 | Approved on 22 December 2026, subject to the recorded decisions and corrections |
| 02C | IMPLEMENTED — AWAITING FINAL OWNER APPROVAL | Batches 01–08 implemented, then redesigned under the owner's Premium Brand Redesign brief of 23 December 2026. All 18 public page templates, error interfaces, sitemap, robots and old-slug redirects are available with mock data. Report: [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md). Changes are uncommitted | Pending final owner approval |
| 02D | EXECUTED — AWAITING FINAL OWNER APPROVAL | Mock frontend verification on 23 December 2026, recorded in [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md). Evidence: `docs/evidence/phase-02c/verification/complete-frontend/` and `docs/evidence/phase-02d/`. Open: lab LCP above 2.5 s on pages that open with a photograph; screen reader, real-device and non-Chromium checks NOT_RUN | Pending final owner approval |
| 03 | NOT_STARTED | — | pending; requires Phase 02 approval and explicit authorization |
| 04 | NOT_STARTED | — | pending |
| 05 | NOT_STARTED | — | pending |
| 06 | NOT_STARTED | — | pending |
| 07 | NOT_STARTED | — | pending |
| 08 | NOT_STARTED | — | pending |
| 09 | NOT_STARTED | — | pending |
| 10 | NOT_STARTED | — | pending |

## Phase 01 foundation evidence
Environment: Windows, Node.js v24.12.0, pnpm 10.33.0, local Docker image `mongodb/mongodb-atlas-local:8.3` on `127.0.0.1:27018`. A local Git repository in `The Scholar Project` holds the Phase 01 baseline commit. No remote is configured, and nothing was pushed or deployed.

Pending verification carried forward from Phase 01:

| Item | Status |
|---|---|
| D19 Better Auth audit atomicity and endpoint blocking | Pending until its Phase 03 resolution. Phase 01 spike findings are recorded in [20](20_PHASE_01_IMPLEMENTATION_REPORT.md) |
| Hosted Atlas Search verification | Pending; only the local Atlas deployment was checked |
| Remote CI execution | Pending; workflow commands passed locally |
| Distributed cache verification | Pending; coordination across multiple server instances was not tested |

| Check | Command | Result |
|---|---|---|
| Frozen install | `pnpm install --frozen-lockfile` | PASS |
| Lint | `pnpm lint` | PASS |
| Formatting | `pnpm format:check` | PASS |
| Boundaries | `pnpm check:boundaries` | PASS; temporary forbidden client import was rejected |
| Typecheck | `pnpm typecheck` | PASS |
| Unit tests | `pnpm test` | PASS; 12 tests |
| Migration dry-run | `pnpm migrate:dry-run -- --confirm-db the_scholar_ci` | PASS; M000 pending |
| Migration apply | `pnpm migrate -- --confirm-db the_scholar_ci` | PASS; M000 applied |
| Index verification | `pnpm verify:indexes` | PASS |
| Integration tests | `pnpm test:integration` | PASS; 10 tests, including transaction commit and rollback |
| Spikes | `pnpm test:spikes` | PASS; 8 tests |
| Build | `pnpm build` | PASS |
| Dependency audit | `pnpm audit` | PASS; no known vulnerabilities |
| Health endpoint | HTTP request to `/api/v1/health` | 200 when database reachable; 503 when unreachable |
| Remote CI | GitHub Actions | NOT_RUN; pending. Workflow configured, commands executed locally |
| Version-control exclusions | `git check-ignore -v` | `.env.local`, other `.env.*` files, `.env`, `node_modules/`, `.next/`, `out/`, `coverage/`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `.vercel/`, test reports, `spikes/output/` and log files are ignored. `.env.example` is included and contains placeholders |

## Phase 01 spike evidence
| Spike | Result |
|---|---|
| Package compatibility | Pinned versions built successfully. ESLint plugin peer warning remains |
| MongoDB transactions | Commit and rollback passed on local replica set |
| D19 Better Auth | `disabledPaths` returned 404 for blocked HTTP paths; server-side API calls remained usable; database hooks did not expose a shared transaction adapter for audit writes. D19 remains pending until its Phase 03 resolution |
| Atlas Search | Local search index became READY and `$search` returned the matching document. Hosted Atlas verification remains pending |
| Next.js caching | `revalidateTag(tag, "max")` served stale content on the next request; `revalidateTag(tag, { expire: 0 })` returned fresh content. Distributed cache verification remains pending |

## Phase 02 design-system evidence

Phase 02 status: implemented and awaiting owner review. Changes are uncommitted on top of the Phase 01 baseline commit `994162843df8ad594c564e2a55b6ac38110a5532`. Nothing was pushed or deployed.

D03 and D04 were approved by the project owner on 21 December 2026.

| Decision | Recorded result |
|---|---|
| D03 | Original logo preserved. Final brand colors: Primary Navy `#1F2B5B`, Brand Gold `#F2AA1D`, Background `#FFFFFF`, Secondary Background `#F7F8FC`, Primary Text `#111827`, Secondary Text `#5B677A`, Border `#E2E8F0`. Navy and gold match the logo. Secondary text is darker than the proposed `#64748B` for contrast on `#F7F8FC`. Headings use Plus Jakarta Sans, body uses Inter, Bangla uses Noto Sans Bengali. Official contact information, domain and social links were not supplied and are omitted |
| D04 | English public and admin interfaces. English and Bangla content. No language switcher in the MVP. Public labels “Exchange Programs” and “Research Opportunities”. Undergraduate is an academic level; Bachelor's is a degree type. Unknown funding displays “Unknown”. Initial learning categories: E-books, Learning Guides, Online Courses, Study Materials, Career Resources, External Learning Platforms. Initial article categories: Articles, Guides, Announcements, Educational Resources. Categories remain configurable through the future CMS |

| Check | Command / scenario | Result |
|---|---|---|
| Frozen install | `pnpm install --frozen-lockfile` | PASS |
| Formatting | `pnpm format:check` | PASS |
| Lint | `pnpm lint` | PASS |
| Type checking | `pnpm typecheck` | PASS |
| Boundaries | `pnpm check:boundaries` | PASS |
| Unit tests | `pnpm test` | PASS; 23 tests |
| Integration tests | `pnpm test:integration` | PASS; 10 tests |
| Spikes | `pnpm test:spikes` | PASS; 8 tests |
| Migration dry-run | `pnpm migrate:dry-run -- --confirm-db the_scholar_ci` | PASS; no changes written |
| Index verification | `pnpm verify:indexes` | PASS |
| Build | `pnpm build` | PASS |
| Dependency audit | `pnpm audit` | PASS; no known vulnerabilities |
| Responsive layouts | Playwright, `/`, `/design-system`, `/missing-page` at 320, 360, 390, 768, 1024 and 1440px | PASS; no horizontal overflow. Screenshots in `docs/evidence/phase-02/` |
| Keyboard and focus | Skip link, Tab traversal, mobile menu, dialog, filter drawer | PASS |
| Browser console | `/` and `/design-system` | PASS; no errors |
| Lighthouse after final changes | Lighthouse tool | NOT_RUN; `EPERM` temporary directory error |
| axe, screen reader, real devices | — | NOT_RUN |
| T01–T52 | — | NOT_RUN |

The table above records the Phase 02 verification from 21 December 2026. Phase 02A results follow.

## Phase 02A refinement evidence

Phase 02A status: implemented and awaiting owner review, together with Phase 02. Phase 02 is not marked complete. Details are in [25](25_PHASE_02A_REFINEMENT_REPORT.md). Final verification ran on 22 December 2026 against the final implementation. Changes remain uncommitted on top of the Phase 01 baseline commit `994162843df8ad594c564e2a55b6ac38110a5532`.

| Check | Command / scenario | Result |
|---|---|---|
| Frozen install | `pnpm install --frozen-lockfile` | PASS; lockfile up to date |
| Formatting | `pnpm format:check` | PASS |
| Lint | `pnpm lint` | PASS |
| Type checking | `pnpm typecheck` | PASS |
| Boundaries | `pnpm check:boundaries` | PASS |
| Unit tests | `pnpm test` | PASS; 4 files, 36 tests, including preview-route regression tests |
| Integration tests | `pnpm test:integration` | PASS; 1 file, 10 tests |
| Spikes | `pnpm test:spikes` | PASS; 2 files, 8 tests |
| Migration dry-run | `pnpm migrate:dry-run --confirm-db the_scholar_dev` | PASS; M000 applied; no changes written |
| Index verification | `pnpm verify:indexes` | PASS; `schemaMigrations.schemaMigrations_id_unique` present |
| Dependency audit | `pnpm audit` | PASS; no known vulnerabilities |
| Build | `pnpm build` | PASS; Cache Components and Partial Prefetching enabled; Proxy included |
| Health endpoint | `GET /api/v1/health` with development, test, staging and production `ENVIRONMENT` values | PASS; HTTP 200, `{"status":"ok"}` |
| Preview route | Direct HTTP requests to `/design-system` on production builds | PASS. Development and test: HTTP 200 with preview content. Staging and production: HTTP 404 with the not-found page and no preview content |
| Responsive layouts | Chromium, production `/`, development `/design-system`, `/missing-page` and production `/design-system` at 320, 375, 390, 768, 1024 and 1440px | PASS; no horizontal overflow, clipped content or clipped input placeholders. One `h1` and no skipped heading levels |
| Hero layout scan | Production homepage at 201 widths from 320px to 1920px | PASS; no clipping, overlap or overflow |
| Keyboard and focus | Skip link, Tab traversal, mobile menu, dialog and filter drawer | PASS |
| Reduced motion | Design-system preview with reduced motion emulated | PASS |
| axe | axe-core 4.14.0 at six widths | 0 violations on the homepage, development preview, not-found page and production `/design-system` response. Open mobile menu, filter drawer and dialog: 0 violations, with incomplete `aria-hidden-focus` checks. Open dialog: incomplete `color-contrast` check on the description; computed contrast 5.73:1 |
| Lighthouse | Lighthouse 13.6.0 command line, mobile, project-local temporary directory, final build `lRj9a258SrKSrc7tES3DG` | Production homepage: performance 1.00, accessibility 1.00, best practices 1.00, SEO 0.63, LCP 0.8 s, CLS 0, TBT 30 ms, JavaScript 178.8 KiB. Development preview: performance 1.00, accessibility 1.00, best practices 1.00, SEO 0.63, LCP 0.9 s, CLS 0, TBT 30 ms, JavaScript 181.5 KiB. The Lighthouse integration completed for the homepage with LCP 2.8 s and failed for the development preview with `EPERM` in the Windows temporary directory |
| JavaScript budget | Chromium, cache disabled | Production homepage 178.8 KiB, within 180 KiB. Development preview 181.5 KiB, above 180 KiB |
| Screen reader, real devices | — | NOT_RUN |
| Remote CI | — | NOT_RUN; no remote is configured |
| T01–T52 | — | NOT_RUN |

Remaining limitation: two static JavaScript files can be downloaded by URL in production and staging and contain synthetic preview strings: “Open sample dialog” and “Development fixture. Synthetic content, not a real listing.” Production and staging page responses do not contain preview content. Details are in document 25.

## Phase 02C checkpoint evidence — Batch 01 and Batch 02

Phase 02C status: Batch 01 and Batch 02 implemented and awaiting the owner's visual checkpoint review. Batches 03–08 have not started. Details are in [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md). Verification ran on 22 December 2026 against production build `NCuAtKN9NXBD6AM4y3wSZ`.

| Check | Command / scenario | Result |
|---|---|---|
| Frozen install | `pnpm install --frozen-lockfile` | PASS |
| Formatting | `pnpm format:check` | PASS |
| Lint | `pnpm lint` | PASS |
| Type checking | `pnpm typecheck` | PASS |
| Boundaries | `pnpm check:boundaries` | PASS |
| Unit tests | `pnpm test` | PASS; 5 files, 68 tests |
| Integration tests | `pnpm test:integration` | PASS; 10 tests |
| Spikes | `pnpm test:spikes` | PASS; 8 tests |
| Migration dry-run | `pnpm migrate:dry-run --confirm-db the_scholar_dev` | PASS; M000 applied; no changes written |
| Index verification | `pnpm verify:indexes` | PASS |
| Dependency audit | `pnpm audit` | PASS; no known vulnerabilities |
| Build | `pnpm build` | PASS |
| Mock exposure | Production builds with development, test, staging and production environments | Mock content appears only in development and test with `MOCK_CONTENT_ENABLED=true`. Staging and production exclude it even with the flag enabled. `/design-system` returns HTTP 404 in staging and production |
| Responsive homepage | 320, 375, 390, 768, 1024, 1440 and 1920 px | PASS; no horizontal overflow, one `h1`, approved section order |
| axe | axe-core 4.14.0 | 0 violations on checked homepage states. Open mobile navigation: 0 violations, incomplete `aria-hidden-focus` on 19 nodes |
| Lighthouse | Lighthouse 13.6.0, mobile | JavaScript 178.8 KiB on preview and production. CLS 0. Saved reports: preview LCP 3.5 s, production LCP 2.8 s. Repeated runs varied from 1.1 s to 3.3 s |
| Screen reader, real devices, remote CI | — | NOT_RUN |
| T01–T52 | — | NOT_RUN |

Hero refinement for the visual checkpoint, 22 December 2026, production build `7TMXfZK-jnF3UE4aYSYg-`: formatting, lint, type checking, boundaries, unit tests (68), integration tests (10), spike tests (8), migration dry-run, index verification, dependency audit and build passed. axe-core 4.14.1 reported 0 violations on the checked homepage views. Lighthouse JavaScript transfer remained 178.8 KiB and CLS was 0. Preview LCP was 3.6 s and production LCP was 1.1 s. Screenshots are in `docs/evidence/phase-02c/screenshots/refinement/`. The homepage remains at the visual checkpoint, awaiting owner review. Batches 03–08 have not started. T01–T52 remain NOT_RUN.

## Phase 02C completion and Phase 02D evidence

The checkpoint section above is historical. Batches 03–08 were later authorized and implemented. The frontend was then redesigned. The final build is `yCEgdqMVGZyfFwMtFuy2_`, 23 December 2026. Rows marked “preceding” ran on redesign build `ahmohf55LTXW2gr4z3jZr` and were not repeated. A later owner-requested motion, navigation, footer and width update is build i0pIUkRB0GMSDZQ4xfCdY; its checks are in section 10a of [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md). It awaits owner review.

| Check | Build | Result |
|---|---|---|
| Public templates | Final | 18 of 18 available; 123 sitemap URLs return HTTP 200 |
| Engineering checks | Final | Formatting, lint, types, boundaries, 68 unit, 10 integration and 8 spike tests, and build: PASS |
| Changed forms, filters and states | Final | PASS |
| Responsive and axe, 3 widths | Final | 96 combinations; no overflow, broken images or axe violations |
| Responsive and axe, 8 widths | Preceding | 256 combinations; no overflow, broken images or axe violations |
| Interactions | Preceding | FV-01–FV-38 executed on mock data |
| Mock exposure | Preceding | Synthetic records absent from checked production and staging pages |
| Lighthouse, one run per page | Final | JavaScript 172–174 KiB; CLS 0; lab LCP above 2.5 s on 6 of 8 pages |
| Screen reader, real devices, other browsers, remote CI | | NOT_RUN |
| T01–T52 | | NOT_RUN |

## Acceptance evidence log
| ID | Status | Command / browser scenario | Commit / env | Actual result | Blocker / owner |
|---|---|---|---|---|---|
| T01–T52 | NOT_RUN | TBD | TBD | none | phase not implemented |

## Release
- [ ] Approvals and brand/content source verified
- [ ] CI, integration, Playwright, real devices and accessibility
- [ ] Auth direct endpoint/RBAC/MFA tests, including direct Better Auth staff-management endpoints (T48)
- [ ] Parallel coupon/duplicate retry test
- [ ] Shared-IP webinar workflow from session through download (T46)
- [ ] R2 private direct access and scan test, including overwrite and checksum mismatch (T47)
- [ ] Organization and subject alias uniqueness (T49)
- [ ] Publish/unpublish and cache/search freshness, including canonical search revalidation (T50)
- [ ] Verification invalidation after sensitive field changes (T51)
- [ ] Stale job worker and lease ownership (T52)
- [ ] D17 PDF scanner, D18 minute scheduler, D19 Better Auth compatibility and D20 reviewer staffing decided
- [ ] p95/field or lab performance baseline
- [ ] Backup and restore measured
- [ ] Owner accounts, cost register, legal approval and handover
- [ ] Production deployment explicitly approved

## Outstanding specification gaps
| ID | Gap | Deadline | Status |
|---|---|---|---|
| GAP-01 | RBAC matrix does not list organization and subject management required by FR-33 | Before Phase 03 | Open |
| GAP-02 | No admin command is named for a reviewer to set verification status to VERIFIED | Before Phase 04 | Open |
| GAP-03 | BR-42 does not include `subjectIds` among verification-sensitive fields | Before Phase 04 | Open |
| GAP-04 | Newly published content can be absent from Atlas Search until the index updates | Verify in Phase 04 and Phase 07 | Open |

## Pending decisions
D03 and D04 are approved. D05–D20 remain pending and deferred to the gates in [00](00_MASTER_SYSTEM_DESIGN.md).

## Known limitations of design
Brand identity approved under D03. Official contact information, domain and social links have not been supplied. Hosting/tier versions/costs/scan provider not finalized. Throughput, latency, accessibility and recovery targets not measured. Shared coupon cannot guarantee participant-only access; bearer downloads can be forwarded until expiry. Signed URL and cache semantics require implementation tests. Search indexing eventually consistent; canonical record recheck of visibility, filters, status and text is mandatory. Public assets in CDN should never contain sensitive or embargoed material. D01, D02, D03 and D04 are approved. D05–D20 remain pending.
