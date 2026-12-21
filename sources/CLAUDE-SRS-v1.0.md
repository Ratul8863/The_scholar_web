# The Scholar: SRS and System Design

Version 1.0 · 21 December 2026 · Based on the Development Brief v2.0 · Status: draft for approval

## 1. Summary and key decisions

The Scholar is a CMS-driven platform where students in Bangladesh find verified scholarships, opportunities, events and free learning resources. It is built as one Next.js application with a public site, a custom admin panel and a server backend.

| Area | Decision | Reason |
| --- | --- | --- |
| Framework | Next.js 16.5 (latest security patch), App Router, TypeScript | One codebase for frontend and backend |
| UI | Tailwind CSS 4, shadcn/ui, React Hook Form, Zod | Fast, consistent, shared validation |
| Database | MongoDB Atlas with Mongoose | Chosen stack; flexible content fields |
| Auth | Better Auth (MongoDB adapter, admin and 2FA plugins) | Staff accounts, roles, sessions |
| Files | Cloudflare R2, one public and one private bucket | Images are public, PDFs stay private |
| CMS | Custom admin panel, no Sanity | One database, one login, no extra service |
| Hosting | Vercel, with Cloudflare DNS | Simple deploys and caching |
| Email | Resend and smtp both <br>switching with one click&#32; | Newsletter confirmation, contact, password reset |
| Search | MongoDB Atlas Search | No separate search server |
| Globe | react-globe.gl (Three.js) | Arcs and markers built in |

**Needs client approval:** the brief suggests Sanity and PostgreSQL. This design replaces them with a custom admin and MongoDB. That gives full control but means more admin screens to build.

## 2. Scope and users

**In the MVP:** dynamic homepage, scholarships, opportunities, events, free learning, articles, coupon e-book unlock, globe, search, admin panel, roles, ads, newsletter, SEO, analytics.

**Not in the MVP:** student accounts, payments, e-book sales, checkout, internal event ticketing, LMS, mobile app.

| User | Login | Can do |
| --- | --- | --- |
| Visitor | No | Browse, search, subscribe, unlock e-books with a coupon |
| Researcher | Yes | Create and update scholarships and opportunities, submit for review |
| Editor | Yes | Manage content, events, articles; publish if granted |
| Ad Manager | Yes | Manage ad campaigns and see ad stats only |
| Administrator | Yes, 2FA required | Everything, including users, settings, coupons |

Public sign-up is disabled. The first administrator is created by a seed script and invites the others.

## 3. Functional requirements

| ID | Requirement | Done when |
| --- | --- | --- |
| FR-01 | Hero slides: desktop and mobile images, CTA, category, order, schedule, preview | Only active slides inside their date window show; a fallback shows if none |
| FR-02 | Categories and countries managed in admin | A new category appears without a deploy |
| FR-03 | Scholarship CRUD with all fields from brief §6.3 | Cannot publish without source URL, official URL and last-verified date |
| FR-04 | Scholarship filters: country, university, level, degree, subject, funding, IELTS, deadline, nationality, status | Filters combine and live in the URL |
| FR-05 | Opportunity CRUD and filters (10 categories) | Same verification rules as scholarships |
| FR-06 | Deadline status: Upcoming, Open, Closing Soon, Closed, with manual override | Calculated in the record’s timezone; Closing Soon is 14 days by default |
| FR-07 | Events with speakers, timezone, format, status, external registration | Past events leave the upcoming list automatically |
| FR-08 | E-books linked to events, coupons with expiry and usage limit | All cases in §9 pass |
| FR-09 | Learning resources and external courses | External links are clearly marked |
| FR-10 | Articles with tags, SEO fields, preview, schedule | Drafts never appear publicly |
| FR-11 | Site-wide search | Results across 5 content types with an empty state |
| FR-12 | Globe driven by published, active records | Counts match the listing pages; 2D list if no WebGL |
| FR-13 | Newsletter with double opt-in and unsubscribe | Duplicate emails handled quietly |
| FR-14 | Contact form with spam protection | Message saved and emailed |
| FR-15 | Ads: placement, dates, priority, label | Rail hides when no active ad; no rail on mobile |
| FR-16 | Settings: logo, favicon, socials, SEO defaults, homepage section toggles | Changes appear without a deploy |
| FR-17 | Workflow: Draft, In Review, Published (future date = Scheduled), Archived | Soft delete with confirmation and restore |
| FR-18 | Dashboard, reports, audit log | Every admin write is logged with user and time |

## 4. Non-functional requirements

| Area | Target |
| --- | --- |
| Speed | On mobile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1 |
| API | p95 under 300 ms for listing and search queries |
| Freshness | Published changes visible within 1 minute; scheduled ones within 5 |
| Availability | 99.9% goal; daily database backup |
| Devices | 360 px and up, no horizontal scroll |
| Accessibility | WCAG 2.1 AA, keyboard use, reduced motion |
| Trust | No invented deadlines, amounts or links, including in seed data on production |

## 5. System architecture

```text
Visitor / Admin browser
        |
   Cloudflare DNS
        |
   Vercel: Next.js app
   ├─ proxy.ts          (cookie check, redirect only)
   ├─ Server Components (public pages, cached)
   ├─ Server Actions    (admin writes)
   ├─ Route Handlers    (coupon, search, upload, auth)
   └─ Service layer     (business rules + permission checks)
        |                |               |
   MongoDB Atlas    Cloudflare R2      Resend
                    ├─ public bucket  (images via cdn. domain)
                    └─ private bucket (PDFs, signed URLs only)
```

It is a modular monolith: one deployment, separated by feature. Each request flows **route or action → Zod validation → permission check → service → repository → MongoDB**. Pages and components never query the database directly; they call services.

### Folder structure

```text
src/
  app/
    (public)/            home, scholarships, opportunities, events, ...
    (auth)/admin/login/
    admin/(panel)/       dashboard and modules
    api/                 auth, coupons, search, uploads, cron
  modules/
    scholarships/        model, schema, service, actions, components
    opportunities/ events/ ebooks/ coupons/ articles/
    hero/ ads/ newsletter/ settings/ media/ users/
  lib/                   db, auth, permissions, r2, email, rate-limit, env
  components/            ui, layout, cards, filters, globe
  proxy.ts
```

## 6. Rendering and performance

| Page | Strategy | Cache |
| --- | --- | --- |
| Home | Server rendered, cached sections, streamed with Suspense | Tags per section, 5 min life |
| Detail pages | Prerendered, regenerated on demand | Tag per record |
| Listing pages | SSR from URL query; results cached per filter set | List tag, 5 min life |
| About, legal | Static | Until edited |
| Search | SSR first load, client updates while typing | Short or none |
| Admin | Dynamic, never publicly cached | None |
| Globe | Client only, loaded when scrolled into view | Country data cached |

- Server Components are the default. Client Components only for filters, forms, carousel, globe, mobile menu and admin tables.
- Enable Cache Components. Use `use cache`, `cacheTag` and `cacheLife`; admin actions call `updateTag` or `revalidateTag`.
- A scheduled item appears when the short cache expires, because queries check `publishAt <= now`.
- Deadline status is derived from dates, never stored as a fixed value that goes stale.
- Use `next/image`, `next/font`, cursor or page limits of 12 to 24 items, and field projection on every list query.
- Reuse one MongoDB connection across serverless calls. Put Vercel and Atlas in the same or nearest region (Singapore or Mumbai).

## 7. Database design

Better Auth manages `user`, `session`, `account`, `verification` and its 2FA collection.

**Shared content fields:** `title, slug (unique), summary, body, state (draft|in_review|published|archived), publishAt, featured, seo{title,description,image}, createdBy, updatedBy, deletedAt, timestamps`.

**Shared verification fields:** `sourceUrl, officialUrl, lastVerifiedAt, verificationStatus, verifiedBy, internalNotes`.

| Collection | Main fields | Indexes |
| --- | --- | --- |
| scholarships | countryId, organization, levels\[\], degreeType, subjects\[\], fundingType, coverage, tuition, allowance, accommodation, nationalities\[\], eligibility, academicReq, languageReq, ielts{required,minBand}, documents\[\], process, opensAt, deadlineAt, timezone, statusOverride | slug; state+deadlineAt; countryId; levels; fundingType |
| opportunities | categoryId, organization, countryId, location, eligibility, levels\[\], subjects\[\], benefits, funding, documents\[\], process, opensAt, deadlineAt, timezone, statusOverride | slug; categoryId+state+deadlineAt; countryId |
| events | categoryId, cover, startsAt, endsAt, timezone, format, venue, speakers\[{name,designation,image}\], organizer, registrationDeadline, registrationUrl, instructions, statusOverride | slug; state+startsAt |
| ebooks | author, coverKey, pdfKey, fileSize, eventId | slug; eventId |
| coupons | code (normalized), ebookId, eventId, expiresAt, maxUses, usedCount, active | code unique; ebookId |
| redemptions | couponId, ebookId, ipHash, createdAt, downloadCount | couponId+createdAt |
| resources | type, categoryId, author, externalUrl, fileKey, accessType, free, certificate | slug; type+state |
| articles | categoryId, tags\[\], author, image | slug; state+publishAt; tags |
| categories | kind, name, slug, icon, description, order | kind+slug unique |
| countries | name, iso2, lat, lng | iso2 unique |
| heroSlides | desktopKey, mobileKey, subtitle, ctaLabel, ctaUrl, categoryId, order, startsAt, endsAt, active | active+order |
| ads | creativeKey, url, advertiser, placement, startsAt, endsAt, priority, active, impressions, clicks | placement+active |
| media | key, bucket, mime, size, alt, uploadedBy | key unique |
| subscribers | email, status, tokenHash, confirmedAt | email unique |
| messages | name, email, message, status | createdAt |
| settings | single document: brand, contact, socials, seo, homepage toggles | none |
| auditLogs | actorId, action, entity, entityId, diff | entity+entityId |
| metrics | day, event, entityId, count | unique on all three |
| rateLimits | key, count, expiresAt | key unique; TTL on expiresAt |

## 8. Pages and content

**Header:** Home, Scholarships, Opportunities, Events, Free Learning, Resources, About, search, Explore button.

**Footer:** logo, tagline, explore links, About, Contact, Privacy, Terms, social links, copyright.

| Route | Content |
| --- | --- |
| `/` | Hero, categories, featured, events, scholarships, learning, latest resources, globe, newsletter |
| `/scholarships` | Filters, sort, cards, pagination |
| `/scholarships/[slug]` | Key facts, funding, eligibility, documents, process, deadline, official apply button, source and verified date, related |
| `/opportunities`, `/opportunities/[slug]` | Same pattern with category filters |
| `/events` | Upcoming, featured, past, category filter |
| `/events/[slug]` | Cover, date and time, venue, speakers, register button, related e-book |
| `/learning` | E-books, courses, study materials |
| `/learning/[slug]` | Resource detail; coupon form for exclusive e-books |
| `/resources`, `/resources/[slug]` | Articles and guides, related items, share links |
| `/search?q=` | Grouped results |
| `/about`, `/contact` | Mission, vision, team; contact form |
| `/privacy`, `/terms` | Legal text, editable |
| `/newsletter/confirm`, `/newsletter/unsubscribe` | Token pages |
| `sitemap.xml`, `robots.txt`, not-found, error | SEO and fallbacks |

The homepage order is fixed as in the brief; each section can be hidden from settings. Free Learning holds files and courses; Resources holds articles.

**Visual direction:** white and off-white surfaces, deep navy text, one accent color for actions, clear serif or strong sans headings, Bangla-capable font fallback, little animation. Final colors should follow the official logo from the [Facebook page](https://www.facebook.com/thescholar.bd). The page blocks automated access, so no branding or content was taken from it.

### Admin routes

| Route | Purpose |
| --- | --- |
| `/admin/login` | Sign in and 2FA |
| `/admin` | Counts, expiring deadlines, items awaiting review |
| `/admin/hero`, `/admin/scholarships`, `/admin/opportunities`, `/admin/events` | List, create, edit, preview |
| `/admin/ebooks`, `/admin/coupons`, `/admin/resources`, `/admin/articles` | Content and coupon stats |
| `/admin/countries`, `/admin/categories`, `/admin/media` | Reference data and files |
| `/admin/subscribers`, `/admin/messages`, `/admin/ads` | Audience and ads |
| `/admin/users`, `/admin/settings`, `/admin/reports`, `/admin/audit` | Administrator only, except permitted reports |

## 9. APIs and critical flows

Admin create, update, publish and delete use Server Actions. Each one checks the session, role and input itself.

| Method and route | Purpose | Limit |
| --- | --- | --- |
| `ALL /api/auth/[...all]` | Better Auth | Strict on sign-in |
| `GET /api/search` | Search | 60 per minute |
| `POST /api/coupons/redeem` | Validate coupon | 5 per minute per IP, adjust for shared campus networks |
| `GET /api/ebooks/download` | Return signed PDF link | 10 per minute |
| `POST /api/uploads/sign` | Signed R2 upload, staff only | 30 per minute |
| `POST /api/newsletter`, `POST /api/contact` | Forms | 3 per minute, Turnstile |
| `POST /api/events/track` | Click and view counts | 60 per minute |
| `GET /api/cron/cleanup` | Remove orphan uploads | Secret header |

### Coupon unlock

1. Student submits the code on the e-book page.
2. Server trims and uppercases it, then applies the rate limit.
3. One atomic update checks and counts the use, so simultaneous requests cannot pass the limit.

```ts
const coupon = await Coupon.findOneAndUpdate(
  { code, ebookId, active: true, expiresAt: { $gt: new Date() },
    $expr: { $lt: ['$usedCount', '$maxUses'] } },
  { $inc: { usedCount: 1 } },
  { new: true, session }
);
```

4. In the same transaction, insert a redemption record.
5. Set a signed, HttpOnly cookie holding the redemption ID, valid for 30 minutes.
6. The download route checks the cookie and returns an R2 link that lasts 5 minutes.

Test cases: valid, wrong, expired, inactive, exhausted, wrong e-book, parallel requests, and direct PDF access. A shared code can be forwarded to others; the usage limit and expiry control this. Unique codes are a later upgrade.

### Upload

The browser asks for a signed URL, uploads straight to R2, then the server confirms size and file signature before saving the record. Images: JPG, PNG, WebP up to 5 MB. PDF up to 50 MB. No SVG uploads.

## 10. Security

- Better Auth database sessions, secure cookies, 2FA for administrators, sign-in rate limit, disabled public sign-up.
- Permissions are checked in the service layer. `proxy.ts` only redirects and is never the security boundary.
- Zod validation on every input; reject MongoDB operators in query input.
- Sanitize rich text on save. Allow only `https` external links.
- Security headers: CSP, HSTS, frame protection, nosniff. Check Origin on custom POST routes.
- Secrets only in environment variables, validated at startup. Separate dev and production database and buckets.
- Least-privilege R2 and Atlas credentials. Store hashed IPs, not raw ones.
- Dependency updates and `npm audit` in CI. Next.js had a scheduled security release on 15 December 2026, so install the patched version.

**Environment variables:** `MONGODB_URI, BETTER_AUTH_SECRET, BETTER_AUTH_URL, R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_PUBLIC_BUCKET, R2_PRIVATE_BUCKET, NEXT_PUBLIC_CDN_URL, RESEND_API_KEY, TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, CRON_SECRET, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID`.

## 11. Delivery plan

Timeline assumes one full-time developer and quick client feedback. It is an estimate, not a commitment.

| Phase | Work | Weeks | Gate before moving on |
| --- | --- | --- | --- |
| 1 | Approval, repo, database, environments | 1 | App runs, database connected |
| 2 | Design system, header, footer, cards | 1.5 | Mobile and desktop approved |
| 3 | Auth, roles, admin shell, media | 2 | Permission tests pass |
| 4 | Scholarships and opportunities | 2.5 | Filters and verification rules work |
| 5 | Events | 1 | Status logic correct |
| 6 | E-books and coupons | 1 | All coupon cases pass |
| 7 | Learning, articles, search, hero, pages | 1.5 | Content editable end to end |
| 8 | Globe | 1 | Fallback and performance checked |
| 9 | Ads, newsletter, analytics | 1 | Events tracked |
| 10 | SEO, testing, launch, handover | 1.5 | Acceptance list in brief §26 passes |

Total: about 14 weeks.

**Testing:** Vitest for services and permissions, Playwright for publish and coupon flows, Lighthouse for speed. CI runs type check, lint, tests and build.

### Services and running cost

Approximate monthly figures from general knowledge, not checked today. Confirm on each pricing page before quoting the client.

| Service | Expected cost |
| --- | --- |
| Vercel Pro (commercial use) | about $20 per member |
| MongoDB Atlas | free for development; about $8 to $30 on Flex |
| Cloudflare R2 | likely free within 10 GB |
| Resend | free tier at first |
| Turnstile, Google Analytics, Search Console | free |
| Domain | yearly fee, depends on extension |

All accounts must be owned by The Scholar.

### Risks

- A custom admin is the largest workload. Build one reusable form and table system first.
- Outdated deadlines damage trust. Show the verified date and list records not checked for 30 days.
- The globe is heavy on low-end Android. Show the country list first and load 3D lazily.
- Shared coupons can leak. Use short expiry and limits.

## 12. Cursor Agent prompts

Run one phase at a time. Put this file in the repo as `docs/SRS.md`, together with the client brief as `docs/BRIEF.md`.

### Master rule (use at the start of every chat)

```text
Read docs/SRS.md and docs/BRIEF.md. SRS wins if they differ.
Stack: Next.js 16 App Router, TypeScript strict, Tailwind 4, shadcn/ui,
MongoDB + Mongoose, Better Auth, Cloudflare R2, Zod.
Rules: Server Components by default. Flow: action/route -> Zod ->
permission -> service -> model. No fake data on production. Check current
official docs before using Next.js or Better Auth APIs.
Do only the phase I name. First show a short plan and wait for my OK.
After coding, run typecheck, lint, tests and build, then stop and report.
```

### Phase prompts

```text
PHASE 1: Scaffold the project with the folder structure in SRS section 5.
Add env validation, cached MongoDB connection, security headers, CI.

PHASE 2: Build design tokens, header, footer, mobile menu, cards, badges,
filter controls, loading and empty states. Show them on a preview page.

PHASE 3: Set up Better Auth with admin and 2FA plugins, four roles, seed
admin script, admin layout, reusable table and form, R2 upload, audit log.

PHASE 4: Build scholarships and opportunities: models, indexes, admin CRUD,
workflow, listing with URL filters, detail pages, deadline status, tests.

PHASE 5: Build events: models, admin, listing, detail, status logic.

PHASE 6: Build e-books and coupons exactly as SRS section 9, with tests for
every case including parallel redemption.

PHASE 7: Build learning, articles, categories, countries, hero slides,
settings, homepage sections, search, about, contact, legal pages.

PHASE 8: Build the lazy-loaded globe with country data from published
records, filters, arcs from Bangladesh and a list fallback.

PHASE 9: Build ads, newsletter double opt-in, analytics events, reports.

PHASE 10: Metadata, sitemap, robots, structured data, cache check,
Playwright tests, accessibility, performance, deployment and admin guides.
```

## 13. Approval checklist

- [ ] Custom admin and MongoDB instead of Sanity and PostgreSQL
- [ ] Logo, brand colors and official contact email
- [ ] Domain name and account owner
- [ ] Who verifies and who publishes scholarships
- [ ] Running cost and timeline
