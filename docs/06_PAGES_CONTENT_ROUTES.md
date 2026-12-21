# 06 — Information architecture, pages, content and routes

## Navigation and design
Primary: Home, Scholarships, Opportunities, Events, Free Learning, Resources, About; search and optional Explore CTA. Footer: logo/tagline, explore, about/contact/privacy/terms, approved socials, current year. Sticky header optional, keyboard-visible focus, mobile drawer closes on route change. Avoid unnecessary visual clutter; premium whitespace, readable typography, accessible contrast, consistent design tokens. Initial palette neutral and navy pending owner-provided brand kit. Do not scrape or invent Facebook branding. Official Facebook reference https://www.facebook.com/thescholar.bd (not verified).

## Homepage (ordered)
| # | Section | Data | Content / interactions |
|---|---|---|---|
| 1 | Header | settings | nav, logo, search |
| 2 | Hero | active published hero priority | responsive images, title, subtitle, CTA, manual carousel controls, reduced motion; approved neutral fallback if empty |
| 3 | Categories | active discovery taxonomy | icon/image, description, link to correct filtered listing |
| 4 | Featured opportunities | live active featured opportunities limit 6 | type, country, degree level, funding if verified, deadline, details |
| 5 | Upcoming events | upcoming live events limit 4 | cover, date/time/zone, category, deadline, register or view |
| 6 | Scholarship highlights | live active selected scholarships limit 6 | org/country, level, funding, deadline, details |
| 7 | Free learning | published featured learning limit 4 | access, cover, author, short description, webinar participant label |
| 8 | Latest resources | published articles limit 4 | date, thumbnail, category, summary, read |
| 9 | Globe | cached active public counts | country list immediately; 3D deferred; tooltip count/categories/filter and listing CTA |
| 10 | Newsletter | settings | email/consent, submit, clear statuses |
| 11 | Footer | settings | approved links |
Counts are proposed UI caps and configurable within safe maxima. Optional empty sections hide gracefully (except primary navigation, verified fallback hero and footer). No seed data on real production. No claim of official scholarship funding.

## Public route inventory and page content
| Route | Primary content | Actions and states |
|---|---|---|
| / | homepage above | section CTAs, navigation |
| /scholarships | search, filters, sort, grid cards, pagination | apply/reset/share filters; results and empty/error |
| /scholarships/[slug] | title, org/country, key facts, overview, eligibility, academic/language/IELTS, nationality, funding, docs, process, dates, source + last verified, related | external official apply CTA if active; closed status; breadcrumbs |
| /opportunities | category navigation, filters/cards | same pattern |
| /opportunities/[slug] | category, title/org/country/location, benefits/funding, eligibility/levels/subject, docs/process/dates/source | verified official link, related |
| /events | upcoming/featured/past tabs, category/search | list cards, register/view |
| /events/[slug] | cover, schedule/timezone, organizer/speaker profiles, format/platform, instructions, related ebook | external registration where open; cancelled/closed state |
| /learning | types, category/access filters, ebooks/courses | public download or view; webinar label |
| /learning/[slug] | cover, author/platform, description, verified cost/certificate, access mode, related/event | public approved file, external link, or coupon form → unlocked/download; unlocked state comes from API18 in a client island |
| /resources | articles/guides/news, search/category/tag | readable cards |
| /resources/[slug] | title, author/date, image, article body, related | share, copy URL |
| /search | query and type tabs, grouped matches | edit/type/page, empty, service error |
| /about | approved mission, vision, categories, approved team and socials | explore/contact |
| /contact | official email/social and contact form | field errors, submit, retry, success |
| /privacy and /terms | approved editable legal content | no invented legal copy |
| /newsletter/confirm and /newsletter/unsubscribe | token confirmation UI | POST via API; noindex/no-store, strip token after use; expired help |
| /sitemap.xml /robots.txt | public indexable URLs | exclude unpublished, admin, token/API routes |
| 404 / error | useful copy, home/search | retry safe reads; never expose stack |
| old slug | permanent redirect for explicit alias to live item | otherwise 404, no generic redirects |

Listing query contract: q 2–100 chars, cursor, sort (relevance when q is present, else newest/deadline for catalog, upcoming for event), limit default 12 max24; scholarship country ISO2; organization slug (university filter); level; degree; subject slug; funding; ielts REQUIRED/NOT_REQUIRED/UNKNOWN; deadline range YYYY-MM-DD interpreted as UTC filter instants with stated dates; nationality ISO2; status; opportunities category/level/country/organization/subject/funding/status/deadline; events tab upcoming/past/featured, category, q; learning type/category/access; articles category/tag/q. With q, Atlas Search runs the text clause and structured filters in one search stage. Each candidate is then loaded from the canonical record and rechecked for current visibility, requested filters, deadline or event status, cancellation, archive state and current text, as defined in BR-41. Displayed card fields come from that canonical record. Pagination follows BR-41: an accepted lookahead result omitted from the current page is returned at the start of the next page. Without q, indexed MongoDB queries apply the same current filters. No regex fallback: if search is down, say so and keep filters working. Multiple values of same key OR; distinct filters AND. Reject unsupported values or show invalid-filter guidance; change filter or q resets cursor. UI controls stay responsive, debounced search 250–400 ms and cancel stale requests. Mobile filters in drawer with Apply/Clear; preserve scroll/back URL.

### Initial taxonomies
Opportunity: Internships, Fellowships, Exchange Programs, Research Grants, Competitions, Conferences, Training Programs, Leadership Programs, Volunteer Opportunities, Other International Opportunities.
Event: Webinars, Seminars, Workshops, Career Events, Online Sessions, Conferences, Training Programs, Other Educational Events.
Discovery: Scholarships, Internships, Fellowships, Exchange, Research, Competitions, Conferences, Online Learning.
Academic: Undergraduate, Bachelor's, Master's, PhD, Postdoctoral, Other; clarify overlap at approval. Funding: Fully Funded, Partially Funded, Tuition Waiver, Professor Funded, Self-Funded/Financial Aid, Unknown. All managed/displayed consistently; unknown not automatically fully funded.
Globe country counts combine eligible scholarships/opportunities plus upcoming events with country, avoid duplicated items; type filters match query service definitions. Online/global no forced location. Accessible country list is baseline.

## Admin routes and workflows
Sidebar groups: Overview; Content (Hero, Scholarships, Opportunities, Events, Learning, E-books, Articles, Pages); Taxonomy (Countries, Categories, Organizations, Subjects); Campaigns (Coupons, Ads); Audience (Subscribers, Messages); Media; Administration (Users, Settings, Reports, Audit, Jobs). Render only permitted modules; role check still server side. E-books filtered learning view, not second source of data. Breadcrumbs/back to list keep filter state; optional recent destinations in session local UI without leaking privileged data. Each list paginated, searchable, sortable with bounded filters and status; detail forms show draft/live version and validation. Scholarship and opportunity forms show when a change to a verification-sensitive field has set verification to NEEDS_REVIEW (BR-42). No admin dashboard all-record scans.
| Route | Contents |
|---|---|
| /admin/login, /admin/forgot-password, /admin/reset-password, /admin/verify-2fa | staff auth flow |
| /admin | real summary cards, review queue, expiring deadlines, recent safe activity |
| /admin/{hero,scholarships,opportunities,events,learning,ebooks,articles,pages} | filter/list, /new where applicable, /[id]/edit, /[id]/preview; status actions |
| /admin/{countries,categories,organizations,subjects,media} | list and create/edit or upload; reference usage. Organization and subject forms accept aliases, reject reserved name/alias/slug conflicts, and show similar existing records for review (BR-40). Media status shows pending scan, rejected checksum mismatch and ready state |
| /admin/coupons | campaign list, /new, /[id]/edit, /[id]/redemptions (paginated) |
| /admin/ads | campaign list and new/edit, placement preview |
| /admin/subscribers | status/date paginated, approved export |
| /admin/messages | list and /[id] read/resolve |
| /admin/users | invite, edit grants/role, disable, unban, revoke session; actions use application commands, and direct Better Auth staff-management endpoints are disabled (BR-39) |
| /admin/settings | brand/contact/social/SEO/home/ad/newsletter settings tabs |
| /admin/reports | time range (max 90 days), aggregate reports; ad staff separately scoped |
| /admin/audit | actor/action/entity/time filters, no edit/delete |
| /admin/jobs | failed/pending queue, safe retry |
| /admin/profile | own password, MFA/recovery and logout |

## SEO and UI states
Server-render meaningful content and metadata; canonical live path; noindex admin, preview, search/filter combinations unless separately approved landing; sitemap only live indexable canonical pages updated after publish. Use Article/Event structured data only where valid, verified fields only; organization info owner-approved; no unsupported rich-result promises. Semantic headings, landmarks, breadcrumb, lazy images with explicit dimensions, first hero image prioritized only. Cards with one clear primary action; external link marked (new tab if used rel=noopener noreferrer). All states loading, empty, network errors, unauthorized, forbidden, conflict, submission success, file pending/rejected handled. Respect browser reduced-motion, carousel pause controls, touch targets >=44 CSS px recommended. Avoid injecting private tokens into analytics or referrer. Admin preview and form validation keyboard accessible.
