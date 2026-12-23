# 35 — Phase 02C implementation and Phase 02D verification report

23 December 2026.

**Status:** Phase 02C Batches 01–08 are implemented. Phase 02D frontend verification has been executed against the mock frontend. Both await final owner approval.

The owner's instruction “Complete Premium Public Frontend Implementation” replaced the homepage-only visual checkpoint with one complete frontend review. The earlier checkpoint report is preserved at `docs/evidence/phase-02c/35_BATCH_01_02_CHECKPOINT_REPORT.md`.

Phase 03 has not started. T01–T52 remain NOT_RUN. D05–D20 remain pending. Changes are uncommitted on `main`, on top of `994162843df8ad594c564e2a55b6ac38110a5532`. Nothing was pushed, deployed or connected to a domain.

Verified build: `Y3_W7yoz8fKnhkT7T8RW4`.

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
| `/sitemap.xml` | 07 | Implemented | 200; 122 URLs, all returning 200 |
| `/robots.txt` | 07 | Implemented | 200; disallows all outside production |
| Old slugs | 07 | Implemented for all five detail families | 308 to the current page, which returns 200 |
| Unknown routes | 07 | Not-found interface | 404 |
| Error interfaces | 07 | `app/error.tsx`, `app/(public)/error.tsx` | Implemented; the error boundary was not triggered in a browser test |

179 internal link targets were checked and none failed. No page contains “Coming Soon” or similar placeholder text.

## 2. Feature completion matrix

| Feature | Status | Notes |
|---|---|---|
| Typography | Complete | ADLaM Display for hero, page and major section headings; Plus Jakarta Sans for cards and navigation; Inter for body and forms; Noto Sans Bengali for Bangla |
| Homepage sections | Complete | All required sections in the approved order |
| Global search | Complete, mock | All tab shows up to three results per type; type tabs paginate |
| Filters, sorting, pagination, URL state | Complete, mock | Scholarships, opportunities, events, learning and resources |
| Event registration | Simulated | Success and failure states |
| E-book coupon and download | Simulated | Unlocked, invalid, expired, inactive, exhausted, wrong book and empty states |
| Newsletter and contact forms | Simulated | Validation, success and failure states; nothing is sent or stored |
| Globe | Complete as static SVG | Category filters and 14-country accessible list. The interactive 3D enhancement permitted by P02B-06 was not added |
| Advertisements | Complete, mock | Homepage primary and secondary, listing rail, mobile inline and detail placements; inactive placements leave no space |
| Mobile navigation and filter drawers | Complete | Keyboard focus is contained and returned on close |
| Operation without JavaScript | Complete | Content, GET filters, search and form submissions work |
| Authentication, database content, email, files, advertisement management | Not implemented | Outside Phase 02C |

## 3. Corrections made during verification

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

## 4. Interaction verification

FV-01–FV-38 were all executed. Results are in `docs/evidence/phase-02c/verification/complete-frontend/interactions.txt`. No unexpected console errors or warnings were recorded on desktop, and no errors on mobile.

In that file, the FV-08 line “after removing funding” clicked the country link by mistake. The later FV-08 line is the corrected check, and it passed.

In `routes-and-states.txt`, three lines report the word “invalid” as absent for unsupported filters. The interface uses different wording, “Some filters could not be applied”, which was confirmed in the browser on 22 December.

## 5. Responsive, image and accessibility verification

| Check | Result |
|---|---|
| 31 pages and states at 320, 375, 390, 768, 1024, 1440 and 1920 px | 217 combinations; no horizontal overflow, broken images or placeholder text; one `h1` each |
| axe-core | 0 violations in 217 combinations |
| Rendered images across 128 pages at 1440 and 390 px | All loaded |
| Keyboard: mobile menu and filter drawer | Passed |
| Screen reader | NOT_RUN |
| Real mobile devices | NOT_RUN |
| Browsers other than Chromium | NOT_RUN |

Evidence: `responsive-and-axe.txt` and `images.txt` in the same directory.

## 6. Performance

Lighthouse 13.6.0, mobile emulation, three runs per page. Reports and `summary.txt` are in `docs/evidence/phase-02d/lighthouse/`.

| Page | Performance | LCP, three runs | TBT | CLS | JavaScript |
|---|---|---|---|---:|---:|
| Homepage | 0.89–1.00 | 3.66, 1.06, 1.06 s | 63–148 ms | 0 | 172.2 KiB |
| Scholarships | 1.00 | 0.91, 0.91, 0.91 s | 40–52 ms | 0 | 173.5 KiB |
| Scholarship detail | 0.91–0.93 | 3.30, 3.30, 3.24 s | 47–136 ms | 0 | 172.2 KiB |
| Opportunities | 1.00 | 0.91, 0.91, 0.91 s | 49–70 ms | 0 | 173.5 KiB |
| Events | 1.00 | 0.91, 0.91, 0.91 s | 38–83 ms | 0 | 173.5 KiB |
| Learning detail | 0.91–0.92 | 3.39, 3.37, 3.31 s | 48–73 ms | 0 | 173.0 KiB |
| Article detail | 0.91–0.92 | 3.48, 3.35, 3.35 s | 32–73 ms | 0 | 173.6 KiB |
| Search | 0.93–1.00 | 0.91, 0.91, 3.23 s | 48–76 ms | 0 | 172.2 KiB |

- JavaScript is within the 180 KiB budget and CLS is within 0.10.
- **Lab LCP exceeded 2.5 s in 11 of 24 runs**, including every detail-page run. The 2.5 s target applies to field data, which does not exist yet. This remains open.
- Lighthouse accessibility and best practices scored 1.00 on every run. SEO scored 0.58–0.66; the site-wide `noindex` setting contributes to this.

## 7. Engineering checks

| Check | Result |
|---|---|
| Formatting, lint, type checking, boundaries | PASS |
| Unit tests | PASS; 68 |
| Integration tests, local database | PASS; 10 |
| Spike tests | PASS; 8 |
| Production build | PASS |
| Frozen install, migration dry-run, index verification, dependency audit | PASS. Run on 23 December before the last styling edits; dependencies and database code did not change afterwards |
| Source documents and original logo | SHA-256 hashes unchanged |
| Remote CI | NOT_RUN; no remote is configured |
| T01–T52 | NOT_RUN. Mock verification does not satisfy production acceptance tests |

## 8. Mock content exposure

| Environment | Flag | Result |
|---|---|---|
| Production, staging | true | No synthetic records, notice or advertisements on checked pages. Synthetic detail pages and `/design-system` return 404. Sitemap lists 8 URLs |
| Development | false | No synthetic records on public pages. `/design-system` remains available with its fixtures |
| Development | true | Synthetic content with the preview notice |

Evidence: `mock-exposure-http.txt`.

## 9. Screenshots

`docs/evidence/phase-02d/screenshots/pages/` contains 217 full-page captures named `<page>-<width>.png`. Use `-1440` for desktop review and `-390` for mobile review. Captures of the open mobile menu, the filter drawer and the unlocked e-book are in `docs/evidence/phase-02d/screenshots/interactions/`.

The fixed preview notice crosses the content in full-page captures. It stays at the bottom of the screen in normal use. The captures total about 166 MB, so the owner should decide whether to include them before any commit.

## 10. Remaining limitations

- Lab LCP on detail pages, as reported in section 6.
- Owner approval is pending for the 18 temporary Pexels photographs. They can be downloaded by direct URL in every environment.
- Privacy and Terms text, official contact details and social links are pending.
- On mobile scholarship pages, the advertisement appears before the key facts and application button.
- Email and LinkedIn sharing need JavaScript to include the article address. Copy link was tested; the other two destinations were not opened.
- Applying filters adds empty `deadlineFrom=&deadlineTo=` values to the URL. Results are unaffected.
- Without JavaScript, the mobile menu does not open. The footer provides the same destinations.
- Design-system fixture strings in static JavaScript, recorded in document 25, were not rechecked.
- Production D09 and D05–D20 remain pending.

## 11. Stop point

Phase 02C and Phase 02D wait for final owner approval. Phase 03 requires separate authorization.
