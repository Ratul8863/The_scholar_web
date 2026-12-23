# 35 — Phase 02C implementation and Phase 02D verification report

23 December 2026.

**Status:** Phase 02C Batches 01–08 are implemented. Phase 02D frontend verification has been executed against the mock frontend. Both await final owner approval.

The owner's brief of 23 December, “Premium Brand Redesign & Complete Public Frontend”, then replaced the visual design. This report describes the redesigned frontend. Typography, surfaces and components are specified in [23](23_DESIGN_SYSTEM.md), and fictional records are listed in [36](36_CONTENT_FIXTURE_INVENTORY.md).

The owner's earlier instruction “Complete Premium Public Frontend Implementation” replaced the homepage-only visual checkpoint with one complete frontend review. The earlier checkpoint report is preserved at `docs/evidence/phase-02c/35_BATCH_01_02_CHECKPOINT_REPORT.md`.

Phase 03 has not started. T01–T52 remain NOT_RUN. D05–D20 remain pending. An earlier state of the frontend was pushed to `origin/main` as `8f5f1cf` and deployed to the Vercel project `the-scholar-frontend` at the owner's request in a separate session on 23 December. The later changes described here are uncommitted and have not been pushed or deployed. No custom domain was connected in this work.

Final build: `yCEgdqMVGZyfFwMtFuy2_`.

Some browser checks ran in full on the preceding redesign build, `ahmohf55LTXW2gr4z3jZr`, and were not repeated on the final build. Each section states which build it applies to. The final build adds submit progress, image fallbacks, clean filter addresses, Open Graph fields, photograph focal points, image compression and two fixture changes.

## 1. Route inventory

| Route | Batch | Status | Result |
|---|---|---|---|
| `/` | 02 | Implemented | 200 |
| `/scholarships` | 03 | Implemented | 200 |
| `/scholarships/[slug]` | 03 | Implemented | 200; 404 for unknown or unpublished |
| `/opportunities` | 03 | Implemented | 200 |
| `/opportunities/[slug]` | 03 | Implemented | 200; 404 for unknown or unpublished |
| `/events` | 04 | Implemented | 200 |
| `/events/[slug]` | 04 | Implemented | 200; 404 for unknown or unpublished |
| `/learning` | 05 | Implemented | 200 |
| `/learning/[slug]` | 05 | Implemented | 200; 404 for unknown or unpublished |
| `/resources` | 06 | Implemented | 200 |
| `/resources/[slug]` | 06 | Implemented | 200; 404 for unknown or unpublished |
| `/search` | 06 | Implemented | 200 |
| `/about` | 07 | Implemented; copy needs owner approval | 200 |
| `/contact` | 07 | Implemented; official contact details pending | 200 |
| `/privacy` | 07 | Reading layout; legal text pending | 200 |
| `/terms` | 07 | Reading layout; legal text pending | 200 |
| `/newsletter/confirm` | 07 | Implemented as a demonstration | 200 |
| `/newsletter/unsubscribe` | 07 | Implemented as a demonstration | 200 |
| `/sitemap.xml` | 07 | Implemented | 200; 123 URLs, all returning 200 on the final build |
| `/robots.txt` | 07 | Implemented | 200; disallows all outside production |
| Old slugs | 07 | Implemented for all five detail families | 308 to the current page, which returns 200 |
| Unknown routes | 07 | Not-found interface | 404 |
| Error interfaces | 07 | `app/error.tsx`, `app/(public)/error.tsx` | Implemented; the error boundary was not triggered in a browser test |

178 internal link targets were checked on the preceding build and none failed. No page contains “Coming Soon” or similar placeholder text.

## 2. Feature completion matrix

| Feature | Status | Notes |
|---|---|---|
| Typography | Complete | ADLaM Display for display headings; Inter for all other text; Noto Sans Bengali for Bangla |
| Homepage sections | Complete | All required sections in the approved order |
| Global search | Complete, mock | All tab shows up to three results per type; type tabs paginate |
| Filters, sorting, pagination, URL state | Complete, mock | Scholarships, opportunities, events, learning and resources |
| Submit progress | Complete | Newsletter, contact, registration, coupon, confirmation and unsubscribe buttons show progress and ignore repeat clicks. The download buttons use the same component |
| Missing images | Complete | Listing rows and related items show “Image unavailable” |
| Open Graph | Complete | All public pages; detail pages include their image. Image addresses use `localhost` until `NEXT_PUBLIC_SITE_URL` is set |
| Structured data | Deferred | The specification allows it only with valid, verified fields. All current records are fictional |
| Event registration | Simulated | Success and failure states |
| E-book coupon and download | Simulated | Unlocked, invalid, expired, inactive, exhausted, wrong book and empty states |
| Newsletter and contact forms | Simulated | Validation, success and failure states; nothing is sent or stored |
| Globe | Complete as interactive SVG | Turns to the selected country and can be dragged. Category filters, named markers and a 14-country accessible list. No WebGL or globe library was added |
| Homepage opportunities | Complete, mock | Magazine layout with six opportunities. Checked in Chromium at 1440, 1024, 768 and 390 px |
| Advertisements | Complete, mock | Homepage primary and secondary, listing rail, mobile inline, detail banner and detail sidebar placements; inactive placements leave no space |
| Mobile navigation and filter drawers | Complete | Keyboard focus is contained and returned on close |
| Operation without JavaScript | Complete | Content, GET filters, search and form submissions work |
| Authentication, database content, email, files, advertisement management | Not implemented | Outside Phase 02C |

## 3. Corrections made during verification

The first group was found before the redesign, the last four rows after it.

| Finding | Correction |
|---|---|
| Without JavaScript, pages showed only loading placeholders | `app/layout.tsx` includes `noscript` styles that show the streamed content |
| JavaScript transfer was 187–189 KiB, above the 180 KiB budget | The logo image component and class merging were removed from browser code that did not need them. Now 172–174 KiB |
| Layout shift of 0.23 in one article run: the footer moved when content arrived | Loading placeholders reserve the viewport height. CLS is 0 in all 24 final runs |
| Lead images on scholarship, opportunity, event and learning detail pages loaded late | They load with priority |
| An unused italic font was preloaded | Removed from loading, saving about 29 KiB per first visit |
| The desktop hero headline overlapped the photograph at 1440 px. The automated audit did not detect this | Headline size and wrapping corrected. No overlap at eight widths on both slides |
| Filter panel heading touched the first group | Spacing added |
| “1 opportunitie” | Corrected to “1 opportunity” |
| A cancelled edit was applied twice and stopped the project compiling | Duplicates removed |
| Seven wide opportunity photographs were cropped badly | A focal point was set for each and reviewed by eye |
| Applying filters added empty values to the address | Empty fields are left out when JavaScript is available |
| No fixture showed an ongoing event or a missing listing image | One event added; the image was removed from one article |

## 4. Interaction verification

FV-01–FV-38 were executed on the preceding build. Results are in `docs/evidence/phase-02c/verification/complete-frontend/interactions.txt`.

On the final build, only changed behavior was checked: six forms showed progress and sent one request after two clicks, three filter submissions produced clean addresses, and the ongoing event, missing image and Open Graph output were confirmed. No console errors or warnings appeared. Evidence: `final-changes.txt` in the same directory.

## 5. Responsive, image and accessibility verification

| Check | Build | Result |
|---|---|---|
| 32 pages and states at 320, 768 and 1440 px | Final | 96 combinations; no overflow, broken images, axe violations or console errors |
| The same pages at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px | Preceding | 256 combinations; no overflow, broken images, axe violations or console errors |
| Images in the screenshot set after normal scrolling | Final | All loaded |
| Keyboard: mobile menu and filter drawer | Preceding | Passed |
| Screen reader | | NOT_RUN |
| Real mobile devices | | NOT_RUN |
| Browsers other than Chromium | | NOT_RUN |

## 6. Performance

Lighthouse 13.6.0, mobile emulation, final build, **one run per page**. Reports and `summary.txt` are in `docs/evidence/phase-02d/lighthouse/`.

| Page | Performance | LCP | TBT | CLS | JavaScript |
|---|---:|---:|---:|---:|---:|
| Homepage | 0.99 | 1.08 s | 118 ms | 0 | 172.9 KiB |
| Scholarships | 0.92 | 3.36 s | 71 ms | 0 | 173.5 KiB |
| Scholarship detail | 0.92 | 3.09 s | 169 ms | 0 | 172.0 KiB |
| Opportunities | 0.92 | 3.43 s | 57 ms | 0 | 173.5 KiB |
| Events | 0.93 | 3.22 s | 47 ms | 0 | 173.5 KiB |
| Learning detail | 0.99 | 0.91 s | 144 ms | 0 | 173.2 KiB |
| Article detail | 0.94 | 3.03 s | 109 ms | 0 | 173.5 KiB |
| Search | 0.92 | 3.28 s | 70 ms | 0 | 172.9 KiB |

- JavaScript is within the 180 KiB budget and CLS is within 0.10.
- **Lab LCP is above 2.5 s on 6 of 8 pages**, all of which open with a photograph. High fetch priority, AVIF and stronger compression reduced image transfer but did not bring LCP within 2.5 s. The target applies to field data, which does not exist yet. This remains open.
- The homepage measured 1.08 s here, but 3.44 and 3.52 s in two of three runs on the preceding build.
- Lighthouse accessibility and best practices scored 1.00. SEO scored 0.58–0.66; the site-wide `noindex` setting contributes to this.

## 7. Engineering checks

| Check | Result |
|---|---|
| Formatting, lint, type checking, boundaries | PASS |
| Unit tests | PASS; 68 |
| Integration tests, local database | PASS; 10 |
| Spike tests | PASS; 8 |
| Production build | PASS |
| Frozen install, migration dry-run, index verification, dependency audit | PASS earlier on 23 December, before the redesign; not repeated |
| Source documents and brand files | No changes against the last commit |
| Remote CI | NOT_RUN; no CI results from the GitHub remote were reviewed |
| T01–T52 | NOT_RUN. Mock verification does not satisfy production acceptance tests |

## 8. Mock content exposure

Checked on the preceding build. The restriction code did not change afterwards.

| Environment | Flag | Result |
|---|---|---|
| Production, staging | true | No synthetic records, notice or advertisements on checked pages. Synthetic detail pages and `/design-system` return 404. Sitemap lists 8 URLs |
| Development | false | No synthetic records on public pages. `/design-system` remains available with its fixtures |
| Development | true | Synthetic content with the preview notice |

Evidence: `mock-exposure-http.txt`.

## 9. Screenshots

`docs/evidence/phase-02c/screenshots/premium-redesign/` contains 91 captures of the final build:

- `homepage/`: eight widths from 320 to 1920 px
- `pages/`: 18 templates at 1440, 768 and 390 px
- `states/`: empty, invalid, closed, cancelled, locked and unlocked states, mobile menu and filters
- `advertisements/`: every placement, and a listing with advertisements inactive

The preview notice was placed after the footer for full-page captures. On the site it stays at the bottom of the screen.

## 10. Remaining limitations

- Lab LCP, as reported in section 6.
- Owner approval is pending for the preview photographs. They can be downloaded by direct URL in every environment.
- Privacy and Terms text, official contact details, social links, and the mission and vision copy are pending.
- The globe is an SVG drawing that turns. A WebGL version was not added.
- Without JavaScript, the mobile menu does not open, LinkedIn sharing lacks the article address, and empty filter values stay in the address. The footer provides the same destinations as the menu.
- The error boundary was not triggered in a browser test.
- The Vercel deployment was not checked for this report and predates the final build.
- Production D09 and D05–D20 remain pending.

## 10a. Motion, navigation, footer and width update

Requested by the owner after the final build described above. Build: `i0pIUkRB0GMSDZQ4xfCdY`, 23 December 2026. Sections 4–9 describe the earlier build, and their screenshots show the earlier header, footer and width.

- Main container widened from 1280 to 1440 px, and to 1536 px on very wide screens.
- Header stays available, leaves on scroll down and returns on scroll up. Scholarships and Opportunities open menus by pointer or keyboard. The mobile menu fills the screen.
- Footer rebuilt with a large closing line, an action, link columns and a “Back to top” link.
- GSAP 3.15.1 with ScrollTrigger and Lenis 1.3.32 added; see [23](23_DESIGN_SYSTEM.md).

| Check | Result |
|---|---|
| Formatting, lint, types, build | PASS |
| Unit tests, boundaries | PASS on the build immediately before; only the loading trigger of the motion code changed afterwards |
| Header, menus, category rail, keyboard focus, client navigation, back to top, reduced motion | PASS in Chromium |
| 8 page types at 320, 768, 1024, 1440 and 1920 px | No overflow or axe violations on an earlier build of this update |
| Integration and spike tests, full FV-01–FV-38, no-JavaScript check | Not repeated |
| Real devices, screen reader, other browsers | NOT_RUN |

Lighthouse, one run each: homepage LCP 3.58 s with 174.6 KiB of JavaScript; scholarships LCP 3.33 s with 175.2 KiB. CLS was 0 on both. First-load JavaScript stays within 180 KiB. The motion code adds about 51 KiB after the first input. Lab LCP remains above 2.5 s and open.

Those LCP figures are simulated by Lighthouse from an unthrottled load. A separate Chromium check applied the throttling (1.6 Mbps, 150 ms latency, 4x CPU, 412 px), three runs per page: homepage LCP 1.98, 2.55 and 28.14 s; scholarships 1.15, 2.00 and 2.74 s. The computer was stalling during these checks: earlier runs also recorded no paint, and the Lighthouse run with applied throttling failed with `NO_FCP`. A comparison in between painted the homepage in all six variants, with LCP at 1.22 s under the same throttling. The stalls are unexplained and the figures are not stable enough to close the LCP item. No page code was changed.

## 11. Stop point

Phase 02C and Phase 02D wait for final owner approval. Phase 03 requires separate authorization.
