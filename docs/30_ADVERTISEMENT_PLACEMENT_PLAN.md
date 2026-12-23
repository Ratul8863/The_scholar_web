# 30 — Advertisement placement plan

22 December 2026. Phase 02B planning — approved on 22 December 2026, subject to the owner decisions and corrections in document 26, section 25.

Advertisement placements in this document are proposals for frontend design. D09 remains pending. Document 00 records D09 as: “Approved right rail and inline mobile placements, no intrusive overlay; no raw scripts”, deferred to Phase 09.

Production campaign management, scheduling, rotation, impression tracking, click tracking and third-party advertising scripts are outside Phase 02C. They remain part of later-phase implementation.

FR-26, BR-23 and brief section 16 govern advertisement behavior. T21 remains NOT_RUN.

## 1. Requirements

Approved requirements:

- Desktop layouts can reserve a vertical advertisement rail on the right side.
- The rail remains separate from main content, does not overlap content, navigation or important buttons, and has a defined maximum width.
- The rail may be sticky while scrolling.
- Mobile does not show a fixed right-side rail.
- Mobile advertisements use designated in-content or bottom-of-section placements that do not interrupt important actions.
- Advertisements have a clear label.
- Sponsored content is clearly identified.
- Advertisements are not disguised as scholarships or official opportunities.
- The placement disappears when no active advertisement is available.
- No third-party script injection.

Phase 02B request requirements:

- Evaluate horizontal banner, desktop sidebar banner, mobile inline banner and clearly labelled sponsored content, subject to scope approval.
- Homepage has at most two advertisement placements, subject to D09 approval.
- Prioritize one horizontal banner similar to the mockup.
- A second homepage placement is optional and must not create clutter.
- Listing results must not be compressed excessively.
- Detail-page advertisements must not interrupt essential information or obscure official application links.
- Prevent horizontal overflow and unexpected layout shifts.
- Do not introduce intrusive pop-ups or block page rendering.
- Do not present advertisers as official partners without approval.
- Do not display empty advertisement placeholders in normal inactive layouts.
- Use clearly identified synthetic brand creatives for development previews.

## 2. Formats evaluated

| Format | Proposed use | Dimensions for layout reservation | Status |
|---|---|---|---|
| Horizontal banner | Homepage, between content sections | Desktop creative area up to 1200×160px within the content container; tablet up to 728×120px; mobile up to full content width × 100–160px | Proposal, subject to D09 |
| Desktop sidebar banner | Right rail on listing pages from 1280px | Width up to 240px; creative proportions such as 300×250 or 300×600 scaled to the rail | Named by D09; D09 pending |
| Mobile inline banner | Listing pages below 1280px, between result groups | Full content width; height approximately 100–250px depending on creative | Named by D09; D09 pending |
| Detail-page banner | After essential detail content | Content-width horizontal banner, or side placement that does not compete with official actions | Proposal |
| Sponsored content among results | Not proposed for Phase 02C | — | Excluded unless separately approved, P02B-09 |

Dimensions are layout proposals. Final creative dimensions depend on approved advertisement specifications.

## 3. Labels

- Visible label: “Advertisement”.
- The mockup uses “ADVERTISEMENT”.
- Existing component displays “Sponsored”.
- **Proposal:** Use “Advertisement” as the visible label for advertisement placements, matching the request and mockup. Reserve “Sponsored” for sponsored content if that format is later approved.
- Landmark accessible name identifies the placement, for example “Advertisement, homepage banner”.
- Multiple placements on one page have distinct accessible names.

The label uses text with sufficient contrast. It is placed above the creative and remains visible.

## 4. Page-specific placements

### Homepage

| Placement | Location | Priority | Behavior |
|---|---|---|---|
| H-AD-1 | Horizontal banner between scholarship highlights and Free Learning, following the recommended homepage order | Primary | Full content width, labelled, flat surface |
| H-AD-2 | Optional placement near the lower homepage, after latest resources or before the footer | Optional | Omitted unless approved and unless it avoids clutter |

Maximum homepage placements: two.

If the owner approves the mockup homepage order, H-AD-1 can remain after the scholarship section as shown in the mockup.

The mockup advertisement reads “Prepare for IELTS with Expert Guidance”. Development previews use a fictional advertiser and state that the creative is synthetic. They do not imply a partnership.

### Listing pages

Applies to `/scholarships`, `/opportunities`, `/events`, `/learning` and `/resources`.

| Placement | Viewport | Location |
|---|---|---|
| Desktop rail | 1280px and wider | Right side, beside results, maximum width about 240px |
| Inline banner | Below 1280px | Between result groups, proposed after the sixth result when the page contains more than six results; otherwise after the results and before pagination |

Rules:

- Filters remain on the left on desktop.
- Results retain readable width.
- At 1024–1279px, use the inline placement instead of a rail so filters and results keep sufficient width. Existing component hides the rail below 1280px and shows inline content below 1280px.
- Inline advertisement does not appear between a result’s title and its metadata.
- Sticky rail is optional. If used, it stays below the header and stops before the footer. It does not cover content.

### Global search

Optional inline advertisement after a group of results. **Proposal:** Omit advertisements from search initially to keep results clear. Include only if approved.

### Detail pages

Applies to scholarship, opportunity, event, learning and article details.

| Placement | Location |
|---|---|
| Detail banner | After the main information and before related content |

Rules:

- Do not place advertisements beside or inside the official application action, registration action, coupon input or download action.
- Do not interrupt article paragraphs.
- Do not place advertisements between eligibility, funding or application instructions.
- Side placement is acceptable only when separated visually from official actions and when content width remains readable.

### Pages without advertisements

- About
- Contact
- Privacy Policy
- Terms & Conditions
- Newsletter confirmation
- Newsletter unsubscribe
- Not found
- Error

## 5. Active and inactive states

### Active

- Render the labelled placement with the synthetic creative.
- Reserve the creative dimensions before the image loads.
- Creative links are identified as advertisements.
- During the mock phase, advertisement destinations use demonstration behavior and do not imply real campaigns.
- Creative image has alternative text describing the advertisement.

### Inactive

- Render no placement element.
- Render no empty box, border or label.
- Layout uses the space for content:
  - Listing without a rail expands the results column.
  - Homepage and detail pages close the gap between surrounding sections.
  - Mobile inline placement leaves no blank space.

### Partially active

If one placement is active and another is inactive, only the active placement appears.

### Development preview controls

**Proposal:** Development scenarios can switch advertisement-active and advertisement-inactive states for verification. These controls are not part of the public interface.

## 6. Responsive behavior

| Width | Behavior |
|---|---|
| 320–767px | Inline banners fit content width. Text inside creative remains legible or creative uses a mobile asset. No fixed rail |
| 768–1279px | Inline banners within content. Listing rail hidden |
| 1280px and wider | Listing rail visible when active. Homepage horizontal banner spans content width |
| Larger displays | Advertisement remains within content container |

Creative images use responsive sources and explicit width and height. Content does not overflow horizontally.

## 7. Visual treatment

- Flat navy, white or off-white surfaces.
- Avoid gradients, matching the preference against excessive gradients. The mockup advertisement gradient is not copied.
- Restrained border and radius consistent with the design system.
- Advertisement styling differs from content cards so advertisements are not mistaken for opportunities.
- Advertiser is not described as an official partner.

## 8. Accessibility

- Placement is an `aside` landmark with a distinct accessible name.
- Visible “Advertisement” label.
- Linked creative has an accessible name that identifies it as an advertisement and describes its destination.
- Keyboard focus is visible.
- Creative text meets contrast requirements.
- Advertisement does not receive focus before primary content unexpectedly.
- No autoplay media, flashing content or pop-up.

## 9. Performance

- Reserve dimensions to keep CLS within 0.10.
- Lazy-load advertisement images below the initial viewport.
- Do not block page rendering.
- No third-party scripts.
- No tracking requests.
- Use optimized image formats and responsive sizes.
- Advertisement components remain Server Components unless interaction requires otherwise.

## 10. Existing component changes proposed for Phase 02C

`src/shared/ui/advertisement-slot.tsx` currently supports `right-rail` and `inline-mobile`, returns nothing without content, and displays “Sponsored”.

Proposed changes:

- Add a horizontal banner placement.
- Add a detail-page placement if its behavior differs from the horizontal banner.
- Use “Advertisement” as the visible label.
- Preserve omission when content is absent.
- Preserve distinct landmark names.
- Keep listing layout behavior for rail and inline placements.

`ListingLayout` currently places the mobile advertisement before results. The proposal places inline advertisements between result groups. This requires a layout adjustment in Phase 02C.

## 11. Future dependencies

| Dependency | Future source |
|---|---|
| Campaign creative, destination, dates, priority, placement and enabled state | `ads` collection |
| Advertisement enabled setting | `siteSettings.adsEnabled` |
| Management | Admin Advertisement Management, command A17 |
| Cache | `ads:placements` |
| Production acceptance | T21 |

## 12. Acceptance criteria for frontend previews

- Every planned placement has active and inactive previews.
- Active placements display “Advertisement”.
- Inactive placements leave no empty placeholder.
- Homepage shows no more than two placements.
- Advertisements do not overlap navigation, content or official actions.
- No horizontal overflow occurs at required widths.
- Layout shift from advertisement images is avoided through reserved dimensions.
- Synthetic creatives are identified as development content.
- No campaign management or tracking is implemented.
- D09 remains pending until the owner decides it.

## Owner approval — 22 December 2026

The owner approved the Phase 02B planning baseline in documents 26–34, subject to the decisions and specification corrections recorded in [document 26, section 25](26_PHASE_02B_FRONTEND_MASTER_PLAN.md#25-owner-approval-and-decisions--22-december-2026). Where an item in this document is described as pending or proposed, the recorded owner decision takes precedence.

Approved items include the revised frontend-first sequence, the SRS homepage section order, the original logo, brand colors and typography, mock-only homepage advertisement placements, desktop right-rail and mobile inline advertisement previews, filtered discovery destinations including `/opportunities?category=conferences` and `/learning?type=course`, the centralized synthetic-content notice, exclusion of sponsored listings, pending legal content, contact information and social links, the approved newsletter and contact API contracts, and the frontend URL parameters `deadlineFrom` and `deadlineTo`. Production D09 remains pending.

Phase 02C is authorized. The current work stops after Batch 01 and Batch 02 at the visual checkpoint. T01–T52 remain NOT_RUN.