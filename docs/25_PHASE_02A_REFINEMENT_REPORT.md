# 25 — Phase 02A refinement report

22 December 2026. Scope: Phase 02A — Premium UI/UX Refinement, including final verification, corrections and closure preparation.

**Status:** IMPLEMENTED — AWAITING OWNER REVIEW.

**Phase 02:** Implemented and awaiting owner review. Phase 02 is not marked complete. Document 12 requires owner design approval as Phase 02 exit evidence.

**Phase 01 baseline:** `994162843df8ad594c564e2a55b6ac38110a5532` on `main` remains the latest commit and is unchanged.

**Phase 03:** Not started.

**Repository:** All Phase 02 and Phase 02A changes are uncommitted. No remote is configured. Nothing was committed, pushed or deployed.

**Acceptance tests:** T01–T52 remain NOT_RUN. **Pending decisions:** D05–D20 remain pending.

Related documents:

- [22 — Phase 02 implementation report](22_PHASE_02_IMPLEMENTATION_REPORT.md)
- [23 — Design system reference](23_DESIGN_SYSTEM.md)
- [24 — Reusable component inventory](24_COMPONENT_INVENTORY.md)
- [14 — Implementation and acceptance tracker](14_IMPLEMENTATION_PROGRESS.md)
- Evidence: `docs/evidence/phase-02a/`

## 1. Original visual issues

The Phase 02 implementation met its technical requirements, but its visual result did not match the premium academic and editorial quality of the approved design reference.

| Area | Issue observed in the Phase 02 screenshots |
|---|---|
| Header | The logo sat inside a small white rectangle that looked detached from the navy navigation. Navigation spacing and the active-page indicator were plain |
| Hero | The headline occupied three lines at 1440px and was oversized relative to the layout. The right side repeated the large original logo inside a bordered box. The search field and its button were separate controls |
| Explore by Category | Categories appeared as a plain numbered list in two columns, without category icons or descriptions |
| Free Learning | The heading was constrained to a narrow column and wrapped onto three lines. “Browse Free Learning” sat beside the introduction instead of below it. Resources appeared as a numbered four-cell grid that looked like a table |
| Footer | The footer used the same navy as the learning section, so the boundary between them was weak. Column headings had little hierarchy |
| Mobile | The hero repeated the logo, and the category and learning lists used more vertical space than necessary |
| Missing images | Card fixtures without images displayed the original brand mark as a placeholder |

Before screenshots are preserved in `docs/evidence/phase-02a/before/`.

## 2. Implemented refinements

| Area | Refinement |
|---|---|
| Header and navigation | The logo is placed on a full-height white plate with a gold lower edge, so it is integrated into the navy header. The original artwork is unchanged. Desktop navigation uses a gold underline for the current page and for hover. The header action uses the gold accent with a hover state |
| Hero heading | The display size is `clamp(2.125rem, 1.55rem + 2.15vw, 3.25rem)`. At 1280px and wider, the intended line break follows “Discover global education”, and the heading appears on two lines at 1440px. Below 1280px, the intended line break follows “Discover global”. At 1024px, the second part wraps again, and the heading appears on three lines. “opportunities” has a gold underline |
| Hero visual | The repeated logo was replaced by an area labelled “Development placeholder” and “Academic photography”, with the note “An approved photograph of students or an academic setting will appear here.” The accessible label states that an approved photograph is not yet available. The area has a thin offset gold outline, a gold corner detail and an offset navy block |
| Hero search and actions | Search uses one joined control with the input and gold Search button inside a shared border. “Explore Scholarships” and “Explore Opportunities” follow below |
| Explore by Category | The introduction sits beside a two-column editorial list from 1280px. Each row has its number, a category-specific Lucide icon, the category name, a short description and an arrow. Labels, route mappings and taxonomy are unchanged. On mobile, descriptions and numbers are hidden to reduce vertical space, and the icon remains |
| Free Learning | “Learning resources for your next step” uses the available width of its column. “Browse Free Learning” is placed below the introduction. Resources form a single editorial list with gold icons, labels and arrows, separated from the introduction by a divider on large screens |
| Footer | The footer uses the darker surface `#172247` and a 3px gold top border to separate it from the learning section. The tagline is larger, and column headings are uppercase with a gold rule. Approved links are unchanged. No contact information or social links were added |
| Mobile actions | Below 640px, the hero actions are stacked at full width, and the Search button is placed below the search input so the placeholder “Search The Scholar” remains fully visible |
| Missing images | Cards without an image show an image icon and the text “Image unavailable” |
| Advertisement landmarks | `AdvertisementSlot` accepts an optional `label`, so a page with more than one slot of the same placement can give each landmark a distinct accessible name. The preview overlay example uses “Advertisement, inline overlay example” |

### Corrections made during final verification

Final browser verification found content clipping in the Phase 02A layout. The following corrections were applied:

| Finding | Correction |
|---|---|
| At 320, 375 and 390px, the placeholder description was cut off by the fixed 2:1 aspect ratio and `overflow-hidden` | Below 640px, the placeholder uses a minimum height of 14rem and grows with its content |
| At 375 and 390px, “Explore Scholarships” was clipped inside its button when the two actions shared one row | The hero actions stay stacked until 640px |
| At 320–390px, the search placeholder “Search The Scholar” was clipped because the Search button shared the row. The same occurred in the mobile navigation search and in the preview search form | Below 640px, `SearchForm` places the Search button below the input |
| From 1024px to about 1440px, the decorative navy block covered part of the placeholder description | The caption is positioned below the top row of the placeholder, and from 1024px the navy block is offset further below the placeholder (`lg:-bottom-16`) |

After these corrections, a scan of 201 viewport widths from 320px to 1920px, in steps of 8px, found no clipped placeholder text, no overlap between placeholder text and decorative elements, no clipped input placeholders, no clipped hero link text, and no horizontal overflow. The decorative block remains above the next section at every width where it is visible. The result is recorded in `docs/evidence/phase-02a/verification/hero-width-scan.txt`.

## 3. Before-and-after comparison

| Area | Before: Phase 02 | After: Phase 02A |
|---|---|---|
| Header logo | Small white rectangle around the logo, visually separate from the navigation | Full-height white plate with a gold lower edge, aligned with the header height |
| Hero headline at 1440px | Three lines: “Discover global” / “education and” / “opportunities” | Two lines: “Discover global education” / “and opportunities”, with a smaller display size |
| Hero visual | Large original logo inside a bordered box | Labelled development placeholder for academic photography, with offset gold outline and navy block |
| Search | Separate input and button | Joined search control. Below 640px, the button is below the input |
| Explore by Category | Numbered list without icons or descriptions | Two-column editorial rows with icons, descriptions and arrows beside the introduction |
| Free Learning heading | Narrow column, three lines | Wider column, two lines |
| Free Learning action | Beside the introduction | Below the introduction |
| Free Learning resources | Numbered four-cell grid | Vertical editorial list with icons and arrows |
| Footer | Same navy as the section above, thin divider | Darker navy surface with a gold top border and clearer column headings |
| Mobile category list | Numbered rows with generous spacing | Compact rows with icons |

Comparison files:

- Before: `docs/evidence/phase-02a/before/home-1440.png`, `docs/evidence/phase-02a/before/home-390.png`
- After: `docs/evidence/phase-02a/after/home-1440.png`, `docs/evidence/phase-02a/after/home-390.png`

## 4. Design-system preview route

### Required behavior

| Environment | Required response for `/design-system` |
|---|---|
| Development | HTTP 200 with preview content |
| Test | HTTP 200 with preview content |
| Staging | HTTP 404 without preview content |
| Production | HTTP 404 without preview content |

### Root cause

Before correction, production and staging requests to `/design-system` returned HTTP 200 while displaying the not-found interface. The response also contained the preview metadata title “Design system preview | The Scholar”.

The page called `notFound()` after reading the environment at request time. Cache Components is enabled in `next.config.ts`. The Next.js 16.5.3 documentation for status codes states: “With Cache Components, Next.js sends the prerendered shell first… Sending the shell starts the response with a `200`…”, and “A request-time check inside the page runs after the shell is sent, even when the shell is empty and the route sets `instant = false`, so the status remains `200`.”

The route had `export const instant = false`, which allowed the build to succeed with request-time data, but it did not change the status. The response therefore began with 200 before the page's `notFound()` ran. The documentation recommends: “For a `404`, you can check the slug in Proxy, then rewrite it to a not-found route or return a `404` response.”

### Correction

- `src/shared/design-system-preview.ts` allows the preview only when `ENVIRONMENT` is `development` or `test`. Missing and unknown values keep it unavailable. It also recognizes `/design-system`, `/design-system/` and nested paths.
- `proxy.ts` runs before rendering for `/design-system` and `/design-system/:path*`. In staging, production and any other unavailable environment, it rewrites the request to the unmatched route `/design-system-not-found`. Next.js then returns the not-found page with HTTP 404.
- `app/(public)/design-system/page.tsx` keeps its own environment check and calls `notFound()` if a request reaches the page in an unavailable environment.
- `next.config.ts` is unchanged. `cacheComponents: true` and `partialPrefetching: true` remain enabled. Streaming and caching were not disabled.
- `tests/unit/design-system-preview.test.ts` covers environment availability, path recognition, proxy pass-through in development and test, proxy rewrite in staging and production, and rewrite when `ENVIRONMENT` is missing.

### Direct HTTP results on the final production build

Four `next start` servers used the same production build with different `ENVIRONMENT` values: development on port 3200, production on 3201, staging on 3202 and test on 3203. The requests were repeated on the final build `lRj9a258SrKSrc7tES3DG`, with the same results.

| Environment | `/design-system` | `/design-system/` after its 308 redirect | `/design-system?preview=1` | RSC request after its redirect | Title | Fixture notes | Sample content |
|---|---|---|---|---|---|---|---|
| Development | 200 | 200 | 200 | 200 | Design system preview \| The Scholar | 20 | 14 |
| Test | 200 | 200 | 200 | 200 | Design system preview \| The Scholar | 20 | 14 |
| Staging | 404 | 404 | 404 | 404 | Page not found \| The Scholar | 0 | 0 |
| Production | 404 | 404 | 404 | 404 | Page not found \| The Scholar | 0 | 0 |

Additional observations:

- `/design-system/` returns 308 to `/design-system` in every environment. The followed result is shown above.
- In development and test, a request with the `RSC: 1` header first returns 307 to `/design-system?_rsc`, and the followed response is 200 with preview content. In staging and production, the RSC request returns 404.
- `/design-system/components` returns 404 in every environment because no nested preview page exists.
- `/missing-page` returns 404 and `/` returns 200 in every environment.
- Production and staging response bodies for `/design-system` contain no occurrence of “Design system preview”, no fixture notes and no sample listing or dialog text. They contain the not-found page.

Evidence:

- `docs/evidence/phase-02a/preview-route/http-status-results.csv`
- `docs/evidence/phase-02a/preview-route/development-design-system-response.html`
- `docs/evidence/phase-02a/preview-route/test-design-system-response.html`
- `docs/evidence/phase-02a/preview-route/staging-design-system-response.html`
- `docs/evidence/phase-02a/preview-route/production-design-system-response.html`
- `docs/evidence/phase-02a/after/production-design-system-404-1440.png`
- `docs/evidence/phase-02a/after/staging-design-system-404-1440.png`

### Synthetic fixture content in static JavaScript

Production and staging page responses do not contain preview fixture content. Two static JavaScript files contain fixture-related strings and can be downloaded directly by URL in production and staging:

| Asset | HTTP status in production and staging | Content | Referenced by production homepage or production `/design-system` response |
|---|---|---|---|
| `/_next/static/chunks/18_3o6hcw08_i.js` | 200 | Dialog preview text: “Open sample dialog”, “Sample dialog” and “Development fixture for checking dialog layout, focus handling and keyboard dismissal.” | No |
| `/_next/static/chunks/1ijq22yfeytva.js` | 200 | Shared interface message: “Development fixture. Synthetic content, not a real listing.” | Yes |

No sample listing titles, such as “Sample scholarship A”, were found in these files. These strings are synthetic labels and contain no private data. They remain downloadable static assets, and this is recorded as a limitation in section 11. Details are in `docs/evidence/phase-02a/preview-route/static-asset-exposure.csv`.

## 5. Files created and modified

Compared with the Phase 01 baseline commit `9941628`. Files changed specifically for Phase 02A and final closure are marked.

### Modified tracked files

- `.gitignore`: ignores `.audit-tmp/` (Phase 02A closure)
- `README.md`: document index and status
- `app/globals.css`: design tokens, typography scale, footer surface and gold frame
- `app/layout.tsx`: fonts and metadata
- `docs/00_MASTER_SYSTEM_DESIGN.md`: D03 and D04 approval status
- `docs/14_IMPLEMENTATION_PROGRESS.md`: Phase 02 and Phase 02A status and evidence
- `docs/21_PHASE_02_PLANNING_REPORT.md`: status note
- `package.json` and `pnpm-lock.yaml`: UI dependencies

### Deleted

- `app/page.tsx`: Phase 01 placeholder

### Created

- `proxy.ts`: preview-route restriction (Phase 02A closure)
- `app/(public)/layout.tsx`, `app/(public)/page.tsx`, `app/(public)/design-system/page.tsx`
- `app/not-found.tsx`, `app/error.tsx`, `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `components.json`
- `public/brand/`: original logo and derived assets
- `src/shared/content/messages.ts`, `src/shared/domain/taxonomy.ts`
- `src/shared/design-system-preview.ts` (Phase 02A closure)
- `src/shared/ui/`: reusable components, including `advertisement-slot.tsx` with the optional label (Phase 02A closure)
- `tests/unit/design-system.test.ts`
- `tests/unit/design-system-preview.test.ts` (Phase 02A closure)
- `docs/22_PHASE_02_IMPLEMENTATION_REPORT.md`, `docs/23_DESIGN_SYSTEM.md`, `docs/24_COMPONENT_INVENTORY.md`
- `docs/25_PHASE_02A_REFINEMENT_REPORT.md` (Phase 02A closure)
- `docs/evidence/phase-02/` and `docs/evidence/phase-02a/`

### Documentation updated during Phase 02A closure

- `docs/22_PHASE_02_IMPLEMENTATION_REPORT.md`
- `docs/23_DESIGN_SYSTEM.md`
- `docs/24_COMPONENT_INVENTORY.md`
- `docs/14_IMPLEMENTATION_PROGRESS.md`
- `README.md`

Unchanged: `next.config.ts`, server infrastructure, database modules, migrations, scripts, CI workflow, the original logo, the approved architecture, business rules, taxonomy and source documents.

## 6. Final test results

Environment: Windows, Node.js v24.12.0, pnpm 10.33.0, local MongoDB Atlas deployment `the-scholar-atlas-local` on `127.0.0.1:27018`, database `the_scholar_dev`. All checks below ran against the final implementation on 22 December 2026. They were rerun after the documentation updates, between 11:36 and 11:38 local time. Output from the earlier run is in `docs/evidence/phase-02a/verification/`. Output from the rerun, including each command and its exit code, is in `docs/evidence/phase-02a/verification/final-rerun/`.

The final production build ID is `lRj9a258SrKSrc7tES3DG`. The preview-route, health, browser, axe and Lighthouse checks in this report were repeated against that build.

| Check | Command | Result |
|---|---|---|
| Dependency installation | `pnpm install --frozen-lockfile` | PASS. Lockfile up to date |
| Formatting | `pnpm format:check` | PASS. All matched files use Prettier code style |
| Linting | `pnpm lint` | PASS. No errors or warnings |
| Type checking | `pnpm typecheck` | PASS |
| Architecture boundaries | `pnpm check:boundaries` | PASS |
| Unit tests | `pnpm test` | PASS. 4 files, 36 tests: `design-system-preview.test.ts`, `design-system.test.ts`, `env.test.ts` and `migrations.test.ts` |
| Integration tests | `pnpm test:integration` | PASS. 1 file, 10 tests |
| Technical spike tests | `pnpm test:spikes` | PASS. 2 files, 8 tests |
| Migration dry-run | `pnpm migrate:dry-run --confirm-db the_scholar_dev` | PASS. M000 already applied; dry-run wrote no changes |
| Index verification | `pnpm verify:indexes` | PASS. `schemaMigrations.schemaMigrations_id_unique` present |
| Dependency security audit | `pnpm audit` | PASS. No known vulnerabilities |
| Production build | `pnpm build` | PASS. Cache Components and Partial Prefetching enabled. Routes: `/`, `/_not-found`, `/api/v1/health`, `/apple-icon.png`, `/design-system`, `/icon.png`, and Proxy. Final build ID `lRj9a258SrKSrc7tES3DG` |
| Health endpoint | `GET /api/v1/health` on development, test, staging and production servers | PASS. HTTP 200, `{"status":"ok"}` in all four environments |
| Preview-route status | Direct HTTP requests listed in section 4 | PASS |
| Whitespace errors | `git diff --check` | PASS |
| Byte order marks | Source, documentation and evidence text files checked for UTF-8 BOM | Two evidence CSV files, `http-status-results.csv` and `static-asset-exposure.csv`, began with a UTF-8 BOM. The BOM was removed during closure. The recheck after removal is recorded in `docs/evidence/phase-02a/verification/final-closure-checks.txt` |

Earlier attempts during closure preparation that did not pass on the first run:

| Attempt | Result | Resolution |
|---|---|---|
| `pnpm test:integration` and `pnpm test:spikes` while local MongoDB was stopped | FAIL. `connect ECONNREFUSED 127.0.0.1:27018` | Docker Desktop and the local MongoDB container were started. Reruns passed |
| `pnpm migrate:dry-run -- --confirm-db the_scholar_ci` | FAIL. Refused because the configured database is `the_scholar_dev` | Rerun with `--confirm-db the_scholar_dev`; passed |
| `pnpm migrate:dry-run -- --confirm-db the_scholar_dev` | FAIL. `Unknown argument: --`, because pnpm forwarded the extra separator | Rerun as `pnpm migrate:dry-run --confirm-db the_scholar_dev`; passed |
| Health endpoint while local MongoDB was stopped | HTTP 503, `{"status":"unavailable"}` | After the database started, HTTP 200 |
| `pnpm format:check` and `pnpm lint` while temporary response files existed in `.audit-tmp` | Formatting reported style issues in 24 temporary files; lint reported 75 warnings in temporary downloaded files | Temporary files were removed and `.audit-tmp/` was added to `.gitignore`. Final runs passed |

Checks not executed:

| Check | Status |
|---|---|
| Product acceptance tests T01–T52 | NOT_RUN |
| Real Android and iOS devices | NOT_RUN |
| Screen-reader testing | NOT_RUN |
| Remote CI | NOT_RUN; no remote is configured |

Source and logo hashes are unchanged:

- `sources/BRIEF-v2.0.md`: `90306AF7B9858F6E5224612BDD0951D621D19FCF266D26905A7B85E851C5D13A`
- `sources/CLAUDE-SRS-v1.0.md`: `3B5A172B45FB5D2DFB3AB4CCBD1A063A581D462B8AEDDC648CBE6F9049ED4B6A`
- `public/brand/logo.ai`: `3DC0695D2DA351B723A2805FCE64E140E4C68DFC2CDB1CEB5F4635A8E265A624`

## 7. Final browser verification

Browser: Chromium through Playwright, against the final production build. Homepage and not-found checks used the production-environment server on port 3201. The development preview was checked on port 3200 because production returns 404 for that route. Raw results are in `docs/evidence/phase-02a/verification/browser-responsive-checks.txt` and `browser-keyboard-axe-transfer.txt`. Responsive and axe checks were repeated on build `lRj9a258SrKSrc7tES3DG`, including staging `/design-system`; results are in `docs/evidence/phase-02a/verification/final-rerun/browser-and-axe.txt` and match the earlier results.

| Check | Pages and widths | Result |
|---|---|---|
| Horizontal overflow | `/`, development `/design-system`, `/missing-page`, production `/design-system` at 320, 375, 390, 768, 1024 and 1440px | PASS. `scrollWidth` did not exceed `clientWidth`, and no visible element extended outside the viewport |
| Content clipping | Same pages and widths | PASS. No clipped text, clipped placeholder text or clipped input placeholders |
| Heading hierarchy | Same pages and widths | PASS. One `h1` per page and no skipped heading levels |
| Navigation behavior | Same pages and widths | PASS. Desktop navigation with 7 links is visible at 1024 and 1440px. The menu button is visible at 320, 375, 390 and 768px |
| Keyboard focus | `/design-system` at 1440px, 68 Tab stops; homepage at 390px, 33 Tab stops | PASS. The first stop is “Skip to main content”. Every visible stop had a solid outline |
| Mobile drawer | Homepage at 390px | PASS. Opening moved focus to the search input. In `browser-keyboard-motion-transfer.txt`, 25 forward Tab presses stayed inside the drawer and visited Search, Home, Scholarships, Opportunities, Events, Free Learning, Resources, About, Explore Opportunities and Close. In `browser-keyboard-axe-transfer.txt`, 30 presses alternating Tab and Shift+Tab stayed inside the drawer, and no focused element was inside a hidden background region. Escape and the close button returned focus to “Open navigation menu”. Header and main had `aria-hidden="true"` |
| Dialog | `/design-system` | PASS. Keyboard opening focused “Close” with a visible outline. Tab and Shift+Tab stayed inside. Escape returned focus to “Open sample dialog” |
| Filter drawer | `/design-system` at 390px | PASS. Keyboard opening focused the first checkbox with a visible outline. Traversal stayed inside. Escape returned focus to “Open filters” |
| Reduced motion | `/design-system` with `prefers-reduced-motion: reduce` | PASS. The media query matched, scroll behavior was `auto`, skeleton animation was `none`, and dialog animation duration was 0.01ms |
| Browser console | Same pages and widths, plus staging `/design-system` in the recheck on the final build | The console recorded “Failed to load resource: the server responded with a status of 404 (Not Found)” on `/missing-page`, production `/design-system` and staging `/design-system`. These pages intentionally return 404. No console errors were recorded for `/` or development `/design-system`. The failed-response list also attributed some `/missing-page` 404 responses to the development `/design-system` page and some production `/design-system` 404 responses to the `/missing-page` page. These are 404 document requests for intentionally unavailable routes. The cause of their attribution to the other page was not established |
| Image placeholders | Homepage and development preview | PASS. Homepage placeholder label: “Development placeholder for academic photography. An approved photograph is not yet available.” Preview missing images have labels ending in “: no image”. No image lacked `alt`, and no image failed to load |
| Responsive typography | Homepage | PASS. Hero heading size: 34px at 320–390px, 41.3px at 768px, 46.8px at 1024px and 52px at 1440px |
| Touch targets | Same pages and widths | PASS. No visible link, button or control had an effective target height below 24px. Category rows use a link area covering the row |
| Hero layout scan | Homepage at 201 widths from 320px to 1920px, in steps of 8px | PASS. No clipped placeholder text, overlap, clipped input placeholder, clipped link text or horizontal overflow |

## 8. Accessibility evidence

Automated audit: axe-core 4.14.0, injected into Chromium, with WCAG 2.0, 2.1 and 2.2 A and AA rules and best-practice rules.

| Page or state | Widths | Violations | Incomplete |
|---|---|---|---|
| Homepage, production | 320, 375, 390, 768, 1024, 1440 | 0 | 0 |
| Design-system preview, development | 320, 375, 390, 768, 1024, 1440 | 0 | 0 |
| Not-found page | 320, 375, 390, 768, 1024, 1440 | 0 | 0 |
| Production `/design-system`, not-found response | 320, 375, 390, 768, 1024, 1440 | 0 | 0 |
| Staging `/design-system`, not-found response | 320, 375, 390, 768, 1024, 1440 | 0 | 0 |
| Mobile navigation menu open | 390 | 0 | `aria-hidden-focus`, 6 nodes |
| Filter drawer open | 390 | 0 | `aria-hidden-focus`, 15 nodes |
| Sample dialog open, after entrance animation | 390 and 1440 | 0 | `aria-hidden-focus`, 15 nodes; `color-contrast`, 1 node |

Investigation of incomplete checks:

- `aria-hidden-focus`: axe could not confirm whether focusable elements inside regions marked `aria-hidden="true"` by the Radix dialog can receive focus. The nodes include Radix focus guards, the skip link, header, main content, footer and preview sections. Keyboard traversal with Tab and Shift+Tab inside the open menu, filter drawer and dialog did not reach any element outside the open dialog or inside a hidden background region. The incomplete result remains recorded as incomplete by axe; the keyboard check found no focus escape.
- `color-contrast` on the dialog description: axe could not determine the background because the element overlaps other elements. Computed styles are text `rgb(91, 103, 122)` on background `rgb(255, 255, 255)`, a contrast ratio of 5.73:1, which meets 4.5:1.
- An earlier audit of the development preview at 390px reported the violation `landmark-unique`, because two inline advertisement landmarks had the same name. The optional label described in section 2 resolved it. The final audit reports no violations on that page.
- An earlier audit immediately after opening the dialog reported contrast violations while the entrance animation was running. Audits after the animation finished reported no violations.

Lighthouse accessibility score: 1.00 for the production homepage and 1.00 for the development preview.

Not executed: screen-reader testing and real-device testing.

## 9. Performance evidence

### Lighthouse

#### Temporary-directory error

Earlier Lighthouse integration attempts failed with:

```text
MCP error -32603: EPERM, Permission denied: \\?\C:\Users\UseR\AppData\Local\Temp\lighthouse.26399820 '\\?\C:\Users\UseR\AppData\Local\Temp\lighthouse.26399820'
```

The integration was retried against the final build:

| Integration retry | URL | Result |
|---|---|---|
| Lighthouse 13.4.1, fetched 2026-12-22T05:40:36.043Z | `http://127.0.0.1:3201/` | Completed. Performance 0.96, accessibility 1.00, best practices 1.00, SEO 0.63. FCP 0.8 s, LCP 2.8 s, TBT 50 ms, CLS 0, Speed Index 0.8 s |
| Retry for the development preview | `http://127.0.0.1:3200/design-system` | Failed: `MCP error -32603: EPERM, Permission denied: \\?\C:\Users\UseR\AppData\Local\Temp\lighthouse.50422437 '\\?\C:\Users\UseR\AppData\Local\Temp\lighthouse.50422437'` |

The error occurs while the integration uses a directory under `C:\Users\UseR\AppData\Local\Temp`. That directory exists, its owner is the current user, and the current user has full control. A test directory was created and removed there successfully during closure. The cause of the intermittent `EPERM` error was not established.

To avoid the user temporary directory, the Lighthouse 13.6.0 command-line tool was run with `TEMP` and `TMP` set to a project-local directory under `.audit-tmp/`, and with a separate Chrome profile in the same location. The command-line audits completed. Their saved HTML and JSON reports are the primary performance evidence.

The integration result for the homepage reported LCP 2.8 s, while the command-line audit reported LCP 0.8 s. The cause of this difference was not established.

#### Command-line results on the final build

Settings: Lighthouse 13.6.0, mobile form factor, simulated throttling, headless Chrome. Build ID `lRj9a258SrKSrc7tES3DG`.

| Metric | Homepage, production build, port 3201 | Design-system preview, development environment, port 3200 |
|---|---|---|
| Fetch time | 2026-12-22T05:39:15.690Z | 2026-12-22T05:39:29.744Z |
| Performance | 1.00 | 1.00 |
| Accessibility | 1.00 | 1.00 |
| Best Practices | 1.00 | 1.00 |
| SEO | 0.63 | 0.63 |
| First Contentful Paint | 0.8 s | 0.9 s |
| Largest Contentful Paint | 0.8 s | 0.9 s |
| Total Blocking Time | 30 ms | 30 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 0.8 s | 0.9 s |
| JavaScript transfer size | 183,098 bytes (178.8 KiB) | 185,884 bytes (181.5 KiB) |

The SEO score is reduced by the `is-crawlable` audit, which fails because both pages include `<meta name="robots" content="noindex, nofollow">`.

Reports:

- `docs/evidence/phase-02a/audits/lighthouse-home-production.report.html` and `.report.json`
- `docs/evidence/phase-02a/audits/lighthouse-design-system-development.report.html` and `.report.json`

### JavaScript budget

Chromium measurement with the cache disabled, at 1440px:

| Page | JavaScript transfer | Proposed budget of 180 KiB |
|---|---|---|
| Homepage, production | 183,098 bytes (178.8 KiB) | Within budget |
| Design-system preview, development | 185,884 bytes (181.5 KiB) | 1.5 KiB above budget. The preview is unavailable in staging and production |

The budget is unchanged. No optimization or dependency was added to change a synthetic score.

## 10. Screenshot inventory

### Final screenshots: `docs/evidence/phase-02a/after/`

| Evidence | Files |
|---|---|
| Full-page desktop homepage | `home-1440.png`, `home-1024.png` |
| Full-page mobile and tablet homepage | `home-320.png`, `home-375.png`, `home-390.png`, `home-768.png` |
| Homepage viewport | `home-viewport-1440.png`, `home-viewport-390.png` |
| Desktop navigation | `desktop-navigation-1440.png` |
| Mobile navigation drawer | `mobile-navigation-390.png`, `mobile-navigation-320.png` |
| Hero section | `hero-1440.png`, `hero-1024.png`, `hero-390.png` |
| Explore by Category | `explore-by-category-1440.png`, `explore-by-category-390.png` |
| Free Learning | `free-learning-1440.png`, `free-learning-390.png` |
| Footer | `footer-1440.png`, `footer-390.png` |
| Design-system component preview, full page | `ds-320.png`, `ds-375.png`, `ds-390.png`, `ds-768.png`, `ds-1024.png`, `ds-1440.png` |
| Design-system components | `ds-buttons-1440.png`, `ds-forms-1440.png`, `ds-badges-1440.png`, `ds-listing-1440.png`, `ds-event-cards-1440.png`, `ds-article-cards-1440.png`, `ds-ebook-cards-1440.png`, `ds-overlays-1440.png`, `ds-states-1440.png`, `scholarship-cards-390.png` |
| Dialog and filter drawer | `dialog-open-1440.png`, `filter-drawer-390.png` |
| Not-found page | `404-320.png`, `404-375.png`, `404-390.png`, `404-768.png`, `404-1024.png`, `404-1440.png` |
| Production and staging `/design-system` not-found response | `production-design-system-404-1440.png`, `staging-design-system-404-1440.png` |

### Preserved earlier evidence

| Location | Contents |
|---|---|
| `docs/evidence/phase-02a/before/` | Phase 02 screenshots, used as the “before” state |
| `docs/evidence/phase-02a/after/superseded-2026-12-21/` | Superseded Phase 02A screenshots captured on 21 December 2026 |
| `docs/evidence/phase-02a/after/superseded-2026-12-22-before-overlap-fix/` | Superseded screenshots captured on 22 December 2026 before the placeholder overlap correction |
| `docs/evidence/phase-02a/after/superseded-2026-12-22-clipping/` | Superseded screenshots captured on 22 December 2026 while clipping corrections were in progress. `hero-1024.png` in this folder shows the decorative navy block covering part of the placeholder description |
| `docs/evidence/phase-02a/after/superseded-2026-12-22-intermediate-checks/` | Superseded intermediate screenshots from temporary capture locations: drawer and hero checks at several widths, an intermediate design-system preview, and `home-1440-intermediate-overlap.png`, which shows the navy block covering part of the placeholder description |
| `docs/evidence/phase-02a/audits/superseded-2026-12-21/` | Superseded Lighthouse 12.8.2 reports |
| `docs/evidence/phase-02a/audits/superseded-2026-12-22-before-clipping-fixes/` | Superseded Lighthouse 13.6.0 reports from before the clipping corrections, including a report for production `/design-system` that ended with `ERRORED_DOCUMENT_REQUEST` because the page returned 404 |
| `docs/evidence/phase-02a/audits/superseded-2026-12-22-before-final-rebuild/` | Superseded Lighthouse 13.6.0 reports from build `cMAHGMjzIo5gTeq9rIuvD`, fetched at 05:27 UTC. Homepage: performance 1.00, TBT 40 ms. Development preview: performance 0.99, LCP 1.0 s, TBT 150 ms |
| `docs/evidence/phase-02/` | Original Phase 02 screenshots |

### Other evidence

| Location | Contents |
|---|---|
| `docs/evidence/phase-02a/preview-route/` | HTTP status results, saved response bodies and static asset exposure results |
| `docs/evidence/phase-02a/verification/` | Command output, browser check results, axe results and the hero width scan. Command output is stored as `.txt` copies because `.gitignore` excludes `*.log`. The original `.log` files remain locally and are ignored by Git |
| `docs/evidence/phase-02a/verification/final-rerun/` | Command output from the final rerun, browser and axe recheck, and Lighthouse integration retry results |

## 11. Remaining limitations

- No approved academic photograph is available. The hero uses a labelled development placeholder.
- Two static JavaScript files containing fixture-related strings can be downloaded directly in production and staging, as described in section 4. Page responses in those environments do not include preview content.
- The development preview transfers 181.5 KiB of JavaScript, 1.5 KiB above the proposed 180 KiB budget. The homepage is within the budget at 178.8 KiB.
- Below 640px, the search button is placed below the search input, and the hero actions are stacked, so the mobile hero is taller than a single-row arrangement.
- axe reports incomplete `aria-hidden-focus` checks while overlays are open, and an incomplete contrast check for the dialog description. The manual investigation is recorded in section 8.
- The pages include `noindex, nofollow`, which reduces the Lighthouse SEO score to 0.63.
- Feature routes linked from navigation, footer, homepage and search belong to later phases and currently return the not-found page.
- The homepage is a layout foundation. Complete homepage sections belong to Phase 07.
- Official contact information, domain and social links have not been supplied and are omitted.
- Screen-reader testing, real-device testing and remote CI were not run.
- T01–T52 remain NOT_RUN. D05–D20 remain pending.

## 12. Temporary artifacts

- Temporary verification files were kept in `.audit-tmp/`, which is ignored by Git through `.gitignore`.
- Required command output, response bodies, audit reports, browser results and intermediate screenshots were copied to `docs/evidence/phase-02a/` before cleanup.
- Disposable files in `.audit-tmp/`, and temporary screenshot copies in `C:\Users\UseR\phase02a-final\` and `C:\Users\UseR\phase02a-*.png`, were removed after confirming that every temporary screenshot matched a file preserved under `docs/evidence/`.
- `.next/`, `node_modules/`, `.env.local`, `*.log`, build information and test reports are ignored by Git.
- The temporary verification servers on ports 3200, 3201, 3202 and 3203 were stopped after testing.
- The cleanup and exclusion checks are recorded in `docs/evidence/phase-02a/verification/final-closure-checks.txt`.

## 13. Phase 02 exit criteria

| Criterion | Status |
|---|---|
| D03 and D04 decisions are recorded | Met |
| Approved typography, color tokens and brand presentation are implemented | Met |
| Navigation, footer and reusable components are implemented within Phase 02 scope | Met |
| Preview uses synthetic development fixtures only | Met |
| Development preview is unavailable in staging and production, with HTTP 404 | Met |
| Layout is checked at the required widths without horizontal overflow or clipping | Met in Chromium at 320, 375, 390, 768, 1024 and 1440px. Real-device checks NOT_RUN |
| Keyboard, focus, contrast and reduced-motion checks are recorded | Met for the checks in sections 7 and 8. Screen-reader checks NOT_RUN |
| Lint, formatting, boundary checks, type checking, tests and build pass | Met |
| No later-phase production feature is implemented | Met |
| T01–T52 remain recorded according to actual execution | Met; NOT_RUN |
| Owner approves the Phase 02 design | Pending owner review |

Phase 02 remains awaiting owner review and is not marked complete.

## 14. Phase 03 readiness

The design system, public layout and reusable components are available for later phases. Phase 03 can begin only after the owner approves Phase 02 and explicitly authorizes Phase 03.

Items recorded for Phase 03 remain unchanged: D05, D14, D15, D17, D18, D19 and D20, and GAP-01.

Phase 03 has not started.
