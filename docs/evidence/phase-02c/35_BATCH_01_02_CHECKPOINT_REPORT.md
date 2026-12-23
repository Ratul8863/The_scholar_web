# 35 — Phase 02C implementation report

22 December 2026.

**Status:** Batch 01 and Batch 02 are implemented and presented for the visual checkpoint. Batches 03–08 have not started and wait for acceptance of the visual direction.

Phase 02C was authorized on 22 December 2026 with approval of the Phase 02B planning baseline in documents 26–34, subject to the decisions in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). The owner instructed: “Begin Batch 01 and Batch 02 now, then stop at the visual checkpoint.”

Phase 02 and Phase 02A remain awaiting owner review. Phase 02 is not marked complete. Phase 03 has not started. T01–T52 remain NOT_RUN. Changes are uncommitted on `main`, on top of the Phase 01 baseline commit `994162843df8ad594c564e2a55b6ac38110a5532`. Nothing was pushed, deployed or connected to a domain.

## 1. Owner decisions recorded

The owner decisions are recorded in document 26, section 25. Documents 27–34 each carry an approval note referring to that section. The progress tracker records Phase 02B as approved and Phase 02C as in progress at the visual checkpoint.

| Decision | Implementation at this checkpoint |
|---|---|
| Revised frontend-first sequence | Followed. No backend, authentication or Admin CMS work |
| Approved SRS homepage section order | All eleven sections appear in the approved order |
| Original logo, brand colors and typography | Original logo artwork retained. Navy `#1F2B5B` and gold `#F2AA1D`. Plus Jakarta Sans, Inter and Noto Sans Bengali served from local font files |
| Visual references | The Scholar mockup guided the functional composition. The secondary reference informed restrained typography, photography and whitespace. The stored secondary reference is titled “University of Velen” |
| Homepage advertisement | One primary banner is active by default. The optional secondary placement appears with `?ads=secondary`. Both are mock previews. Production D09 remains pending |
| Discovery categories | Filtered listing destinations. Conferences links to `/opportunities?category=conferences`. Online Learning links to `/learning?type=course` |
| Synthetic-content notice | One centralized notice: “Preview content: synthetic examples for development.” It is fixed to the bottom of the viewport on mock preview pages |
| Sponsored listings | Excluded |
| Legal content, contact information and social links | Remain pending and are omitted |
| Newsletter contract | The demonstration form requires email, consent and policy version, matching API10 |
| Deadline parameters | `deadlineFrom` and `deadlineTo` are implemented in the mock query layer and covered by unit tests |

Specification corrections:

- Document 26 now states that the earlier homepage contained 5 of the 11 required sections.
- The mock search provider returns up to three results per content type for the All tab and uses cursor pagination for individual type tabs. Unit tests cover both behaviors. The search page itself belongs to Batch 06.
- The pagination helper follows the amended BR-41 lookahead rule. A unit test checks that the next page begins with the withheld lookahead item, without gaps or duplicates.
- Unit tests check discovery destinations and taxonomy mappings against D04, including “Exchange Programs”, “Research Opportunities”, Undergraduate as an academic level and Bachelor's as a degree type.
- Approved database schemas and API contracts were not changed.

## 2. Scope completed

### Batch 01 — Shared visual foundation

| Area | Implementation |
|---|---|
| Typography | `app/layout.tsx` loads local font files from `src/shared/fonts/`, with SIL Open Font License texts beside them |
| Layout and styling | `app/globals.css` contains the approved tokens, editorial section rules, gold image frame and responsive containers |
| Header | `src/shared/ui/site-header.tsx`, `src/shared/ui/site-navigation.tsx` and `src/shared/ui/brand-logo.tsx`. The header logo plate has an angled right edge and gold base line, following the mockup composition. The logo artwork is unchanged |
| Footer | `src/shared/ui/site-footer.tsx`, with Explore and Organization links. No contact information or social links |
| Shared components | Advertisement slot with placements for homepage banner, homepage secondary, desktop right rail, mobile inline and detail banner. Section link. Search form |
| Synthetic notice | `src/shared/ui/synthetic-notice.tsx`, rendered by `app/(public)/layout.tsx` only when mock content is allowed |
| Mock architecture | Public query interface in `src/modules/catalog/application/public-queries.ts`. Mock implementation in `src/modules/catalog/mock/`. Unavailable provider in `src/modules/catalog/application/unavailable-provider.ts`. Provider selection in `src/server/public-content.ts` |
| Mock gate | `src/server/mock-content.ts` allows mock content only when `ENVIRONMENT` is `development` or `test` and `MOCK_CONTENT_ENABLED` is exactly `true`. The check runs at request time |
| Public contracts | `src/shared/domain/public-content.ts`, `src/shared/domain/taxonomy.ts`, `src/shared/domain/query-slugs.ts`, `src/shared/domain/pagination.ts` and `src/shared/domain/globe-filters.ts` |

### Batch 02 — Complete homepage

`app/(public)/page.tsx` renders the homepage in this order:

1. Navigation header.
2. Dynamic hero with photography, search, popular searches and manual slide controls.
3. Explore by category, with eight discovery categories.
4. Featured opportunities.
5. Upcoming events.
6. Scholarship highlights.
   - Primary advertisement banner, between scholarship highlights and Free Learning.
7. Free Learning and e-books.
8. Latest resources.
9. Globe with category filters and accessible country list.
10. Newsletter.
11. Footer.

The optional secondary advertisement appears after Free Learning only in the secondary scenario.

Homepage presentation is in:

- `src/modules/hero/presentation/home-hero.tsx`
- `src/modules/catalog/presentation/homepage-sections.tsx`
- `src/modules/ads/presentation/advertisement-creative.tsx`
- `src/modules/globe/presentation/globe-section.tsx`
- `src/modules/newsletter/presentation/`

The homepage uses Server Components. Client Components remain limited to existing interactive navigation and dialog components and the error boundary. Hero slide changes, globe filters, country selection and newsletter submission use links or form submissions and work without client-side state.

## 3. Implemented routes

| Route | Status at this checkpoint |
|---|---|
| `/` | Implemented with all homepage sections |
| `/design-system` | Existing development and test preview. HTTP 404 in staging and production |
| `/api/v1/health` | Existing health endpoint, HTTP 200 |
| Unknown route | Existing not-found page, HTTP 404 |
| Error boundary | Existing `app/error.tsx` |
| `/scholarships`, `/scholarships/[slug]`, `/opportunities`, `/opportunities/[slug]` | Not implemented. Batch 03 |
| `/events`, `/events/[slug]` | Not implemented. Batch 04 |
| `/learning`, `/learning/[slug]` | Not implemented. Batch 05 |
| `/resources`, `/resources/[slug]`, `/search` | Not implemented. Batch 06 |
| `/about`, `/contact`, `/privacy`, `/terms`, `/newsletter/confirm`, `/newsletter/unsubscribe`, `/sitemap.xml`, `/robots.txt`, old-slug redirect routes | Not implemented. Batch 07 |

Homepage links to these later routes currently reach the not-found page. Document 31 allows header and footer links to have planned destinations that are implemented as their batches complete.

## 4. Synthetic datasets

All records are centralized in module mock files and marked synthetic. Public results exclude records that are not published.

| Dataset | File | Records | Public records | Non-public records |
|---|---|---:|---:|---|
| Scholarships | `src/modules/scholarships/mock/scholarship-data.ts` | 32 | 30 | 1 draft, 1 archived |
| Opportunities | `src/modules/opportunities/mock/opportunity-data.ts` | 31 | 30 | 1 withdrawn |
| Events | `src/modules/events/mock/event-data.ts` | 19 | 18 | 1 draft |
| Learning | `src/modules/learning/mock/learning-data.ts` | 21 | 20 | 1 draft |
| Articles | `src/modules/articles/mock/article-data.ts` | 17 | 16 | 1 draft |
| Hero slides | `src/modules/hero/mock/hero-data.ts` | 2 | 2 | — |
| Advertisements | `src/modules/ads/mock/advertisement-data.ts` | 5 | Used by placement | — |
| Taxonomy and settings | `src/modules/taxonomy/mock/taxonomy-data.ts`, `src/modules/settings/mock/settings-data.ts` | Countries, organizations, subjects and settings | — | — |

The public record counts meet the proposed minimums in document 29: 30 scholarships, 30 opportunities, 18 events, 20 learning resources and 16 articles. Opportunities cover all ten opportunity categories. Events cover eight event categories. Learning covers the six D04 learning categories. Articles cover the four D04 article categories.

Listing titles and organizations use fictional names such as “Sample International Scholarship” and “Lakeside University”.

## 5. Mock interactions available on the homepage

| Interaction | Result |
|---|---|
| Hero slides | Previous and next links select `?slide=2` or the first slide. No automatic transition |
| Hero search | Submits `q` to `/search`. The destination page is planned for Batch 06 and currently returns 404 |
| Popular searches | Link to filtered scholarship and opportunity URLs |
| Globe filters | `globe` URL parameter selects All, Scholarships, Internships, Fellowships, Research, Events or Other opportunities |
| Globe country selection | `country` URL parameter selects a country from the accessible list. The summary shows count, categories and filtered listing links |
| Advertisement states | Default primary banner, `?ads=inactive` with no advertisement, and `?ads=secondary` with both placements |
| Newsletter | Server action validates email, consent and policy version. Results: success, invalid email, invalid consent, demonstration failure for `failure@example.com`, and unavailable when mock content is disabled. No subscription is created and no email is sent. The submitted email is not placed in the URL |
| Mobile navigation | Drawer opens, keeps keyboard focus inside, closes with Escape and returns focus to the menu button |

The globe is a static SVG illustration with dotted land from public-domain Natural Earth data, country markers and arcs from Bangladesh. Country selection uses the accessible country list. No globe dependency was added. The interactive three-dimensional enhancement from ADR-14 is deferred to Batch 08, as document 31 permits.

No real registration, email delivery, database mutation, coupon redemption, protected download or advertisement tracking occurs.

## 6. Mock exposure controls

Evidence: `docs/evidence/phase-02c/verification/mock-exposure-http.txt`.

| Environment | `MOCK_CONTENT_ENABLED` | Homepage | `/design-system` |
|---|---|---|---|
| production | true | HTTP 200, no notice, synthetic titles or advertisement | HTTP 404 |
| staging | true | HTTP 200, no notice, synthetic titles or advertisement | HTTP 404 |
| development | true | HTTP 200, notice, synthetic titles and advertisement | HTTP 200 |
| development | false | HTTP 200, no notice, synthetic titles or advertisement | HTTP 200 |
| test | true | HTTP 200, notice, synthetic titles and advertisement | HTTP 200 |

When mock content is disabled, the homepage uses the unavailable provider. It shows the fallback hero, discovery categories, learning navigation and an empty globe state, without synthetic records.

Limitations:

- A direct request to `/media/preview/hero-students-academic-building.jpg` on the production server returned HTTP 200. The preview photographs are static files and can be downloaded by URL.
- The production homepage displays two decorative preview photographs: the quadrangle beside the discovery categories and the books beside Free Learning. These photographs contain no synthetic listing text. Their owner approval is pending.
- Two static JavaScript files still contain the Phase 02A design-system fixture strings “Development fixture. Synthetic content, not a real listing.” and “Open sample dialog”. This limitation was recorded in document 25. The checked Phase 02C synthetic strings were absent from static client JavaScript. Evidence: `docs/evidence/phase-02c/verification/static-javascript-scan.txt`.

## 7. Assets

| Asset | Source | Approval |
|---|---|---|
| 18 photographs in `public/media/preview/` | Pexels, under the Pexels License | Pending owner approval. Temporary assets for private review |
| Logo | Original The Scholar artwork | Approved |
| Fonts | Plus Jakarta Sans, Inter and Noto Sans Bengali, SIL Open Font License 1.1 | Approved font families |
| Globe land points | Natural Earth 1:110m land, public domain | Review asset |

Source pages, photo IDs, dimensions and identified photographer credits are recorded in `docs/evidence/phase-02c/assets/image-sources.md`. The photographs do not depict The Scholar students, institutional partners or verified scholarship locations. No generated imagery is used. `students-with-books.jpg` shows the word “MANAGEMENT” on a building entrance.

## 8. Visual direction for review

- The hero follows the mockup composition: text, search and popular searches on the left, and a large photograph of students at an academic building on the right, with an offset gold frame.
- Discovery categories form a numbered editorial list beside a campus photograph.
- Featured opportunities use a large lead item beside a list of smaller entries.
- Events use dated rows with thumbnails.
- Scholarship highlights use photographic entries with metadata arranged in columns.
- The advertisement is a labelled navy banner identified as a synthetic creative.
- Free Learning uses a navy editorial section with category links and a photograph of books.
- Latest resources use a lead article beside a list.
- The globe section pairs the illustration with the country list.
- Mobile layouts stack the hero text before the photograph and present categories and listings as readable vertical sequences. From 375 px, the hero search button sits beside the input. Below 375 px, it remains below the input so that “Search scholarships” stays fully visible.

### Hero refinement for the visual checkpoint

The hero was refined after the first checkpoint presentation. The later homepage sections keep their editorial layouts.

- At 1440 px and 1920 px, both slide headlines occupy three lines: “Global education / and opportunities for / ambitious learners” and “Learning resources / and guidance for / your next step”.
- The desktop grid gives the text column slightly more width than the photograph, at a ratio of 1.08 to 0.92. At 1440 px the text column is 592 px wide and the photograph is 504 px wide.
- The photograph starts level with the hero eyebrow and uses a 3:2 crop.
- The hero section is 575 px tall at 1440 px and 1920 px.
- Previous and next controls sit directly below the photograph, aligned with its right edge and outside the offset gold frame. They remain 44 px targets and keep other query parameters when changing slides. An overlay on the photograph was tried during review and covered part of the photography, so the controls remain below the image.
- At 1024 px, the popular search links fit on one row.
- At 375 px and 390 px, the two hero links share one row.
- At 320 px, the headline occupies four lines, and the hero links and search button stack because the available width is limited.
- Mobile content sections use 56 px vertical padding. The advertisement uses 40 px.

The hero search placeholder is “Search scholarships”. The draft placeholder in document 28, “Search scholarships, opportunities, events...”, was too wide for the mobile input and was clipped.

## 9. Verification

Final build: `NCuAtKN9NXBD6AM4y3wSZ`. Command output is stored in `docs/evidence/phase-02c/verification/`.

| Check | Result |
|---|---|
| `pnpm install --frozen-lockfile` | PASS |
| `pnpm format:check` | PASS |
| `pnpm lint` | PASS |
| `pnpm typecheck` | PASS |
| `pnpm check:boundaries` | PASS |
| `pnpm test` | PASS; 5 files, 68 tests |
| `pnpm test:integration` | PASS; 10 tests, local database `the-scholar-atlas-local` running |
| `pnpm test:spikes` | PASS; 8 tests |
| `pnpm migrate:dry-run --confirm-db the_scholar_dev` | PASS; M000 applied; no changes written |
| `pnpm verify:indexes` | PASS; `schemaMigrations.schemaMigrations_id_unique` present |
| `pnpm audit` | PASS; no known vulnerabilities |
| `pnpm build` | PASS |
| Responsive homepage at 320, 375, 390, 768, 1024, 1440 and 1920 px | No horizontal overflow, one `h1`, no skipped heading levels, approved section order, all visible images loaded |
| Homepage interactions | Results recorded in `docs/evidence/phase-02c/verification/browser-and-axe.txt` |
| Keyboard: skip link and mobile navigation | Passed as recorded in the browser evidence |
| axe-core 4.14.0 | 0 violations on the preview homepage at 320, 390, 768 and 1440 px; production homepage at 390 and 1440 px; newsletter invalid and error states; globe selection; secondary advertisement; and `/design-system`. Open mobile navigation: 0 violations and incomplete `aria-hidden-focus` on 19 nodes |
| Layout stability under throttling | CLS 0 on preview at 412, 1440 and 1920 px and on production at 412 and 1440 px |
| Source documents and logo | SHA-256 hashes unchanged for `BRIEF-v2.0.md`, `CLAUDE-SRS-v1.0.md` and `logo.ai` |
| Screen reader and real mobile devices | NOT_RUN |
| Remote CI | NOT_RUN; no remote is configured |
| T01–T52 | NOT_RUN |

### Performance

Lighthouse 13.6.0, mobile emulation, default throttling. Reports are in `docs/evidence/phase-02c/audits/`.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | JavaScript transfer | Image transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Development preview homepage, saved report | 0.91 | 1.00 | 1.00 | 0.58 | 1.3 s | 3.5 s | 30 ms | 0 | 178.8 KiB | 124.2 KiB |
| Production homepage, saved report | 0.91 | 1.00 | 1.00 | 0.58 | 2.0 s | 2.8 s | 40 ms | 0 | 178.8 KiB | 41.3 KiB |
| Development preview, repeat 1 | 0.92 | — | — | — | 1.1 s | 3.3 s | 40 ms | 0 | — | — |
| Development preview, repeat 2 | 1.00 | — | — | — | 1.1 s | 1.1 s | 50 ms | 0 | — | — |
| Production, repeat 1 | 0.99 | — | — | — | 1.7 s | 1.7 s | 40 ms | 0 | — | — |
| Production, repeat 2 | 1.00 | — | — | — | 1.0 s | 1.9 s | 30 ms | 0 | — | — |

JavaScript transfer is 178.8 KiB, within the proposed 180 KiB budget and equal to the Phase 02A production homepage result. CLS is within 0.10. Lab LCP varied between runs. Three of the six recorded runs exceeded 2.5 s: 3.5 s and 3.3 s on the preview and 2.8 s on production. The largest contentful paint element was the hero heading. Field performance was not measured.

The SEO score reflects the existing site-wide `noindex, nofollow` metadata and the canonical audit.

Corrections made during verification:

- The mobile hero search placeholder was clipped. It was shortened to “Search scholarships”.
- The newsletter statuses `invalid-email` and `invalid-consent` reached the page without their messages. Status parsing was corrected, and unit tests cover the recognized statuses.
- The preview notice appeared at the top after streaming and shifted the page. Under throttling the preview measured CLS 0.906. The notice is now fixed at the bottom of the viewport.
- The homepage loading fallback left the footer visible before content arrived, causing a footer shift of 0.085 on mobile and 0.357 on desktop. The fallback now reserves at least the viewport height.

### Hero refinement verification

Final build after the refinement: `7TMXfZK-jnF3UE4aYSYg-`.

| Check | Result |
|---|---|
| `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm check:boundaries` | PASS |
| `pnpm test` | PASS; 5 files, 68 tests |
| `pnpm test:integration` | PASS; 10 tests |
| `pnpm test:spikes` | PASS; 8 tests |
| `pnpm migrate:dry-run -- --confirm-db the_scholar_dev`, `pnpm verify:indexes`, `pnpm audit` | PASS |
| `pnpm build` | PASS |
| Mock exposure | Unchanged: mock content appears only in development and test with the flag enabled. Production and staging `/design-system` return HTTP 404. Recorded in `docs/evidence/phase-02c/verification/refinement-mock-exposure-http.txt` |
| Responsive homepage and interactions | Recorded in `docs/evidence/phase-02c/verification/refinement-browser-and-axe.txt`. No horizontal overflow at the seven required widths; slide navigation preserves other query parameters |
| axe-core 4.14.1 | 0 violations on the homepage at 320, 390, 768 and 1440 px, and on slide 2 at 390 and 1440 px |
| Lighthouse 13.6.0 | Preview: performance 0.90, LCP 3.6 s, CLS 0, JavaScript 178.8 KiB. Production: performance 1.00, LCP 1.1 s, CLS 0, JavaScript 178.8 KiB |
| Source documents and logo | SHA-256 hashes unchanged |
| T01–T52 | NOT_RUN |

## 10. Screenshots

Stored in `docs/evidence/phase-02c/screenshots/`.

| Evidence | Files |
|---|---|
| Full-page homepage | `home-320.png`, `home-375.png`, `home-390.png`, `home-768.png`, `home-1024.png`, `home-1440.png`, `home-1920.png` |
| First viewport | `home-viewport-320.png`, `home-viewport-375.png`, `home-viewport-390.png`, `home-viewport-768.png`, `home-viewport-1024.png`, `home-viewport-1440.png`, `home-viewport-1920.png` |
| Bottom of page with preview notice | `home-bottom-320.png`, `home-bottom-375.png`, `home-bottom-390.png`, `home-bottom-768.png`, `home-bottom-1024.png`, `home-bottom-1440.png`, `home-bottom-1920.png` |
| Advertisement states | `home-advertisement-inactive-1440.png`, `home-advertisement-secondary-1440.png` |
| Hero slide | `home-hero-slide-2-1440.png` |
| Globe selection | `home-globe-united-kingdom-1440.png` |
| Newsletter states | `home-newsletter-success-1440.png`, `home-newsletter-invalid-1440.png` |
| Production without mock content | `home-production-without-mock-1440.png` |
| Mobile navigation | `mobile-navigation-open-390.png` |

`docs/evidence/phase-02c/review/` contains intermediate crops used during visual inspection.

Screenshots after the hero refinement are in `docs/evidence/phase-02c/screenshots/refinement/`:

| Evidence | Files |
|---|---|
| Full-page homepage | `home-320.png`, `home-375.png`, `home-390.png`, `home-768.png`, `home-1024.png`, `home-1440.png`, `home-1920.png` |
| First viewport | `home-viewport-320.png`, `home-viewport-375.png`, `home-viewport-390.png`, `home-viewport-768.png`, `home-viewport-1024.png`, `home-viewport-1440.png`, `home-viewport-1920.png` |
| Hero section | `hero-320.png`, `hero-375.png`, `hero-390.png`, `hero-768.png`, `hero-1024.png`, `hero-1440.png`, `hero-1920.png` |
| Hero slide 2 | `home-hero-slide-2-1440.png`, `home-hero-slide-2-390.png` |
| Bottom of page | `home-bottom-320.png`, `home-bottom-375.png`, `home-bottom-390.png`, `home-bottom-768.png`, `home-bottom-1024.png`, `home-bottom-1440.png`, `home-bottom-1920.png` |

Hero section crops can include the fixed preview notice where the notice crosses the captured area. The first-viewport and full-page screenshots show the page as displayed.

## 11. Remaining limitations and pending work

- Visual direction awaits owner review at this checkpoint.
- Owner approval of the preview photographs is pending.
- Batches 03–08 are not implemented. Seventeen of the 18 public page routes, sitemap, robots and old-slug redirect routes remain unimplemented. The mock provider includes old-slug lookup behavior covered by a unit test, without a route.
- Homepage links to unimplemented routes return the not-found page.
- The interactive globe enhancement is deferred to Batch 08.
- Desktop right-rail and mobile inline advertisement previews belong to listing pages in later batches. The shared advertisement slot supports those placements.
- Preview photographs can be downloaded directly in production and staging, and two decorative preview photographs appear on the production homepage.
- Two static JavaScript files retain Phase 02A design-system fixture strings.
- Lab LCP exceeded 2.5 s in three of six recorded Lighthouse runs.
- Legal content, official contact information, social links and production D09 remain pending.
- D05–D20 remain pending.
- T01–T52 remain NOT_RUN.

## 12. Stop point

Work stops at the visual checkpoint after Batch 01 and Batch 02. Batches 03–08 wait for acceptance of the visual direction. Phase 03 has not started.
