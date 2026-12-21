# 11 — Deployment, infrastructure and operations

## Environments and ownership
Local development (test DB replica set and sandbox providers), preview/staging (isolated Atlas DB/user, R2 buckets, auth secret, email sandbox and test Turnstile), production (owner-controlled paid/appropriate tier, separate credentials), CI isolated. Never point preview or CI at production, even read-only by default. GitHub repository, Vercel, Atlas, Cloudflare zone/R2, email provider and analytics property owned by authorized The Scholar representative; developer least privilege. Account MFA and recovery setup. Region choose measured closest supported compute+Atlas pairing to Bangladesh (candidate Singapore/Mumbai, confirm availability and latency). Vercel Node functions, DNS and HTTPS, public assets CDN. Confirm Atlas network restrictions compatible with hosting egress (fixed IP/private access plan if available; never assume). If public access unavoidable, document risk, TLS, scoped DB user and credential rotation; production decision required.

## Environment configuration
| Key | Responsibility |
|---|---|
| MONGODB_URI, MONGODB_DB | server only, scoped user, separately supplied per environment |
| BETTER_AUTH_SECRET, BETTER_AUTH_URL | server secret and exact origin |
| APP_ORIGIN, TRUSTED_ORIGINS | approved HTTPS origins, no wildcard |
| R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY | server only, scoped tokens (split permissions when practical) |
| R2_QUARANTINE_BUCKET, R2_PRIVATE_BUCKET, R2_PUBLIC_BUCKET | per environment, never reuse private/public |
| NEXT_PUBLIC_CDN_URL | approved public assets host only |
| COUPON_HMAC_SECRET, GRANT_HMAC_SECRET, GUEST_NONCE_SECRET, IP_HASH_SECRET | independent server keys, versioned rotation |
| EMAIL_PROVIDER, RESEND_API_KEY, EMAIL_FROM | validated mail provider and verified sender |
| SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS | only if selected through reviewed config |
| TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY | server validation + public widget |
| CRON_SECRET | strong random scheduler auth secret |
| SCAN_PROVIDER configuration | secure scan worker/service; choose and test before enabling uploads |
| NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID | public canonical URL, optional consent-based analytics |
| LOG_LEVEL, ENVIRONMENT | typed validation, production safe verbosity |

Use .env.example placeholders only. Validate required combos at runtime/startup; secrets in provider store, no NEXT_PUBLIC for private keys. No seed admin password committed. Separate deployment credentials and application credentials.

## Deployment runbook
1. Confirm decisions, DNS/domain owner, brand assets and data rights, budgets. Select supported pinned Next.js, Node LTS, Better Auth, driver, UI packages; review security advisories and compatible APIs. Build from lockfile.
2. Create Atlas environment, replica set transaction test and backup policy; deploy versioned migrations with dry-run, record indexes and checksums; validate search index status and query performance.
3. Create R2 quarantine/private/public buckets, configure exact CORS, CDN custom domain public only; private access test from unauthenticated browser; scan provider staging. Restrict browser upload credentials to quarantine upload keys. Sealed and approved keys are written only by server credentials. Verify create-only conditional writes and the overwrite scenarios in T47.
4. Configure mail sender domain with SPF/DKIM and provider-specific setup; review DMARC with owner; test admin invite/reset and newsletter with controlled addresses.
5. Configure Turnstile hostname/action and server verification; Vercel production env, cron worker schedule (minute target requires compatible plan). Vercel documents per-minute cron scheduling on Pro and Enterprise, and once-per-day scheduling on Hobby. D18 remains unselected until the owner confirms a plan or managed scheduler. Verify proxy/header trust and WAF rules if Cloudflare proxy enabled; app cache bypass admin/api/auth/private paths.
6. Set DNS canonical hostname, redirect aliases, certificate HTTPS, secure headers, preview protection. Deploy staging build; complete QA/load/restore checks.
7. Bootstrap owner admin using one-time command and verified enrollment. Add approved categories and real content; no production fake data.
8. Promote staging-tested commit, run migration compatible with rollback, smoke test routes, coupon disposable test record, mail, access control, search, sitemap. Remove test content/coupons. Verify no private session cached, no production debug secrets.
9. Monitor error/latency/worker/dashboard, DNS and uptime. Document owner signoff and handover. Do not push deploy or run real migrations without approved target.

## Scheduled jobs
Authenticated GET /api/v1/jobs/run from hosting scheduler, lease bounded batch via atomic update; concurrency safe; max runtime below function timeout, resume next invocation. Each claim assigns a new lease token and increments the fencing version. Completion, failure, retry and renewal require the current token and fencing version and an unexpired lease (BR-43). Lease duration exceeds the expected handler duration; long handlers renew only while they hold the current token. Scheduled publication checks lease ownership in the publication transaction. Jobs: scheduled publication every minute, cache outbox retry, mail outbox, orphan intent cleanup hourly, retention daily, expired verification review marker daily, aggregate analytics housekeeping. Use dedupe keys per version/event, retry exponential with jitter (e.g. 1, 5, 15, 60 minutes, max 8 attempts), dead-letter alert and audited retry. Jobs may execute at least once; idempotency required. Do not rely on serverless in-memory timers. Verify job schedule and plan, if minute cron unavailable use approved managed scheduler.

## Backup, restore, incident
RPO 24h / RTO 4h target contingent on budget. Atlas managed backups/snapshots as supported; choose tier with actual backup/restore guarantees, verify transaction/index/search restore. R2 objects copied to independent protected backup destination or documented recovery policy; retain manifest and checksums, prevent app deletion credentials from deleting backups. Backup metadata includes DB refs, asset IDs/checksums and migration version; cross-store snapshots may be inconsistent, restore and reconcile missing objects before public release. Daily snapshots, proposed 30-day retention subject to policy. Monthly restore exercise into isolated env, record RPO/RTO and missing data, no overwrite prod. Preserve signer key rotation/recovery in secret manager; if secret loss invalidates grants, communicate reissue process.
Rollback: Vercel previous known-good deployment with compatible schema; don't revert destructive DB blindly; freeze writes if needed, run corrective migration or restore with owner approval. Incident: identify affected users/data, temporarily disable coupon/download or upload feature if needed, rotate creds, revoke sessions/grants, inspect safe logs, restore/purge affected assets, notify owner; record RCA and follow-ups.

## Observability
Structured request ID, route status/latency, DB pool/connect times, query durations, cache invalidation success, worker backlog/dead letters, rate-limit/challenge failures, coupon success/failure reason (restricted aggregate), mail failures, R2 scans. Alerts on sustained backend 5xx >1%, p95 targets exceeded, failed jobs/scan backlog, backup failure, DB/storage capacity, authentication anomaly. No raw PII/codes/tokens. Dashboard operator guide and uptime probe; minimal health response.

## Service and budget plan
No live commercial quotes verified; do not repeat Claude's unverified price estimates as current. Before commitment collect official provider quotes for projected monthly requests, functions, transfer, team seats, Atlas storage/search/backups, R2 GB-month/operations, scan worker, email volume, Cloudflare WAF/Turnstile, domain, monitoring. Development free tiers may not meet commercial use, cron frequency, security or restore targets; validate terms and choose suitable plan. Set spend alerts and ownership; no auto paid purchases.

## Added in v2.1
One job runner (API15) serves publishing, mail, cache, scan, rebuild and cleanup jobs. After a commit the app also tries urgent mail (invite, password reset) and cache invalidation at once; the queue retries failures. The minute trigger (D18) and PDF scanner (D17) are open blockers. Add their credentials to `.env.example` only after selection. Atlas Search must be available in development and CI for listing tests.

## Added in v2.2
D19 also covers verification that the Better Auth endpoint allowlist in BR-39 is compatible with application commands. D20 remains pending approval of reviewer staffing. Scan jobs read the sealed object and record its checksum. Monitor rejected assets caused by checksum mismatch, rejected direct auth endpoints, stale job-completion attempts, duplicate taxonomy reservations and search candidates discarded during canonical revalidation. These signals contain no secrets or file contents.
