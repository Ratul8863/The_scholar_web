# 28 — Page content and layout specification

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

All proposed headings and copy in this document are draft interface copy for development. They are not approved publication copy. Records shown in the mock frontend are synthetic.

Route definitions are in [27](27_PUBLIC_ROUTE_AND_FEATURE_MATRIX.md). Advertisements are in [30](30_ADVERTISEMENT_PLACEMENT_PLAN.md). Mock behavior is in [29](29_MOCK_DATA_AND_INTERACTION_PLAN.md).

T01–T52 remain NOT_RUN.

## 1. Requirements shared by public pages

These requirements apply to every public page unless a page section states a difference.

| Aspect | Shared specification |
|---|---|
| Header | Original logo linking to `/`; Home, Scholarships, Opportunities, Events, Free Learning, Resources and About; search entry linking to `/search`; gold “Explore Opportunities” linking to `/opportunities` on large screens; mobile drawer below 1024px |
| Footer | Original logo, tagline “Discover Your Global Future.”, brand description, Explore links, Organization links, Privacy Policy, Terms & Conditions and copyright with current year. Approved contact details and social links appear only when supplied |
| Synthetic notice | **Proposal:** A persistent, discreet notice reads “Preview content: synthetic examples for development.” It identifies mock content without repeating a fixture note on every card. Pending P02B-08 |
| Desktop layout, 1440px and larger | Content container maximum 75rem, centered. Larger displays keep the container width and increase outer margins |
| Small desktop, 1024px | Desktop navigation appears from 1024px. Multi-column layouts use available width without overflow |
| Tablet, 768px | Navigation uses the mobile drawer. Content uses one or two columns according to the page |
| Mobile, 320px, 375px and 390px | Single-column content, full-width primary controls where needed, stacked cards, drawer navigation and drawer filters. No horizontal overflow |
| Loading | Skeletons preserve the expected layout and announce loading to assistive technology |
| Error | Safe message and retry where retry is meaningful. No stack trace |
| Accessibility | One `h1`, logical heading order, landmarks, skip link, keyboard access, visible focus, WCAG 2.2 AA contrast, reduced motion, touch targets of at least 44px where practical |
| SEO | Unique title and description, canonical path, Open Graph metadata, breadcrumbs on detail pages. Current root metadata uses `noindex, nofollow`; changing indexing is outside this planning phase and belongs to production readiness |
| Future dependencies | Settings supply brand, footer, contact, social links and SEO defaults through the future CMS |

Navigation destinations that do not yet exist must be implemented in Phase 02C so public links do not lead to the not-found page.

---

## 2. Homepage — `/`

### 1. Page purpose
Introduce The Scholar and lead visitors to scholarships, opportunities, events, learning resources, articles and country discovery.

### 2. Target audience
University students, undergraduate applicants, graduates, researchers and young professionals, with Bangladesh as the initial audience context.

### 3. Route
`/`

### 4. Related functional requirements
FR-01, FR-02, FR-03, FR-04, FR-20, FR-21, FR-26, FR-27, FR-28, FR-32. BR-10, BR-13.

### 5. Complete section hierarchy
Recommended order follows FR-02 and document 06:

1. Navigation header
2. Dynamic hero
3. Explore by category
4. Featured opportunities
5. Upcoming events
6. Scholarship highlights
7. Optional homepage advertisement, subject to D09
8. Free Learning and e-books
9. Latest resources
10. Interactive global opportunity map
11. Newsletter and updates
12. Footer

The mockup order is an alternative requiring approval. See conflict C-01 in document 26.

### 6. Required content

**Header and navigation**

- Original logo.
- Seven primary links.
- Active state with `aria-current="page"` and gold underline.
- Hover state with gold text and underline on navy.
- Search icon linking to `/search`.
- Gold “Explore Opportunities” CTA.
- Mobile drawer with search, navigation and CTA.
- Drawer traps focus, closes with Escape and closes after navigation.
- Keyboard navigation reaches every header control.
- Sticky behavior is optional in the brief. **Proposal:** Keep the header in normal document flow unless scrolling review shows a usability benefit.

**Hero**

- Editorial headline.
- Supporting description.
- Academic photography.
- Global search form submitting to `/search`.
- Popular search suggestions.
- Discovery links.
- Multiple-slide support with manual previous and next controls and a pause control when more than one slide is active. Automatic transitions stop when reduced motion is requested and can be paused.
- Fallback hero when no active slide exists.
- Desktop and mobile image crops.

**Explore by category**

| Category | Supporting description | Destination |
|---|---|---|
| Scholarships | Funding for study at different academic levels | `/scholarships` |
| Internships | Practical experience with organizations | `/opportunities?category=internships` |
| Fellowships | Supported study, research and professional programs | `/opportunities?category=fellowships` |
| Exchange Programs | Study and learning experiences abroad | `/opportunities?category=exchange-programs` |
| Research Opportunities | Research projects, grants and placements | `/opportunities?category=research-grants` |
| Competitions | Academic and creative challenges | `/opportunities?category=competitions` |
| Conferences | Academic meetings and presentations | `/opportunities?category=conferences`, pending P02B-05 |
| Online Learning | Courses and learning resources online | `/learning?type=course`, pending P02B-14 |

Each entry has a name, short description, restrained icon and link. Hover and focus change the border or underline and move the arrow slightly. The whole entry is one link.

**Featured opportunities**

Up to 6 active, published, featured opportunities. Cards show title, opportunity type, country, academic level, verified funding information when available, deadline, featured label when applicable and details link. Categories can include Internships, Fellowships, Exchange Programs, Research Opportunities, Competitions and Conferences, plus other approved opportunity categories when featured. Opportunity records are not labelled as scholarships.

**Upcoming events**

Up to 4 upcoming live events. Each shows title, category, date, time and timezone, online or offline or hybrid format, registration deadline when applicable, short description, registration status and details link. Cover image appears when available. Past events are excluded. Registration link appears only when registration is open and its destination is valid.

**Scholarship highlights**

Up to 6 active, published, selected scholarships. Cards can show title, university or organization, country, academic level, degree type, funding type, deadline, application status, verification information, detail link and photography. Display the metadata useful for discovery. Omit verification detail from cards when it crowds the card; show verification on the detail page.

**Free Learning and e-books**

Up to 4 published featured learning resources, and navigation to all six learning categories: E-books, Learning Guides, Online Courses, Study Materials, Career Resources and External Learning Platforms. Cards show cover, title, author or publisher, short description and access information. Webinar-exclusive e-books display “Available for Webinar Participants”.

**Latest resources**

Up to 4 published articles. Include a featured article presentation and supporting article entries. Show title, category, publication date, thumbnail, summary and reading link.

**Interactive globe**

- Initial focus on Bangladesh.
- Markers for countries with eligible published opportunities.
- Subtle arcs from Bangladesh to relevant countries.
- Country selection shows country name, number of active opportunities, selected categories and an explore link.
- Filters where practical: Scholarships, Internships, Fellowships, Research, Events and Other opportunities.
- Accessible country list available immediately.
- Loading state for the visual enhancement.
- Fallback when WebGL is unavailable.
- Mobile alternative using the country list and selected-country summary.
- Lazy loading so the globe does not block initial homepage content.
- Mock counts come from the synthetic eligible dataset. Production counts come from published data.

**Newsletter**

- Email input and label.
- Consent control associated with privacy information, matching API10 requirements. Final wording depends on D10.
- Subscribe button.
- Validation, submitting, success and error states.
- Demonstration message after simulated submission.
- Subscription is optional.

**Footer**

As specified in section 1. Do not invent contact details or social accounts.

### 7. Proposed headings and supporting copy

| Location | Draft copy |
|---|---|
| Hero eyebrow | Discover Your Global Future. |
| Hero heading | Global education and opportunities for ambitious learners |
| Hero emphasis | “ambitious learners” in navy, with a gold underline |
| Hero description | Find scholarships, exchange programs, research opportunities and learning resources to take your next step worldwide. |
| Search placeholder | Search scholarships, opportunities, events... |
| Popular suggestions label | Popular: |
| Popular suggestions | Fully Funded, Undergraduate, Master’s, PhD, Exchange |
| Hero links | Explore Scholarships; Explore Opportunities |
| Categories eyebrow | Explore by category |
| Categories heading | Find the right opportunity for you |
| Opportunities eyebrow | Featured opportunities |
| Opportunities heading | Opportunities beyond the classroom |
| Events eyebrow | Upcoming events |
| Events heading | Join events and learning sessions |
| Scholarships eyebrow | Featured scholarships |
| Scholarships heading | Handpicked scholarships |
| Learning eyebrow | Free learning |
| Learning heading | Learn, prepare and grow your skills |
| Learning description | Access free e-books, learning guides, online courses and study materials. |
| Resources eyebrow | Latest resources |
| Resources heading | Guides and articles for your next step |
| Globe eyebrow | Explore the world |
| Globe heading | Discover opportunities across the globe |
| Globe description | Explore scholarships, programs and events by country. |
| Newsletter heading | Stay updated with new opportunities |
| Newsletter description | Get updates about scholarships, events and learning resources. |
| Newsletter button | Subscribe |

Popular suggestions link to filtered results:

| Suggestion | Proposed destination |
|---|---|
| Fully Funded | `/scholarships?funding=fully-funded` |
| Undergraduate | `/scholarships?level=undergraduate` |
| Master’s | `/scholarships?level=masters` |
| PhD | `/scholarships?level=phd` |
| Exchange | `/opportunities?category=exchange-programs` |

### 8. Photography and media requirements
Hero photograph of students in an academic setting, with desktop and mobile crops. Scholarship and opportunity card images. Event covers. Learning section photograph of books or study materials. Article thumbnails. Globe visual. See document 32.

### 9. Reusable components
Header, footer, search form, section heading, category entry, scholarship card, opportunity card, event listing item, learning card, article card, advertisement slot, newsletter form, buttons, status indicators and image fallback.

### 10. Page-specific components
Hero composition and slide controls, homepage event rows, learning editorial section, globe section, country list and country summary.

### 11. Cards and metadata
Use the metadata listed in section 6. Cards have one primary destination through the title link. Avoid repeated badges.

### 12. Search behavior
Hero search submits `q` to `/search`. Queries shorter than 2 characters or longer than 100 characters show validation guidance. Header search icon opens `/search`.

### 13. Filter behavior
Globe category filters update the displayed country information. Homepage content sections otherwise have no listing filters.

### 14. Sorting behavior
Featured sections follow configured priority and order, with a stable tie-breaker. Visitors do not sort homepage sections.

### 15. Pagination behavior
None on the homepage. Section links lead to listings.

### 16. Navigation and CTA destinations
Section actions: “View All Opportunities” to `/opportunities`; “View All Events” to `/events`; “View All Scholarships” to `/scholarships`; “Browse Free Learning” to `/learning`; “View All Resources” to `/resources`; country action to the relevant filtered listing.

### 17. Advertisement placements
One primary horizontal banner, proposed between scholarship highlights and Free Learning. Optional second placement only if approved and unobtrusive. Maximum two homepage placements. Subject to D09.

### 18. Desktop layout
Hero text occupies the left side and photography the right side, following the mockup. Search sits below the hero description. Categories use a lightweight grid of eight entries. Featured cards use three columns where space permits. Event rows use a date block beside event information. Free Learning uses a navy two-column composition with category list and photography. Globe and newsletter can share a row on wide screens if both remain readable.

### 19. Tablet layout
Hero stacks text above photography or uses a balanced two-column arrangement if text remains readable. Categories use two columns. Cards use two columns. Event rows retain date and details. Globe and newsletter stack when side-by-side content becomes cramped.

### 20. Mobile layout
Hero text, search and actions stack. Photography follows the text with a mobile crop. Search button can sit below the input to preserve placeholder visibility. Categories form a compact list or two-column grid without hiding category names. Cards stack. Event rows keep date, title and metadata readable. Learning categories form a vertical list. Country list replaces reliance on the globe graphic. Newsletter input and button stack.

### 21. Loading states
Section skeletons for content loaded separately. Globe country list is present while the visual enhancement loads.

### 22. Empty states
Optional sections without eligible content are hidden. Hero uses its fallback. Globe with no countries shows the country list empty message.

### 23. Error states
A failed optional section does not prevent other homepage sections from rendering. Globe failure leaves the country list or a fallback message.

### 24. Success states
Newsletter demonstration success states that no subscription was created.

### 25. Accessibility requirements
Carousel controls have accessible names and visible state. Slide changes are announced politely. Globe has keyboard-accessible country selection through the list. Decorative arcs are hidden from assistive technology. Newsletter fields have labels and associated errors.

### 26. SEO and metadata requirements
Title: “The Scholar”. Description summarizes discovery of global education, opportunities and learning. Organization structured data only with owner-approved organization information.

### 27. Future API dependencies
Server query services for homepage sections. API04 for globe data in interactive browser use if required. API10 for newsletter submission.

### 28. Future CMS dependencies
Hero Banner Management, category taxonomy, featured flags, homepage section visibility, settings, newsletter settings and advertisement management.

### 29. Acceptance criteria
- All eleven required sections appear in the approved order, unless the owner approves another order.
- Hidden optional sections follow the empty-section rule.
- All eight discovery categories link to the intended destinations.
- Opportunities and scholarships remain separate.
- Photography replaces the current placeholder only when an asset is approved for use.
- Advertisement states follow document 30.
- Layout works at all required widths.

---

## 3. Scholarship listing — `/scholarships`

### 1. Page purpose
Help visitors find published scholarships through search, filters, sorting and pagination.

### 2. Target audience
Students and graduates looking for study funding.

### 3. Route
`/scholarships`

### 4. Related functional requirements
FR-06, FR-10, FR-26, FR-32. BR-08, BR-09, BR-41.

### 5. Complete section hierarchy
1. Breadcrumb: Home / Scholarships
2. Page heading and description
3. Search
4. Filter controls
5. Active filter indicators
6. Result count and sorting
7. Results
8. Advertisement placements
9. Pagination

### 6. Required content
Published scholarship results and filter options from countries, organizations, subjects and approved taxonomies.

### 7. Proposed headings and supporting copy
- Heading: “Scholarships”
- Description: “Explore scholarships by country, academic level, subject and funding.”
- Search placeholder: “Search scholarships”
- Empty title: “No scholarships match your search”
- Empty description: “Change or clear your filters to see more scholarships.”

### 8. Photography and media requirements
Optional card thumbnails with consistent aspect ratio. Missing images use the image-unavailable fallback.

### 9. Reusable components
Page header, breadcrumb, search form, filter panel, filter drawer, active filter list, sort control, scholarship card, pagination, empty state, error state, skeleton and advertisement slot.

### 10. Page-specific components
Scholarship filter configuration.

### 11. Cards and metadata
Title, organization, country, academic level, degree type, funding, deadline and status. Detail link. Image when available.

### 12. Search behavior
Search by title, organization, country and category-related text supported by the search requirements. `q` accepts 2–100 characters. Changing `q` resets the cursor.

### 13. Filter behavior
Approved scholarship filters:

| Filter | URL parameter | Values |
|---|---|---|
| Country | `country` | ISO2 |
| University or organization | `organization` | Organization slug |
| Academic level | `level` | Undergraduate, Master's, PhD, Postdoctoral, Other |
| Degree type | `degree` | Bachelor's, Master's, PhD |
| Subject | `subject` | Subject slug |
| Funding type | `funding` | Six funding types, including Unknown |
| IELTS requirement | `ielts` | REQUIRED, NOT_REQUIRED, UNKNOWN |
| Application deadline | `deadlineFrom`, `deadlineTo`, proposed names | YYYY-MM-DD |
| Nationality eligibility | `nationality` | ISO2 |
| Application status | `status` | Open, Closing Soon, Closed, Upcoming, and other defined deadline states |

Desktop: filter column on the left from 1024px. Mobile and tablet: “Open filters” opens a drawer with Apply and Clear. Active filters appear as removable indicators above results. Clear filters removes filters and resets the cursor. Filter state is stored in the URL so filtered results can be shared and restored with browser back and forward navigation. Unsupported values show invalid-filter guidance.

### 14. Sorting behavior
Relevance when a query is present. Otherwise newest or deadline. Sort selection is stored in the URL and resets the cursor.

### 15. Pagination behavior
Cursor pagination with Previous and Next. Default 12 results, maximum 24. Mock pagination follows the same page boundaries expected by the interface. Future production pagination follows BR-41. Invalid cursor shows safe guidance and a link to the first page.

### 16. Navigation and CTA destinations
Cards link to `/scholarships/[slug]`. Empty state offers Clear filters and links to opportunities.

### 17. Advertisement placements
Desktop right rail from 1280px. Mobile and tablet inline placement between result groups. See document 30.

### 18. Desktop layout
Left filters about 16rem, results in the center, optional advertisement rail about 15rem from 1280px. Results use editorial rows for scanning. The results column remains wide enough for metadata.

### 19. Tablet layout
Filter drawer button and toolbar above results. Results use one column of rows. Inline advertisement appears between result groups when active.

### 20. Mobile layout
Search, filter button, active filters, count and sort stack above results. Rows place a small thumbnail beside text or above it at 320px if needed. Pagination controls remain reachable.

### 21. Loading states
Result skeletons matching row dimensions. Filter controls remain visible.

### 22. Empty states
No matching results, with Clear filters. Catalog with no published scholarships shows “No scholarships are available yet.”

### 23. Error states
Listing error with retry. Search unavailable message states that search is unavailable and keeps filters usable. Invalid filters show guidance.

### 24. Success states
Not applicable beyond displaying matching results.

### 25. Accessibility requirements
Filter groups use fieldsets and legends. Drawer has a title, focus management and Escape dismissal. Result count changes are announced politely. Active filter removal controls have names that include the filter value.

### 26. SEO and metadata requirements
Title: “Scholarships | The Scholar”. Unfiltered listing can be canonical. Search and filter combinations are noindex unless separately approved as landing pages.

### 27. Future API dependencies
API03 `/api/v1/catalog/scholarships`. Server Components call the query service directly.

### 28. Future CMS dependencies
Scholarships, countries, organizations, subjects and advertisements.

### 29. Acceptance criteria
- All ten scholarship filters work with mock data.
- Combined filters, query, sorting and pagination remain represented in the URL.
- Back and forward navigation restore filter state.
- Empty, invalid and error states are available.
- Mock results are identified as synthetic.
- The mock behavior is not recorded as verification of BR-41.

---

## 4. Scholarship details — `/scholarships/[slug]`

### 1. Page purpose
Present one scholarship’s information and direct applicants to the official application destination.

### 2. Target audience
Prospective applicants evaluating a scholarship.

### 3. Route
`/scholarships/[slug]`

### 4. Related functional requirements
FR-05, FR-07, FR-10, FR-28, FR-34. BR-07, BR-08, BR-09.

### 5. Complete section hierarchy
1. Breadcrumb: Home / Scholarships / Scholarship title
2. Title and summary
3. Cover image when available
4. Key facts: organization, country, academic level, degree type, subjects, funding, status and deadline
5. Overview
6. Eligibility
7. Nationality requirements
8. Academic requirements
9. Language and IELTS requirements
10. Funding information, including coverage, tuition, living allowance and accommodation when known
11. Benefits when provided
12. Required documents
13. Application process
14. Opening date and application deadline
15. Official application action
16. Official source and last-verified date
17. Advertisement, if planned and active
18. Related scholarships

### 6. Required content
Fields listed in brief section 6.3, shown when known. Unknown optional information is omitted or shown as Unknown where explicit unknown status is required. Internal editorial notes are excluded.

### 7. Proposed headings and supporting copy
Section headings use the names in the hierarchy. Application button: “Apply Through Official Website”. Closed state: “Applications are closed”. Verification: “Last verified” followed by the synthetic verification date. External link indication is available to assistive technology.

### 8. Photography and media requirements
Optional cover image, 16:9 or 3:2. Missing cover is omitted on the detail page or uses the image-unavailable treatment without using the logo.

### 9. Reusable components
Breadcrumb, detail layout, key facts list, status indicator, external link label, button, related content list, advertisement slot.

### 10. Page-specific components
Scholarship facts summary and application panel.

### 11. Cards and metadata
Related scholarships use scholarship cards or compact related links.

### 12. Search behavior
No page search. Header search remains available.

### 13. Filter behavior
None.

### 14. Sorting behavior
None.

### 15. Pagination behavior
None.

### 16. Navigation and CTA destinations
Official application URL is external. Official source URL is separate. During the mock phase, these actions state that the destination is a demonstration and do not imply a real application. Related items link to their detail pages.

### 17. Advertisement placements
Optional placement after the main information and before related content, or in a desktop side area that does not displace the application action. Never adjacent in a way that makes an advertisement appear to be the official application.

### 18. Desktop layout
Main content column with a side panel for key facts and the official application action. Reading width remains comfortable.

### 19. Tablet layout
Key facts appear below the title. Application action follows the summary and remains available near the application information.

### 20. Mobile layout
Single column. Key facts stack in a definition list. Application action is full width. Long text wraps.

### 21. Loading states
Detail skeleton for title, facts and body.

### 22. Empty states
Optional sections without content are omitted.

### 23. Error states
Unknown, unpublished, withdrawn, archived or deleted slug returns the not-found page with HTTP 404. Loading failure uses the error state.

### 24. Success states
None.

### 25. Accessibility requirements
Definition lists for facts. External links identify that they leave the site if they open a new tab. Headings follow content order.

### 26. SEO and metadata requirements
Title from scholarship SEO title or scholarship title. Description from SEO description or summary. Canonical detail URL. Breadcrumb structured data where valid.

### 27. Future API dependencies
Scholarship public query service. No public detail REST endpoint is required because Server Components call services directly.

### 28. Future CMS dependencies
Scholarship management, organizations, countries, subjects, media and verification workflow.

### 29. Acceptance criteria
- Required scholarship information is represented when present.
- Missing values are handled without invented facts.
- Official application action is distinct from advertisements.
- Closed scholarships show closed status and do not present an active application action.
- Unknown slug returns 404.

---

## 5. Opportunity listing — `/opportunities`

### 1. Page purpose
Help visitors discover non-scholarship opportunities across ten opportunity categories.

### 2. Target audience
Students, graduates, researchers and young professionals seeking internships, fellowships, exchange programs, research and other opportunities.

### 3. Route
`/opportunities`

### 4. Related functional requirements
FR-08, FR-09, FR-10, FR-26, FR-32.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading and description
3. Category navigation
4. Search
5. Filters and active filters
6. Result count and sorting
7. Results
8. Advertisements
9. Pagination

### 6. Required content
Published opportunities and the ten opportunity categories.

### 7. Proposed headings and supporting copy
- Heading: “Opportunities”
- Description: “Explore internships, fellowships, exchange programs, research opportunities and more.”
- Category navigation label: “Opportunity categories”
- Empty title: “No opportunities match your search”

When a category filter is active, the heading can include the category name, for example “Exchange Programs”.

### 8. Photography and media requirements
Optional opportunity thumbnails.

### 9. Reusable components
Same listing components as scholarships, with opportunity cards and category navigation.

### 10. Page-specific components
Opportunity category navigation and opportunity filter configuration.

### 11. Cards and metadata
Title, category, organization, country, academic level, funding, deadline, status and detail link.

### 12. Search behavior
`q` of 2–100 characters searches opportunity text, organization, country and category.

### 13. Filter behavior
Category, country, organization, academic level, subject, deadline, funding and status. Document 06 lists category, level, country, organization, subject, funding, status and deadline for opportunities. Organization and subject are included from that contract. Desktop sidebar and mobile drawer, active indicators, clear action and URL synchronization match the scholarship listing.

### 14. Sorting behavior
Relevance with a query; otherwise newest or deadline.

### 15. Pagination behavior
Cursor pagination, default 12, maximum 24.

### 16. Navigation and CTA destinations
Category navigation updates `/opportunities?category=...`. Cards link to `/opportunities/[slug]`.

### 17. Advertisement placements
Desktop right rail and mobile inline placement.

### 18. Desktop layout
Category navigation above the listing. Filters left, results center, optional rail right.

### 19. Tablet layout
Category navigation can scroll horizontally within its own region without causing page overflow. Filters use the drawer.

### 20. Mobile layout
Category links wrap or scroll within a labelled navigation region. Filters open in a drawer. Results stack.

### 21. Loading states
Result skeletons.

### 22. Empty states
No matches for selected category or filters, with Clear filters.

### 23. Error states
Listing failure, unavailable search and invalid filter guidance.

### 24. Success states
None.

### 25. Accessibility requirements
Category navigation identifies the current category with `aria-current`. Filter accessibility matches scholarship listing.

### 26. SEO and metadata requirements
Title: “Opportunities | The Scholar”. Filtered combinations are noindex unless approved as landing pages.

### 27. Future API dependencies
API03 `/api/v1/catalog/opportunities`.

### 28. Future CMS dependencies
Opportunities, categories, countries, organizations, subjects and advertisements.

### 29. Acceptance criteria
- All ten opportunity categories can be filtered.
- Category links from the homepage apply the corresponding filter.
- Opportunity categories remain distinct from scholarships.
- URL state, pagination and interface states work with mock data.

---

## 6. Opportunity details — `/opportunities/[slug]`

### 1. Page purpose
Present one opportunity and its official application destination.

### 2. Target audience
Visitors evaluating an internship, fellowship, exchange program, research opportunity, competition, conference or other opportunity.

### 3. Route
`/opportunities/[slug]`

### 4. Related functional requirements
FR-08, FR-09, FR-34.

### 5. Complete section hierarchy
1. Breadcrumb
2. Category, title and summary
3. Cover image when available
4. Key facts: organization, country, location, academic level, subject, funding, status and deadline
5. Overview
6. Eligibility
7. Benefits
8. Funding details
9. Required documents
10. Application process
11. Opening date and deadline
12. Official application action
13. Source and last-verified date
14. Advertisement if active
15. Related opportunities

### 6. Required content
Fields from brief section 7. Use one consistent layout across opportunity categories. Omit sections that have no content.

### 7. Proposed headings and supporting copy
Application button: “Apply Through Official Website”. Global or online opportunities show “Global” or “Online” as location instead of a forced country.

### 8. Photography and media requirements
Optional cover image.

### 9. Reusable components
Detail layout, breadcrumb, facts, status, external link, related content and advertisement slot.

### 10. Page-specific components
Opportunity facts summary.

### 11. Cards and metadata
Related opportunity cards show category.

### 12–15. Search, filters, sorting and pagination
No page-level search, filters, sorting or pagination.

### 16. Navigation and CTA destinations
Official application and source links. Breadcrumb returns to the opportunity listing, preserving category context when practical. Mock external actions are demonstrations.

### 17. Advertisement placements
After essential information or in a side area, separate from the official application action.

### 18. Desktop layout
Main content and side panel for facts and application action.

### 19. Tablet layout
Facts below the introduction; content in one column.

### 20. Mobile layout
Single column with full-width application action.

### 21. Loading states
Detail skeleton.

### 22. Empty states
Optional sections omitted when empty.

### 23. Error states
Unknown or non-public slug returns 404.

### 24. Success states
None.

### 25. Accessibility requirements
Same detail-page requirements as scholarships.

### 26. SEO and metadata requirements
Unique title, description and canonical URL. Breadcrumbs.

### 27. Future API dependencies
Opportunity public query service.

### 28. Future CMS dependencies
Opportunity management, taxonomy, media and verification.

### 29. Acceptance criteria
- Required opportunity fields appear when available.
- Layout is consistent across all ten categories.
- Official link remains distinct from advertising.
- Unknown slug returns 404.

---

## 7. Event listing — `/events`

### 1. Page purpose
Show upcoming, featured and past events.

### 2. Target audience
Students and learners interested in webinars, workshops, seminars and educational events.

### 3. Route
`/events`

### 4. Related functional requirements
FR-11, FR-12. BR-11.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading and description
3. Tabs: Upcoming, Featured, Past
4. Search and category filter
5. Results
6. Advertisement
7. Pagination

### 6. Required content
Published events, event categories and statuses.

### 7. Proposed headings and supporting copy
- Heading: “Events”
- Description: “Find webinars, workshops, seminars and other learning events.”
- Empty upcoming: “No upcoming events are scheduled.”
- Empty past: “No past events are available.”

### 8. Photography and media requirements
Event cover images, optional in list rows.

### 9. Reusable components
Page header, tabs, search, filter controls, event card, pagination, states and advertisement slot.

### 10. Page-specific components
Event date block for editorial rows.

### 11. Cards and metadata
Title, category, date, time, timezone, format, registration deadline when applicable, registration status, description and details link.

### 12. Search behavior
Search event title and related text with `q`.

### 13. Filter behavior
Tabs `upcoming`, `featured` and `past`. Category filter for eight event categories. URL stores tab, category and query.

### 14. Sorting behavior
Upcoming events ordered by upcoming start time. Past events ordered with the most recent first. Proposal for past ordering; confirm if the approved contract specifies otherwise.

### 15. Pagination behavior
Cursor pagination.

### 16. Navigation and CTA destinations
Cards link to `/events/[slug]`. Registration action appears on details, and on listing only when appropriate and clearly secondary to details.

### 17. Advertisement placements
Desktop right rail and mobile inline placement.

### 18. Desktop layout
Tabs and filters above editorial event rows. Optional right rail.

### 19. Tablet layout
Rows retain date block and information. Filters remain accessible.

### 20. Mobile layout
Date block sits above or beside the title without compressing text. Tabs remain usable by touch and keyboard.

### 21. Loading states
Event row skeletons.

### 22. Empty states
Empty state for each tab.

### 23. Error states
Listing error and invalid filter guidance.

### 24. Success states
None.

### 25. Accessibility requirements
Tabs are links with `aria-current`. Dates include machine-readable time where useful. Status is expressed in text.

### 26. SEO and metadata requirements
Title: “Events | The Scholar”.

### 27. Future API dependencies
API03 `/api/v1/catalog/events`.

### 28. Future CMS dependencies
Events, event categories and advertisements.

### 29. Acceptance criteria
- Upcoming, featured and past views work.
- Category and search filters work.
- Cancelled events display cancelled status.
- Past events do not appear in upcoming results.

---

## 8. Event details — `/events/[slug]`

### 1. Page purpose
Present event information and the external registration destination when registration is open.

### 2. Target audience
Prospective event participants.

### 3. Route
`/events/[slug]`

### 4. Related functional requirements
FR-11, FR-12. BR-11, BR-14.

### 5. Complete section hierarchy
1. Breadcrumb
2. Cover image
3. Category, title and summary
4. Status
5. Date, start time, end time and timezone
6. Format and venue or meeting platform
7. Description
8. Speakers, designation and profile images
9. Organizer
10. Registration deadline
11. Registration action
12. Participation instructions
13. Related e-book when associated
14. Cancellation information when cancelled
15. Advertisement if active
16. Related events

### 6. Required content
Fields from brief section 9.3.

### 7. Proposed headings and supporting copy
- Registration button: “Register for this event”
- Closed: “Registration is closed”
- Cancelled: “This event has been cancelled”
- Completed: “This event has ended”
- Related e-book: “Available for Webinar Participants” when the related e-book is webinar exclusive.
- Mock registration action: “Demonstration only. No registration is submitted.”

### 8. Photography and media requirements
Event cover and optional speaker images. Missing speaker image uses initials or a neutral placeholder, not the logo.

### 9. Reusable components
Detail layout, breadcrumb, status, buttons, related content, advertisement slot.

### 10. Page-specific components
Event schedule panel, speaker list and registration panel.

### 11. Cards and metadata
Related event cards and related e-book card.

### 12–15. Search, filters, sorting and pagination
None on the detail page.

### 16. Navigation and CTA destinations
External registration URL when registration is open, the link is valid and the deadline has not passed. Related e-book links to `/learning/[slug]`. Initial registration uses external links; no internal ticketing system.

### 17. Advertisement placements
After event information, separate from registration.

### 18. Desktop layout
Cover and title, followed by content and a side panel containing schedule and registration.

### 19. Tablet layout
Schedule panel follows the introduction.

### 20. Mobile layout
Single column. Registration action full width. Speaker profiles stack.

### 21. Loading states
Detail skeleton.

### 22. Empty states
Speaker section omitted when no speakers exist.

### 23. Error states
Unknown or non-public event returns 404.

### 24. Success states
No internal registration success. Mock action explains that registration is external and simulated.

### 25. Accessibility requirements
Schedule uses readable date and timezone text. Speaker images have alternative text or are decorative when the name is adjacent. Cancelled status is text.

### 26. SEO and metadata requirements
Unique title and description. Event structured data only with valid fields.

### 27. Future API dependencies
Event public query service.

### 28. Future CMS dependencies
Event management, media and learning relationship.

### 29. Acceptance criteria
- Schedule, timezone, format and status are visible.
- Registration action follows status rules.
- Cancelled event is clearly identified.
- Related e-book link works when present.

---

## 9. Free Learning — `/learning`

### 1. Page purpose
Help visitors find e-books, guides, courses, study materials, career resources and external learning platforms.

### 2. Target audience
Students and learners seeking free learning resources.

### 3. Route
`/learning`

### 4. Related functional requirements
FR-13, FR-14. BR-14.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading and introduction
3. Learning category navigation
4. Search if supported by listing query
5. Type, category and access filters
6. Results
7. Advertisement
8. Pagination

### 6. Required content
Published learning resources across six learning categories and three access types: Public, Webinar Exclusive and External Resource.

### 7. Proposed headings and supporting copy
- Heading: “Free Learning”
- Description: “Explore e-books, learning guides, online courses, study materials and career resources.”
- Exclusive label: “Available for Webinar Participants”
- External course note: “External course. Availability and pricing are determined by the provider.”

### 8. Photography and media requirements
Covers for e-books and learning resources, portrait for book covers where appropriate.

### 9. Reusable components
Listing layout, filters, learning and e-book cards, pagination, states and advertisement slot.

### 10. Page-specific components
Learning category navigation.

### 11. Cards and metadata
Title, type, author or publisher, description, access type, cover. External courses show platform and verified cost or certificate status; unverified values show Unknown.

### 12. Search behavior
Text search can be included for usability. Document 06 lists type, category and access filters for learning and does not explicitly list `q` for learning. **Proposal:** Support `q` consistently with other listings if the query service supports it; otherwise omit it. Pending P02B-15.

### 13. Filter behavior
Type, category and access. Category links from homepage Free Learning apply the corresponding filter.

### 14. Sorting behavior
Newest by publication date, unless another approved sort applies.

### 15. Pagination behavior
Cursor pagination.

### 16. Navigation and CTA destinations
Cards link to `/learning/[slug]`.

### 17. Advertisement placements
Desktop right rail and mobile inline placement.

### 18. Desktop layout
Category navigation and filter column with resource grid or rows.

### 19. Tablet layout
Two-column resource cards or rows; filters in drawer.

### 20. Mobile layout
Single-column resources. Category navigation wraps. Filters in drawer.

### 21. Loading states
Card skeletons.

### 22. Empty states
No resources match selected filters.

### 23. Error states
Listing error and invalid filter guidance.

### 24. Success states
None.

### 25. Accessibility requirements
Access type is text. External links are identified.

### 26. SEO and metadata requirements
Title: “Free Learning | The Scholar”.

### 27. Future API dependencies
API03 `/api/v1/catalog/learning`.

### 28. Future CMS dependencies
Learning resources, e-books, categories, media and advertisements.

### 29. Acceptance criteria
- All six learning categories are discoverable.
- All three access types are distinguishable.
- E-books are not presented as products for sale.
- Filters and pagination work with mock data.

---

## 10. Learning and e-book details — `/learning/[slug]`

### 1. Page purpose
Present a learning resource and the access method appropriate to its access type.

### 2. Target audience
Learners seeking guides, courses, study materials or e-books, including webinar participants with a coupon.

### 3. Route
`/learning/[slug]`

### 4. Related functional requirements
FR-13, FR-14, FR-16, FR-17. BR-14–BR-19.

### 5. Complete section hierarchy
1. Breadcrumb
2. Cover
3. Type, title, author or publisher
4. Description
5. Access information
6. Access action appropriate to the resource
7. Related event for webinar-exclusive e-books
8. External course information when applicable
9. Advertisement if active
10. Related resources

### 6. Required content
Cover, title, description, resource type, author or publisher, access type, publication date. External courses show platform, course link, cost status and certificate availability when verified.

Access behavior:

| Access type | Interface |
|---|---|
| Public | Download or view approved public content |
| External Resource | Clearly identified external link |
| Webinar Exclusive | “Available for Webinar Participants”, coupon input, unlock result and download action |

### 7. Proposed headings and supporting copy
- Coupon label: “Coupon code”
- Coupon button: “Unlock e-book”
- Demonstration success: “Demonstration only. This preview shows the unlocked interface. No coupon was redeemed and no protected file was authorized.”
- Invalid: “This coupon code could not be accepted in the demonstration.”
- Expired: “This demonstration coupon is shown as expired.”
- Download demonstration: “Demonstration only. No file download is provided in this preview.”

### 8. Photography and media requirements
E-book cover, preferably portrait. Other learning covers.

### 9. Reusable components
Detail layout, breadcrumb, form controls, status messages, buttons, related content and advertisement slot.

### 10. Page-specific components
Coupon form, access panel and simulated download state.

### 11. Cards and metadata
Related learning cards.

### 12–15. Search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Related event links to `/events/[slug]`. External resources link to external destinations, identified as external. Mock phase uses demonstration behavior.

### 17. Advertisement placements
Below access information, away from coupon input and download action.

### 18. Desktop layout
Cover beside title and access panel, with description below or alongside.

### 19. Tablet layout
Cover and details remain side by side if readable, otherwise stack.

### 20. Mobile layout
Cover above details. Coupon input and button stack and remain easy to operate.

### 21. Loading states
Access status loading indicator for the future unlock island. Mock state can demonstrate it.

### 22. Empty states
Not applicable.

### 23. Error states
Invalid, expired, inactive, exhausted and wrong-book coupon messages. Unknown slug returns 404. Download unavailable state.

### 24. Success states
Simulated unlocked state with demonstration download action. Public resource demonstration access state.

### 25. Accessibility requirements
Coupon input has a visible label. Errors and success are announced. Focus moves to the result message after submission when appropriate. Download action has a clear name.

### 26. SEO and metadata requirements
Unique title and description. Private file locations never appear in metadata.

### 27. Future API dependencies
Learning query service. Later API17 guest session, API05 redemption, API18 unlock status and API06 download.

### 28. Future CMS dependencies
Learning and e-book management, coupon campaigns, event relationship and media.

### 29. Acceptance criteria
- Each access type has the correct interface.
- Locked and unlocked demonstration states are available.
- Coupon error states are available.
- Simulated states state that they are demonstrations.
- No interface claims production authorization or provides a protected PDF.
- No payment, checkout or purchase interface appears.

---

## 11. Resources and articles — `/resources`

### 1. Page purpose
List articles, guides, announcements and educational resources.

### 2. Target audience
Students and learners reading educational guidance.

### 3. Route
`/resources`

### 4. Related functional requirements
FR-18.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading and description
3. Featured article
4. Search
5. Category and tag filters
6. Article results
7. Advertisement
8. Pagination

### 6. Required content
Published articles in categories Articles, Guides, Announcements and Educational Resources, with tags.

### 7. Proposed headings and supporting copy
- Heading: “Resources”
- Description: “Read articles, guides and educational resources.”
- Empty: “No resources match your search.”

### 8. Photography and media requirements
Featured images and thumbnails.

### 9. Reusable components
Listing layout, search, filters, article cards, pagination, states and advertisement slot.

### 10. Page-specific components
Featured article presentation.

### 11. Cards and metadata
Title, category, author, publication date, thumbnail, summary and reading link.

### 12. Search behavior
`q` searches article text.

### 13. Filter behavior
Category and tag, stored in the URL.

### 14. Sorting behavior
Newest publication first.

### 15. Pagination behavior
Cursor pagination.

### 16. Navigation and CTA destinations
Articles link to `/resources/[slug]`.

### 17. Advertisement placements
Desktop right rail and mobile inline placement.

### 18. Desktop layout
Featured article uses a wide image and text composition. Remaining articles use a varied list or grid. Optional right rail.

### 19. Tablet layout
Featured article stacks image and text if needed. Article cards use two columns.

### 20. Mobile layout
Featured article and cards stack. Filters use compact controls or drawer.

### 21. Loading states
Article skeletons.

### 22. Empty states
No matching articles.

### 23. Error states
Listing error.

### 24. Success states
None.

### 25. Accessibility requirements
Bangla article content uses `lang="bn"`. Article links have descriptive titles.

### 26. SEO and metadata requirements
Title: “Resources | The Scholar”.

### 27. Future API dependencies
API03 `/api/v1/catalog/resources`.

### 28. Future CMS dependencies
Articles, categories, tags, media and advertisements.

### 29. Acceptance criteria
- Categories, tags and search filter mock articles.
- Featured and standard articles are distinguishable.
- English and Bangla samples render correctly.
- Pagination works.

---

## 12. Article details — `/resources/[slug]`

### 1. Page purpose
Provide a readable article page.

### 2. Target audience
Readers of educational articles and guides.

### 3. Route
`/resources/[slug]`

### 4. Related functional requirements
FR-18, FR-28.

### 5. Complete section hierarchy
1. Breadcrumb
2. Category
3. Title
4. Author and publication date
5. Featured image
6. Article body
7. Sharing controls
8. Advertisement if active
9. Related resources

### 6. Required content
Title, author, publication date, featured image, article content, related resources and social sharing links.

### 7. Proposed headings and supporting copy
Sharing label: “Share this article”. Copy link action: “Copy link”. Copy confirmation: “Link copied”.

### 8. Photography and media requirements
Featured image with alternative text. Inline article images when present.

### 9. Reusable components
Reading layout, breadcrumb, share controls, related content and advertisement slot.

### 10. Page-specific components
Article body renderer for structured content and sharing controls.

### 11. Cards and metadata
Related article cards.

### 12–15. Search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Related resources link to their pages. Sharing uses the page URL. Sharing links do not require invented social accounts for The Scholar.

### 17. Advertisement placements
After the article body and before related resources. Do not insert advertisements inside paragraphs.

### 18. Desktop layout
Reading column maximum 46rem. Featured image can extend wider within the content container.

### 19. Tablet layout
Reading column with comfortable margins.

### 20. Mobile layout
Readable line length, body text at least 16px, images scale within the viewport.

### 21. Loading states
Article skeleton.

### 22. Empty states
Related resources omitted when none exist.

### 23. Error states
Unknown or non-public article returns 404. Copy-link failure shows a message and leaves the URL selectable.

### 24. Success states
“Link copied” after successful clipboard copy.

### 25. Accessibility requirements
Article uses semantic headings. Share controls are buttons or links with accessible names. Bangla content is marked with `lang="bn"`.

### 26. SEO and metadata requirements
SEO title and description, canonical URL, Open Graph image. Article structured data only where valid.

### 27. Future API dependencies
Article public query service.

### 28. Future CMS dependencies
Article management and media.

### 29. Acceptance criteria
- Reading layout is comfortable on mobile and desktop.
- Author, date, image, body and related resources appear.
- Sharing and copy-link interface works.
- Unknown slug returns 404.

---

## 13. Global search — `/search`

### 1. Page purpose
Search scholarships, opportunities, events, learning resources and articles.

### 2. Target audience
Visitors looking across content types.

### 3. Route
`/search`

### 4. Related functional requirements
FR-19. BR-41.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading
3. Search input
4. Type tabs: All, Scholarships, Opportunities, Events, Learning, Articles
5. Result summary
6. Grouped results or typed results
7. Pagination
8. Advertisement if planned

### 6. Required content
Matches by title, organization or university, country and category.

### 7. Proposed headings and supporting copy
- Heading: “Search”
- Initial prompt without query: “Search scholarships, opportunities, events, learning resources and articles.”
- Short query: “Enter at least 2 characters.”
- Long query: “Enter no more than 100 characters.”
- Empty: “No results found”
- Unavailable: “Search is temporarily unavailable. You can still browse by category.”

### 8. Photography and media requirements
Result thumbnails optional.

### 9. Reusable components
Search form, tabs, content cards, pagination and states.

### 10. Page-specific components
Grouped search results.

### 11. Cards and metadata
Each result identifies its content type and links to its detail page. Show title, summary and country when available, matching API02 result fields.

### 12. Search behavior
`q` 2–100 characters. Type filter selects one content type or all. Results update through URL navigation. Debounce of 250–400 ms applies only if client-side search requests are used; server navigation from form submission does not require it.

### 13. Filter behavior
Type tabs stored as `type`.

### 14. Sorting behavior
Relevance.

### 15. Pagination behavior
The All tab returns up to three results per content type, matching API02. Individual type tabs use cursor pagination. Future production behavior follows the amended BR-41 lookahead rule: an accepted result used only to determine `hasMore`, and omitted from the current page, is the first result of the next page. This correction was recorded with the owner approval on 22 December 2026.

### 16. Navigation and CTA destinations
Results link to detail pages. Empty state links to category listings.

### 17. Advertisement placements
Optional inline placement after a group of results, only if approved. Search is not required to carry an advertisement.

### 18. Desktop layout
Search and tabs above grouped results in a readable content column.

### 19. Tablet layout
Tabs can scroll within their region. Results remain one column.

### 20. Mobile layout
Search input and button stack if needed to keep placeholder visible. Tabs remain reachable. Results stack.

### 21. Loading states
Result skeletons.

### 22. Empty states
Initial state without query, and no-results state.

### 23. Error states
Invalid query length, invalid cursor and search unavailable.

### 24. Success states
Matching results displayed.

### 25. Accessibility requirements
Search input labelled. Result summary announced. Tabs identify current type.

### 26. SEO and metadata requirements
Search result pages use noindex.

### 27. Future API dependencies
API02 `/api/v1/search`.

### 28. Future CMS dependencies
Published content across five types and search indexing.

### 29. Acceptance criteria
- Search covers all five content types.
- Type tabs filter results.
- Query validation, empty and unavailable states appear.
- Mock search is not presented as verification of production Atlas Search.

---

## 14. About Us — `/about`

### 1. Page purpose
Explain The Scholar, its mission, vision and platform categories.

### 2. Target audience
Visitors who want to understand the platform.

### 3. Route
`/about`

### 4. Related functional requirements
FR-22. BR-30.

### 5. Complete section hierarchy
1. Breadcrumb
2. Introduction
3. Mission
4. Vision
5. What The Scholar does
6. Main platform categories
7. Team information, only if approved
8. Social links, only if approved
9. Links to explore and contact

### 6. Required content
CMS-editable About content. Team information appears only when approved.

### 7. Proposed headings and supporting copy
- Heading: “About The Scholar”
- Introduction: “The Scholar helps students discover global education, opportunities, leadership and learning resources.”
- Mission heading: “Our mission”
- Mission draft: “To help learners find reliable information about international education and opportunities.”
- Vision heading: “Our vision”
- Vision draft: “To make international learning pathways easier to discover.”
- What The Scholar does: “The Scholar brings together scholarships, opportunities, events, free learning resources and educational articles.”

Draft mission and vision require owner approval before publication.

### 8. Photography and media requirements
Optional editorial photograph of learning or academic activity.

### 9. Reusable components
Reading or content layout, breadcrumb, section heading, category links and buttons.

### 10. Page-specific components
About content sections and optional team list.

### 11. Cards and metadata
Platform category links.

### 12–15. Search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Explore Scholarships, Explore Opportunities and Contact.

### 17. Advertisement placements
None proposed. About remains focused on organization information.

### 18. Desktop layout
Editorial introduction with generous whitespace and optional image. Sections alternate alignment moderately.

### 19. Tablet layout
Text and image stack when needed.

### 20. Mobile layout
Single column.

### 21. Loading states
Content skeleton if content loads separately.

### 22. Empty states
Unapproved team and social sections are omitted.

### 23. Error states
Content failure uses error state.

### 24. Success states
None.

### 25. Accessibility requirements
Logical headings and meaningful image alternative text.

### 26. SEO and metadata requirements
Title: “About The Scholar | The Scholar”.

### 27. Future API dependencies
Page query service.

### 28. Future CMS dependencies
Pages module, key ABOUT, and settings for social links.

### 29. Acceptance criteria
- Required About topics have layout space.
- Unapproved team information, partnerships and statistics are absent.
- Content is marked as draft during development.

---

## 15. Contact Us — `/contact`

### 1. Page purpose
Provide approved contact information and a contact form.

### 2. Target audience
Visitors with questions for The Scholar.

### 3. Route
`/contact`

### 4. Related functional requirements
FR-22. BR-22.

### 5. Complete section hierarchy
1. Breadcrumb
2. Heading and introduction
3. Official contact information, when approved
4. Social links, when approved
5. Contact form
6. Form feedback

### 6. Required content
Form fields: name, email, optional subject and message, matching API13. No attachments.

### 7. Proposed headings and supporting copy
- Heading: “Contact Us”
- Introduction: “Send a message to The Scholar.”
- Missing contact information: “Official contact details will be published when they are approved.”
- Demonstration success: “Demonstration only. Your message was not sent or stored.”
- Demonstration failure: “Demonstration only. The message could not be submitted.”

### 8. Photography and media requirements
None required.

### 9. Reusable components
Form controls, field errors, buttons and status messages.

### 10. Page-specific components
Contact form.

### 11. Cards and metadata
None.

### 12–15. Search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Privacy Policy link near the form for information about submitted data, subject to approved privacy content.

### 17. Advertisement placements
None proposed.

### 18. Desktop layout
Introduction and available contact information beside or above the form. Form width limited for readability.

### 19. Tablet layout
Form remains comfortably wide.

### 20. Mobile layout
Fields and submit button full width.

### 21. Loading states
Submit button shows submitting state and prevents duplicate submission.

### 22. Empty states
Unavailable contact details use the pending message.

### 23. Error states
Required field errors, invalid email, message length error and demonstration failure.

### 24. Success states
Demonstration success.

### 25. Accessibility requirements
Visible labels, errors associated with fields, focus moved to error summary or first invalid field, status announced.

### 26. SEO and metadata requirements
Title: “Contact Us | The Scholar”.

### 27. Future API dependencies
API13 `/api/v1/contact`.

### 28. Future CMS dependencies
Pages module, key CONTACT; settings for official email and social links; admin messages.

### 29. Acceptance criteria
- Validation works.
- Demonstration success and failure are clearly identified.
- No message is sent or stored.
- No invented contact information appears.

---

## 16. Privacy Policy — `/privacy`

### 1. Page purpose
Present the approved privacy policy.

### 2. Target audience
Visitors seeking information about privacy and personal data.

### 3. Route
`/privacy`, confirmed by document 06 and the existing footer.

### 4. Related functional requirements
FR-35. BR-30. D16 pending.

### 5. Complete section hierarchy
Breadcrumb, page title, pending-content notice or approved policy content, and update date when approved.

### 6. Required content
Owner-approved privacy content. Until approved, show a pending state.

### 7. Proposed headings and supporting copy
- Heading: “Privacy Policy”
- Pending notice: “The Privacy Policy is awaiting approval and is not yet published.”

### 8. Photography and media requirements
None.

### 9. Reusable components
Reading layout and breadcrumb.

### 10. Page-specific components
Legal content renderer.

### 11–15. Cards, search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Link to Contact and Terms & Conditions.

### 17. Advertisement placements
None.

### 18–20. Desktop, tablet and mobile layouts
Reading column with clear heading hierarchy and readable line length.

### 21. Loading states
Content skeleton if needed.

### 22. Empty states
Pending-content notice.

### 23. Error states
Content failure uses error state.

### 24. Success states
None.

### 25. Accessibility requirements
Structured headings for approved policy sections.

### 26. SEO and metadata requirements
Title: “Privacy Policy | The Scholar”. Pending content remains noindex.

### 27. Future API dependencies
Page query service.

### 28. Future CMS dependencies
Pages module, key PRIVACY.

### 29. Acceptance criteria
- Route is available.
- Unapproved legal text is not presented as official policy.
- Approved content can replace the pending state through the future CMS.

---

## 17. Terms and Conditions — `/terms`

### 1. Page purpose
Present the approved terms and conditions.

### 2. Target audience
Visitors seeking terms of use.

### 3. Route
`/terms`, confirmed by document 06 and the existing footer.

### 4. Related functional requirements
FR-35. BR-30. D16 pending.

### 5. Complete section hierarchy
Breadcrumb, page title, pending-content notice or approved terms, and update date when approved.

### 6. Required content
Owner-approved terms. Until approved, show a pending state.

### 7. Proposed headings and supporting copy
- Heading: “Terms & Conditions”
- Pending notice: “The Terms & Conditions are awaiting approval and are not yet published.”

### 8. Photography and media requirements
None.

### 9. Reusable components
Reading layout and breadcrumb.

### 10. Page-specific components
Legal content renderer shared with Privacy Policy.

### 11–15. Cards, search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Links to Privacy Policy and Contact.

### 17. Advertisement placements
None.

### 18–20. Desktop, tablet and mobile layouts
Reading column.

### 21. Loading states
Content skeleton if needed.

### 22. Empty states
Pending-content notice.

### 23. Error states
Content failure uses error state.

### 24. Success states
None.

### 25. Accessibility requirements
Structured headings.

### 26. SEO and metadata requirements
Title: “Terms & Conditions | The Scholar”. Pending content remains noindex.

### 27. Future API dependencies
Page query service.

### 28. Future CMS dependencies
Pages module, key TERMS.

### 29. Acceptance criteria
- Route is available.
- Unapproved terms are not presented as official.
- Approved content can replace the pending state later.

---

## 18. Newsletter confirmation — `/newsletter/confirm`

### 1. Page purpose
Show the result of newsletter confirmation.

### 2. Target audience
Visitors who follow a newsletter confirmation link.

### 3. Route
`/newsletter/confirm`

### 4. Related functional requirements
FR-21. BR-21. API11.

### 5. Complete section hierarchy
Heading, explanation, confirmation action, result message and navigation.

### 6. Required content
States for confirmation available, confirmed, expired, invalid and already used token.

### 7. Proposed headings and supporting copy
- Heading: “Confirm your subscription”
- Action: “Confirm subscription”
- Demonstration result: “Demonstration only. No subscription was confirmed.”
- Expired: “This confirmation link has expired.”

Confirmation uses a POST action in production, as document 06 specifies. The page does not confirm merely by being opened.

### 8. Photography and media requirements
None.

### 9. Reusable components
Button, status message and content container.

### 10. Page-specific components
Newsletter token form.

### 11–15. Cards, search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Homepage.

### 17. Advertisement placements
None.

### 18–20. Responsive layouts
Centered narrow content column on all widths.

### 21. Loading states
Submitting state.

### 22. Empty states
Missing token shows invalid-link guidance.

### 23. Error states
Expired and invalid token.

### 24. Success states
Demonstration confirmation.

### 25. Accessibility requirements
Result announced. Action is a button in a form.

### 26. SEO and metadata requirements
`noindex` and `no-store`. Token is removed from the address after use in production. Token is excluded from analytics and referrer information.

### 27. Future API dependencies
API11.

### 28. Future CMS dependencies
Newsletter settings and subscriber management.

### 29. Acceptance criteria
- Confirmation and failure states are represented.
- Demonstration does not change subscription data.
- Page is noindex.

---

## 19. Newsletter unsubscribe — `/newsletter/unsubscribe`

### 1. Page purpose
Allow a subscriber to unsubscribe.

### 2. Target audience
Newsletter recipients.

### 3. Route
`/newsletter/unsubscribe`

### 4. Related functional requirements
FR-21. BR-21. API12.

### 5. Complete section hierarchy
Heading, explanation, unsubscribe action and result.

### 6. Required content
Unsubscribe action and generic result. Unsubscribe does not require login.

### 7. Proposed headings and supporting copy
- Heading: “Unsubscribe from updates”
- Action: “Unsubscribe”
- Demonstration result: “Demonstration only. No subscription was changed.”

### 8. Photography and media requirements
None.

### 9. Reusable components
Button, status message and content container.

### 10. Page-specific components
Newsletter token form.

### 11–15. Cards, search, filters, sorting and pagination
None.

### 16. Navigation and CTA destinations
Homepage.

### 17. Advertisement placements
None.

### 18–20. Responsive layouts
Centered narrow content column.

### 21. Loading states
Submitting state.

### 22. Empty states
Missing token shows guidance without revealing subscriber information.

### 23. Error states
Safe failure message. Production unsubscribe is idempotent.

### 24. Success states
Generic demonstration result.

### 25. Accessibility requirements
Result announced.

### 26. SEO and metadata requirements
`noindex` and `no-store`.

### 27. Future API dependencies
API12.

### 28. Future CMS dependencies
Newsletter subscriber management.

### 29. Acceptance criteria
- Action and result states are represented.
- Demonstration changes no subscription.
- Page is noindex.

---

## 20. Not found — framework-level 404

### 1. Page purpose
Explain that a requested page is unavailable and help the visitor continue.

### 2. Target audience
Visitors reaching unknown paths or unavailable content.

### 3. Route
Framework-level not-found response.

### 4. Related functional requirements
FR-28, FR-32. BR-27.

### 5. Complete section hierarchy
Header, “404”, heading, description, homepage link, search link and footer.

### 6. Required content
Useful message and navigation.

### 7. Proposed headings and supporting copy
Existing copy: “Page not found”; “The page you requested is unavailable or has moved.”; “Go to homepage”; “Search the site”.

### 8. Photography and media requirements
None.

### 9. Reusable components
Existing not-found page, header, footer and buttons.

### 10–15. Page-specific components, cards, search, filters, sorting and pagination
No additional components. Search link leads to `/search`.

### 16. Navigation and CTA destinations
`/` and `/search`.

### 17. Advertisement placements
None.

### 18–20. Responsive layouts
Existing layout remains readable at all required widths.

### 21–24. States
The page itself is the not-found state. Response status is HTTP 404.

### 25. Accessibility requirements
One heading and keyboard-accessible actions.

### 26. SEO and metadata requirements
Title: “Page not found | The Scholar”. Noindex.

### 27–28. Future dependencies
None beyond shared layout and settings.

### 29. Acceptance criteria
- Unknown routes and unavailable detail slugs return HTTP 404.
- Links to homepage and search work after those routes exist.
- Development preview restrictions from Phase 02A remain unchanged.

---

## 21. Error page — framework-level error boundary

### 1. Page purpose
Show a safe error message and allow retry.

### 2. Target audience
Visitors encountering an unexpected page error.

### 3. Route
Framework-level error boundary.

### 4. Related functional requirements
FR-32.

### 5. Complete section hierarchy
Public header, error message, retry action, homepage link and footer. **Proposal:** Add the public header and footer, which the current error page omits.

### 6. Required content
Safe message without internal error details.

### 7. Proposed headings and supporting copy
“Something went wrong”; “This content could not be loaded. Please try again.”; “Try again”.

### 8–15. Media, components, search, filters, sorting and pagination
Existing error state and button. No listing controls.

### 16. Navigation and CTA destinations
Retry and homepage.

### 17. Advertisement placements
None.

### 18–20. Responsive layouts
Centered message within the content container.

### 21–24. States
Error state with retry.

### 25. Accessibility requirements
Error uses `role="alert"`.

### 26. SEO and metadata requirements
Noindex. No stack information.

### 27–28. Future dependencies
Shared layout.

### 29. Acceptance criteria
- Message is safe.
- Retry is available.
- Public navigation remains available.

---

## 22. Sitemap, robots and old-slug redirects

### `/sitemap.xml`

- Purpose: list public indexable canonical URLs.
- Requirements: FR-28.
- Include live public pages and published detail pages.
- Exclude unpublished content, admin routes, token routes, API routes, search result combinations and development preview.
- During development, current site metadata is noindex. Sitemap generation can be prepared without enabling production indexing.
- Future dependency: published records and sitemap cache tag.

### `/robots.txt`

- Purpose: provide crawling rules.
- Requirements: FR-28.
- Exclude admin, token and API routes.
- Development and preview environments should prevent indexing.
- Production rules depend on launch approval.

### Old-slug redirect

- Explicit alias redirects permanently to the current live item in the same route family.
- Unknown aliases and unavailable targets return 404.
- No redirect chains or cycles.
- Mock data includes one alias per relevant route family to demonstrate the behavior.
- Future dependency: `slugRedirects`.

## 23. Responsive behavior summary

| Width | Expected behavior |
|---|---|
| 320px | Minimum-width layout; no overflow; controls stack; text wraps |
| 375px | Mobile layout with readable controls |
| 390px | Mobile layout and drawers |
| 768px | Tablet layout; mobile navigation; filter drawers; two-column cards where suitable |
| 1024px | Desktop navigation; listing filters beside results |
| 1440px | Full desktop composition; advertisement rail where active and planned |
| Larger than 1440px | Centered content container with stable maximum width |

Mobile layouts are designed for touch use. Images use defined crops. Advertisements remain within the viewport. Sections avoid unnecessary length through concise content and appropriate grouping.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.