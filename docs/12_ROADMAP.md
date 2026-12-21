# 12 — Delivery roadmap and gates

Phase order preserves original brief. Estimates in developer-weeks (one developer, assuming quick design/client feedback), not commitments; review at phase 0 and measure actual. Approximate 14–20 full-time weeks including custom CMS/quality effort; timeline varies with brand assets, scan service and content readiness. No full build before approval.

| Phase | Scope | Exit evidence | Estimate |
|---|---|---|---|
| 00 | Approve ADRs, scope, requirements, interfaces, risk and brand assets | written approvals D01–D20 as due; tracked open decisions; review v2.2 specification | 0.5–1 |
| 01 | Repo Next/TS/Tailwind, driver, env, migration CLI, CI, server boundaries | typecheck/lint/build/test, isolated replica-set DB; D19 audit and endpoint-blocking spike and Atlas Search check | 1 |
| 02 | Public UI system/nav/footer, responsive prototype, card/filter/loading | owner design approval, widths and accessibility | 1–2 |
| 03 | Better Auth staff/MFA/RBAC/admin shell, editorial workflow, settings/media/quarantine/scan, taxonomy incl. organizations and subjects, job runner | direct-action role tests, direct Better Auth endpoint tests T48, alias uniqueness T49, upload integrity T47, job lease tests T52, draft/live/publish tests; D17–D20 resolved before phase exit | 2–3 |
| 04 | Scholarships/opportunities schema/CRUD/search filters/verification/status/list/detail | T03–06/T14 relevant tests, search revalidation T50, verification invalidation T51, indexes/explain | 2–3 |
| 05 | Events, category/status/registration, event links | T07 | 1 |
| 06 | Ebook subtype, private R2, campaign/grant/download/idempotency | T08–12 incl parallel and actual R2 checks, shared-IP workflow T46 | 1.5–2 |
| 07 | Learning/articles/pages/hero/home/search/newsletter/contact | T01–02,13–14,16–17,22 | 1.5–2 |
| 08 | Globe, counts/filters/list fallback | T15 low-end mobile profile | 0.5–1 |
| 09 | Ads/reporting/analytics, operational dashboard | T18,21,24 consent and role scope | 1 |
| 10 | SEO, QA/security/performance, staging/prod runbook, backup/handover | all FR/NFR tests or explicit approved deviations | 1.5–3 |

Phase 03 taxonomy/hero foundations can use mock UI in dev; related live schemas and pages are completed in feature phase. Global search full index after five types present. Newsletter/contact mail can be built in phase 07 with infrastructure prepared earlier. Never create duplicate placeholder production modules. Every phase: plan → user approval → implement → test → audit changed files → report evidence; stop before next phase. No unrelated refactoring. Work in branch; no production data, secrets, merge or deployment without approval.

## Handover
Source code and repo, working production deployment when implemented, CMS and admin guide, schema/migration files, env docs, deployment/runbook, content entry and verification guide, coupon campaign/download guide, secure storage config, analytics details, domain/provider ownership, backups/restoration test, recurring service cost register, known limits and next-version backlog. All source/provider accounts under owner control.
