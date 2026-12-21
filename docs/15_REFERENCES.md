# 15 — Source record and technical reference checks

Prepared 21 December 2026; references updated for v2.2. Source documents included unmodified in sources/:
- Original Development Brief v2.0 — client requirements (30 sections).
- Claude's SRS and System Design v1.0 — prior proposed architecture (13 sections).
- User explicitly requested Next.js frontend/backend, MongoDB, Better Auth, Cloudflare R2, system design, software architecture, pages/content/routes, security and rendering/performance.

Brand reference: https://www.facebook.com/thescholar.bd — attempted retrieval failed; do not infer actual artwork, contact info, logo or palette.

Official documentation consulted during planning (verify again against installed versions during phase 01):
- Next.js caching: https://nextjs.org/docs/app/getting-started/caching
- Next.js revalidation: https://nextjs.org/docs/app/getting-started/revalidating
- Server Action updateTag limitation: https://nextjs.org/docs/app/api-reference/functions/updateTag
- Route Handler revalidateTag semantics: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
- Next.js server data security: https://nextjs.org/docs/app/guides/data-security
- Better Auth MongoDB adapter: https://better-auth.com/docs/adapters/mongo
- Better Auth admin and custom permissions: https://better-auth.com/docs/plugins/admin
- Better Auth 2FA: https://better-auth.com/docs/plugins/2fa
- Better Auth hooks: https://better-auth.com/docs/concepts/hooks
- Better Auth options, including disabledPaths: https://better-auth.com/docs/reference/options
- MongoDB atomicity: https://www.mongodb.com/docs/manual/core/write-operations-atomicity/
- MongoDB transactions: https://www.mongodb.com/docs/manual/core/transactions/
- R2 temporary URL authorization: https://developers.cloudflare.com/r2/api/s3/presigned-urls/ — states that the same presigned URL can be reused multiple times until it expires
- R2 conditional operations: https://developers.cloudflare.com/r2/api/s3/conditional-operations/ — `If-None-Match: *` on PutObject and conditional destination writes on CopyObject
- MongoDB unique indexes: https://www.mongodb.com/docs/manual/core/index-unique/
- MongoDB Search index consistency: https://www.mongodb.com/docs/search/performance/index-performance/ — MongoDB Search supports eventual consistency
- MongoDB Search sorting consistency: https://www.mongodb.com/docs/search/query/sort/
- Vercel Cron Jobs usage and pricing: https://vercel.com/docs/cron-jobs/usage-and-pricing — Hobby once per day; Pro and Enterprise once per minute
- R2 custom domains/public access: https://developers.cloudflare.com/r2/buckets/public-buckets/
- Turnstile server-side verification: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

The above support design choices, not guarantees of deployed behavior. All code snippets and endpoint schemas are specification examples; concrete dependency APIs, selected plans, current security patches, pricing, R2 scanning mechanism and production configuration need phase-specific validation.
