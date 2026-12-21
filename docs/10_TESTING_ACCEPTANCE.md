# 10 — Verification, acceptance and traceability

Use Vitest for pure rules, integration tests against isolated real replica-set MongoDB and R2 test buckets (mock failure injection, actual staging smoke), Playwright for browser and direct endpoint cases, axe plus manual accessibility, Lighthouse and load tool (k6/Artillery or equivalent). Tests never target production data or real subscriber mailing. Fixture data marked synthetic and removed before release. Clock injected to test exact boundaries. Record command, commit, env, results and limitations.

## Acceptance matrix
| Test ID | Requirement | Scenario and pass criteria |
|---|---|---|
| T01 | FR-01, FR-02 | Desktop/mobile navigation, all 11 homepage sections ordered, brand/settings changes visible without deployment |
| T02 | FR-03, FR-04 | Future/expired/disabled hero excluded, reorder deterministic, fallback, category route filters correctly |
| T03 | FR-05, FR-07, FR-34 | Scholarship missing source/official URL/verified date cannot publish; all fields render verified unknowns accurately |
| T04 | FR-06, FR-09 | Combined filters, q, paging and back/forward URL state stable; invalid cursor fails safely, no duplicates |
| T05 | FR-08, FR-09 | Ten opportunity categories, required type schema and public detail, source link |
| T06 | FR-10 | Opening/closing boundary, date-only Asia/Dhaka, DST timezone, rolling/unknown, override expiry and invalid dates |
| T07 | FR-11, FR-12 | Event date/order, category search, upcoming/past/cancelled/ongoing, external registration status |
| T08 | FR-13, FR-14 | Public resource, external course, event-exclusive ebook access mode and private file; no payment or login |
| T09 | FR-15, FR-16 | Valid code unlocks correct ebook; invalid, expired, disabled, wrong book/event, exhausted and unpublished reject |
| T10 | FR-16, FR-17 | 100 concurrent distinct nonce/key attempts max 10 → exactly 10 successes, usedCount and grant rows both 10 |
| T11 | FR-16, FR-17 | Concurrent identical idempotency retry → one committed grant, valid reissue; retry after response loss |
| T12 | FR-17, FR-31 | Unauthorized GET/private direct R2 denied, expired grant, file replaced, campaign disabled, revoked; signed TTL ≤5 min |
| T13 | FR-18, FR-24 | Article create/preview/schedule/publish, author/SEO and share; draft absent from public/search/sitemap |
| T14 | FR-19 | Search all five types by title/org/country/category, no draft leak after index lag, unavailable state |
| T15 | FR-20 | Globe active counts match same public eligibility query, Bangladesh origin and category filtering, WebGL-disabled fallback and reduced motion |
| T16 | FR-21 | Double opt-in, duplicate submissions safe, reused/expired token, unsubscribe and resubscribe |
| T17 | FR-22 | Contact validation, Turnstile rejection, idempotency, persists once, queued email retry, editable about |
| T18 | FR-23 | Counts match seeded DB; ad staff sees ad-only data; review and stale queue updated |
| T19 | FR-24 | Edit published record leaves old snapshot live; approve exact version, concurrent edit conflict, schedule survives draft changes, due release, archive/restore doesn't republish |
| T20 | FR-25, FR-30 | Direct admin action and entity ID across each role, MFA required, role revoked, signup disabled, last admin protection, logout |
| T21 | FR-26 | Scheduled ads and priority, desktop rail no overlap, mobile inline and hide empty, clear sponsored label |
| T22 | FR-27 | Editable logo, email, social, footer, SEO, newsletter/ads and homepage visibility without redeploy |
| T23 | FR-28 | Canonical, sitemap, robots, OG, structured data, 404, slug redirect, noindex/admin/preview |
| T24 | FR-29 | Client tracking allowlist and consent, dedupe, authoritative coupon metric only on success, bounded report |
| T25 | FR-30 | Each committed admin write audited, secret redaction, optimistic conflict; integrity rollback on injected audit error |
| T26 | FR-31 | Upload unauthorized/oversize/MIME spoof/malware scan pending, wrong owner, attach/reference deletion, approved assets work |
| T27 | FR-32 | Accessible skeleton, empty, error/retry, 404, 403, validation and conflict; admin on small screen |
| T28 | FR-33 | Duplicate ISO/category, wrong category kind, deactivate referenced records blocks or explicit withdrawal |
| T29 | FR-35 | Legal drafts approved, owner account register, docs + backup restore |
| T30 | NFR-01, NFR-02, NFR-11 | Performance measurements from 09 with actual dataset/region/load, cold/warm and error rate recorded |
| T31 | NFR-03 | Publish/unpublish/slug/related/home/cache/search/sitemap changes within target; retry failed invalidation; no stale draft |
| T32 | NFR-04, NFR-08 | Synthetic uptime alarms, restore Atlas and R2 into isolated env, record actual RPO/RTO |
| T33 | NFR-05, NFR-10 | Security matrix negative tests, foreign Origin, injected operators, XSS, secrets leak scan, multi-key rate limiter including IP rotation, consent |
| T34 | NFR-06, NFR-07 | 320,360,390,768,1024,1440 widths, Android/iOS real smoke, keyboard/screen reader/manual contrast |
| T35 | NFR-09, NFR-12 | TS strict, lint, lint module boundaries, transaction rollback and unique indexes, no architecture violation |

## Brief-to-SRS traceability
| Original brief sections | Mapped requirements / documents |
|---|---|
| §1–3 product principles/stack | FR-02,25,34, NFRs, ADRs 00/03 |
| §4–5 navigation/home | FR-01–04,06,12,13,20,21,27; 06 |
| §6 scholarships | FR-05–07,10,34; 02/04 |
| §7 opportunities | FR-08–10,34 |
| §8 ebook coupon | FR-14–17,31; 04/05/08 |
| §9 events | FR-11–12,14 |
| §10 globe | FR-20; 06/09 |
| §11–12 learning/articles | FR-13,14,18 |
| §13 search | FR-06,09,19 |
| §14–15 admin and roles | FR-23–25,30,33,34; 07 |
| §16–17 ads/settings | FR-26,27 |
| §18–19 UX | FR-32, NFR-01,06,07; 06 |
| §20 SEO | FR-28 |
| §21 security | FR-15–17,25,31, NFR-05,10 |
| §22 performance | NFR-01–04,09,11; 09 |
| §23 analytics | FR-29 |
| §24 about/contact | FR-22,35 |
| §25–27 phases/QA/handover | 10–14; FR-35 |
| §28–30 boundaries/future | 00/01/12 |

## Release gate
Zero failed critical happy paths or authorization/race/privacy tests. No unresolved critical/high exploitable vulnerability; medium issues documented with owner acceptance/mitigation. All requirement IDs mapped to implementation and test evidence. Performance target missed -> explicit mitigation and owner acceptance, never fake PASS. Staging production-like test, backup restore, rollback drill, approved assets/content, official legal copy, acceptance sign-off. CI: pnpm frozen install, lint, typecheck, unit, integration, build, Playwright against build, security scan; protected branch required. Release checklist tracked in 14.

## Added in v2.1
| Test ID | Requirement | Scenario and pass criteria |
|---|---|---|
| T36 | FR-16 | After redeem and reload, API18 shows unlocked; other e-book, no cookie, expired or revoked shows locked; response no-store; grant cookie not sent to page routes |
| T37 | FR-31 | Infected test file (EICAR), scanner timeout and changed checksum all block publication |
| T38 | FR-06, FR-33 | Alias and case duplicates rejected; university and subject filters correct after a rename rebuild |
| T39 | FR-06, FR-19 | q combined with every filter; pagination stable; unpublished item hidden despite index lag; search outage leaves filters working |
| T40 | NFR-03 | Two runners at once publish and mail once per job (at-least-once provider caveat noted); expired lease recovered; stale version blocked |
| T41 | FR-25, FR-30 | Fail the audit intent, the auth write and the outcome write in turn: no unaudited change; UNKNOWN flagged |
| T42 | NFR-05, NFR-11 | 300 browsers on one IP redeem valid codes without hard block; guessing from that IP is challenged then blocked |
| T43 | FR-25, BR-32 | Researcher cannot read or edit unassigned records or set VERIFIED; reassignment removes access at once |
| T44 | FR-24, BR-33 | Self-approval refused for every type, also with concurrent edit; publish without grant refused |
| T45 | FR-25 | Ban revokes sessions; unban requires new sign-in; grant change applies on next action |

## Added in v2.2
| Test ID | Requirement | Scenario and pass criteria |
|---|---|---|
| T46 | FR-16, FR-17, NFR-05, NFR-11, BR-37 | 300 distinct browsers behind one IP each complete guest session, valid redemption, unlock-status check including reload, and download within one minute. No legitimate browser receives a hard 429. Record Turnstile challenges and 429 responses separately for API17, API05, API18 and API06. Invalid downloads and failed coupon guesses from the same IP remain challenged or blocked by their stricter limits |
| T47 | FR-31, NFR-12, BR-35, BR-38 | Upload a clean PDF and finalize it. Reuse the unexpired create-only upload URL against the existing quarantine object; the overwrite is rejected. Separately, replace the quarantine object through a test-only storage operation during scanning and before promotion, to simulate a change outside the upload URL. The sealed and approved objects retain the scanned bytes. READY requires equal approved, sealed and scanned SHA-256 values. A forced checksum mismatch rejects the asset. A second upload through a create-only URL cannot replace an existing quarantine object. Repeated finalize does not create a second sealed version. EICAR, scanner timeout and unavailable scanner block publication |
| T48 | FR-25, FR-30, BR-20, BR-34, BR-39 | Send direct HTTP requests to every Better Auth admin-plugin endpoint listed in 08, including ban, unban, set-role, session revocation, impersonation, user creation, password assignment and removal, plus public signup and account deletion. Each is rejected without changing data. Application commands still perform authorized staff changes with audit. Non-administrators and administrators without completed MFA cannot change staff. Two concurrent attempts to ban or demote the remaining administrators leave at least one active administrator. Role changes and bans revoke sessions; unban requires new sign-in. Audit failure follows BR-34 |
| T49 | FR-33, NFR-12, BR-31, BR-40 | For organizations and subjects, reject a duplicate normalized name, a duplicate alias, an alias equal to another record's name, and a name equal to another record's alias or slug, within the defined scope. Case, surrounding whitespace, repeated internal whitespace and compatibility Unicode variants normalize to the same term. Concurrent creation of the same term succeeds once. Rename replaces reservations atomically and a failed rename keeps previous reservations. Inactive records retain reservations. Similar names that are not recorded aliases are shown for staff review |
| T50 | FR-06, FR-19, BR-41 | With a stale search index, canonical revalidation excludes unpublished, withdrawn, archived and deleted items; items whose current deadline status, funding type, organization, subject or other filter no longer matches; cancelled events when excluded by the requested filter; and items whose current text no longer matches the query. Returned fields match canonical live data. When candidates are discarded, refill produces later valid results. Traversing pages does not repeat IDs or skip unexamined candidates while data and ordering remain unchanged. When one extra accepted result is examined to set hasMore, that result is omitted from the current page and appears as the first item of the next page. This holds when rejected candidates occur immediately before the lookahead result, and when the refill budget ends before lookahead is decided. Across all pages, every accepted result in unchanged data appears exactly once. Cursor from different filters is rejected. Stale-index result counts are not presented as exact |
| T51 | FR-24, FR-34, BR-07, BR-32, BR-42 | Change each verification-sensitive field on a verified scholarship and opportunity draft. Draft verification becomes NEEDS_REVIEW and publication of that version is blocked until a reviewer verifies it again. The live snapshot stays unchanged before republication. Changes to non-sensitive fields do not reset verification. Researcher cannot restore VERIFIED. Frozen scheduled snapshot is unaffected by later draft edits, and its release rechecks verification |
| T52 | NFR-03, NFR-12, BR-36, BR-43 | Worker A claims a job. Its lease expires and worker B reclaims it with a new token and fencing version. Worker A then attempts completion, failure, retry, dead-lettering and lease renewal; none changes the job. Worker B can complete it. A stale scheduled-publication worker cannot commit publication after losing its lease. Concurrent claims produce one current owner. Retries preserve idempotency, and duplicate external delivery follows the documented at-least-once behavior |
