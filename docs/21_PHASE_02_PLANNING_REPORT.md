# 21 — Phase 02 planning report

21 December 2026. Scope: planning for Phase 02 — Design System.

**Status:** Planning record. On 21 December 2026, the project owner approved Phase 01, approved D03 and D04, and authorized Phase 02 implementation.

**Implementation:** Phase 02 is implemented and awaiting owner review. Results are in [22](22_PHASE_02_IMPLEMENTATION_REPORT.md). The statements below describe the state when this planning report was written.

**Phase 01:** Approved by the project owner on 21 December 2026, subject to its documented limitations, and closed.

**Decisions:** D03 and D04 remain pending. D05–D20 remain pending. D19 remains pending until its Phase 03 resolution. This report proposes choices for owner review and does not approve any branding, typography, color, language or taxonomy decision.

**Acceptance tests:** T01–T52 remain NOT_RUN.

## 1. Phase 02 scope in the approved baseline

| Source | Phase 02 scope |
|---|---|
| Document 12 | Public UI system, navigation, footer, responsive prototype, cards, filters and loading states. Exit evidence: owner design approval, widths and accessibility |
| Document 13 | Implement the public UI system and responsive core components using development fixtures only; show a preview at 360, 768 and 1440 CSS pixels, keyboard states and owner feedback |
| Brief v2.0, development phase 2 | Build the navigation and footer; establish typography and color tokens; build responsive layout components, reusable cards, buttons, forms, badges and filters; implement loading and empty states. Deliverable: a consistent, responsive design system |
| Claude SRS v1.0, phase 2 prompt | Build design tokens, header, footer, mobile menu, cards, badges, filter controls, loading and empty states, and show them on a preview page |

Phase 02 does not include authentication, the admin shell, CMS management, database-backed listings, live content, the globe, advertisements, or production deployment. Those belong to later phases.

## 2. D03 — Brand, logo, typography, official email, domain and social links

**Current status:** Pending. Deferred to Phase 02.

**Proposed default in document 00:** Obtain an authorized brand kit from the owner. Use the white and navy temporary design direction only.

### Brand requirements found in the sources

| Requirement | Source |
|---|---|
| Brand name: The Scholar | Brief v2.0, section 1 |
| Tagline: Discover Your Global Future. | Brief v2.0, header and section 1 |
| Positioning: global education, opportunities, leadership, and learning | Brief v2.0, section 1 |
| Design direction: premium, minimal, modern, professional, and trustworthy | Brief v2.0, section 1 |
| Primary audience: university students, undergraduate applicants, graduates, researchers, and young professionals. Initial market: Bangladesh | Brief v2.0, section 1 |
| Header contains The Scholar logo, main navigation, search, responsive mobile navigation and an optional highlighted CTA such as “Explore Opportunities” | Brief v2.0, section 4; FR-01 |
| Footer contains logo, short description, tagline, explore links, organization links, social links and copyright with the current year | Brief v2.0, section 4; document 06 |
| Social platforms named: Facebook, Instagram, LinkedIn, and YouTube if available. All social links must be manageable from the admin panel | Brief v2.0, section 4 |
| Logo, favicon, website name, tagline, contact email, social links, footer description, default SEO metadata and default sharing image are editable settings | Brief v2.0, section 17; FR-27 |
| Do not publish private team contact information without authorization | Brief v2.0, section 24 |
| Logo, brand colors and official contact email are listed as unchecked approval items | Claude SRS v1.0, section 13 |
| Do not scrape or invent Facebook branding. The official Facebook reference is https://www.facebook.com/thescholar.bd and is not verified | Document 06; Claude SRS v1.0, section 8 |

### Brand inputs available

No logo, favicon, brand color values, font files, official email address, domain name or approved social profile URLs are present in the project or the engineering packs. The Facebook page could not be verified when the source documents were written.

### Owner inputs requested for D03

1. Supply the official logo files and favicon, or confirm that Phase 02 should use a text wordmark reading “The Scholar” until logo files are supplied.
2. Confirm the brand name and tagline above.
3. Approve the design direction, typography and color tokens in sections 3–5, or supply replacements.
4. Supply the official contact email, domain and approved social links, or confirm that the footer should omit them until they are supplied. Contact and social settings become editable in Phase 03.

## 3. Design direction

The sources define this direction:

- Premium minimalism, clean typography and balanced whitespace.
- Modern cards, subtle animations, clear information hierarchy, consistent spacing and strong visual consistency.
- Avoid excessive gradients, too many colors, unnecessary glassmorphism, overloaded dashboards, excessive animation, generic AI-generated-looking layouts and unnecessary decorative elements.
- Premium whitespace, readable typography, accessible contrast and consistent design tokens.
- Subtle and purposeful motion: smooth hover states, light page transitions, small card interactions. Respect reduced-motion preferences.
- The experience should feel like a professional international education platform.

Claude SRS v1.0 proposes white and off-white surfaces, deep navy text, one accent color for actions, clear serif or strong sans headings, a Bangla-capable font fallback and little animation. Document 06 says the initial palette is neutral and navy pending the owner-provided brand kit.

**Proposed direction for approval:** Use that documented temporary direction: white and off-white surfaces, deep navy text, one accent color, restrained decoration and subtle motion that is disabled or reduced when the visitor requests reduced motion. This proposal remains unapproved until the owner accepts D03.

## 4. Typography

### Requirements

- Use a professional, readable font system.
- Provide a clear hierarchy for main headings, section headings, card titles, body text, metadata and buttons.
- The Claude SRS proposes clear serif or strong sans headings.
- Include a Bangla-capable font fallback, as proposed under D04 and in the Claude SRS.
- Document 09 asks for fonts to be subset for Bangla when needed.
- Typography must remain readable on mobile devices.
- Accessibility target is WCAG 2.2 AA under NFR-06.

### Current foundation

`app/globals.css` uses `system-ui, sans-serif`. No brand font is installed or selected.

### Proposal for owner choice

No font family is selected by this report. The owner is asked to choose one of these directions, or to name specific fonts:

| Option | Heading style | Body style | Notes |
|---|---|---|---|
| A | Serif | Sans serif | Matches the “clear serif” heading option in the Claude SRS |
| B | Strong sans serif | Same sans serif family | Matches the “strong sans” heading option and uses fewer font files |
| C | Owner-supplied brand fonts | Owner-supplied brand fonts | Use only fonts supplied with permission to use them on the website |

For every option, the proposed fallback stack includes a Bangla-capable font so Bangla content can render. Font files would be loaded with `next/font`, which is named in the Claude SRS and is included with Next.js. Font licensing and Bangla glyph coverage would be checked before use.

Proposed type roles, with sizes to be confirmed during design review:

| Role | Use |
|---|---|
| Display / main heading | Page title |
| Section heading | Homepage and detail sections |
| Card title | Content cards |
| Body | Paragraphs and descriptions |
| Metadata | Dates, organizations, status details |
| Label | Form labels, badges, buttons |
| Small text | Supporting notes; kept readable |

## 5. Color tokens

### Requirements

- Establish a consistent brand color palette.
- Use colors consistently across buttons, links, cards, status labels, navigation and the admin dashboard.
- The brief allows the designer to select the final palette, provided the result remains premium, readable and consistent.
- Avoid too many colors.
- Contrast must meet the WCAG 2.2 AA target.
- Status meaning must remain understandable without relying on color alone.
- Final colors should follow the official logo, according to the Claude SRS. The logo has not been supplied.

### Current foundation

`app/globals.css` defines two neutral values:

| Variable | Value | Role |
|---|---|---|
| `--background` | `#ffffff` | Page background |
| `--foreground` | `#0f172a` | Text, a dark slate value from Tailwind's slate scale |

These are Phase 01 foundation values. They are not approved brand colors.

### Proposed semantic token names

The proposed token structure uses semantic names so approved values can be applied later without changing component code:

| Token | Purpose |
|---|---|
| `--color-background` | Page background |
| `--color-surface` | Cards and raised surfaces |
| `--color-surface-muted` | Off-white secondary surfaces |
| `--color-foreground` | Primary text |
| `--color-foreground-muted` | Secondary text and metadata |
| `--color-border` | Borders and dividers |
| `--color-primary` | Primary actions and navigation emphasis |
| `--color-primary-foreground` | Text on primary actions |
| `--color-accent` | The single accent for actions, if distinct from primary |
| `--color-accent-foreground` | Text on the accent |
| `--color-focus` | Keyboard focus indicator |
| `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | Status labels and messages, each paired with text or an icon |
| `--color-sponsored` | Sponsored-content label for later advertisement work |

**Proposed values:** No final hexadecimal brand values are proposed as approved. If the owner approves the temporary white and navy direction without supplying a brand kit, candidate values for the navy, off-white and accent tokens would be presented in the Phase 02 preview for review. Their contrast would be measured against WCAG 2.2 AA before approval. An accent color would be chosen only with owner approval.

## 6. D04 — Language, public taxonomy and initial content

**Current status:** Pending. Deferred to Phase 02 for language and taxonomy. Initial content is required before publication.

**Proposed default in document 00:** English UI; Bangla-compatible fonts and content; client supplies verified records.

### Language policy

| Requirement | Source |
|---|---|
| Use internationalizable UI strings even if English is the initial language | Document 00 |
| Build so new languages can be introduced without rebuilding the system | Brief v2.0, section 2.6 |
| International language support is a future possibility, and is outside the mandatory MVP | Brief v2.0, section 29 |
| Bangla-compatible fonts and content | D04 proposed default |
| The root layout currently declares `lang="en"` | `app/layout.tsx` |

**Proposed language policy for approval:**

1. The initial public interface language is English.
2. Content may include Bangla text, and the typography includes a Bangla-capable fallback.
3. UI labels are kept in shared message definitions so another language can be added later.
4. No language switcher or translated interface is included in the MVP unless the owner requests it.
5. Dates and times continue to follow the baseline: UTC persistence and IANA display timezones. Deadline conventions remain under D06, which is pending for Phase 04.

### Public taxonomy

The following initial lists are recorded in document 06 and the brief. They are proposals until D04 is approved.

| Taxonomy | Proposed initial values | Source |
|---|---|---|
| Primary navigation | Home, Scholarships, Opportunities, Events, Free Learning, Resources, About; search; optional “Explore Opportunities” CTA | Document 06; brief section 4 |
| Discovery categories | Scholarships, Internships, Fellowships, Exchange, Research, Competitions, Conferences, Online Learning | Document 06; brief section 5 lists Exchange Programs and Research Opportunities |
| Opportunity categories | Internships, Fellowships, Exchange Programs, Research Grants, Competitions, Conferences, Training Programs, Leadership Programs, Volunteer Opportunities, Other International Opportunities | Document 06; brief section 7; FR-08 |
| Event categories | Webinars, Seminars, Workshops, Career Events, Online Sessions, Conferences, Training Programs, Other Educational Events | Document 06; brief section 9.1 |
| Academic levels | Undergraduate, Bachelor's, Master's, PhD, Postdoctoral, Other | Document 06; brief section 6 |
| Funding types | Fully Funded, Partially Funded, Tuition Waiver, Professor Funded, Self-Funded/Financial Aid, Unknown | Document 06; brief section 6 lists the first five |
| Learning content | Free e-books, learning guides, online courses, study materials, career resources, educational articles, useful external learning platforms | Brief section 11 |
| Learning access types | Public, Webinar Exclusive, External Resource | Brief section 11 |
| Footer explore links | Scholarships, Opportunities, Events, Free Learning, Resources | Brief section 4 |
| Footer organization links | About The Scholar, Contact, Privacy Policy, Terms & Conditions | Brief section 4 |

Taxonomy questions for the owner:

1. Discovery labels differ slightly between sources: “Exchange” and “Research” in document 06, and “Exchange Programs” and “Research Opportunities” in the brief. Which labels should appear publicly?
2. Document 06 asks for the overlap between “Undergraduate” and “Bachelor's” to be clarified at approval. Should both remain separate academic levels?
3. Funding includes “Unknown” in document 06. Confirm that unknown funding is displayed as unknown and is never presented as fully funded.
4. Confirm the opportunity and event category lists.
5. Learning and article categories are managed by administrators. Confirm whether any initial learning or article categories should be named now, or left for content entry.

Categories remain manageable through the CMS in later phases. Taxonomy database records and management screens belong to Phase 03. Phase 02 would use the approved labels only in development fixtures for navigation, cards and filters.

### Initial content

Verified content records are supplied by the client and are required before publication. Phase 02 previews would use development fixtures that are clearly marked as synthetic. Fixtures would contain no invented scholarship deadlines, funding amounts, eligibility requirements, application links or official contact details presented as real information. No fixture would be published as production content.

## 7. Reusable components

Proposed Phase 02 components, placed in `src/shared/ui/` as design components according to document 03:

| Group | Components | Requirements |
|---|---|---|
| Layout | Page container, section wrapper, responsive grid, skip link, landmarks | Consistent spacing and content width |
| Navigation | Header, desktop navigation, mobile navigation drawer, search entry, optional Explore CTA | Seven primary links; logo links to home; drawer closes on route change; keyboard-visible focus |
| Footer | Footer with brand, explore, organization and social areas, copyright | Social links only when approved; legal links lead to pages whose approved content is required under D16 |
| Actions | Button variants, link button, icon button | Touch targets of at least 44 CSS pixels recommended; visible focus; external links identified |
| Content cards | Scholarship card, opportunity card, event card, learning card, article card, category card | One clear primary action; fields shown only when known; funding shown only when verified |
| Labels | Badge, status label, verification label, sponsored label | Meaning conveyed by text as well as color |
| Discovery controls | Search input, filter controls, mobile filter drawer with Apply and Clear, sort control, tabs, pagination controls | URL-driven filter behavior is implemented with listing features in later phases; Phase 02 provides the controls and their states |
| Forms | Text input, select, checkbox, textarea, field label, validation message, newsletter and contact form presentation | Labels associated with inputs; errors announced. Submission behavior belongs to later phases |
| Feedback | Loading skeleton, empty state, error state with retry, not-found state | FR-32 and T27; accessible status messages |
| Content structure | Breadcrumb, section heading, metadata row | Semantic heading hierarchy |
| Media | Responsive image frame with explicit dimensions | Correct cropping on mobile; alternative text |

ADR-02 includes shadcn/ui and React Hook Form. Neither is installed. Phase 02 would add shadcn/ui components only where they support the components above, after checking compatibility with Next.js 16.5.3, React 19.3.1 and Tailwind CSS 4.3.5, and would pin exact versions. React Hook Form would be added when form behavior requires it. No other UI dependency is proposed.

Components would receive data through props and would not query the database, consistent with NFR-09.

The preview would be a development-only route that displays the components and their states with synthetic fixtures. It would be excluded from indexing and would not be a public production feature. Its route name would be confirmed in the implementation plan after approval.

## 8. Responsive layout strategy

| Requirement | Source |
|---|---|
| Mobile-first; all major workflows work on mobile devices, particularly Android smartphones | Brief v2.0, section 2.5 |
| Test on Android smartphones, iPhones, tablets, laptops and desktop screens | Brief v2.0, section 19 |
| No horizontal overflow, readable typography, touch-friendly buttons, easy navigation, proper card stacking, responsive filters, correct image cropping | Brief v2.0, section 19 |
| Desktop design adapts to smaller screens rather than being scaled down | Brief v2.0, section 19 |
| Supported range 360–1440+ CSS pixels; overflow sanity check at 320 pixels; real Android and iOS smoke tests | NFR-07 |
| Check widths 320, 360, 390, 768, 1024 and 1440 | T34 |
| Preview at 360, 768 and 1440 | Document 13 |
| Mobile filters in a drawer with Apply and Clear | Document 06 |
| Mobile navigation is compact and easy to operate | Brief v2.0, section 4 |

**Proposed strategy:**

1. Design from the narrowest layout upward, using Tailwind CSS responsive variants.
2. Use a single-column card layout on phones, two columns on tablets where content allows, and a wider grid on desktop.
3. Show desktop navigation inline and use a keyboard-accessible drawer on smaller screens.
4. Show listing filters beside results on wide screens and in a drawer with Apply and Clear on small screens.
5. Keep content within the viewport at 320 pixels and above, including long titles, Bangla text and long URLs.
6. Use fluid spacing and type sizes within defined limits.
7. Reserve image dimensions to limit layout shift, supporting the CLS target in NFR-01.
8. Keep interactive targets at least 44 CSS pixels where practical.

Real-device Android and iOS checks are part of T34 and remain NOT_RUN. Browser viewport checks can be performed during Phase 02; real-device checks depend on access to those devices.

## 9. Accessibility

Phase 02 components would target WCAG 2.2 AA under NFR-06:

- Keyboard operation for navigation, the mobile drawer, filters and forms.
- Visible focus indicators.
- Semantic landmarks and heading order.
- Labels for form controls and accessible names for icon buttons.
- Contrast checks for approved colors.
- Reduced-motion handling.
- Status information that does not depend on color alone.
- Accessible loading, empty and error announcements.

Automated accessibility checks with axe are named in document 10. axe and Playwright are not installed. Adding them for Phase 02 checks would be proposed only if browser checks cannot otherwise provide the required evidence, and would require approval as development dependencies.

## 10. Proposed Phase 02 implementation checklist

This checklist applies only after the owner approves D03, D04 and this plan.

- [ ] Record owner decisions for D03 and D04.
- [ ] Apply approved typography and color tokens in Tailwind CSS.
- [ ] Add approved logo assets, or the approved text wordmark.
- [ ] Add layout primitives and responsive containers.
- [ ] Add the header, desktop navigation, mobile drawer and search entry.
- [ ] Add the footer using approved links only.
- [ ] Add buttons, links, badges and status labels.
- [ ] Add reusable content and category cards.
- [ ] Add search, filter, sort, tab and pagination controls.
- [ ] Add form controls and validation presentation.
- [ ] Add loading, empty, error and not-found states.
- [ ] Add a development-only preview using synthetic fixtures.
- [ ] Check the preview at 320, 360, 390, 768, 1024 and 1440 CSS pixels.
- [ ] Check keyboard navigation, focus visibility, reduced motion and contrast.
- [ ] Run lint, formatting, boundary checks, type checking, tests and build.
- [ ] Update the progress tracker with actual results.
- [ ] Stop for owner design approval before Phase 03.

## 11. Phase 02 exit criteria

From document 12, Phase 02 exit evidence is owner design approval, widths and accessibility.

Proposed criteria:

- [ ] D03 and D04 decisions are recorded.
- [ ] Approved typography, color tokens and brand presentation are implemented.
- [ ] Navigation, footer and reusable components are implemented within Phase 02 scope.
- [ ] Preview uses synthetic development fixtures only.
- [ ] Layout is checked at the required widths without horizontal overflow.
- [ ] Keyboard, focus, contrast and reduced-motion checks are recorded.
- [ ] Lint, formatting, boundary checks, type checking, tests and build pass.
- [ ] No later-phase production feature is implemented.
- [ ] T01–T52 remain recorded according to actual execution.
- [ ] Owner approves the Phase 02 design.

## 12. Items that remain pending

| Item | Status |
|---|---|
| D03 | Pending owner assets and approval |
| D04 | Pending owner approval of language and taxonomy; initial content required before publication |
| D05–D18 and D20 | Pending at their recorded phase gates |
| D19 | Pending until its Phase 03 resolution |
| Hosted Atlas verification | Pending |
| Remote CI execution | Pending |
| Distributed cache verification | Pending |
| GAP-01 | Open; before Phase 03 |
| GAP-02 and GAP-03 | Open; before Phase 04 |
| GAP-04 | Open; verify in Phase 04 and Phase 07 |
| T01–T52 | NOT_RUN |

## 13. Approval requested

Phase 02 implementation can begin after the owner explicitly approves:

1. D03, including the logo treatment, design direction, typography and color tokens.
2. D04, including the language policy and initial public taxonomy.
3. This Phase 02 plan.

Until that approval, Phase 02 implementation remains stopped.
