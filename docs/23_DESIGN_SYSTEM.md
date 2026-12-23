# 23 — Design system reference

21 December 2026. Applies to Phase 02 — Design System & Core Frontend.

**Status:** Implemented for owner review together with [22 — Phase 02 implementation report](22_PHASE_02_IMPLEMENTATION_REPORT.md). The component list is in [24 — Reusable component inventory](24_COMPONENT_INVENTORY.md). Phase 02A refinements are recorded in [25 — Phase 02A refinement report](25_PHASE_02A_REFINEMENT_REPORT.md). Phase 02 remains awaiting owner review.

Updated on 22 December 2026 to include the Phase 02A visual refinements.

The token source is `app/globals.css`. Components use the semantic Tailwind utilities generated from these tokens.

## 1. Visual direction

The public interface follows the approved direction: a premium international education platform with a modern editorial layout, a white-dominant interface, generous whitespace and a clear hierarchy.

The attached university website reference guides the visual language:

- Deep navy header and footer.
- White and off-white editorial sections, alternating with navy sections.
- Large headings.
- Asymmetric composition with a thin gold outline around the main image area.
- Thin gold rules beside section eyebrows.
- Restrained corner radius and shadows.
- Short, purposeful transitions.

The reference is adapted to The Scholar's routes and content. Listing interfaces use horizontal rows with labelled facts so scholarship and opportunity details remain easy to scan.

The interface avoids gradients, glassmorphism, oversized pill shapes and heavy shadows.

### Phase 02A refinements

| Area | Current presentation |
|---|---|
| Header logo | The original logo sits on a white plate that fills the header height and has a 3px gold lower edge |
| Desktop navigation | The current page and hovered links use a gold underline |
| Hero | The heading uses the display size below. “opportunities” has a gold underline. The right side contains a labelled development placeholder for academic photography, with an offset gold outline and a navy decorative block |
| Hero search | The input and Search button share one bordered control from 640px. Below 640px, the Search button is below the input |
| Hero actions | Below 640px, “Explore Scholarships” and “Explore Opportunities” are stacked at full width |
| Explore by Category | Editorial rows show a number, a category icon, the category name, a short description and an arrow. Numbers and descriptions are hidden below 640px |
| Free Learning | Resources form a vertical list with gold icons and arrows. “Browse Free Learning” is below the introduction |
| Footer | The footer uses `--surface-footer: #172247` and a 3px gold top border. Column headings are uppercase with a gold rule |
| Missing card images | The placeholder shows an image icon and, from 640px, the text “Image unavailable”. Its accessible label ends in “: no image” |

## 2. Brand assets

The original file `public/brand/logo.ai` is preserved unchanged. Its SHA-256 hash is `3DC0695D2DA351B723A2805FCE64E140E4C68DFC2CDB1CEB5F4635A8E265A624`.

| Asset | Purpose |
|---|---|
| `public/brand/the-scholar-logo.svg` | Full logo used by the header and footer. The viewBox is cropped to the original artwork bounds `263.033 382.738 473.934 234.524`. Wordmark glyphs are stored as vector outlines from the original file |
| `public/brand/the-scholar-logo-240.png`, `-480.png`, `-960.png` | Raster versions of the full logo at 241×120, 481×239 and 961×476 pixels, with transparent backgrounds |
| `public/brand/the-scholar-mark.svg` | The book-and-owl mark from the original artwork, without the wordmark |
| `public/brand/the-scholar-icon-192.png`, `the-scholar-icon-512.png` | Square icons containing the original mark on white |
| `app/favicon.ico` | Favicon containing 16, 32 and 48 pixel versions of the original mark on white |
| `app/icon.png` | 32×32 icon |
| `app/apple-icon.png` | 180×180 Apple touch icon |

Logo rules:

- The logo artwork, typography, shape and proportions are unchanged. Asset preparation only crops surrounding whitespace and exports the original artwork.
- The navy part of the logo is difficult to see on a navy surface. `BrandLogo` places the original logo on a white plate in the navy header, footer and mobile menu. The logo itself is not recolored.
- In the header, the white plate extends through the full header height and has a 3px gold lower edge. In the footer and mobile menu, the plate has a 2px gold lower edge.
- The logo links to `/` and has the accessible name “The Scholar, home”.

## 3. Color tokens

### Brand values

The proposed navy `#1F2C5C` and gold `#F5AE19` were checked against the original logo. The logo stores “The” and the mark in `#1F2B5B`, and “Scholar” in `#F2AA1D`. The final brand tokens use the logo values.

| Token | Final value | Proposed value | Decision |
|---|---|---|---|
| `--brand-navy` | `#1F2B5B` | `#1F2C5C` | Aligned with the logo |
| `--brand-gold` | `#F2AA1D` | `#F5AE19` | Aligned with the logo |
| `--brand-background` | `#FFFFFF` | `#FFFFFF` | As proposed |
| `--brand-background-secondary` | `#F7F8FC` | `#F7F8FC` | As proposed |
| `--brand-text` | `#111827` | `#111827` | As proposed |
| `--brand-text-secondary` | `#5B677A` | `#64748B` | Darkened because `#64748B` has 4.48:1 contrast on `#F7F8FC` |
| `--brand-border` | `#E2E8F0` | `#E2E8F0` | As proposed; used for decorative dividers and card borders |

### Semantic tokens

| Token | Value | Use |
|---|---|---|
| `--background` | `#FFFFFF` | Page background |
| `--surface` | `#FFFFFF` | Cards, controls and the logo plate |
| `--surface-muted` | `#F7F8FC` | Secondary sections and placeholders |
| `--surface-inverse` | `#1F2B5B` | Header and navy sections |
| `--surface-footer` | `#172247` | Footer background, which separates the footer from the navy learning section |
| `--foreground` | `#111827` | Body text |
| `--foreground-muted` | `#5B677A` | Secondary text and metadata |
| `--foreground-inverse` | `#FFFFFF` | Text on navy |
| `--foreground-muted-inverse` | `#D5DAE8` | Secondary text on navy |
| `--border` | `#E2E8F0` | Dividers and decorative borders |
| `--border-strong` | `#7C8798` | Borders of inputs, selects and outline buttons |
| `--border-inverse` | `#3A4778` | Dividers on navy |
| `--primary`, `--link`, `--focus` | `#1F2B5B` | Primary actions, links, headings and focus outline |
| `--primary-foreground` | `#FFFFFF` | Text on primary actions |
| `--primary-hover` | `#172247` | Primary hover |
| `--accent` | `#F2AA1D` | Gold actions, rules and decorative outlines |
| `--accent-foreground` | `#1F2B5B` | Text on gold |
| `--accent-hover` | `#DDA018` | Gold hover |
| `--focus-inverse` | `#F2AA1D` | Focus outline on navy |
| `--outline-gold` | `#F2AA1D` | Thin decorative outlines |
| `--inverse-hover` | `rgb(255 255 255 / 0.1)` | Hover background for controls on navy |
| `--success` / `--success-surface` | `#166534` / `#ECFDF3` | Positive status |
| `--warning` / `--warning-surface` | `#854D0E` / `#FEF9E8` | Warning status |
| `--danger` / `--danger-surface` | `#B42318` / `#FEF3F2` | Errors and cancelled status |
| `--danger-foreground` | `#FFFFFF` | Text on danger buttons |
| `--info` / `--info-surface` | `#1F2B5B` / `#EEF1F8` | Informational status |
| `--neutral-status` / `--neutral-status-surface` | `#3F4A5C` / `#F1F3F7` | Neutral and unknown status |

### Contrast

| Combination | Contrast ratio | Requirement |
|---|---|---|
| Navy `#1F2B5B` on white | 13.51:1 | 4.5:1 for text |
| White on navy | 13.51:1 | 4.5:1 |
| Primary text `#111827` on white | 17.74:1 | 4.5:1 |
| Secondary text `#5B677A` on white | 5.73:1 | 4.5:1 |
| Secondary text `#5B677A` on `#F7F8FC` | 5.40:1 | 4.5:1 |
| Proposed secondary text `#64748B` on `#F7F8FC` | 4.48:1 | Below 4.5:1; replaced |
| Gold `#F2AA1D` on navy | 6.78:1 | 4.5:1 |
| Navy on gold | 6.78:1 | 4.5:1 |
| Gold `#F2AA1D` on white | 1.99:1 | Fails text contrast; gold is not used as text on white or off-white |
| Muted inverse text `#D5DAE8` on navy | 9.66:1 | 4.5:1 |
| White on footer surface `#172247` | 15.48:1 | 4.5:1 |
| Gold `#F2AA1D` on footer surface `#172247` | 7.77:1 | 4.5:1 |
| Muted inverse text `#D5DAE8` on footer surface `#172247` | 11.08:1 | 4.5:1 |
| Control border `#7C8798` on white | 3.64:1 | 3:1 for control boundaries |
| Control border `#7C8798` on `#F7F8FC` | 3.43:1 | 3:1 |
| Decorative border `#E2E8F0` on white | 1.23:1 | Decorative only |
| Success text on success surface | 6.76:1 | 4.5:1 |
| Warning text on warning surface | 6.50:1 | 4.5:1 |
| Danger text on danger surface | 6.05:1 | 4.5:1 |
| White on danger | 6.57:1 | 4.5:1 |
| Neutral status text on its surface | 8.06:1 | 4.5:1 |
| Info text on info surface | 11.94:1 | 4.5:1 |

Gold on light backgrounds is limited to decorative rules, underlines and outlines. Eyebrows on light backgrounds use navy text. Status badges include text and an icon, so their meaning does not depend on color alone.

## 4. Typography

| Role | Family | Loading |
|---|---|---|
| Headings | Plus Jakarta Sans | `next/font/google`, Latin subset, variable font, `display: "swap"` |
| Body | Inter | `next/font/google`, Latin subset, variable font, `display: "swap"` |
| Bangla content | Noto Sans Bengali | `next/font/google`, Bengali subset, variable font, `display: "swap"`, `preload: false` |

Each family is a variable font loaded through one file, so individual weights do not create separate requests. The Bengali font is not preloaded. It downloaded on the design-system preview, which contains Bangla text, and did not download on the homepage.

Elements with `lang="bn"` use Noto Sans Bengali with a line height of 1.8. Headings use Plus Jakarta Sans with balanced wrapping.

| Scale token | Size | Line height | Typical use |
|---|---|---|---|
| `text-xs` | 0.75rem | 1.125rem | Badges and small notes |
| `text-sm` | 0.875rem | 1.375rem | Metadata, labels, navigation |
| `text-base` | 1rem | 1.625rem | Body text and form controls |
| `text-lg` | 1.125rem | 1.75rem | Introductory text |
| `text-xl` | 1.25rem | 1.875rem | Card titles |
| `text-2xl` | 1.5rem | 2rem | Small subsection headings |
| `text-3xl` | 1.875rem | 2.375rem | Section headings on mobile |
| `text-4xl` | 2.25rem | 2.75rem | Section headings on larger screens |
| `text-5xl` | `clamp(2.5rem, 1.9rem + 2.4vw, 3.5rem)` | 1.1 | Page titles |
| `text-display` | `clamp(2.125rem, 1.55rem + 2.15vw, 3.25rem)` | 1.1 | Display headings |
| `text-hero` | `clamp(2.125rem, 1.55rem + 2.15vw, 3.25rem)` | 1.1 | Homepage hero heading. Measured size: 34px at 320–390px, 41.3px at 768px, 46.8px at 1024px and 52px at 1440px |

## 5. Spacing, layout and breakpoints

Spacing uses the Tailwind spacing scale, based on 0.25rem steps.

| Breakpoint | Width |
|---|---|
| `xs` | 23.4375rem (375px) |
| `sm` | 40rem (640px) |
| `md` | 48rem (768px) |
| `lg` | 64rem (1024px) |
| `xl` | 80rem (1280px) |
| `2xl` | 90rem (1440px) |

| Container | Maximum width | Horizontal padding |
|---|---|---|
| `.container-content` / `Container` | 75rem | 1rem; 1.5rem from 768px; 2rem from 1024px |
| `.container-reading` / `Container width="reading"` | 46rem | Same as the content container |

The header has a minimum height of `--header-height: 4.75rem`. Sections use `py-14`, increasing to `py-20` from 768px.

## 6. Radius and shadows

| Token | Value |
|---|---|
| `--radius-sm` | 2px |
| `--radius-md` | 4px |
| `--radius-lg` | 6px |
| `--shadow-sm` | `0 1px 2px rgb(17 24 39 / 0.06)` |
| `--shadow-md` | `0 8px 24px rgb(17 24 39 / 0.08)` |
| `--shadow-overlay` | `0 16px 48px rgb(17 24 39 / 0.18)` |

Buttons and controls use the 2px radius. Dialogs use the 4px radius. Listing rows and editorial category rows use borders without rounded cards.

## 7. Focus and interaction states

- `:focus-visible` draws a 2px solid navy outline with a 2px offset.
- Inside `.on-inverse`, used by the header, footer, navy sections and navy drawer, the focus outline is gold.
- The skip link becomes visible when focused and moves focus to `#main-content`.
- Buttons, links and controls define hover states through tokens.
- Disabled controls use reduced opacity and do not respond to pointer events.
- Invalid inputs use `aria-invalid` and a danger border, with the error message connected through `aria-describedby`.
- The current navigation item uses `aria-current="page"` and a gold underline.
- Buttons and most controls have a minimum height of 44px. Checkboxes are 24×24px inside rows that are at least 44px high.

## 8. Motion

| Token | Value |
|---|---|
| `--duration-fast` | 150ms |
| `--duration-base` | 200ms |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |

Motion is limited to color transitions, the card arrow movement, dialog and drawer entrance animations, and skeleton pulsing.

When `prefers-reduced-motion: reduce` is active, smooth scrolling is disabled, and animation and transition durations are reduced to 0.01ms. Skeletons also stop pulsing through `motion-reduce:animate-none`.

## 9. Language and taxonomy

Approved under D04 on 21 December 2026:

- The public interface and the admin interface use English.
- Content can be in English or Bangla.
- The MVP has no language switcher.
- Interface strings are collected in `src/shared/content/messages.ts` for future localization.
- The root document uses `lang="en"`. Bangla content uses `lang="bn"`.

Presentation labels are defined in `src/shared/domain/taxonomy.ts`. They do not create database records or change the schema. Categories remain configurable through the CMS in later phases.

| Taxonomy | Values |
|---|---|
| Primary navigation | Home, Scholarships, Opportunities, Events, Free Learning, Resources, About |
| Discovery categories | Scholarships, Internships, Fellowships, Exchange Programs, Research Opportunities, Competitions, Conferences, Online Learning |
| Opportunity categories | Internships, Fellowships, Exchange Programs, Research Grants, Competitions, Conferences, Training Programs, Leadership Programs, Volunteer Opportunities, Other International Opportunities |
| Event categories | Webinars, Seminars, Workshops, Career Events, Online Sessions, Conferences, Training Programs, Other Educational Events |
| Academic levels | Undergraduate, Master's, PhD, Postdoctoral, Other |
| Degree types | Bachelor's, Master's, PhD |
| Funding types | Fully Funded, Partially Funded, Tuition Waiver, Professor Funded, Self-Funded / Financial Aid, Unknown |
| Learning categories | E-books, Learning Guides, Online Courses, Study Materials, Career Resources, External Learning Platforms |
| Learning types | E-book, Guide, Course, Study Material, Career, Platform, Other |
| Learning access types | Public, Webinar Exclusive, External Resource |
| Article categories | Articles, Guides, Announcements, Educational Resources |

Taxonomy decisions:

- Public discovery labels are “Exchange Programs” and “Research Opportunities”.
- Undergraduate is an academic level. Bachelor's is a degree type, and it is not listed as an academic level. Master's and PhD appear as labels in both lists because each list describes a separate concept.
- `fundingLabel` returns “Unknown” when funding is missing. Missing academic level, degree type and deadline values also display “Unknown” on scholarship cards.
- Learning categories follow the learning resource types named in the brief and the database design. Article categories follow the content types named in brief section 12: articles, guides, announcements and educational resources.
- Opportunity categories include “Research Grants”, as listed in document 06. The discovery label “Research Opportunities” is the public-facing category label.

## 10. Usage rules

- Use semantic utilities such as `bg-surface-inverse`, `text-foreground-muted` and `border-border-strong`.
- Keep component-specific colors in `app/globals.css`.
- Keep pages and components as Server Components unless interaction requires browser state. Client Components in Phase 02 are the navigation, dialogs and drawers, filter controls, dialog preview and error boundary.
- Mark development fixtures as synthetic.
- The design-system preview at `/design-system` is available only when `ENVIRONMENT` is `development` or `test`. In staging and production, requests to the preview return HTTP 404 and the not-found page.
- When a page contains more than one advertisement slot of the same placement, give each slot a distinct accessible name with the `label` prop of `AdvertisementSlot`.
- Do not add contact details, domain names or social links until approved values are supplied.
