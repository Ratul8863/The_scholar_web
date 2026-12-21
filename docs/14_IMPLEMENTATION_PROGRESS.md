# 14 — Implementation and acceptance tracker

**Baseline:** The Scholar Engineering Pack v2.2, approved by the project owner on 21 December 2026, including the BR-41 search pagination amendment. Update after actual verification, never infer execution.
| Phase | Status | Evidence | Owner approval |
|---|---|---|---|
| 00 | COMPLETE | engineering pack v2.2; readiness report in 18; Phase 00 approval report in 19. Exit criteria recorded in 19 | Approved on 21 December 2026. D01 and D02 approved. ADR-01–ADR-15 approved subject to spikes, provider selections and remaining gates. D03–D20 pending |
| 01 | COMPLETE | Authorized on 21 December 2026. Foundation implemented in `The Scholar Project`. Evidence in [20](20_PHASE_01_IMPLEMENTATION_REPORT.md). Local Git baseline commit created after approval | Approved on 21 December 2026, subject to the documented limitations |
| 02 | NOT_STARTED — PLANNING ONLY | Planning report in [21](21_PHASE_02_PLANNING_REPORT.md). No Phase 02 implementation | pending; requires explicit approval of D03, D04 and the Phase 02 plan |
| 03 | NOT_STARTED | — | pending |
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
D03–D20 remain pending and deferred to the gates in [00](00_MASTER_SYSTEM_DESIGN.md).

## Known limitations of design
Brand assets not verified; client approval outstanding. Hosting/tier versions/costs/scan provider not finalized. Throughput, latency, accessibility and recovery targets not measured. Shared coupon cannot guarantee participant-only access; bearer downloads can be forwarded until expiry. Signed URL and cache semantics require implementation tests. Search indexing eventually consistent; canonical record recheck of visibility, filters, status and text is mandatory. Public assets in CDN should never contain sensitive or embargoed material. D01 and D02 are approved. D03–D20 remain pending.
