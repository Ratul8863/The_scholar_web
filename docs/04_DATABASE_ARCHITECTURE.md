# 04 — MongoDB data architecture

## Conventions
Native MongoDB driver and Zod validation; Atlas replica set. ObjectId for application IDs, string IDs only where Better Auth's installed adapter requires; never assume auth ID format. DTO IDs strings, dates ISO UTC, all money values currency + optional Decimal128 amount or verified narrative, no floating-point earnings claim. Persist timestamps server-side. Collection JSON Schema validation for critical fields where practical, Zod at application boundary, migration scripts versioned. Auth collections generated per actual installed plugins; do not manually invent their columns.

### Editorial documents (same collection per feature)
Common envelope:
```ts
type Editorial<T> = {
  _id: ObjectId; slug: string; version: number;
  draft: T; draftVersion: number;
  draftState: "DRAFT" | "IN_REVIEW" | "APPROVED";
  review?: { version: number; reviewerId: string; at: Date; notes?: string };
  scheduled?: { snapshot: T; version: number; publishAt: Date; approvedBy: string };
  live?: { snapshot: PublicSnapshot<T>; version: number; publishedAt: Date };
  visibility: "DRAFT_ONLY" | "PUBLISHED" | "WITHDRAWN" | "ARCHIVED";
  createdAt: Date; updatedAt: Date; createdBy: string; updatedBy: string;
  assigneeId?: string;
  deletedAt: Date | null;
}
```
PublicSnapshot is explicit per type, excludes internal notes/private paths. A private ebook's live snapshot contains only a non-public file asset/version reference, stripped in public DTOs. Use top-level live snapshot searchable fields consistently (not draft). Atlas Search indexes include the live version so canonical revalidation can detect a changed indexed version (BR-41). No unbounded arrays: cap embedded structured content 256 KB, speakers 20, tags/subjectIds/levels 30, documents 30. Maintain size below MongoDB 16 MB document limit.

Common draft fields: title 1–160 chars, summary 1–500, structured body, coverAssetId nullable, featured Boolean, sortPriority integer, seo{title?,description?,shareAssetId?}, categoryId where appropriate. Publish may enforce cover/field requirements per page.

### Collection dictionary
Notation ! = required at publish; ? = optional; references are enforced by service, not Mongo foreign keys. Base common envelope applies to first five and pages/hero as appropriate.

| Collection | Additional typed fields | Relations / notes |
|---|---|---|
| scholarships | countryId! ref, organizationId! ref, academicLevels! enum[], degreeTypes! enum[], subjectIds! ref[], fundingType! enum incl UNKNOWN, coverage? text, tuition?/allowance?/accommodation? verified text, nationalities? ISO2[], eligibility! rich text, academicReq? text, languageReq? text, ielts{requirement:REQUIRED/NOT_REQUIRED/UNKNOWN,minBand?}, documents? string[], process! text, deadline struct, officialUrl!, sourceUrl!, verification | Separate scholarship schema |
| opportunities | categoryId! ref, countryId? ref, locationType COUNTRY/GLOBAL/ONLINE, organizationId!, location? text, levels[], subjectIds[], eligibility!, benefits?, fundingType!, fundingDetails?, documents[], process!, deadline, officialUrl!, sourceUrl!, verification | category kind OPPORTUNITY |
| events | categoryId!, countryId? for physical relevance, startsAt!, endsAt!, timezone!, format ONLINE/OFFLINE/HYBRID, venue/platform?, speakers[{name!,designation?,assetId?}], organizer!, registrationDeadline?, registrationOpensAt?, registrationUrl?, instructions?, registrationEnabled bool, cancellation?, statusOverride? | ebook link found via learning eventId; no duplicated foreign key list |
| learning | type EBOOK/GUIDE/COURSE/STUDY_MATERIAL/CAREER/PLATFORM/OTHER, categoryId!, authorPublisher?, platform?, externalUrl?, sourceUrl?, accessType!, fileAssetId?, eventId?, cost FREE/PAID/UNKNOWN, certificate YES/NO/UNKNOWN, checkedAt? | EBOOK subtype; webinar-exclusive needs event and PDF |
| articles | categoryId!, tags[], authorName!, authorBio?, body!, coverAssetId!, seo | no visitor submissions |
| pages | key ABOUT/CONTACT/PRIVACY/TERMS, approved structured sections, contact references, optional team members [{name,role,bio?,assetId}], seo | explicit keyed pages |
| heroSlides | title!, subtitle?, desktopAssetId!, mobileAssetId?, ctaLabel?, ctaUrl?, categoryId?, priority!, startAt?, endAt?, enabled!, alt | draft/approved live envelope; deterministic order |
| categories | _id, kind!, slug!, name!, description?, icon or assetId?, priority, active, targetType/filter for discovery | UNIQUE(kind,slug); no free-form SVG |
| countries | _id, iso2!, name!, lat/lng centroid!, active | ISO2 unique; data not an opportunity |
| organizations | _id, name!, normalizedName!, slug!, aliases[], normalizedAliases[], type UNIVERSITY/OTHER, countryId?, active, version | UNIQUE(normalizedName,countryId), UNIQUE slug. Name, alias and slug reservations in taxonomyNames enforce BR-40 |
| subjects | _id, name!, normalizedName!, slug!, aliases[], normalizedAliases[], active, version | UNIQUE normalizedName, UNIQUE slug. Name, alias and slug reservations in taxonomyNames enforce BR-40 |
| taxonomyNames | _id, namespace ORGANIZATION/SUBJECT, scopeKey, normalizedTerm, ownerId, kind NAME/ALIAS/SLUG, createdAt | UNIQUE(namespace,scopeKey,normalizedTerm). Organization scopeKey is countryId or UNSPECIFIED; subject scopeKey is GLOBAL. Includes inactive owners |
| staffGrants | userId, canReview, canPublish, grantedBy, version, updatedAt | unique userId; app-owned, not an auth column |
| adminGuard | _id fixed 'administrators', version, holder?, holdUntil?, updatedAt | one document; administrator membership changes update it in the same transaction, or acquire it exclusively when the auth write cannot join the transaction, to serialize last-administrator checks (BR-39) |
| assets | _id, purpose, ownerId, originalName (private), declaredMime, actualMime?, sizeBytes?, checksum?, quarantineKey, sealedKey?, approvedKey?, storageClass QUARANTINE/SEALED/PRIVATE/PUBLIC, state PENDING/VERIFYING/READY/REJECTED/DELETED, uploadUrlExpiresAt, scanProvider?, scanResult?, scannedChecksum?, sealedChecksum?, approvedChecksum?, scanAt?, width?/height?, alt?, expiresAt?, timestamps | unique object keys; sealed and approved keys are server-written and immutable; READY requires approvedChecksum = sealedChecksum = scannedChecksum for PDFs (BR-38) |
| coupons | _id, ebookId!, eventId!, codeDigest!, codeHint, digestKeyVersion, active, maxUses!, usedCount=0, expiresAt!, startsAt?, createdBy, version, timestamps | digest unique; can't reduce below usedCount |
| redemptions | _id, couponId, ebookId, eventId, fileAssetId, guestNonceHash, idemKeyHash, grantSecretHash, grantedAt, expiresAt, revokedAt?, downloadRequests, lastDownloadAt? | retain usage record beyond grant expiry; don't TTL at expiry |
| subscribers | _id, emailNormalized, status PENDING/CONFIRMED/UNSUBSCRIBED, consentAt?, policyVersion?, confirmedAt?, unsubscribedAt?, timestamps | unique email; access restricted |
| newsletterTokens | tokenDigest, subscriberId, purpose CONFIRM/UNSUBSCRIBE, expiresAt, usedAt?, createdAt | unique digest; TTL on expiresAt; unsubscribe renewal/contact path |
| contactMessages | _id, name, emailNormalized, subject?, message, state NEW/READ/RESOLVED, idemKeyHash, createdAt, updatedAt | bounded text, restricted PII |
| ads | _id, name, advertiser, creativeAssetId!, destinationUrl!, placement!, startsAt!, endsAt!, priority, enabled, version, timestamps | approved placement enum; no advertiser scripts |
| siteSettings | _id fixed 'site', version, brand{name,tagline,logoId,faviconId}, email, socialLinks, footerText, seoDefaults, shareAssetId, homepageVisibility map, adsEnabled, newsletterEnabled, updatedBy/at | validated public projection; secrets excluded |
| slugRedirects | routeFamily, oldSlug, targetId, currentSlug, createdAt | unique family+oldSlug, no cycles |
| auditLogs | actorId, action, entityType, entityId, requestId, safeDiff, reason?, outcome INTENT/SUCCEEDED/FAILED/UNKNOWN, at, resolvedAt? | only outcome/resolvedAt may change; access administrator |
| analyticsDaily | dayUTC, metricType, entityId?, count, updatedAt | unique day+metric+entity sentinel; approximate |
| analyticsDedupe | eventKeyHash, expiresAt | TTL, unique key; bounded retention |
| rateLimits | keyHash, windowStart, count, expiresAt | unique key/window; TTL; atomic increment |
| outbox | _id, kind PUBLISH/MAIL/CACHE/SCAN/REBUILD/CLEANUP, payloadSafe, dedupeKey, status PENDING/LEASED/DONE/DEAD, nextRunAt, attempts, leaseOwner?, leaseToken?, leaseUntil?, fencingVersion=0, lastErrorCode?, timestamps | unique dedupeKey; each claim creates a new leaseToken and increments fencingVersion; state updates match current token and fencingVersion (BR-43); no unbounded payload |
| schemaMigrations | id, checksum, appliedAt | unique id; preflight and safe rollback guidance |

Deadline struct: mode FIXED/ROLLING/UNKNOWN; opensAt?, deadlineAt?, datePrecision DATE/DATETIME, timezone, statusOverride? {value,reason,by,expiresAt}. Verification struct: status UNVERIFIED/VERIFIED/NEEDS_REVIEW, verifiedAt?, verifiedBy?, internalNotes?, invalidatedAt?, invalidatedFields[]?. A change to a verification-sensitive field listed in BR-42 sets status NEEDS_REVIEW and records invalidatedAt and invalidatedFields. Publish snapshot includes public verification date and official/source URLs only.

## Relationships
```mermaid
erDiagram
 COUNTRY ||--o{ SCHOLARSHIP : hosts
 ORGANIZATION ||--o{ SCHOLARSHIP : offers
 ORGANIZATION ||--o{ OPPORTUNITY : offers
 SUBJECT }o--o{ SCHOLARSHIP : covers
 SUBJECT }o--o{ OPPORTUNITY : covers
 COUNTRY ||--o{ OPPORTUNITY : hosts
 CATEGORY ||--o{ OPPORTUNITY : classifies
 CATEGORY ||--o{ EVENT : classifies
 CATEGORY ||--o{ LEARNING : classifies
 CATEGORY ||--o{ ARTICLE : classifies
 EVENT ||--o{ LEARNING : event_benefit
 LEARNING ||--o{ COUPON : unlocks
 COUPON ||--o{ REDEMPTION : grants
 ASSET ||--o{ LEARNING : supplies_file
 STAFF ||--o{ AUDIT_LOG : performs
 SUBSCRIBER ||--o{ NEWSLETTER_TOKEN : receives
```
A learning item may have zero or one event; only required for exclusive ebooks. Staff identity from Better Auth. Asset refs can be many-to-one across content. Reject removal/deactivation if it would invalidate an active live record; withdraw dependents explicitly first. Events may be completed yet still published and eligible for a campaign. No automatic cascade delete.

## Index plan (verify explain executionStats before rollout)
Common editorial unique slug index, admin (deletedAt,updatedAt desc,_id desc), public (visibility,deletedAt,live.publishedAt desc,_id desc); all listing queries visibility=PUBLISHED, deletedAt=null, live exists, publishedAt≤now. Keep unique slug including deleted records. Exact index names versioned; composite patterns below are candidates, not a command to build every permutation.
| Collection | Candidate keys / reason |
|---|---|
| scholarships | visibility,deletedAt,live.snapshot.deadline.deadlineAt,_id; visibility,deletedAt,live.snapshot.countryId,live.publishedAt desc,_id; visibility,deletedAt,live.snapshot.organizationId,live.publishedAt desc,_id; visibility,deletedAt,live.snapshot.subjectIds,live.publishedAt desc,_id; visibility,deletedAt,live.snapshot.fundingType,live.publishedAt desc,_id; assigneeId,draftState,updatedAt |
| opportunities | visibility,deletedAt,live.snapshot.categoryId,live.publishedAt desc,_id; visibility,deletedAt,live.snapshot.countryId,live.snapshot.deadline.deadlineAt,_id |
| events | visibility,deletedAt,live.snapshot.startsAt,_id; visibility,deletedAt,live.snapshot.categoryId,live.snapshot.startsAt,_id |
| learning | visibility,deletedAt,live.snapshot.accessType,live.publishedAt desc,_id; live.snapshot.eventId; live.snapshot.fileAssetId |
| articles | visibility,deletedAt,live.snapshot.categoryId,live.publishedAt desc,_id |
| editorial schedulers | scheduled.publishAt; review queue draftState,updatedAt |
| hero/ads | active/schedule selection fields + priority; verify actual sort/range query |
| coupons | unique codeDigest, ebookId+active+expiresAt, eventId |
| redemptions | unique (guestNonceHash,ebookId,idemKeyHash); couponId+grantedAt, ebookId+grantedAt, guestNonceHash+ebookId+couponId+expiresAt, unique grantSecretHash |
| organizations/subjects | organizations unique (normalizedName,countryId) and unique slug; subjects unique normalizedName and unique slug |
| taxonomyNames | unique (namespace,scopeKey,normalizedTerm); ownerId for releasing or replacing an owner's reservations |
| assets | unique quarantineKey; partial unique sealedKey if exists; partial unique approvedKey if exists; state+expiresAt |
| outbox | unique dedupeKey; status+nextRunAt; status+leaseUntil |
| audit | at desc; entityType+entityId+at desc; actorId+at desc |
| subscribers/messages | unique emailNormalized; status+createdAt; message idemKeyHash unique |
| analytics/rate-limit/token/dedupe | unique keys noted above; TTL expiresAt for temporary records |

Do not compound multiple independent array fields into one MongoDB index. Query planner chooses selective country/category/date indexes first, then filters; use Atlas Search faceting only after profiling need. Avoid regex full scans, unbounded skip, repeated counts and per-card lookups. Workload test before enforcing budgets. TTL is background cleanup, not expiration enforcement; check expiry in use cases.

## Migrations
M000 baseline validator/index manifest; M001 Better Auth schema/plugin setup via installed supported migration process; M002 taxonomies and owner-created config; M003 editorial snapshot indexes; M004 assets/coupon constraints; M005 reports/outbox; M006 organizations, subjects, grants, assignment and Atlas Search indexes; M007 taxonomyNames reservations and unique index, asset sealed-key and checksum fields, outbox lease token and fencing fields, adminGuard document. M007 dry-run reports existing organization or subject terms that collide across names, aliases and slugs; resolve conflicts before creating the unique index. Backfill reservations for existing records in the same migration. Every migration dry-run reports changes and conflicts (especially duplicates), backup first, apply explicit target/env, record checksum, verify counts/indexes; rollback additive schema via compatible app version, destructive changes use tested restore. Seed countries/categories and placeholder fixture records only in dev/test; no production fake scholarships. Bootstrap first admin via one-time secure script and enforce enrollment; no default password.
