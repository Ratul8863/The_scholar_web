# 09 — Rendering, performance, caching and scale

## Design principle
Server Components are not automatically static; SSR means request-time render; SSG/prerender generates reusable HTML/RSC; CSR hydrates or fetches interactive portions; streaming/Suspense sends a usable shell without waiting for every section. Use one documented cache model for the pinned Next.js release. Proposed Cache Components (current compatible stable) with explicit use cache/cacheLife/cacheTag; do not mix with legacy ISR flags incorrectly. Confirm actual production behavior via tests, not assumptions.

| Route | Strategy | Cache / interaction |
|---|---|---|
| / | prerender/cache public shell + server section queries, stream noncritical | tags home, hero, settings, catalog; first hero LCP; client carousel only |
| scholarship/opportunity/event/resource detail | cacheable server render for public DTO; hot paths prerender optionally | record and list tags; related block streamed; metadata same query deduped; 404/redirect correctly |
| listing routes | dynamic SSR from validated searchParams with Suspense | common filter-only first pages cached; q and uncommon filters uncached; Atlas Search for q; URL-driven client filters |
| /search | SSR results on direct route; CSR debounce optional API | no raw PII query logs; short common query cache only; abort stale responses |
| /learning/[slug] | public shell and client unlock island | public DTO cache only; API18 no-store; client coupon form |
| about/contact/legal | cached published content | contact form client; tags site/pages |
| newsletter token pages | dynamic, no-store/noindex | no token in analytics |
| /admin/* | dynamic authenticated RSC shell and paginated reads | no shared cache; client small interactive forms/tables; navigation skeleton |
| API auth/admin/coupon/upload/job | dynamic Node, no-store | auth and grant never cached |
| globe | lazy client-only WebGL after intersection | country list SSR/fallback; count query cached |

## Cache tags and freshness
Keys include module, live version where appropriate, normalized parameters and locale if introduced. Tag families: site:settings, home:sections, hero:list, catalog:scholarships, catalog:opportunities, catalog:events, catalog:learning, catalog:articles, record:{type}:{id}, entity-slug:{type}:{slug}, taxonomy:country/category, globe:counts, sitemap, ads:placements. No session cookie, user object or grant inside shared cache. Cache only allowlisted public snapshots or public query results. Avoid caching arbitrary high-cardinality search parameters. Hot public cache maximum staleness for publication-sensitive content ≤60s; scheduled job runs every minute where host supports, SLO ≤5 min. Use short explicit hard expiry and invalidate affected tags after commit; normal edit draft does not invalidate public. Time-sensitive status/ads/hero use query time + nearest boundary and hard expiry ≤60s; UI may refresh near deadline. Atlas Search indexes are eventually consistent. Recheck each candidate against the canonical live record before displaying it: publication visibility, withdrawal, archive and deletion, current structured filters, deadline status at request time, funding type, organization, subject, cancelled events and current searchable text (BR-41). Render fields from the canonical live snapshot.

| Mutation | Invalidate |
|---|---|
| publish/unpublish/slug/feature | record, old/new slug, module list, home, sitemap, globe if eligible |
| category/country update | taxonomy, related modules/home/globe |
| settings/pages | settings, page tags, home, metadata |
| ads/hero | placement/hero/home |
| coupon/redemption/staff | no public personalized cache; admin reads fresh |

Server Action can use updateTag for immediate read-after-write; Route Handler/worker uses revalidateTag with appropriate expiry semantics. Stale-while-revalidate allowed only within budget; emergency unpublish uses immediate expiration, not stale-serving mode. Explicit hard expiry and verified distributed behavior required. Outbox retries cache invalidation if first attempt fails. Potential residual public browser/CDN caches: keep public publication-sensitive revalidation bounded and avoid Cloudflare Cache Everything on app HTML; emergency takedown removes content API access first and purges CDN/rotates asset if needed. No broad 24h caching of deadline-sensitive listings. Private R2 signed access never cached.

## Query and latency plan
- Cached pooled MongoClient, compute region aligned Atlas region; no per-request reconnect. Measure cold start and warm connection separately.
- Project only card fields; body/detail queries separate. Related queries bounded. Fetch referential names in batch or denormalize snapshots with explicit rebuild; no N+1 lookups. Parallelize independent queries only outside transactions; do not load all analytics counts on every admin page.
- Query 12–24 items plus one for hasMore; stable cursor sort on indexed fields using _id tie-break, seek range not unbounded offset. The extra item is used only to determine hasMore and is excluded from the current page. For these indexed queries, the next cursor follows the last item returned on the current page, so the extra item is returned on the next page. Admin max 50. If count expensive, omit exact total. Atlas Search index only live searchable projection; use supported searchAfter/continuation with a deterministic ID tie-break. Fetch candidates in batches and revalidate each against the canonical record under BR-41. Continue until the page has the requested number of accepted results and one additional accepted lookahead result has been found for hasMore, candidates are exhausted, or the refill budget of 5 batches or 200 examined candidates is reached. Return at most the requested number of accepted results; do not return the lookahead result on the current page. When a lookahead result exists, hasMore=true and the next cursor stores the search continuation position immediately before that lookahead result, so the next page starts with it. Rejected candidates between the last returned result and the lookahead result may be skipped. When candidates are exhausted without a lookahead result, hasMore=false and nextCursor=null. If the refill budget ends first, return the accepted results collected so far, up to the requested number. If no accepted result was withheld, the cursor points after the last examined candidate. If an accepted result was withheld, the cursor points immediately before it. hasMore=true while unexamined candidates or a withheld accepted result remain. The cursor includes the query, filter and sort fingerprint. Remove duplicate IDs. Pagination is consistent for unchanged canonical data and unchanged search ordering; changes between page requests can change later results. No unanchored regex fallback. Search unavailable state while index builds.
- For home, load independent limited sections concurrently with a concurrency cap, cache public DTOs, profile aggregated read on high load. Use list-level memoization/request dedupe for metadata/layout. Country globe aggregate active records not per-country queries; initially on-demand cached aggregation, materialized counts only if profiling requires.
- Avoid layout blocking by heavy admin dashboard data, route loading boundaries and prefetched links where appropriate; no repeated session/API waterfall. Auth checks per protected use case are required even if parent layout verifies.
- Lazy WebGL bundle with device-friendly pixel ratio, pause when offscreen/hidden, no auto rotation for reduced motion. Only LCP hero eagerly prioritized; image sizes and responsive srcset, WebP/AVIF where allowed, fonts subset Bangla when needed; no third-party analytics script before consent.

## Proposed performance budgets and verification
| Metric | Target / test |
|---|---|
| warm server p95 detail service | ≤200ms |
| warm listing service p95 | ≤350ms |
| warm search p95 (global and listing q) | ≤500ms |
| coupon mutation p95 | ≤750ms excluding challenge upstream, include DB transaction |
| cached public TTFB | p95 ≤500ms measured in-region; also record Bangladesh RTT |
| cold public TTFB | report separately; investigate >1.5s p95 |
| list read DB operations | ≤3 application operations incl bounded lookup, excluding auth |
| public detail | ≤4 application reads incl related; metadata should dedupe |
| home | ≤8 bounded section reads on cold cache; cached repeat should avoid content DB reads |
| baseline initial JS | proposed ≤180 KiB compressed first-load route JS excluding globe and consented third party; adjust based measured framework baseline |
| Web Vitals | field p75 LCP≤2.5s, INP≤200ms, CLS≤0.10 |
| lab | mobile simulated slow network; 3 runs median, report LCP/CLS/TBT (not INP proxy equivalence) |
| 50 concurrent read users/10 staff | 15-minute ramp/steady load on staging, seed 25k realistic synthetic records, p95 and error rate <1% |
| coupon concurrency | 100 simultaneous attempts maxUses=10, exactly ten distinct committed grants and counter=10 |
| shared-IP webinar workflow | 300 distinct browsers behind one IP complete guest session, redemption, unlock status and download within one minute; record challenges and 429 responses per endpoint (T46) |

Budgets are not performance results. Use production build, nearby and Bangladesh network, cold/warm runs separately. Log request ID, method/route status, duration, query count, query/transaction durations, cache hit/miss, no sensitive parameters. Run explain executionStats representative filters; compare documents examined vs returned, reject uncontrolled COLLSCAN on large lists. Alert p95 breach sustained 10 minutes and error rates; use actual baseline to refine index plans. Scale vertically/connection limits and cache before introducing new services. Do not promise load capacity without tests.
