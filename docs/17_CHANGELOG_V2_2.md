# 17 — Changes from v2.1 to v2.2
21 December 2026. Documentation only; nothing implemented or tested. `sources/` is unchanged. The v2.1 changelog remains in [16](16_CHANGELOG_V2_1.md).

This revision keeps the approved scope, modular monolith, technology stack, functional requirement IDs and phase sequence. It addresses the seven findings from the v2.1 audit.

| Finding | Resolution | Rule | Documents |
|---|---|---|---|
| 1. Shared-network rate limiting across the webinar workflow | Adaptive per-IP limits cover guest session, redemption, unlock status and download. Valid-grant downloads and invalid download requests use separate limits. Full-workflow shared-IP load test added | BR-37 | 01, 02, 08, 09, 10, 12, 13, 14 |
| 2. PDF scan-to-promotion integrity and overwrite races | Create-only quarantine upload, server-only sealed copy, scan of sealed bytes, create-only promotion, and matching SHA-256 before READY | BR-38 | 00, 01, 02, 03, 04, 05, 06, 08, 10, 11, 13, 14 |
| 3. Direct Better Auth endpoint authorization and audit bypass | Auth route allowlist rejects direct staff-management endpoints. Application commands enforce permissions, MFA, last-administrator protection, session revocation and audit | BR-39 | 00, 01, 02, 03, 04, 05, 06, 07, 08, 10, 11, 12, 13, 14 |
| 4. Organization and subject alias uniqueness | Normalized names, aliases and slugs are reserved in `taxonomyNames`, with a unique index across those terms | BR-40 | 01, 02, 03, 04, 05, 06, 10, 12, 13, 14 |
| 5. Atlas Search consistency and pagination | Canonical revalidation covers visibility, current filters, status, cancellation, archive state and text. Display uses canonical fields. Pagination behavior is superseded by the Phase 00 documentation amendment below | BR-41 | 00, 01, 02, 03, 05, 06, 09, 10, 12, 13, 14 |
| 6. Verification invalidation after sensitive changes | Listed sensitive field changes set verified draft status to NEEDS_REVIEW. Live snapshot stays unchanged until republishing | BR-42 | 01, 02, 04, 05, 06, 07, 10, 12, 13, 14 |
| 7. Background job lease ownership and concurrency | Lease token and fencing version required for completion, failure, retry and renewal. Stale workers cannot overwrite reclaimed jobs | BR-43 | 00, 01, 02, 03, 04, 05, 10, 11, 12, 13, 14 |

## Identifier changes
- Functional requirements remain FR-01 to FR-35. Acceptance criteria for affected requirements reference the new rules.
- Non-functional requirements remain NFR-01 to NFR-12.
- Business rules increase from BR-01–BR-36 to BR-01–BR-43.
- Acceptance tests increase from T01–T45 to T01–T52.
- Migration M007 adds the reservation collection and the new asset, job and administrator-guard fields.
- Added this changelog and [18 Readiness report](18_READINESS_REPORT_V2_2.md).

## Phase 00 documentation amendment
Search pagination lookahead: document 09 collected the requested accepted results plus one to determine `hasMore`, while the next cursor was placed after the last examined candidate. That placement could skip the unreturned accepted lookahead result. BR-41 and documents 00, 03, 05, 06 and 09 now place the next cursor immediately before an unreturned accepted lookahead result. T50 checks that the lookahead result begins the next page. Requirement and test identifiers are unchanged.

## Open blockers
D17 PDF malware scanner, D18 per-minute job scheduler, D19 Better Auth audit and endpoint-blocking compatibility, and D20 two-person editorial review remain pending. D01–D16 remain proposals awaiting approval as listed in [00](00_MASTER_SYSTEM_DESIGN.md).

Vercel documentation lists per-minute cron scheduling for Pro and Enterprise and once-per-day scheduling for Hobby. This is a candidate for D18 and is not an approved selection.
