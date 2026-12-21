# 03 — Software architecture

## Architecture context
```mermaid
flowchart LR
  V[Visitor browser] --> N[Next.js public RSC / Route Handlers]
  S[Staff browser] --> A[Next.js protected admin]
  N --> U[Application use cases]
  A --> U
  U --> P[Domain rules / authorization]
  U --> R[Repository interfaces]
  R --> M[(MongoDB Atlas)]
  U --> F[Storage port]
  F --> R2[(Private / quarantine R2)]
  R2 --> C[R2 public CDN: approved assets only]
  V --> C
  U --> O[(Transactional outbox)]
  O --> W[Authenticated scheduled worker]
  W --> E[Email provider]
  W --> K[Cache invalidation]
  A --> B[Better Auth server]
  B --> M
```

One deployment; modular monolith with ports-and-adapters boundaries where practical. Not microservices, not a separate Express API, not full enterprise DDD. The browser must never have MongoDB credentials. Public images via CDN; private PDF transfer directly to R2 using short-lived URLs after server authorization. External applications and registration are links, not integrated workflows.

## Repository structure
```text
app/
  (public)/layout.tsx
  (public)/page.tsx
  (public)/scholarships/[slug]/page.tsx
  (public)/opportunities/[slug]/page.tsx
  (public)/events/[slug]/page.tsx
  (public)/learning/[slug]/page.tsx
  (public)/resources/[slug]/page.tsx
  (public)/search/page.tsx
  (public)/about/page.tsx
  (public)/contact/page.tsx
  (public)/privacy/page.tsx
  (public)/terms/page.tsx
  (public)/newsletter/{confirm,unsubscribe}/page.tsx
  admin/(auth)/{login,forgot-password,reset-password,verify-2fa}/page.tsx
  admin/(protected)/layout.tsx
  admin/(protected)/page.tsx
  admin/(protected)/[feature]/... (explicit typed routes, not catch-all permissions)
  api/auth/[...all]/route.ts (allowlist before Better Auth; BR-39)
  api/v1/... (contracts in 05)
  sitemap.ts
  robots.ts
  not-found.tsx
  error.tsx
src/
  modules/
    catalog/ (shared visibility, publishing and deadline policies)
    scholarships/
    opportunities/
    events/
    learning/ (ebooks are a subtype)
    coupons/
    articles/
    taxonomy/ (countries, categories, organizations, subjects, name reservations)
    media/
    hero/
    ads/
    settings/
    search/
    newsletter/
    contact/
    analytics/
    staff/
    audit/
    jobs/
  shared/
    domain/ (IDs, errors, clocks, pagination, value objects)
    application/ (auth context, transaction port, outbox port)
    infrastructure/ (Mongo singleton, auth adapter, R2, email, logs)
    ui/ (design components only)
    validation/
  server/ (composition root, env, server-only wiring)
scripts/ (migrate, verify indexes, bootstrap administrator, seed fixtures)
tests/{unit,integration,e2e,load}/
docs/
proxy.ts
```
Feature internal pattern: domain/ (rules/types), application/ (commands/queries/ports), infrastructure/ (Mongo repositories), presentation/ (DTOs, form components, actions). Trivial modules may share simple files rather than unnecessary abstraction; no cross-module repository imports except shared transaction interfaces. Cross-feature reads through service or explicit read-model interface. Server-only modules guarded with server-only import; client modules only import public types/validation/UI.

## Execution paths
| Entry point | Flow |
|---|---|
| Public RSC | validate search params → public query service → cache/read repository → allowlisted DTO → RSC output |
| Admin page | verify session + passed MFA → authorize route/query → paginated admin query → DTO, dynamic output |
| Admin mutation | server action → validate input → fresh session + permission → command → transaction/repositories/audit/outbox → result → invalidate relevant tags |
| Public POST | origin + input size + rate limit → validated body → challenge when needed → use case → transaction → safe JSON |
| Worker | verified secret → acquire leases with new lease token and fencing version → bounded job batches → idempotent handler → conditional completion using that token → retry/dead-letter (BR-43) |
| Direct upload | staff intent → signed create-only R2 PUT to quarantine → browser upload → finalize → server copies bytes to sealed key → verify and scan sealed bytes → promote with checksum match → ready asset → attach/publish (BR-38) |
| Auth HTTP | request to /api/auth/[...all] → path allowlist → reject staff-management and disallowed paths → Better Auth for allowed paths (BR-39) |
| Search | Atlas Search candidates → load canonical records → revalidate visibility, filters, status and text → canonical DTOs → cursor placed so an unreturned accepted lookahead result begins the next page (BR-41) |

RSCs call services directly; do not fetch internal endpoints over HTTP. Server Actions are network-accessible and reauthorize themselves. Proxy may redirect on absent auth cookie only; do not query Atlas on every asset or treat proxy as authorization. No secrets, raw models or session objects serialized into public props.

## Transactions and side effects
Use one process-cached MongoClient connection promise (reset on rejected connection), a shared replica-set transaction session passed through repositories (do not assume Better Auth writes can join it; verify under D19, else use BR-34), bounded transaction retry, no external HTTP calls inside DB transaction. Organization and subject changes commit together with their `taxonomyNames` reservations. Administrator membership changes serialize on `adminGuard`. A scheduled publication checks the job lease token inside its transaction. Use majority durability for coupon/critical mutations; test actual deployment transaction support. Do not parallelize operations inside a transaction session. Audit and outbox commit together with business data, external cache/email executed after commit.

## Editorial write / publish sequence
```mermaid
sequenceDiagram
 participant E as Staff
 participant A as Server action
 participant S as Publish use case
 participant D as MongoDB
 participant W as Outbox worker
 E->>A: Publish(id, expected draft version)
 A->>S: Validated actor + permission
 S->>D: Transaction: verify review/refs; snapshot; audit; outbox
 D-->>S: Commit
 S-->>A: Published DTO
 A->>A: Immediate tag invalidation attempt
 A-->>E: Success
 W->>D: Lease committed outbox item with new lease token and fencing version
 W->>W: Retry cache invalidation idempotently
 W->>D: Mark completed only if lease token and fencing version still match
```

## Failure model and evolution
Map typed domain errors to stable codes; do not expose stack traces. Per-request structured logs and correlation ID. If DB unavailable: controlled 503, no guessed coupon success. R2/email failure: keep pending state, queue retry; no unscanned media promotion. If search unavailable: filter listings remain; show search service temporary unavailable. Cache failures must not fail already-committed commands. Worker dead-letter is visible to administrators; alert limits exceeded. Scale first by indexes/projections/region/cache and profiling. Split background jobs or add distributed rate-limit/cache infrastructure only after load evidence.
