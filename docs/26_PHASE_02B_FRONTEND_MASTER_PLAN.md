# 26 — Phase 02B frontend master plan

22 December 2026.

**Status:** APPROVED on 22 December 2026, subject to the owner decisions and specification corrections recorded in section 25. Phase 02C was authorized on the same date, limited initially to Batch 01 and Batch 02 followed by a visual checkpoint.

**Planning record:** Phase 02B was planning only. No application source code was changed during Phase 02B.

**Phase 02 and Phase 02A:** IMPLEMENTED — AWAITING OWNER REVIEW. Neither phase is marked complete.

**Production acceptance tests:** T01–T52 remain NOT_RUN.

**Decisions:** D01, D02, D03 and D04 remain approved. D05–D20 remain pending. D19 remains pending until Phase 03. Proposals in documents 26–34 do not approve any pending decision.

## 1. Classification used in the planning documents

| Label | Meaning |
|---|---|
| Approved requirement | Required by the approved Engineering Pack v2.2, including the BR-41 amendment, the original brief, or an approved decision D01–D04 |
| Proposal | A planning recommendation for owner review. It is not approved |
| Assumption | A working interpretation used to make the plan specific. It needs confirmation if it affects scope |
| Unresolved decision | A choice that remains open, including D05–D20 and new choices raised by this plan |

The approved engineering documentation remains authoritative for functionality. Where this plan proposes a visual or sequence change, the proposal is identified as unapproved.

## 2. Purpose

The owner’s Phase 02B request proposes a revised implementation sequence. The complete public-facing frontend would be designed and implemented with realistic synthetic content and centralized mock data before production backend development begins.

The revised sequence proposed by that request is:

1. Phase 02B — Complete Frontend Master Planning
2. Phase 02C — Complete Public Frontend Implementation
3. Phase 02D — Visual, Functional, Responsive, Accessibility and Performance Verification
4. Phase 02E — Owner Approval and Git Checkpoint
5. Phase 03 — Authentication, Backend and Admin CMS
6. Phase 04–09 — Feature APIs, Database Operations and Frontend Integration
7. Phase 10 — Final Verification, Production Deployment and Domain Connection

This sequence changes the order of work. It does not change the approved system architecture, approved functional scope, database design or API contracts. The revised sequence is a proposal until the owner approves it. Document 12 remains the historical roadmap and is unchanged. Document 31 records the proposed sequence.

## 3. Planning documents

| Document | Contents |
|---|---|
| [26 — Phase 02B frontend master plan](26_PHASE_02B_FRONTEND_MASTER_PLAN.md) | Scope, audit, visual direction, decisions, conflicts and risks |
| [27 — Public route and feature matrix](27_PUBLIC_ROUTE_AND_FEATURE_MATRIX.md) | Routes, category destinations, features and requirement traceability |
| [28 — Page content and layout specification](28_PAGE_CONTENT_AND_LAYOUT_SPECIFICATION.md) | Page-by-page content, copy, components, responsive layouts and states |
| [29 — Mock data and interaction plan](29_MOCK_DATA_AND_INTERACTION_PLAN.md) | Mock data architecture, datasets, simulated interactions and replacement strategy |
| [30 — Advertisement placement plan](30_ADVERTISEMENT_PLACEMENT_PLAN.md) | Formats, placements, active and inactive states, accessibility and performance |
| [31 — Revised implementation roadmap](31_REVISED_IMPLEMENTATION_ROADMAP.md) | Proposed sequence, Phase 02C batches, dependencies and exit criteria |
| [32 — Frontend component and asset plan](32_FRONTEND_COMPONENT_AND_ASSET_PLAN.md) | Component reuse, typography, photography and asset inventory |
| [33 — Frontend API and CMS mapping](33_FRONTEND_API_AND_CMS_MAPPING.md) | Pages, components, entities, future APIs, CMS modules and caching |
| [34 — Frontend verification and acceptance plan](34_FRONTEND_VERIFICATION_AND_ACCEPTANCE_PLAN.md) | Verification scope, scenarios, evidence and separation from T01–T52 |

Reference copies:

- `docs/evidence/phase-02b/references/the-scholar-homepage-mockup.jpg`, copied from the homepage mockup attached to the Phase 02B request. SHA-256 `4248FD49785F3C095A5B057A6301E7737206442DE600DCB27A5FA407BBC39E3E`.
- `docs/evidence/phase-02b/references/earlier-university-website-reference.jpg`, copied from an earlier attachment titled “University of Velen”. SHA-256 `1B1FB13D751D12502EC55AE94E34068FBF1776EA38D8FFCF05D7DE82DB752D8B`.

## 4. Sources reviewed

| Source | Use in this plan |
|---|---|
| `sources/BRIEF-v2.0.md` | Original navigation, homepage sections, discovery requirements, e-books, events, globe, advertisements, About, Contact and legal pages |
| `sources/CLAUDE-SRS-v1.0.md` | Original implementation requirements |
| [00 — Master system design](00_MASTER_SYSTEM_DESIGN.md) | Approved and pending decisions |
| [01 — SRS](01_SRS.md) | FR-01–FR-35 and NFR-01–NFR-12 |
| [02 — Business rules](02_BUSINESS_RULES.md) | BR-01–BR-43, including visibility, deadlines, coupon access, advertisements and BR-41 |
| [03 — Software architecture](03_SOFTWARE_ARCHITECTURE.md) | Route files, module boundaries and request flows |
| [04 — Database architecture](04_DATABASE_ARCHITECTURE.md) | Collections and public content fields |
| [05 — API contracts](05_API_CONTRACTS.md) | API01–API18, admin commands A01–A27 and pagination response shape |
| [06 — Pages, content and routes](06_PAGES_CONTENT_ROUTES.md) | Homepage order, public route inventory, listing query contract and taxonomies |
| [07 — RBAC and workflows](07_RBAC_AND_WORKFLOWS.md) | Future admin responsibilities |
| [08 — Security architecture](08_SECURITY_ARCHITECTURE.md) | Public form, coupon and privacy constraints |
| [09 — Rendering and performance](09_RENDERING_PERFORMANCE.md) | Rendering strategy, cache tags and performance budgets |
| [10 — Testing and acceptance](10_TESTING_ACCEPTANCE.md) | T01–T52 |
| [12 — Roadmap](12_ROADMAP.md) | Original phase order |
| [14 — Implementation progress](14_IMPLEMENTATION_PROGRESS.md) | Current phase status |
| [21](21_PHASE_02_PLANNING_REPORT.md), [22](22_PHASE_02_IMPLEMENTATION_REPORT.md), [23](23_DESIGN_SYSTEM.md), [24](24_COMPONENT_INVENTORY.md), [25](25_PHASE_02A_REFINEMENT_REPORT.md) | Phase 02 and Phase 02A plans, implementation and evidence |
| `app/`, `src/`, `proxy.ts`, `public/brand/`, `package.json` | Existing frontend, tokens, components and dependencies |
| `docs/evidence/phase-02a/` | Previous screenshots and verification records |

The original source documents and original logo retain the hashes recorded previously:

| File | SHA-256 |
|---|---|
| `sources/BRIEF-v2.0.md` | `90306AF7B9858F6E5224612BDD0951D621D19FCF266D26905A7B85E851C5D13A` |
| `sources/CLAUDE-SRS-v1.0.md` | `3B5A172B45FB5D2DFB3AB4CCBD1A063A581D462B8AEDDC648CBE6F9049ED4B6A` |
| `public/brand/logo.ai` | `3DC0695D2DA351B723A2805FCE64E140E4C68DFC2CDB1CEB5F4635A8E265A624` |

## 5. Existing project audit

### Repository state

- Local branch: `main`.
- HEAD: `994162843df8ad594c564e2a55b6ac38110a5532`, “Record approved Phase 01 foundation baseline”.
- No remote is configured.
- Phase 02 and Phase 02A changes remain uncommitted.
- Git status listed 49 changed or untracked entries at the start of this planning review.

### Implemented public interface

| Area | Current state |
|---|---|
| `/` | Implemented layout foundation with hero, Explore by Category and Free Learning. The hero photograph is a labelled development placeholder |
| Header | Original logo on a white plate, seven navigation links, search link, “Explore Opportunities” on large screens, mobile drawer |
| Footer | Original logo, tagline, description, Explore links, Organization links including `/privacy` and `/terms`, copyright. Contact details and social links omitted |
| `/design-system` | Development and test preview. Staging and production return HTTP 404 through the proxy rewrite |
| Not-found page | Implemented, with links to home and search |
| Error page | Implemented with retry. It does not include the public header and footer |
| `/api/v1/health` | Implemented health endpoint |
| Feature modules | `src/modules/` contains directory placeholders only |
| Feature routes | Navigation destinations such as `/scholarships`, `/opportunities`, `/events`, `/learning`, `/resources`, `/about`, `/contact`, `/search`, `/privacy` and `/terms` currently lead to the not-found page |

### Existing frontend findings

1. The homepage contains 5 of the 11 required homepage sections: header, hero, categories, Free Learning and the footer. Featured opportunities, upcoming events, scholarship highlights, latest resources, the globe and the newsletter are absent. This count was corrected on 22 December 2026; the earlier text stated 3 while listing these five sections.
2. Category links for Internships, Fellowships, Exchange Programs, Research Opportunities, Competitions and Conferences all point to `/opportunities` without a category query parameter.
3. Free Learning category links all point to `/learning` without a type or category filter.
4. Current scholarship and opportunity cards are editorial horizontal rows. The attached mockup uses image-led cards with a funding label over the image.
5. The current listing layout supports a left filter column, results, a desktop right-rail advertisement and a mobile inline advertisement.
6. The current advertisement slot supports only `right-rail` and `inline-mobile`. It has no horizontal banner placement. It labels content “Sponsored”.
7. Cursor pagination has Previous and Next controls. Cursor generation is not implemented.
8. The current homepage production JavaScript transfer recorded in Phase 02A is 183,098 bytes, or 178.8 KiB, against the proposed 180 KiB budget. The remaining margin is about 1.2 KiB.
9. No approved academic photography is available.
10. Official contact information, domain and social links have not been supplied.

### Valid work to preserve

- Phase 01 application foundation, MongoDB connection boundary, migration tooling, tests and architecture checks.
- Cache Components and partial prefetching configuration.
- Original logo assets and brand tokens.
- Header, footer, navigation drawer, forms, cards, filters, pagination, dialogs, states and layout components, refined where the approved visual direction requires it.
- Development-only design-system preview and its production and staging 404 behavior.
- English interface strings in `src/shared/content/messages.ts`.
- Approved taxonomy labels in `src/shared/domain/taxonomy.ts`.
- Existing documentation, source documents and verification evidence.

## 6. Visual direction

### Primary reference

The attached The Scholar homepage mockup is the primary reference for website composition, header and navigation, photography-based hero, search and discovery, categories, scholarship cards, opportunity presentation, advertisement integration, upcoming events, Free Learning, interactive globe, newsletter and footer.

Observed composition of the mockup:

- Navy header with the original logo on a white angled plate, navigation, search icon and gold “Explore Opportunities” button.
- Hero with text on the left and a photograph of two students and a university building on the right.
- Headline: “Global education and opportunities for ambitious learners”. The words “ambitious learners” appear in gold italic.
- Search field, gold Search button and popular-search chips: Fully Funded, Undergraduate, Master’s, PhD and Exchange.
- Six category tiles: Scholarships, Internships, Exchange Programs, Research Opportunities, Competitions and Free Learning.
- “Handpicked scholarships” with three image cards.
- A horizontal advertisement banner labelled “ADVERTISEMENT”.
- Three upcoming event rows.
- Navy Free Learning section with a list of learning categories and a photograph of books.
- “Discover opportunities across the globe”, with a globe image and a newsletter form.
- Navy footer with logo, description, Explore and Organization links and copyright.

### Secondary reference

The Phase 02B request names Minerva University as secondary inspiration for premium editorial typography, academic identity, cinematic photography, intentional whitespace, visual hierarchy, image composition, section transitions and refined details.

No image attached to the Phase 02B request is identified as Minerva University. The earlier university website reference stored with this plan is titled “University of Velen”. It is recorded separately and is not treated as a confirmed image of Minerva University. The quality goals named in the request remain the secondary benchmark.

### Proposed application of the references

**Proposal:** Follow the mockup’s functional composition and photography-led hierarchy, with the editorial restraint requested for the secondary reference. Keep The Scholar’s purpose as an educational opportunity discovery and learning platform.

Adaptations proposed because of approved requirements or existing preferences:

| Mockup observation | Planning treatment |
|---|---|
| Gold italic words “ambitious learners” on a light background | Gold `#F2AA1D` on white has a contrast ratio of 1.99:1. Use navy text with a gold underline for emphasis on light backgrounds |
| Six category tiles | Show all eight approved discovery categories |
| Scholarship section includes “Erasmus+ Exchange Program 2027”, labelled Exchange | Keep exchange programs in the opportunities section. Scholarship highlights contain scholarship records only |
| Featured opportunities and latest resources are absent | Include both required homepage sections |
| Scholarship section appears before events | Approved homepage order places featured opportunities, then upcoming events, then scholarship highlights. See section 8 |
| Rounded tiles and cards | Use the existing restrained radii of 2–6px |
| Advertisement uses a blue-to-navy gradient | Use a flat navy or off-white advertisement surface, with a clear label |
| Popular chips and card actions use pill shapes | Use restrained rectangular controls consistent with existing buttons |
| Mockup names resemble real institutions and programs | Development content uses clearly synthetic names |

The Scholar mockup determines the functional layout direction. The named secondary reference determines the premium visual quality benchmark. Neither reference is copied pixel-for-pixel.

## 7. Design system plan

### Brand and color

Preserve the original logo artwork, typography, shape and proportions.

| Role | Value | Status |
|---|---|---|
| Primary Navy | `#1F2B5B` | Approved D03 |
| Brand Gold | `#F2AA1D` | Approved D03 |
| Background | `#FFFFFF` | Approved D03 |
| Secondary Background | `#F7F8FC` | Approved D03 |
| Primary Text | `#111827` | Existing token |
| Secondary Text | `#5B677A` | Existing token |
| Border | `#E2E8F0` | Existing token |
| Footer surface | `#172247` | Existing Phase 02A token |

Existing semantic status colors for success, warning, danger, information and unknown status remain available. Additional colors are unnecessary unless accessibility review identifies a need.

### Typography

| Role | Approved D03 family | Proposal |
|---|---|---|
| Headings | Plus Jakarta Sans | Retain Plus Jakarta Sans |
| Body, listings, filters and forms | Inter | Retain Inter |
| Bangla content | Noto Sans Bengali | Retain Noto Sans Bengali |

**Proposal:** Keep the approved font families. Create editorial hierarchy through size, weight, line height, spacing, alignment and restrained gold rules. An italic emphasis can use Plus Jakarta Sans italic if that style is available in the loaded font.

**Alternative for owner decision:** Introduce an editorial serif for selected display headings. A serif would change approved D03 typography and add font download cost. It is not recommended while the homepage JavaScript margin is about 1.2 KiB, although font transfer is separate from JavaScript. No serif is approved by this plan.

### System coverage

| Area | Plan |
|---|---|
| Typography hierarchy | Hero, page title, section heading, card title, body, metadata and labels use the existing scale, adjusted only where composition requires it |
| Spacing | Tailwind 0.25rem scale. Sections use generous vertical spacing and vary composition between sections |
| Containers | Content maximum 75rem; reading maximum 46rem. Existing horizontal padding retained |
| Grid | 12-column composition where useful; listing layout keeps filters, results and optional advertisement rail |
| Radius | Existing 2px, 4px and 6px tokens |
| Buttons and links | Existing variants. Gold buttons use navy text. Links have visible hover and focus states |
| Forms | Existing labelled native controls, validation messages and error association |
| Cards | Image-led featured cards on the homepage where photography supports discovery; editorial rows on information-heavy listings where scanning matters |
| Status indicators | Text and icon, with color as additional information |
| Icons | Lucide, limited to navigation, metadata and category identification |
| Photography | Natural academic and learning scenes, documented crops, meaningful alternative text |
| Advertisements | Reserved dimensions, visible Advertisement label, inactive placement omitted |
| Motion | Existing 150–200ms transitions; reduced-motion support retained |
| Focus | Existing 2px focus outline, navy on light surfaces and gold on navy surfaces |

Avoid generic SaaS styling, excessive rounding, excessive borders and shadows, unnecessary icons and badges, repetitive section layouts, excessive gradients, decorative shapes, overcrowding, news-portal clutter, excessive animation and artificial academic imagery.

## 8. Homepage plan

### Approved section order

FR-02 requires all eleven brief sections in order. Document 06 records this order:

1. Navigation header
2. Dynamic hero
3. Explore by category
4. Featured opportunities
5. Upcoming events
6. Scholarship highlights
7. Free Learning and e-books
8. Latest resources
9. Interactive global opportunity map
10. Newsletter and updates
11. Footer

### Mockup order

The mockup shows: header, hero, categories, handpicked scholarships, advertisement, upcoming events, Free Learning, globe with newsletter, and footer.

### Proposed order

**Proposal:** Use the approved order so FR-02 and T01 remain satisfiable. Apply the mockup’s visual treatment within those sections.

| Position | Section | Visual treatment |
|---|---|---|
| 1 | Header | Navy header, original logo, navigation, search and gold CTA |
| 2 | Hero | Photography-based composition, headline, description, search, popular suggestions and discovery links |
| 3 | Explore by category | Eight lightweight category entries |
| 4 | Featured opportunities | Separate opportunity presentation covering opportunity categories |
| 5 | Upcoming events | Editorial event rows with date blocks |
| 6 | Scholarship highlights | Image-led scholarship cards |
| Advertisement | Homepage horizontal banner | Proposed between scholarship highlights and Free Learning, subject to D09 |
| 7 | Free Learning and e-books | Navy photography-led section with six learning categories |
| 8 | Latest resources | Featured article and supporting article entries |
| 9 | Interactive globe | Country discovery with accessible country list |
| 10 | Newsletter | Email form, placed beside the globe on desktop if composition remains readable, otherwise below it |
| 11 | Footer | Logo, description, navigation, organization and legal links, copyright |

The advertisement is an optional placement and is not an additional content section in the eleven-section requirement.

**Alternative requiring owner approval:** Adopt the mockup order, with scholarship highlights before upcoming events. This differs from the approved order in FR-02 and document 06. It must be explicitly approved as a deviation before implementation relies on it.

Optional empty sections hide gracefully, except primary navigation, the verified fallback hero and the footer, as document 06 specifies.

Detailed homepage content is in document 28.

## 9. Public page scope

Document 27 contains the route matrix.

| Group | Count |
|---|---|
| Public content and utility page routes, including dynamic templates and newsletter token pages | 18 |
| Framework-level interface states: not found and error | 2 |
| Machine-readable public outputs: `/sitemap.xml` and `/robots.txt` | 2 |
| Old-slug redirect behavior | 1 behavior, not a separate page |
| Development-only design-system preview | Excluded from the public production inventory |

The 18 public page routes are `/`, `/scholarships`, `/scholarships/[slug]`, `/opportunities`, `/opportunities/[slug]`, `/events`, `/events/[slug]`, `/learning`, `/learning/[slug]`, `/resources`, `/resources/[slug]`, `/search`, `/about`, `/contact`, `/privacy`, `/terms`, `/newsletter/confirm` and `/newsletter/unsubscribe`.

Category-specific discovery uses filtered listings. No dedicated category routes are proposed.

## 10. Discovery, detail pages and advertisements

Scholarship and opportunity listings include search, approved filters, sorting, cursor pagination and URL synchronization. Details are in documents 27 and 28.

BR-41 remains the future production search and pagination specification. Mock filtering demonstrates interface behavior and does not verify Atlas Search, canonical revalidation or production pagination.

Detail pages vary by content type. Official application and registration destinations remain distinct from advertisements.

Advertisement planning follows document 30. The homepage proposal prioritizes one horizontal banner and allows at most one optional second placement, subject to D09 approval. D09 currently names approved right rail and inline mobile placements and remains pending.

## 11. Mock data and interactions

Document 29 defines a centralized, typed mock data layer aligned with approved public DTO fields and domain models.

Synthetic content is identified by a persistent preview notice on mock frontend pages. Simulated submissions state that they are demonstrations.

The mock phase does not perform real authentication, database mutations, coupon redemption, protected PDF authorization, email delivery, event registration, newsletter subscription, production analytics or advertising tracking.

## 12. Technical constraints

Preserve:

- Next.js App Router and Node.js runtime.
- Strict TypeScript and pnpm with exact dependency versions.
- Tailwind CSS v4 and the existing component foundation.
- Modular monolith architecture.
- Server Components by default, with Client Components only for interaction.
- MongoDB, Better Auth and Cloudflare R2 architecture for later phases.
- Approved API contracts and security rules.
- Cache Components and the existing rendering strategy.
- Phase 01 infrastructure and verification work.

Public Server Components read mock providers directly on the server. Mock data does not require new browser API requests. Server-only modules, environment variables and credentials stay outside client bundles.

No new dependency is introduced during Phase 02B. ADR-14 names Three.js or react-globe.gl for the globe. Neither package is installed. Adding either during Phase 02C requires owner approval. ADR-02 mentions React Hook Form, which is not installed. Native forms and the installed Zod package can support mock form validation without adding React Hook Form.

## 13. Performance and accessibility

Approved and proposed budgets remain unchanged:

- Proposed baseline initial JavaScript: ≤180 KiB compressed first-load route JS, excluding the globe and consented third-party scripts.
- Field p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.10 when enough field data exists.
- WCAG 2.2 AA is the accessibility target.

Risks:

- Photography increases image transfer and can affect LCP. Use responsive image sizes, modern formats and priority only for the first hero image.
- Additional interactive controls can increase client JavaScript. Keep listing filters as GET forms where possible and limit client state to drawers, carousel controls, globe interaction and simulated forms.
- The globe library would add JavaScript. Load it lazily after the section approaches the viewport, and exclude it from the baseline budget as document 09 allows. The accessible country list remains available without it.
- An additional serif font would increase font transfer.

Accessibility includes semantic HTML, logical headings, labelled forms, keyboard navigation, visible focus, contrast, accessible drawers, meaningful alternative text, reduced motion, announced feedback and touch targets of at least 44 CSS pixels where practical. Gold is not used as text on white or off-white.

## 14. Content integrity and photography

Draft copy describes the platform without unsupported claims. Synthetic records use fictional titles and organization names.

Do not present as verified: institutional rankings, student counts, scholarship success rates, university partnerships, brand partnerships, testimonials, official scholarship deadlines, funding amounts, contact information or social links.

Photography remains missing and requires licensing or owner approval. The original logo is not an image fallback. Legal pages show a pending-content state until approved legal copy exists under D16.

## 15. Backend and CMS readiness

Document 33 maps public pages and components to domain entities, future APIs, Admin CMS modules and cache tags.

Ordinary content updates should be manageable by the future CMS without frontend code changes. The Admin CMS is not implemented in this phase.

## 16. Implementation batches

Proposed Phase 02C batches, detailed in document 31:

1. Shared visual foundation.
2. Complete homepage.
3. Scholarships and opportunities.
4. Events.
5. Free Learning and e-books.
6. Resources and global search.
7. Organization and utility pages.
8. Cross-page integration.

## 17. Conflicts with existing documentation

| ID | Conflict | Proposed resolution |
|---|---|---|
| C-01 | FR-02 and document 06 require the eleven homepage sections in the approved order. The mockup places scholarships before events and omits featured opportunities and latest resources | Follow the approved order unless the owner approves the mockup order as a deviation |
| C-02 | D09 names right rail and inline mobile placements. The Phase 02B request and mockup propose a homepage horizontal banner | Treat the horizontal banner as a proposal subject to D09 approval. Do not change D09 |
| C-03 | Document 06 discovery taxonomy lists “Exchange” and “Research”. Approved D04 labels are “Exchange Programs” and “Research Opportunities” | Use the approved D04 labels |
| C-04 | Brief section 6.2 lists Bachelor’s among suggested academic levels. Approved D04 treats Undergraduate as an academic level and Bachelor’s as a degree type | Use D04 |
| C-05 | The mockup category row contains six entries and uses Free Learning in place of some approved discovery categories | Include all eight approved discovery categories. Free Learning remains reachable through navigation and its homepage section |
| C-06 | The mockup shows an exchange program among scholarship cards | Present exchange programs as opportunities |
| C-07 | Gold text on a light background in the mockup headline fails text contrast | Use navy emphasis with a gold underline |
| C-08 | Mockup rounded cards and gradient advertisement differ from preferences against excessive rounding and gradients | Use restrained radii and flat advertisement surfaces |
| C-09 | Document 12 places public feature pages across Phases 04–08 and backend work in Phase 03 | Record the proposed frontend-first sequence in document 31. Leave document 12 unchanged |
| C-10 | BR-41 omits an exact result count unless it is computed from revalidated results. The request asks for result counts | Mock listings may show an exact count calculated from the synthetic dataset. Production display follows BR-41 |
| C-11 | The brief allows multiple hero slides and transitions. The mockup shows one hero composition | Support multiple slides and manual controls when more than one active slide exists. Show one slide when only one is active |
| C-12 | API10 requires newsletter consent and a policy version. The mockup newsletter shows only an email field | Include a consent control linked to privacy information, subject to D10 |
| C-13 | Discovery category “Conferences” can correspond to opportunity conferences or event conferences | Proposed destination is the opportunity listing filtered to Conferences. Event conferences remain available on `/events`. Owner confirmation requested |
| C-14 | Phase 02A records that complete homepage sections belonged to Phase 07 under the original roadmap | The proposed sequence moves complete public frontend work into Phase 02C. Historical records remain unchanged |

## 18. Pending owner decisions

| ID | Decision | Recommendation |
|---|---|---|
| P02B-01 | Approve the revised implementation sequence | Approve the sequence in section 2 before Phase 02C |
| P02B-02 | Homepage section order | Keep the approved order |
| P02B-03 | Typography | Keep approved D03 fonts |
| P02B-04 | Homepage horizontal advertisement and optional second placement | Approve under D09 before treating placements as final. D09 remains pending |
| P02B-05 | Destination for discovery category Conferences | Opportunity listing filtered to Conferences |
| P02B-06 | Globe library | Approve Three.js or react-globe.gl before adding it, or approve an accessible list and static visual without a new library for the mock phase |
| P02B-07 | Photography | Supply or approve licensed photographs |
| P02B-08 | Synthetic content notice | Use one persistent preview notice on mock frontend pages |
| P02B-09 | Sponsored content embedded among results | Exclude unless separately approved |
| P02B-10 | Legal content | Keep pending layout until D16 content is approved |
| P02B-11 | Contact details and social links | Omit until approved values are supplied |
| P02B-12 | Newsletter and contact consent presentation | Follow API contracts; final consent wording depends on D10 |
| P02B-13 | Phase 02 and Phase 02A approval | Remain awaiting owner review |
| P02B-14 | Destination for discovery category Online Learning | `/learning?type=course` |
| P02B-15 | Text search on the learning listing | Include `q` if the learning query service supports it. Document 06 lists type, category and access filters for learning |
| P02B-16 | URL names for the scholarship and opportunity deadline range | `deadlineFrom` and `deadlineTo`. These names do not amend the API contract |

D05–D20 remain pending at their existing gates.

## 19. Missing assets

- Approved homepage hero photography, desktop and mobile crops.
- University, campus, scholarship, opportunity, event, learning, article and About photography.
- Synthetic advertisement creatives for development previews.
- Approved legal copy for Privacy Policy and Terms & Conditions.
- Approved About mission, vision and team content.
- Approved contact email and social profile URLs.
- Approved production domain.
- Confirmed image of the Minerva University reference, if the owner intends a specific image to be used.

## 20. Technical risks

| Risk | Mitigation |
|---|---|
| Homepage JavaScript is close to the 180 KiB budget | Measure each batch; keep interactive islands small; lazy-load the globe |
| Photography affects LCP and layout stability | Define dimensions and crops; reserve image space; prioritize only the LCP image |
| Mock behavior could be mistaken for production behavior | Label demonstrations and keep T01–T52 NOT_RUN |
| Mock models could diverge from domain contracts | Use public DTO shapes and existing taxonomy values |
| Advertisement proposals conflict with pending D09 | Keep placements proposed until approval |
| Feature links currently return 404 | Implement all public destinations in Phase 02C |
| Preview fixture strings remain in downloadable static chunks, as recorded in Phase 02A | Keep mock data out of client bundles where possible; record any remaining exposure honestly |
| Unapproved photography could be treated as final | Label temporary assets and request approval |
| Globe dependency and WebGL accessibility | Accessible country list first; lazy enhancement |

## 21. Verification strategy

Document 34 defines Phase 02C and Phase 02D checks for routes, interactions, responsive layouts, advertisement states, interface states, accessibility, performance, build and regression.

Mock frontend verification is separate from production acceptance testing. T01–T52 stay NOT_RUN unless their production conditions are actually executed and recorded.

## 22. Phase 02B completion conditions

| Condition | Status |
|---|---|
| Existing project reviewed | Completed for planning |
| Documents 26–34 created | Completed |
| Cross-document consistency review | Recorded in section 23 |
| Application source unchanged by Phase 02B | Required and checked at the end of planning |
| Owner approval of the plan | Pending |

## 23. Cross-document consistency review

The review checks route names, homepage order, taxonomy labels, advertisement placements, batch scope, mock limitations, pending decisions and test status across documents 26–34.

| Check | Result |
|---|---|
| Public route inventory matches document 06 | Consistent: 18 page routes, sitemap, robots, not found, error and old-slug redirects |
| Homepage order | Documents use the approved order as the recommendation and identify the mockup order as an alternative |
| Discovery labels | “Exchange Programs” and “Research Opportunities” used consistently |
| Advertisement limits | Homepage maximum of two placements, one primary horizontal banner, subject to D09 |
| Mock data | Synthetic, centralized and aligned with approved fields |
| Phase status | Phase 02 and 02A awaiting review; Phase 02C not started |
| Acceptance tests | T01–T52 NOT_RUN in every planning document that states their status |
| Pending decisions | D05–D20 remain pending |
| Category destinations | Documents 27 and 28 use the same filtered destinations. Conferences and Online Learning remain pending under P02B-05 and P02B-14 |
| Advertisement label | Documents 30, 32 and 34 propose the visible label “Advertisement” |
| Internal document links | Links among documents 26–34 and to earlier documents point to existing files |
| Application source | Application files were last modified before Phase 02B planning began. Existing documentation and historical roadmap were not edited by this planning work |

## 24. Recommended next action

Review documents 26–34 and decide the pending items in section 18, especially the revised sequence, homepage order, typography, advertisement placements and photography.

Phase 02C should begin only after explicit owner approval.

## 25. Owner approval and decisions — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and corrections below, and authorized Phase 02C — Complete Public Frontend Implementation. The current authorization covers Batch 01 and Batch 02, followed by a visual checkpoint. Batches 03–08 wait for acceptance of the visual direction.

| ID | Owner decision |
|---|---|
| P02B-01 | Approved the revised frontend-first implementation sequence |
| P02B-02 | Preserve the approved SRS homepage section order |
| P02B-03 | Retain the original logo, brand colors and approved typography |
| Visual references | Use the attached The Scholar mockup as the primary visual reference and the attached Minerva University image as secondary editorial inspiration. The stored earlier reference file is titled “University of Velen”; no separate file confirmed as a Minerva University image has been identified in the project |
| P02B-04 | Approved one primary homepage advertisement banner and one optional secondary placement for mock frontend purposes only. Approved desktop right-rail and mobile inline advertisement previews. Production D09 remains pending |
| P02B-05 | Conferences uses the filtered listing `/opportunities?category=conferences` |
| P02B-06 | Use the approved ADR-14 globe approach. A compatible, pinned globe dependency may be added for the mock visualization after documenting compatibility and bundle impact. Preserve the accessible country-list fallback |
| P02B-07 | Use licensed or explicitly approved image assets and record their source and approval status. Temporary generated imagery may be proposed for private review and must not be represented as real students, institutional partnerships or verified scholarship imagery |
| P02B-08 | Use a centralized, persistent synthetic-content notice |
| P02B-09 | Exclude sponsored listings unless separately approved |
| P02B-10 | Keep legal content pending |
| P02B-11 | Keep official contact information and social links pending |
| P02B-12 | Follow the approved newsletter and contact API contracts. Keep real newsletter consent, external link validation and authorization requirements intact for later integration |
| P02B-13 | No separate approval of Phase 02 or Phase 02A was stated. They remain awaiting owner review, and Phase 02 is not marked complete |
| P02B-14 | Online Learning uses the filtered listing `/learning?type=course` |
| P02B-15 | No decision was stated. The proposal remains as written |
| P02B-16 | Use `deadlineFrom` and `deadlineTo` as frontend URL parameters, mapped to the existing deadline range contract. Approved database schemas and API contracts are not changed to accommodate mock data |
| Discovery | Use filtered listings for discovery categories |

Specification corrections:

- The homepage section count in section 5 is corrected to 5 of the 11 required sections.
- The global search All tab returns up to three results per content type. Individual type tabs use cursor pagination. This matches API02.
- The amended BR-41 lookahead pagination rule is preserved: when an accepted result is used only to determine `hasMore` and is not returned, the next page begins with that result.
- Taxonomy enums, display labels and query slug mappings are checked against approved D04 and existing contracts. Undergraduate remains an academic level, Bachelor's remains a degree type, unknown funding displays “Unknown”, and the public labels “Exchange Programs” and “Research Opportunities” are retained.
- Mock mode is explicitly environment-controlled and fails closed outside authorized private development and test previews.

D05–D20 remain pending. T01–T52 remain NOT_RUN.
