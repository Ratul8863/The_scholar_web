# 20 — Phase 01 implementation report

21 December 2026. Scope: Phase 01 — Project Foundation only.

**Status:** COMPLETE. The project owner approved the locally verified Phase 01 implementation on 21 December 2026, subject to its documented limitations.

**Phase 02:** Not started. Planning is recorded in [21](21_PHASE_02_PLANNING_REPORT.md). Phase 02 implementation requires explicit owner approval of D03, D04 and the Phase 02 plan.

**Repository:** `F:\Ratul\the scholar\The Scholar Project`. A local Git repository was initialized after Phase 01 approval for the Phase 01 baseline commit. No remote is configured. Nothing was pushed or deployed.

**Acceptance tests:** T01–T52 remain NOT_RUN. The checks recorded below are foundation checks and technical spikes. They do not complete the product acceptance tests.

## 1. Implemented foundation

| Item | Implementation |
|---|---|
| Next.js App Router with Node.js runtime | Next.js 16.5.3 App Router project. Production build lists `/`, `/_not-found`, and `/api/v1/health`. Route Handlers use the default Node.js runtime. With Cache Components enabled, Next.js rejects the route segment setting `runtime = "nodejs"`, so that setting is omitted |
| Strict TypeScript | `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, and `exactOptionalPropertyTypes` are enabled |
| pnpm and pinned dependencies | pnpm 10.33.0, `pnpm-lock.yaml`, exact dependency versions, and `save-exact=true` |
| Tailwind CSS foundation | Tailwind CSS 4.3.5 through `@tailwindcss/postcss`, imported by `app/globals.css`. Neutral foundation colors only; brand decisions remain pending under D03 |
| Modular monolith folder structure | Directories from document 03: `app/`, module directories under `src/modules/`, `src/shared/`, `src/server/`, `scripts/`, and `tests/`. Module directories contain only `.gitkeep` files and no feature code |
| Validated environment configuration | Zod schema for `ENVIRONMENT`, `MONGODB_URI`, `MONGODB_DB`, and `LOG_LEVEL`. Missing or invalid values fail validation. Server-only values exposed through `NEXT_PUBLIC_` names are rejected. Production connections that disable TLS are rejected. `.env.example` contains placeholders only |
| Pooled MongoDB connection | One `MongoClient` cached on `globalThis`, using the official driver. Pool settings include `maxPoolSize: 10`. A failed connection clears the cached promise so a later request can reconnect. Majority write concern is configured |
| Transactions | `withTransaction` runs an operation in a replica-set transaction with snapshot read concern and majority write concern |
| Migration infrastructure | `scripts/migrate.ts` supports dry-run and apply. It requires `--confirm-db <database>` and refuses production application without `--allow-production`. Applied migrations are recorded in `schemaMigrations` with a SHA-256 checksum. A changed checksum for an applied migration stops execution. M000 creates the migration ledger and its unique `id` index |
| Index verification | `scripts/verify-indexes.ts` compares expected indexes with database indexes and reports present, missing, or mismatched indexes |
| Server-only boundaries | Database, environment, and transaction modules import `server-only`. `scripts/check-boundaries.ts` rejects client modules that import database or server infrastructure, UI modules that import database infrastructure, and cross-module repository imports. ESLint rejects imports of Mongoose, consistent with D02 |
| Health endpoint | `GET /api/v1/health` pings MongoDB. It returns `200 {"status":"ok"}` when reachable and `503 {"status":"unavailable"}` otherwise, with `Cache-Control: no-store`. It exposes no dependency details |
| Linting, formatting, testing, CI | ESLint with Next.js configuration, Prettier, Vitest projects for unit, integration, and spike tests, and `.github/workflows/ci.yml` |
| Foundation page | `/` contains a minimal placeholder stating that public pages are not part of this phase, with `noindex`. It is required for the App Router root and implements no public feature |

No public feature pages, admin modules, authentication routes, editorial workflows, coupon features, or Phase 02 design-system components were implemented.

## 2. Files created or modified

### Application foundation
- `.env.example`, `.env.local` (ignored by Git; local development connection only), `.gitignore`, `.npmrc`, `.prettierignore`, `.prettierrc.json`
- `.github/workflows/ci.yml`
- `eslint.config.mjs`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `vitest.config.mts`
- `package.json`, `pnpm-lock.yaml`, generated `next-env.d.ts`
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/api/v1/health/route.ts`
- `src/server/env.ts`
- `src/shared/validation/env.ts`
- `src/shared/infrastructure/mongodb.ts`
- `src/shared/application/transaction.ts`
- `src/shared/domain/.gitkeep`, `src/shared/ui/.gitkeep`
- `src/modules/{catalog,scholarships,opportunities,events,learning,coupons,articles,taxonomy,media,hero,ads,settings,search,newsletter,contact,analytics,staff,audit,jobs}/.gitkeep`
- `scripts/migrate.ts`, `scripts/verify-indexes.ts`, `scripts/check-boundaries.ts`
- `scripts/lib/env.ts`, `scripts/lib/migrations.ts`, `scripts/lib/target.ts`
- `tests/unit/env.test.ts`, `tests/unit/migrations.test.ts`
- `tests/integration/foundation.test.ts`
- `tests/spikes/better-auth.test.ts`, `tests/spikes/atlas-search.test.ts`
- `tests/helpers/server-only.ts`
- `tests/e2e/.gitkeep`, `tests/load/.gitkeep`

### Documentation
- Copied the v2.2 engineering pack into the project: `README.md`, `docs/00`–`docs/19`, and `sources/`.
- `docs/00_MASTER_SYSTEM_DESIGN.md`: recorded approval of v2.2, ADR-01–ADR-15, D01, and D02; recorded D03–D20 as pending and deferred; added outstanding specification gaps GAP-01–GAP-04.
- `docs/19_PHASE_00_APPROVAL_REPORT.md`: recorded owner approval and Phase 00 exit criteria.
- `docs/14_IMPLEMENTATION_PROGRESS.md`: recorded phase status and evidence.
- `README.md`: linked this report and updated status text.
- `docs/20_PHASE_01_IMPLEMENTATION_REPORT.md`: this report.

### Source documents
Both source documents are unchanged:

| File | SHA-256 |
|---|---|
| `sources/BRIEF-v2.0.md` | `90306AF7B9858F6E5224612BDD0951D621D19FCF266D26905A7B85E851C5D13A` |
| `sources/CLAUDE-SRS-v1.0.md` | `3B5A172B45FB5D2DFB3AB4CCBD1A063A581D462B8AEDDC648CBE6F9049ED4B6A` |

## 3. Dependency versions

Runtime: Node.js v24.12.0. Package manager: pnpm 10.33.0.

| Package | Version | Use |
|---|---|---|
| next | 16.5.3 | Application framework. Includes the 15 December 2026 security fixes released in 16.5.2 |
| react, react-dom | 19.3.1 | UI runtime |
| mongodb | 7.10.1 | Official MongoDB Node.js driver, D02 |
| zod | 4.6.7 | Validation, D02 |
| better-auth | 1.7.31 | Installed for the D19 compatibility spike. Includes the MongoDB adapter, admin plugin, and two-factor plugin. No authentication route is exposed |
| server-only | 0.0.1 | Server-only module boundary |
| typescript | 5.9.3 | Type checking. Version 7 is outside the range supported by the lint tooling |
| tailwindcss, @tailwindcss/postcss | 4.3.5 | Tailwind CSS foundation |
| eslint | 10.17.0 | Linting |
| eslint-config-next | 16.5.3 | Next.js lint rules |
| typescript-eslint | 8.76.0 | TypeScript lint rules |
| prettier | 3.10.3 | Formatting |
| vitest | 5.1.2 | Tests |
| tsx | 4.23.16 | Runs TypeScript scripts |
| @types/node | 24.12.0 | Node.js types |
| @types/react | 19.3.4 | React types |
| @types/react-dom | 19.3.0 | React DOM types |

Local database for verification: Docker image `mongodb/mongodb-atlas-local:8.3`, digest `sha256:c4cbfd5f6e335e232eb95697aedf5387cb8898ab4469a977dac504ae04989b99`, container `the-scholar-atlas-local`, bound to `127.0.0.1:27018`. Server version reported by the search spike: 8.3.18. This is a local development deployment and is not a production Atlas cluster.

shadcn/ui and React Hook Form are part of ADR-02 and were not installed in Phase 01. They belong to UI work in later phases.

## 4. Architecture compliance

| Decision | Compliance |
|---|---|
| ADR-01 modular monolith | One Next.js application with module directories and shared infrastructure |
| ADR-02 TypeScript, pnpm, Tailwind, Zod | Configured and pinned |
| ADR-03 and D02 native driver | Official MongoDB driver and Zod; Mongoose import blocked by lint rule |
| ADR-04 Better Auth | Compatibility checked by spike; authentication implementation remains in Phase 03 |
| ADR-05 and D01 custom CMS with MongoDB | Foundation uses MongoDB; CMS implementation remains in later phases |
| ADR-07 rendering and caching | Cache Components enabled; caching behavior checked by spike |
| ADR-09 Atlas Search | Availability checked on local Atlas deployment |
| ADR-15 MongoDB jobs | No job runner implemented in this phase |
| Scope limit | No production features, public feature pages, or admin modules |

## 5. Executed commands and test results

Commands ran in `F:\Ratul\the scholar\The Scholar Project` on Windows with Node.js v24.12.0. Database checks used the local Atlas container on `127.0.0.1:27018`.

| Command | Result |
|---|---|
| `pnpm install --frozen-lockfile` | PASS. Lockfile up to date |
| `pnpm lint` | PASS |
| `pnpm format:check` | PASS |
| `pnpm check:boundaries` | PASS |
| Boundary negative check | PASS. A temporary client component importing `@/shared/infrastructure/mongodb` caused `pnpm check:boundaries` to fail with two violations. The temporary file was removed, and the check passed again |
| `pnpm typecheck` | PASS |
| `pnpm test` | PASS. 2 files, 12 unit tests |
| `pnpm migrate:dry-run -- --confirm-db the_scholar_ci` | PASS. M000 reported pending; no changes written |
| `pnpm migrate -- --confirm-db the_scholar_ci` | PASS. M000 applied, checksum `6f498ab3c2ded827e2bd2b0cf58832e93f2da0a938cfbabb57b484501f6ec74f` |
| `pnpm migrate -- --confirm-db the_scholar_dev` | PASS. Applied, and a repeated run remained applied with one ledger record |
| `pnpm migrate -- --confirm-db wrong_database` | Refused as expected: `Refusing to run: pass --confirm-db the_scholar_dev to confirm the target database.` |
| `pnpm migrate:dry-run -- --confirm-db the_scholar_dev` without `MONGODB_URI` | Failed as expected: `Invalid environment configuration: MONGODB_URI: Invalid input: expected string, received undefined` |
| `pnpm verify:indexes` | PASS. `present schemaMigrations.schemaMigrations_id_unique` |
| `pnpm test:integration` | PASS. 1 file, 10 tests: replica-set connection, pooled client reuse, transaction commit, transaction rollback, migration target confirmation, dry-run, idempotent migration, missing-index detection, checksum mismatch detection, and health response |
| `pnpm test:spikes` | PASS. 2 files, 8 spike tests |
| `pnpm build` | PASS. Routes: `/` static, `/_not-found` static, `/api/v1/health` dynamic |
| `pnpm audit` | PASS. No known vulnerabilities found |
| `GET http://127.0.0.1:3100/api/v1/health` against reachable database | `200 {"status":"ok"}`, `Cache-Control: no-store` |
| `GET http://127.0.0.1:3101/api/v1/health` against unreachable database port | `503 {"status":"unavailable"}`, `Cache-Control: no-store` |
| `GET http://127.0.0.1:3100/` | `200`, foundation placeholder displayed |
| `GET http://127.0.0.1:3100/scholarships` | `404`; public feature route is absent |
| GitHub Actions workflow | NOT_RUN remotely. The workflow file exists. Its commands were executed locally as listed above. No remote repository is configured |

An earlier integration run failed two transaction tests because the test used collections from a different `MongoClient` than the transaction session. MongoDB returned `ClientSession must be from the same MongoClient`. The test was corrected to use the pooled application database, and the subsequent run passed.

An earlier build failed because `runtime` and `dynamic` route segment settings are incompatible with Cache Components. Those settings were removed from the health route, and the subsequent build passed.

An earlier `pnpm audit` reported one low-severity esbuild advisory, GHSA-g7r4-m6w7-qqqr, through tsx 4.21.0. tsx was updated to 4.23.16, which uses esbuild 0.28.2. The later audit found no known vulnerabilities.

## 6. Technical spike findings

### Package compatibility
Pinned versions built and passed type checking and linting. Next.js 16.5.3 includes the December 2026 security fixes.

ESLint 10.17.0 runs successfully, but installation reports unmet peer ranges from `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react`, which declare support through ESLint 9. ESLint 9.39.5 satisfies those ranges but is marked deprecated by npm. ESLint 10.17.0 is retained because it is supported and lint passes. The peer warning remains a compatibility limitation.

pnpm reports ignored build scripts for esbuild 0.28.2. The scripts and tests that use tsx and Vitest ran successfully.

### MongoDB transactions
On the local replica set, a transaction committed two inserts, and a transaction that threw an error rolled back its insert. Both integration tests passed.

### D19 Better Auth compatibility
Better Auth 1.7.31 loaded with the MongoDB adapter, admin plugin, and two-factor plugin against the local database. The adapter exposes transaction support when the MongoDB client is supplied.

Endpoint behavior:

- Without blocking, a signed-in administrator's direct HTTP request to `/api/auth/admin/ban-user` returned HTTP 200 and banned the target user.
- With `disabledPaths`, direct HTTP requests to all 15 admin-plugin paths, `/sign-up/email`, and `/delete-user` returned HTTP 404. The target user was not banned, and no user was created through signup.
- The installed admin plugin also exposes `/admin/has-permission`, which is not listed in document 08. It was included in the disabled paths for the spike. The BR-39 allowlist rejects paths absent from the allowlist, so this path is covered by that rule.
- Document 08 specifies 403 `ENDPOINT_DISABLED` for rejected auth paths. Better Auth `disabledPaths` returns 404. The application route allowlist can return the specified 403 before the request reaches Better Auth.
- Server-side calls `auth.api.banUser` and `auth.api.unbanUser`, made with an administrator session while those paths were disabled, succeeded.
- Sign-in and `get-session` succeeded while staff-management paths were disabled.

Audit behavior:

- In `user.update.before` and `user.update.after` database hooks, `getCurrentAdapter` did not return the transaction adapter. Audit records from those hooks were written through the MongoDB driver.
- When the before hook failed, the user was not banned. The audit record written by that hook remained.
- When the after hook failed, the user remained banned. Better Auth queues update-after hooks to run after the transaction.
- A transaction using the MongoDB driver directly updated the Better Auth `user` collection and inserted an `auditLogs` record together. A forced failure rolled back both writes, and a successful transaction committed both.

Finding: database hooks did not provide a verified shared transaction for application audit records in this version. Direct writes through the native driver can commit an auth-user change and an audit record atomically, but that approach must preserve Better Auth behavior such as session revocation. BR-34 defines the intent/outcome fallback when an auth-library write cannot share a transaction with the audit.

D19 remains pending. These findings are evidence for the Phase 03 decision and do not approve D19.

### Atlas Search availability
On `mongodb/mongodb-atlas-local:8.3`, a search index named `spike_search` reached status `READY` and was queryable. A `$search` query for `scholarship` returned `Global Scholarship Programme`. Results included `searchSequenceToken` pagination tokens.

This verifies local development availability. Availability on a hosted Atlas cluster and in a remote CI run was not checked. Hosted environment selection remains pending under D12.

### Next.js caching behavior
A temporary page used `"use cache"`, `cacheTag("spike-cache")`, and `cacheLife`. A temporary route changed the stored value and called `revalidateTag`. The temporary routes were removed after the check.

| Step | Observed value |
|---|---|
| Initial value after immediate expiry | `initial` |
| Database changed to `changed-without-invalidation`, without invalidation | `initial` |
| First read after `revalidateTag("spike-cache", "max")` | `initial` |
| Second read after `revalidateTag("spike-cache", "max")`, after 2 seconds | `changed-without-invalidation` |
| Database changed to `changed-before-immediate-expiry`, then `revalidateTag("spike-cache", { expire: 0 })`; first read | `changed-before-immediate-expiry` |

Findings:

- `revalidateTag` with `"max"` served stale content on the next request. This matches the installed Next.js documentation and does not meet immediate removal.
- `revalidateTag` with `{ expire: 0 }` returned fresh content on the next request.
- Document 09 requires immediate expiration for emergency unpublish. Route Handlers and workers should use `revalidateTag(tag, { expire: 0 })` where immediate expiration is required. `updateTag` is limited to Server Actions.
- With Cache Components, a page that reads a cached function outside `<Suspense>` failed prerendering. The spike page built after the cached content was placed inside `<Suspense>`.
- Distributed cache coordination across multiple server instances was not tested.

## 7. Remaining blockers

| Item | Status | Effect |
|---|---|---|
| Owner approval of Phase 01 | Approved on 21 December 2026, subject to the documented limitations | Phase 01 is closed. Phase 02 implementation still requires approval of D03, D04 and the Phase 02 plan |
| D03 and D04 | Pending | Required before Phase 02 implementation |
| D05, D14, D15, D17, D18, D19, D20 | Pending | Required before Phase 03 exit. D19 remains pending until its Phase 03 resolution |
| D06–D13 and D16 | Pending | Deferred to their later phase gates |
| Remote CI execution | Not run; pending | No remote repository is configured |
| Hosted Atlas Search | Not checked; pending | Only the local Atlas deployment was checked |
| Distributed cache verification | Not tested; pending | Cache coordination across multiple server instances was not tested |
| GAP-01 | Open | Before Phase 03 |
| GAP-02 and GAP-03 | Open | Before Phase 04 |
| GAP-04 | Open | Verify in Phase 04 and Phase 07 |

No missing credential blocked the local Phase 01 checks. No production credentials or external accounts were used.

## 8. Known limitations

- The local database is a single-node development deployment.
- The GitHub Actions workflow has not run on GitHub.
- The ESLint peer-dependency warning described above remains.
- pnpm ignored the esbuild build script.
- Feature collections and indexes from migrations M001–M007 are not created in Phase 01. Only the M000 baseline is implemented.
- Better Auth is installed for compatibility verification. Authentication is not configured as an application feature.
- The root route is a foundation placeholder.
- Product acceptance tests T01–T52 have not run.

## 9. Phase 01 exit criteria

- [x] Approved foundation scope implemented.
- [x] `pnpm` install from lockfile, lint, typecheck, tests and build succeed, with command output recorded in section 5.
- [x] Isolated replica-set database connection and transaction test succeed.
- [x] Environment validation rejects missing required configuration.
- [x] Migration scripts run against the isolated development database.
- [x] CI configuration contains the required checks, and those commands passed locally. The workflow has not run on a remote CI service.
- [x] D19 spike results are recorded in section 6. D19 remains pending.
- [x] Atlas Search availability check is recorded for the local Atlas deployment.
- [x] No production data, secrets or deployment changes were introduced.
- [x] Progress tracker contains actual evidence.
- [x] Owner approves the Phase 01 result before Phase 02. Approved on 21 December 2026, subject to the documented limitations.

Phase 01 status: complete.

## 10. Phase 02 readiness

Phase 01 is approved. D03 brand assets and D04 language and taxonomy remain pending and are required before Phase 02 implementation. The proposed plan is in [21](21_PHASE_02_PLANNING_REPORT.md).

Phase 02 implementation has not started. It waits for explicit owner approval of D03, D04 and the Phase 02 plan.

## 11. Owner approval and repository baseline

On 21 December 2026, the project owner approved the locally verified Phase 01 implementation, subject to its documented limitations.

The approval keeps these items pending:

- D19 remains pending until its Phase 03 resolution.
- Hosted Atlas verification remains pending.
- Remote CI execution remains pending.
- Distributed cache verification remains pending.
- Acceptance tests T01–T52 remain NOT_RUN.
- D03–D20 remain pending unless explicitly approved.

Version-control exclusions were checked with `git check-ignore` after initializing the local repository:

| Path | Result |
|---|---|
| `.env`, `.env.local`, `.env.production` | Ignored |
| `.env.example` | Included, and contains placeholders only |
| `node_modules/` | Ignored |
| `.next/`, `out/`, `coverage/` | Ignored |
| `tsconfig.tsbuildinfo`, `next-env.d.ts` | Ignored generated files |
| `.vercel/`, `test-results/`, `playwright-report/`, `spikes/output/` | Ignored |
| `*.log` | Ignored |

Engineering documents, both source documents, test files, spike tests and progress records are included in the baseline. The source document hashes remain unchanged.
