# 23 — Design system reference

21 December 2026. Updated on 23 December 2026 for the Phase 02C premium brand redesign.

**Status:** Implemented and awaiting explicit owner approval. Verification results are in [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md). Fixture content is listed in [36](36_CONTENT_FIXTURE_INVENTORY.md). The Phase 02 and 02A presentation that this version replaces is recorded in [22](22_PHASE_02_IMPLEMENTATION_REPORT.md) and [25](25_PHASE_02A_REFINEMENT_REPORT.md).

The token source is `app/globals.css`. Components use the semantic Tailwind utilities generated from these tokens. The live reference is `/design-system`, which is available only in development and test.

## 1. Visual direction

The Scholar is presented as an established international education brand: large expressive headings, real photography of students and campuses, navy as the institutional color, warm paper tones between white sections, and gold reserved for actions and state.

| Quality taken from the references | How it is expressed here |
|---|---|
| Cinematic storytelling and negative space | Midnight hero with a photographic band, large ADLaM Display headings, few elements per section |
| Student-focused, human photography | Portrait category panels in staggered heights on desktop and a swipeable row on mobile |
| Institutional credibility | Navy header, photographic listing headers, editorial grids, midnight footer |

No layout, artwork or text is copied from a reference site.

### Removed from the interface

- Decorative gold lines before headings, and eyebrow labels above headings.
- Section numbering, uppercase labels and title underlines.
- Decorative navy blocks, offset outlines and angled shapes.
- The shared card that made every content type look the same (`cards.tsx`, `fixtures.ts`).

### One layout per content type

| Content | Listing presentation | Reason |
|---|---|---|
| Scholarships | Wide rows with a portrait photo and labelled facts | Readers compare facts |
| Opportunities | Photo tiles on a shared grid | Readers browse varied categories |
| Events | Agenda rows led by a large date | The date decides relevance |
| Learning | Shelf of typographic book covers; courses use photos | Books look like books |
| Articles | Magazine rows, text first | Headlines carry the choice |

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

### Extended surfaces

Added for the redesign. The approved navy, gold and white are unchanged.

| Token | Value | Use |
|---|---|---|
| `--brand-ivory` | `#F8F4EC` | Warm sections and the contact page |
| `--brand-sand` | `#EFE8DA` | Newsletter section and image loading background |
| `--brand-mist` | `#DFE5F3` | Cool panel in category and cover artwork |
| `--brand-midnight` | `#121A3C` | Hero, globe section and footer |

### Semantic tokens

| Token | Value | Use |
|---|---|---|
| `--background`, `--surface` | `#FFFFFF` | Page, controls and logo plate |
| `--surface-muted` | `#F8F4EC` | Warm secondary sections. This was `#F7F8FC` before the redesign |
| `--surface-cool` | `#F7F8FC` | Approved Secondary Background; active filters and quiet panels |
| `--surface-sand`, `--surface-mist`, `--surface-midnight` | See above | Named surfaces |
| `--surface-inverse` | `#1F2B5B` | Header, listing headers and library section |
| `--surface-footer` | `#121A3C` | Footer |
| `--foreground`, `--foreground-muted` | `#111827`, `#5B677A` | Text and metadata |
| `--foreground-inverse`, `--foreground-muted-inverse` | `#FFFFFF`, `#D5DAE8` | Text on navy and midnight |
| `--border`, `--border-strong`, `--border-inverse` | `#E2E8F0`, `#7C8798`, `#3A4778` | Dividers, control borders, dividers on navy |
| `--primary`, `--link`, `--focus` | `#1F2B5B` | Actions, links, headings, focus outline |
| `--primary-hover` | `#172247` | Primary hover |
| `--accent`, `--accent-hover` | `#F2AA1D`, `#DDA018` | Gold actions and current state |
| `--accent-foreground` | `#1F2B5B` | Text on gold |
| `--focus-inverse` | `#F2AA1D` | Focus outline on navy |

Status colors (`--success`, `--warning`, `--danger`, `--info`, `--neutral-status` and their surfaces) are unchanged.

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
| Navy on ivory `#F8F4EC` | 12.31:1 | 4.5:1 |
| Navy on sand `#EFE8DA` | 11.08:1 | 4.5:1 |
| Navy on mist `#DFE5F3` | 10.70:1 | 4.5:1 |
| Secondary text on ivory | 5.22:1 | 4.5:1 |
| Secondary text on sand | 4.70:1 | 4.5:1 |
| White on midnight `#121A3C` | 16.95:1 | 4.5:1 |
| Gold on midnight | 8.51:1 | 4.5:1 |
| Muted inverse text on midnight | 12.13:1 | 4.5:1 |
| Control border `#7C8798` on ivory | 3.31:1 | 3:1 |
| Control border `#7C8798` on sand | 2.98:1 | Controls on sand have a white fill, against which the border is 3.64:1 |
| Control border `#7C8798` on white | 3.64:1 | 3:1 for control boundaries |
| Control border `#7C8798` on `#F7F8FC` | 3.43:1 | 3:1 |
| Decorative border `#E2E8F0` on white | 1.23:1 | Decorative only |
| Success text on success surface | 6.76:1 | 4.5:1 |
| Warning text on warning surface | 6.50:1 | 4.5:1 |
| Danger text on danger surface | 6.05:1 | 4.5:1 |
| White on danger | 6.57:1 | 4.5:1 |
| Neutral status text on its surface | 8.06:1 | 4.5:1 |
| Info text on info surface | 11.94:1 | 4.5:1 |

Gold is never used as text on a light background. Status text always includes words, so meaning does not depend on color alone.

## 4. Typography

| Role | Family | Loading |
|---|---|---|
| Display, page and section headings | ADLaM Display | `font-display`, `display: "swap"` |
| Item titles, body, navigation, filters, metadata | Inter | Variable font, `display: "swap"` |
| Bangla content | Noto Sans Bengali | Variable font, not preloaded |

Plus Jakarta Sans, the heading font approved under D03, is no longer loaded. The owner's redesign brief of 23 December 2026 assigns those roles to ADLaM Display and Inter. The font files remain in the project.

Elements with `lang="bn"` use Noto Sans Bengali with a line height of 1.8.

| Use | Size | Line height |
|---|---|---|
| Listing page title | `clamp(2.75rem, 1.7rem + 4.2vw, 5.5rem)` | 0.98 |
| Section heading | `clamp(2.125rem, 1.5rem + 2.4vw, 3.75rem)` | 1.06 |
| Result title | 1.25–1.5rem Inter semibold | snug |
| Body | 1–1.125rem | 1.625 or relaxed |
| Metadata | 0.875–0.9375rem | Default |

When `cn()` is used, place `leading-*` after the `text-[…]` size. tailwind-merge removes a line height that comes first.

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
| `.container-content` / `Container` | 90rem; 96rem from a 110rem viewport | 1rem; 1.5rem from 768px; 2rem from 1024px; 3rem from 1280px |
| `.container-reading` / `Container width="reading"` | 46rem | Same as the content container |

The header has a minimum height of `--header-height: 4.75rem`. Section spacing varies with content and is larger on desktop. Mobile layouts change composition as well as stacking: categories scroll horizontally, listing rows become compact, and filters move into a drawer.

## 6. Radius and shadows

| Token | Value |
|---|---|
| `--radius-sm` | 4px |
| `--radius-md` | 6px |
| `--radius-lg` | 12px |
| `--shadow-sm` | `0 1px 2px rgb(17 24 39 / 0.06)` |
| `--shadow-md` | `0 8px 24px rgb(17 24 39 / 0.08)` |
| `--shadow-overlay` | `0 16px 48px rgb(17 24 39 / 0.18)` |

Buttons and controls use 4px, photographs 6px, and large category panels 12px. Shadows are limited to overlays and book covers.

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

The owner approved GSAP with ScrollTrigger and Lenis on 23 December 2026. This replaces the earlier rule against animation libraries. Framer Motion is not used.

- The engine is `src/shared/ui/motion/engine.ts`. It loads on the first pointer, touch, key or scroll input, so it does not compete with the first page load.
- `data-reveal` ("text", "photo" or "group") plays one entrance. Content already on screen is never hidden.
- `data-parallax` moves the homepage hero photographs at different speeds.
- `data-rail` turns the homepage categories sideways while the page scrolls, on large screens with a mouse. Elsewhere the row is swiped. The browser scrollbar is hidden; `RailControls` adds previous and next buttons from 768px, and a gold line shows the position.
- `ScrollRow` holds tabs and other sideways rows. It replaces the browser scrollbar with edge fades, adds arrows for a mouse, and keeps the current item in view.
- The homepage opportunities are a magazine spread: photographs of different sizes and two text entries on large screens, and one large photograph above a thumbnail list on smaller ones.
- Lenis smooths wheel scrolling with a mouse or trackpad. Touch scrolling stays native.
- With reduced motion requested, none of this loads.
- CSS still handles color transitions, the 3% photo scale on hover, menus, dialogs and skeletons.
- Do not add bounce, rotation, custom cursors, particles or an entrance on every card.

The main container is 90rem wide and grows to 96rem from a 110rem viewport. Reading width stays at 46rem.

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
- Identify development fixtures as fictional through the preview notice and the inventory in document 36.
- The design-system preview at `/design-system` is available only when `ENVIRONMENT` is `development` or `test`. In staging and production, requests to the preview return HTTP 404 and the not-found page.
- When a page contains more than one advertisement slot of the same placement, give each slot a distinct accessible name with the `label` prop of `AdvertisementSlot`.
- Do not add contact details, domain names or social links until approved values are supplied.

## 11. Advertising

| Placement | Position |
|---|---|
| `homepage-banner`, `homepage-secondary` | Homepage, between editorial sections |
| `right-rail` | Right column of listings from 1280px, and the detail sidebar from 1024px |
| `inline-mobile` | After the sixth result below 1280px |
| `detail-banner` | After the main content of detail pages below 1024px |

- Every slot is labelled “Advertisement”. Preview creatives are also labelled “Fictional advertiser”.
- Each advertiser has its own colors and type treatment, so an advertisement cannot be mistaken for a Scholar listing.
- An inactive placement renders nothing and reserves no space.
- Preview creatives are static. They do not track views or clicks.

## 12. Photography

- Use local, licensed images registered in `src/shared/content/preview-images.ts`, with source and approval recorded in `docs/evidence/phase-02c/assets/image-sources.md`.
- Do not repeat a photograph across unrelated sections of a page, or share one between an advertisement and editorial content.
- The lead photograph on a page loads with priority. All others load lazily.
