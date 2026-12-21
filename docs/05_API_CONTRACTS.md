# 05 — API and server-action contracts

All paths are same-origin. Public RSCs call query services directly; Route Handlers are used only where browser interactivity, upload/signing, external integration or cron requires an HTTP endpoint. Admin uses typed Server Actions; no redundant REST mirror. Better Auth owns /api/auth/[...all]; verify adapter and endpoint permissions against installed versions. The route handler applies the BR-39 allowlist before delegating to Better Auth. All responses with sensitive/guest/session content Cache-Control: no-store.

## Common contract
JSON success: {"ok":true,"data":{},"requestId":"opaque-id"}. Error: {"ok":false,"error":{"code":"VALIDATION_ERROR","message":"Safe user-facing message","fields":{"title":"Required"}},"requestId":"opaque-id"}. Paginated data {items, nextCursor:null|string, pageSize, hasMore}; count optional only when cheap and needed. IDs serialized strings. ISO 8601 UTC instants. All input schemas strict, reject extra properties, cap body at 32 KB public forms / 512 KB admin text; upload binary bypasses app. Cursor opaque signed or strictly validated, includes normalized filter fingerprint and final sort key+ID. A search cursor follows the lookahead rule in BR-41: when an accepted result is used only to determine hasMore and is not returned, the cursor resumes immediately before that result. Never accept arbitrary Mongo operators or projection/sort field names.
| Status | Code | Use |
|---|---|---|
| 400 | VALIDATION_ERROR / INVALID_CURSOR | Invalid shape, bounds, dates, filters |
| 401 | AUTH_REQUIRED | Auth/grant absent on protected action |
| 403 | FORBIDDEN / MFA_REQUIRED / CHALLENGE_FAILED / CHALLENGE_REQUIRED / ENDPOINT_DISABLED | Permission, challenge required or failed, or direct HTTP request to a Better Auth path excluded by BR-39. A rejected auth path performs no operation |
| 404 | NOT_FOUND | Missing or not public / inaccessible |
| 409 | VERSION_CONFLICT / SLUG_CONFLICT / REFERENCE_CONFLICT / NAME_CONFLICT | Concurrent edit, slug/relationship, organization or subject name, alias or slug reserved by another record |
| 422 | RULE_VIOLATION / COUPON_UNAVAILABLE | Valid shape, invalid business action |
| 429 | RATE_LIMITED | Retry-After seconds; safe message |
| 503 | TEMP_UNAVAILABLE | DB/provider/worker failure; retry conservatively |
| 500 | INTERNAL_ERROR | Log correlation, no private details |

## HTTP endpoint inventory
| ID | Method/path | Request | Success | Access |
|---|---|---|---|---|
| API01 | GET/POST /api/auth/[...all] | Better Auth defined | library contract | staff-only workflows; signup disabled; direct staff-management paths rejected under BR-39 |
| API02 | GET /api/v1/search?q=&type=&cursor=&limit= | q 2–100 chars, type enum, limit 1–24 | grouped or typed public results {id,type,title,summary,slug,countryName?} + cursor; values and eligibility from canonical records (BR-41) | anonymous |
| API03 | GET /api/v1/catalog/{scholarships,opportunities,events,learning,resources} | validated filters (06) incl. q 2–100, organization, subject; limit, cursor | public card DTOs; with q ranked by Atlas Search and revalidated against canonical records (BR-41) | anonymous |
| API04 | GET /api/v1/globe?type= | ALL or supported category enum | {countries:[{iso2,name,lat,lng,count,categories}],asOf} | anonymous cached |
| API05 | POST /api/v1/coupons/redeem | {ebookId,code,requestKey,turnstileToken?} plus signed guest nonce cookie | {ebookId,expiresAt,unlocked:true}; HttpOnly grant cookie, Path=/api/v1/ebooks | anonymous restricted |
| API06 | POST /api/v1/ebooks/download | {ebookId} | {downloadUrl,expiresAt} no-store; browser navigates | valid grant (or public resource via separate link) |
| API07 | POST /api/v1/media/intents | {purpose,filename,mime,sizeBytes,checksum?} | {assetId,uploadUrl,requiredHeaders,expiresAt}; requiredHeaders includes the signed `If-None-Match: *` condition | staff media permission |
| API08 | POST /api/v1/media/finalize | {assetId} | {assetId,state:"VERIFYING" or "READY"} 202/200; seals the uploaded bytes before verification (BR-38). Repeated finalize returns current state and does not create another sealed copy | owner/media permission |
| API09 | GET /api/v1/media/{id}/status | id | {id,state,reasonCode?,width?,height?} | owner or authorized staff |
| API10 | POST /api/v1/newsletter/subscribe | {email,consent:true,policyVersion,turnstileToken} | generic accepted message, 202 | anonymous |
| API11 | POST /api/v1/newsletter/confirm | {token} | {confirmed:true} or safe expired error | token |
| API12 | POST /api/v1/newsletter/unsubscribe | {token} | generic idempotent success | token |
| API13 | POST /api/v1/contact | {name,email,subject?,message,requestKey,turnstileToken} | 202 {received:true} | anonymous |
| API14 | POST /api/v1/analytics/events | {type,entityType?,entityId?,eventKey,consentVersion?} | 202 or no-op | anonymous, bounded allowlist |
| API15 | GET /api/v1/jobs/run | bearer CRON_SECRET, no arbitrary command | {processed,failed,remaining?} no secret info | authenticated scheduler |
| API16 | GET /api/v1/health | none | minimal {status:"ok"}; degrade 503 | probe; no dependency details |
| API17 | POST /api/v1/coupons/session | empty bounded request | signed guest nonce cookie, no identifying payload | anonymous, rate-limited |
| API18 | GET /api/v1/ebooks/access-status?ebookId= | ebookId; grant cookie if present | {unlocked,expiresAt?}, Cache-Control: private, no-store | anonymous, rate-limited |

API02 unfiltered query returns top 3 per type for grouped UI; typed tab returns cursor pages. Results count not claimed unless actually counted. API02 and API03 apply BR-41: canonical revalidation, refill and lookahead-aware cursor placement. An accepted lookahead result that is omitted from the current page is the first result of the next page. A page may contain fewer items than requested when the refill budget is reached; `hasMore` and `nextCursor` indicate whether later candidates or a withheld accepted result remain. API03 may be omitted if pagination via URL RSC; if omitted don't create dead clients. API05 cookie grant per ebook using safe bounded cookie name derived from ID; limit active cookies (e.g. five), revoke/remove older browser cookies, do not rely on client-held expiry. API06 does not accept storage key or path. Cookie issuance occurs only after commit. API11/12 GET pages render confirmation and POST separately to avoid link scanners consuming tokens. Transactional provider retry occurs via outbox.

### Example coupon exchange
POST /api/v1/coupons/redeem
```json
{"ebookId":"65a000000000000000000001","code":"WEBINAR-EXAMPLE","requestKey":"client-generated-uuid"}
```
Illustration only, not real coupon. Guest nonce obtained from API17 before request; server may demand fresh Turnstile after risk threshold. Same requestKey reused on network retry. Server rejects malformed keys and checks origin. Success:
```json
{"ok":true,"data":{"ebookId":"65a000000000000000000001","unlocked":true,"expiresAt":"2026-12-21T08:30:00Z"},"requestId":"example"}
```
Failure code COUPON_UNAVAILABLE uses message "This code is invalid or no longer available for this e-book." Do not reveal remaining uses or which rule failed; staff sees audit/report. Rate-limit returns separate retry instruction.

## Admin actions (typed server commands)
Every action begins with fresh authorization, parses strict schema, validates relation/asset and expected version. No trust of client-supplied actor/role. Return same success/error envelope; fields may contain permitted edit DTO. Reads authorize separately, paginate. Mutations log safe actor and entity. Registry:
| ID | Command | Input beyond session | Output |
|---|---|---|---|
| A01 | createDraft(type) | validated draft fields from 04 (minimum title; incomplete optional until publish) | id, slug, version,draftState |
| A02 | saveDraft(type) | id,expectedVersion,allowed draft fields | id,version,draftState; verificationStatus and invalidatedFields when BR-42 resets verification |
| A03 | submitForReview(type) | id,expectedVersion | state/version |
| A04 | review(type) | id,expectedVersion,decision APPROVE/REJECT,reason? | state/version |
| A05 | publish(type) | id,expectedVersion,approvedVersion,emergencyReason? | publishedVersion,visibility |
| A06 | schedule(type) | id,expectedVersion,approvedVersion,publishAt | schedule/version |
| A07 | cancelSchedule(type) | id,expectedVersion | version |
| A08 | unpublish / archive / softDelete / restore | id,expectedVersion,reason | visibility,version |
| A09 | changeSlug(type) | id,expectedVersion,newSlug,reason | slug,redirect |
| A10 | setFeatured(type) | id,expectedVersion,featured,priority | draft updated; publish workflow applies |
| A11 | upsertCountry / category / organization / subject | id?,expectedVersion?,fields,aliases? | id/version; organization and subject conflicts return 409 NAME_CONFLICT with the existing record ID visible to authorized staff; response may include similar existing records for review (BR-40) |
| A12 | setReferenceActive | id,expectedVersion,active | id/version |
| A13 | reorderHero | orderedIds[],expectedVersions[] (max 30) | updated draft priorities; atomic conflict check |
| A14 | createCoupon | ebookId,eventId,code? (generate if absent),startsAt?,expiresAt,maxUses | id, code once, version |
| A15 | updateCoupon | id,expectedVersion,maxUses?,expiresAt?,active? | id,version,usedCount |
| A16 | revokeGrant | redemptionId,reason | revokedAt |
| A17 | saveAd / toggleAd | id?,expectedVersion?,validated creative,URL,dates,placement,priority | id/version |
| A18 | saveSettings | expectedVersion,allowlisted fields | public config/version |
| A19 | inviteStaff | email,role,canReview?,canPublish? | user id,status INVITED |
| A20 | setRole / ban / revokeSessions | userId,role or reason,expected state | safe staff state; administrator only, MFA required, audited, last-administrator protection serialized (BR-39) |
| A21 | markMessage | id,expected state,next state | status |
| A22 | exportSubscribers | confirmed/status filter, explicit confirmation | short-lived protected export or bounded streamed response |
| A23 | retryJob | outboxId,reason | nextRunAt/status; only DEAD jobs; next claim receives a new lease token (BR-43) |
| A24 | deleteMedia | assetId,reason | state; reference conflict if in use |
| A25 | unbanStaff (admin) | userId,expected state,reason | safe staff state; requires new sign-in; audited under BR-34 and BR-39 |
| A26 | setStaffGrants (admin) | userId,expectedVersion,canReview,canPublish,reason | grants,version |
| A27 | assignRecord (admin or reviewer) | type,id,assigneeId or null,expectedVersion | assigneeId,version |

Types in A01–A10 allowlist scholarships/opportunities/events/learning/articles/pages/hero, not arbitrary collection names. Server route for preview is GET /admin/{module}/{id}/preview, never public token by default. Admin actions with external side effects enqueue rather than synchronously mail. Admin content list query DTO {filters,sort,cursor,limit<=50}; draft DTO excludes secrets, includes review metadata and optimistic version. Error on stale expectedVersion tells editor reload/compare; never silently last-write-wins.

## Analytics protocol
Allowed client events page_view, scholarship_view, opportunity_view, event_view, ebook_view, resource_view, apply_click, registration_click, ad_impression, ad_click, search. Do not accept client coupon_success, download_request or subscriber_confirmed; record these from authoritative server operation. Validate public entity/target, rate cap, aggregate and dedupe; cannot guarantee client authenticity. No free-form URLs, coupon code, query text with PII, email. No counting changes on retries.
