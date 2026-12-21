# THE SCHOLAR
## Complete Website Development & Implementation Brief
**Project:** The Scholar — Global Education & Opportunities Platform  
**Tagline:** Discover Your Global Future.  
**Document:** Complete A–Z Product Requirements & Development Specification  
**Version:** 2.0  
**Primary Audience:** Students in Bangladesh (with future international expansion)  
**Platform Type:** Responsive, CMS-driven education and opportunity discovery website

---

# 1. PROJECT OVERVIEW

The Scholar is a digital platform designed to help students discover global educational opportunities, scholarships, internships, fellowships, competitions, research opportunities, international events, webinars, and free learning resources.

The website should become a trusted information hub where students can explore opportunities, learn new skills, participate in events, and discover international academic pathways.

The platform should initially focus on students from Bangladesh, but its architecture and content structure must support international expansion.

### Brand Identity

- Brand Name: The Scholar
- Tagline: Discover Your Global Future.
- Brand Positioning: Global education, opportunities, leadership, and learning.
- Design Direction: Premium, minimal, modern, professional, and trustworthy.
- Primary Audience: University students, undergraduate applicants, graduates, researchers, and young professionals.
- Initial Market: Bangladesh.
- Future Market: International.

### Main Objectives

1. Make international opportunities easy to discover.
2. Provide verified scholarship and application information.
3. Promote webinars, seminars, workshops, and educational events.
4. Provide free educational resources and e-books.
5. Help students explore opportunities across different countries.
6. Build The Scholar as a recognizable education and career platform.
7. Allow the internal team to manage website content without developer involvement.

---

# 2. CORE PRODUCT PRINCIPLES

The entire website must follow these principles:

### 2.1 Content-First Platform

The website is primarily an information and educational platform, not an e-commerce website.

### 2.2 CMS-Driven

All important content must be manageable from the Admin Panel.

The team should be able to publish, edit, schedule, feature, archive, and delete content without changing code.

### 2.3 Accuracy and Trust

Scholarship and opportunity information must be carefully verified.

Never generate fake deadlines, funding amounts, eligibility requirements, application links, or scholarship details.

Every opportunity should have a source and last-verified date.

### 2.4 Premium User Experience

The website must feel like a professional international education platform rather than a basic blog or template-based website.

### 2.5 Mobile-First

The complete website and all major workflows must work smoothly on mobile devices, particularly Android smartphones.

### 2.6 Scalable Architecture

Build the platform so new categories, countries, languages, features, and content types can be introduced without rebuilding the entire system.

---

# 3. TECHNOLOGY STACK & ARCHITECTURE

Use a modern, maintainable, and production-ready technology stack.

### Recommended Stack

**Frontend**
- Next.js with App Router
- TypeScript
- Tailwind CSS
- Reusable component-based architecture
- Server Components where appropriate

**CMS / Content Management**
- Sanity CMS or an equivalent structured headless CMS
- Custom content schemas
- Role-based access
- Draft and published content states

**Backend**
- Next.js server-side API routes or server actions
- Secure server-side validation
- Database for coupon redemption, user-independent transactions, and other application records

**Database**
- PostgreSQL or an equivalent reliable relational database

**File Storage**
- Private cloud storage for e-book PDFs
- Public image storage or an image CDN for website images

**Deployment**
- Vercel or an equivalent production hosting provider
- Custom domain configuration
- HTTPS
- Production environment variables

**Analytics**
- Google Analytics 4 or an equivalent privacy-conscious analytics solution
- Search Console
- Basic internal content and coupon statistics

### Architecture Requirements

Keep the application modular.

Separate:
- Public website
- Admin dashboard
- Content management
- Opportunity filtering
- Event management
- Coupon validation
- Secure PDF delivery
- Analytics and reporting

Avoid unnecessary dependencies and overly complicated infrastructure.

Document the project structure, environment variables, deployment steps, and administrative setup.

---

# 4. WEBSITE STRUCTURE & NAVIGATION

Create the following main navigation:

1. Home
2. Scholarships
3. Opportunities
4. Events
5. Free Learning
6. Resources
7. About

Include a clear search function and a prominent CTA where appropriate.

### Header Requirements

- The Scholar logo
- Main navigation
- Search icon or search field
- Responsive mobile navigation
- Optional highlighted CTA such as "Explore Opportunities"

The header should be clean and professional.

On desktop, use a well-spaced navigation layout.

On mobile, use a compact navigation menu that is easy to operate.

### Footer Requirements

Include:

**Brand Section**
- Logo
- Short description
- Tagline

**Explore**
- Scholarships
- Opportunities
- Events
- Free Learning
- Resources

**Organization**
- About The Scholar
- Contact
- Privacy Policy
- Terms & Conditions

**Social Media**
- Facebook
- Instagram
- LinkedIn
- YouTube (if available)

**Copyright**
- Copyright notice
- Current year

All social links must be manageable from the CMS or Admin Panel.

---

# 5. HOMEPAGE — COMPLETE SECTION STRUCTURE

The homepage should guide visitors from discovering The Scholar to exploring opportunities and participating in events.

Use the following order.

## Section 1: Navigation Header

Create a premium, responsive navigation bar.

The logo should link to the homepage.

The navigation should remain easy to access while scrolling. A sticky header may be used if it improves usability.

## Section 2: Dynamic Hero Section

This is one of the most important sections.

Create a dynamic hero banner controlled entirely through the Admin Panel.

### Admin Capabilities

Admin should be able to:

- Add multiple hero slides.
- Upload desktop and mobile images.
- Set a title.
- Set a subtitle or description.
- Add a CTA button label.
- Add a CTA destination URL.
- Select a category.
- Set display priority.
- Set start and end dates.
- Activate or deactivate a slide.
- Schedule future slides.
- Reorder slides.
- Preview before publishing.

### Frontend Behaviour

- Display active slides according to their priority and schedule.
- Support multiple slides.
- Use smooth transitions.
- Ensure text remains readable over images.
- Provide appropriate mobile image cropping.
- Display a fallback hero if no active slide exists.

Do not hardcode the hero content.

## Section 3: Explore by Category

Display major opportunity categories as attractive cards.

Suggested categories:

- Scholarships
- Internships
- Fellowships
- Exchange Programs
- Research Opportunities
- Competitions
- Conferences
- Online Learning

Each card should include:
- Relevant icon or image
- Category name
- Short description
- Explore CTA

Each card should navigate to its relevant listing page with the appropriate filter applied.

Categories should be manageable through the CMS.

## Section 4: Featured Opportunities

Display selected opportunities from the CMS.

Each card should show:
- Opportunity title
- Country
- Opportunity type
- Academic level
- Funding information, if verified
- Deadline
- Featured label, if applicable
- View Details CTA

Admin must be able to feature or unfeature opportunities.

Only active and published opportunities should appear.

## Section 5: Upcoming Events

Display upcoming webinars, seminars, workshops, and other events.

Each event card should show:
- Event cover image
- Event title
- Event category
- Date
- Time and timezone
- Registration deadline, if applicable
- Short description
- Registration CTA

Past events should not appear in the upcoming events section.

Admin should be able to feature selected events.

## Section 6: Scholarships Highlight

Create a dedicated homepage section for important scholarships.

Display verified scholarship opportunities with:
- Scholarship name
- Host country
- University or organization
- Degree level
- Funding type
- Application deadline
- Details CTA

Allow Admin to select which scholarships appear.

## Section 7: Free Learning & E-books

Display selected free learning resources and available e-books.

Each card should include:
- Cover image
- Title
- Author or publisher
- Short description
- Access information

For webinar-exclusive e-books, display a clear message:

"Available for Webinar Participants"

The e-book unlocking workflow is described in Section 8.

Do not present these e-books as products for sale.

## Section 8: Latest Resources

Display recently published educational resources, guides, articles, and helpful materials.

Each item should include:
- Title
- Category
- Publication date
- Thumbnail
- Short summary
- Read More CTA

## Section 9: Interactive Global Opportunity Map

Create a visually engaging interactive globe showing the international reach of opportunities published on The Scholar.

This should be a distinctive visual feature of the homepage.

Detailed requirements are described in Section 10.

## Section 10: Newsletter / Updates

Create a simple optional newsletter subscription section.

Visitors may subscribe using their email address.

Requirements:
- Email input
- Subscribe button
- Basic validation
- Duplicate subscription handling
- Success and error messages
- Admin-accessible subscriber list or an integrated email marketing provider

Do not force visitors to subscribe before accessing public information.

## Section 11: Footer

Display the complete footer described in Section 4.

---

# 6. SCHOLARSHIP MANAGEMENT SYSTEM

Create a dedicated Scholarships section.

This section must be fully CMS-driven.

### 6.1 Scholarship Listing Page

Display published scholarships in a clean card-based layout.

Provide search and filtering.

### 6.2 Required Filters

- Country
- University
- Academic level
- Degree type
- Subject or field of study
- Funding type
- IELTS requirement
- Application deadline
- Eligibility / nationality
- Scholarship status

Suggested academic levels:
- Undergraduate
- Bachelor's
- Master's
- PhD
- Postdoctoral
- Other

Suggested funding categories:
- Fully Funded
- Partially Funded
- Tuition Waiver
- Professor Funded
- Self-Funded / Financial Aid

Do not automatically classify an opportunity as fully funded unless the source supports that description.

### 6.3 Scholarship Detail Page

Every scholarship should have its own SEO-friendly page.

Required fields:

- Scholarship title
- Short summary
- Full description
- Host country
- University / organization
- Degree level
- Eligible subjects
- Eligibility requirements
- Nationality requirements
- Academic requirements
- Language requirements
- IELTS or equivalent requirement
- Funding coverage
- Tuition information
- Living allowance information, if applicable
- Accommodation information, if applicable
- Required documents
- Application process
- Application opening date
- Application deadline
- Official application URL
- Official source URL
- Last-verified date
- Publication status
- Featured status

### 6.4 Application CTA

Display a clear button such as:

"Apply Through Official Website"

This button must open the official application destination.

Never create a fake application form or imply that The Scholar is the scholarship provider.

### 6.5 Deadline Management

Admin should be able to:
- Add and update deadlines.
- Mark an opportunity as Open.
- Mark it as Closing Soon.
- Mark it as Closed.
- Mark it as Upcoming.
- Archive old opportunities.

Where possible, calculate deadline status automatically using the saved deadline and timezone.

Admin must be able to override the status when necessary.

Do not silently change a deadline based on an assumption.

### 6.6 Verification

Each scholarship must contain:
- Source URL
- Last-verified date
- Verification status
- Internal editorial notes, if needed

Only publish opportunities after editorial review.

---

# 7. OPPORTUNITIES MANAGEMENT SYSTEM

Create a separate Opportunities section for non-scholarship opportunities.

### Opportunity Categories

- Internships
- Fellowships
- Exchange Programs
- Research Grants
- Competitions
- Conferences
- Training Programs
- Leadership Programs
- Volunteer Opportunities
- Other International Opportunities

### Listing Page

Include:
- Search
- Category filters
- Country filters
- Academic level filters
- Deadline filters
- Funding filters
- Status filters

### Opportunity Detail Page

Required fields:

- Title
- Category
- Short description
- Full description
- Host organization
- Country
- Location
- Eligibility
- Academic level
- Subject area
- Benefits
- Funding details
- Required documents
- Application process
- Opening date
- Deadline
- Official application link
- Source URL
- Last-verified date
- Status
- Featured status

Use a consistent page layout across all opportunity categories.

### Important

Scholarships and general opportunities may share reusable technical components, but their categories and information fields should remain clearly organized.

---

# 8. EXCLUSIVE E-BOOK ACCESS — WEBINAR REGISTRATION COUPON SYSTEM

Build a simple, secure and CMS-managed e-book unlocking system for The Scholar.

**Purpose:** The Scholar will upload its own PDF e-books and provide exclusive download access to students who register for selected webinars or events.

This is primarily a website promotion and audience engagement feature, not an e-commerce store.

## 8.1 Admin E-book Management

Admin must be able to:

- Upload PDF e-books.
- Upload cover images.
- Add title, author and description.
- Set publication status.
- Feature or unfeature an e-book.
- Assign an e-book to a specific webinar or event.
- Generate and manage coupon codes.
- Set coupon expiry dates.
- Set maximum coupon usage limits.
- Activate or deactivate coupons.

## 8.2 Student E-book Unlock Workflow

1. Student visits the E-book details page.
2. Student sees the e-book cover, title and description.
3. The page displays an exclusive access message, such as "Available for Webinar Participants".
4. Student enters the coupon code received after webinar registration.
5. The system validates the code securely on the server.
6. If valid, the e-book becomes unlocked.
7. Display a success message and a Download PDF button.
8. Student downloads the PDF directly from The Scholar website.

If the coupon is invalid, expired or inactive, show a clear error message.

## 8.3 Coupon Management

Admin must be able to:

- Create custom coupon codes.
- Assign codes to specific e-books.
- Assign codes to specific webinars.
- Set coupon expiry dates.
- Set total usage limits.
- Enable or disable coupon codes.
- View coupon usage statistics.

For the initial webinar campaign, one shared coupon code is sufficient. Unique codes for individual registrants can be introduced later if needed.

## 8.4 Secure File Delivery

- Store uploaded PDF files in private storage.
- Do not expose permanent public file URLs.
- Validate coupon codes through server-side APIs.
- Generate time-limited download links after successful validation.
- Track successful coupon redemptions.
- Prevent unauthorized direct file access.

## 8.5 Important Scope Restrictions

Do NOT implement:

- E-book selling.
- Payment gateways.
- Checkout.
- Paid orders.
- Shopping cart.
- Affiliate coupon redemption.
- External partner website redirects.

The only required workflow is:

**Enter Valid Coupon → Unlock E-book → Download PDF.**

Keep the experience simple, fast, mobile-friendly and visually consistent with The Scholar's premium brand.

---

# 9. EVENTS & WEBINAR MANAGEMENT SYSTEM

Create a dedicated Events section.

The Scholar team should be able to manage all event information from the Admin Panel.

### 9.1 Event Categories

- Webinars
- Seminars
- Workshops
- Career Events
- Online Sessions
- Conferences
- Training Programs
- Other Educational Events

### 9.2 Event Listing Page

Display:
- Upcoming events
- Featured events
- Past events
- Event categories

Provide search and category filtering.

### 9.3 Event Detail Page

Required fields:

- Event title
- Event cover image
- Event category
- Short description
- Full description
- Date
- Start time
- End time
- Timezone
- Event format (Online / Offline / Hybrid)
- Venue or meeting platform
- Speakers
- Speaker designation
- Speaker profile images
- Organizer
- Registration deadline
- Registration URL
- Participation instructions
- Event status
- Featured status

### 9.4 Event Status

Support:
- Draft
- Upcoming
- Registration Open
- Registration Closed
- Ongoing
- Completed
- Cancelled

The system may calculate some statuses based on event dates, but Admin must be able to manage the final published status.

### 9.5 Registration

For the initial version, external registration links are sufficient.

The registration CTA should redirect visitors to the official registration form or platform.

Do not build a complicated internal registration or ticketing system unless it is separately approved.

### 9.6 Webinar-to-E-book Connection

Admin must be able to associate an e-book and coupon campaign with a specific webinar.

This relationship should make it easy for the team to identify which e-book benefit belongs to which event.

The actual coupon redemption process must follow Section 8.

---

# 10. INTERACTIVE GLOBAL OPPORTUNITY MAP

Create a modern interactive 3D globe for the homepage.

The purpose is to visually demonstrate where international opportunities listed on The Scholar are available.

### Visual Direction

- Premium 3D globe
- Dark or neutral background depending on the overall design
- Smooth rotation
- Subtle country markers
- Animated connection arcs
- Clean tooltip interactions
- Responsive layout

A suitable implementation may use Three.js, Globe.gl, or another reliable WebGL-based solution.

### 10.1 Starting Position

The globe should initially focus on Bangladesh.

This visually connects the platform to its initial target audience.

### 10.2 Dynamic Data

The globe must use published opportunity data from the CMS/database.

For example:
- South Korea — available opportunities
- Hungary — available opportunities
- Italy — available opportunities
- Japan — available opportunities
- Germany — available opportunities

These are examples only. The actual locations must come from published content.

### 10.3 Country Markers

Display markers on countries where published opportunities are available.

When a visitor selects a country, display:
- Country name
- Number of active opportunities
- Selected opportunity categories
- Explore opportunities CTA

### 10.4 Connection Arcs

Create subtle visual arcs connecting Bangladesh to countries with relevant opportunities.

Avoid excessive animation or visual clutter.

### 10.5 Filters

Where practical, allow visitors to filter the map by:
- Scholarships
- Internships
- Fellowships
- Research
- Events
- Other opportunities

### 10.6 CMS Integration

Do not manually hardcode country counts.

The map must update based on published and active opportunity data.

### 10.7 Performance and Accessibility

- Lazy-load the 3D globe.
- Optimize rendering.
- Avoid excessive GPU usage.
- Provide a 2D map or accessible country-list fallback if WebGL is unavailable.
- Ensure the section does not block the rest of the homepage from loading.

---

# 11. FREE LEARNING & RESOURCES

Create a structured learning area.

This section can contain:
- Free e-books
- Learning guides
- Online courses
- Study materials
- Career resources
- Educational articles
- Useful external learning platforms

### Resource Categories

Admin should be able to create and manage categories.

### Resource Fields

- Title
- Cover image
- Short description
- Full description
- Resource type
- Author / Publisher
- External source URL, if applicable
- Download file, if applicable
- Access type
- Publication date
- Featured status
- Publication status

### Access Types

Examples:
- Public
- Webinar Exclusive
- External Resource

The webinar-exclusive e-book access must use the coupon system in Section 8.

Do not assume every resource requires a coupon.

### Online Course Resources

For external courses, display:
- Course title
- Platform
- Short description
- Course URL
- Free or paid status, if verified
- Certificate availability, if verified

External course links must be clearly identified.

The Scholar is not responsible for third-party course availability or pricing.

---

# 12. GENERAL RESOURCE / ARTICLE MANAGEMENT

Create a CMS-driven content section for articles, guides, announcements, and educational resources.

### Required Features

- Create and edit articles
- Add featured images
- Add categories and tags
- Add author information
- Add publication date
- Add SEO title and description
- Preview before publishing
- Save as draft
- Schedule publication
- Archive old content

### Article Page

Use a clean reading experience.

Include:
- Title
- Author
- Publication date
- Featured image
- Article content
- Related resources
- Social sharing links

The layout must be optimized for readability on mobile devices.

---

# 13. SEARCH & FILTERING SYSTEM

Implement a site-wide search experience.

Visitors should be able to search:
- Scholarships
- Opportunities
- Events
- Articles
- Learning resources

### Search Requirements

- Search by title
- Search by organization or university
- Search by country
- Search by category
- Display relevant results
- Provide a clear empty state
- Support mobile search

For scholarship and opportunity listing pages, provide dedicated filters.

Filters should work together rather than resetting each other unexpectedly.

Use URL query parameters where practical so filtered results can be shared.

---

# 14. ADMIN DASHBOARD — COMPLETE CONTENT MANAGEMENT

The Admin Dashboard is a critical part of the project.

The internal team must be able to manage the platform without contacting the developer for routine updates.

### 14.1 Dashboard Overview

Display useful statistics:

- Total scholarships
- Active opportunities
- Upcoming events
- Published articles
- Total e-books
- Active coupon campaigns
- Coupon redemptions
- Newsletter subscribers

Only show statistics that are actually supported by the stored data.

### 14.2 Main Admin Modules

Create separate modules for:

1. Dashboard
2. Hero Banner Management
3. Scholarship Management
4. Opportunity Management
5. Event Management
6. E-book Management
7. Coupon Management
8. Learning Resource Management
9. Article Management
10. Country Management
11. Category Management
12. Newsletter Subscribers
13. Advertisement Management
14. User and Role Management
15. Website Settings
16. Analytics / Reports

### 14.3 Content Statuses

Support:
- Draft
- Published
- Scheduled
- Archived

Do not display draft or archived content publicly.

### 14.4 Admin Actions

For each content module, provide appropriate actions:

- Create
- View
- Edit
- Preview
- Publish
- Unpublish
- Schedule
- Archive
- Delete

Use confirmation dialogs for destructive actions.

Where practical, provide soft deletion or recovery for important content.

### 14.5 Content Verification

Scholarship and opportunity records should include:
- Source URL
- Last-verified date
- Verification status
- Internal notes

Make verification information visible to the editorial team.

---

# 15. ADMIN USER ROLES & PERMISSIONS

Implement role-based access control.

Suggested roles:

### Administrator

Full access to:
- All content
- Website settings
- User management
- Roles and permissions
- Analytics
- Advertisement settings
- Coupon management

### Editor

Can:
- Create and edit content
- Manage events
- Manage articles
- Manage resources
- Submit content for publication

Publishing permissions should be configurable.

### Researcher

Can:
- Create scholarship records
- Create opportunity records
- Update source information
- Update verification dates
- Submit records for editorial review

### Advertisement Manager

Can:
- Manage advertisement campaigns
- Upload advertisement creatives
- Configure approved ad placements
- View relevant advertisement performance

Cannot access unrelated administrative settings.

### Security Requirements

- Secure authentication
- Role-based authorization on the server
- Protected Admin routes
- Secure password handling
- Session management
- Logout functionality
- Protection against unauthorized API access

Do not rely only on hiding buttons in the frontend for permissions.

---

# 16. ADVERTISEMENT MANAGEMENT SYSTEM

The website may generate revenue through advertisements in the future.

Create a simple advertisement management module.

### 16.1 Desktop Layout

Reserve a dedicated vertical advertisement rail on the right side of the desktop layout.

Requirements:
- The rail should remain visually separate from the main content.
- It may be sticky while scrolling.
- It must not overlap content.
- It must not cover navigation or important buttons.
- It must not interrupt opportunity cards or article content.
- It should have a clear advertisement label.
- It should have a defined maximum width.

### 16.2 Mobile Layout

Do not show a fixed right-side advertisement rail on mobile.

If advertisements are needed on mobile, use designated in-content or bottom-of-section placements that do not interrupt important actions.

### 16.3 Admin Advertisement Controls

Admin should be able to:
- Upload ad creatives
- Set destination URLs
- Set start and end dates
- Activate or deactivate campaigns
- Choose approved placements
- Add advertiser labels
- Set campaign priority

### 16.4 Advertisement Safety

- Clearly identify sponsored content.
- Do not disguise advertisements as scholarships or official opportunities.
- Validate external destination URLs.
- Do not allow advertisements to obscure the main website experience.

The ad rail must gracefully disappear when no active advertisement is available.

---

# 17. WEBSITE SETTINGS & BRAND MANAGEMENT

Create a central settings module.

Admin should be able to update:

- Website logo
- Favicon
- Website name
- Tagline
- Contact email
- Social media links
- Footer description
- Default SEO metadata
- Default sharing image
- Advertisement settings
- Newsletter settings
- Homepage section visibility

Avoid hardcoding editable brand information.

---

# 18. DESIGN SYSTEM & USER EXPERIENCE

The website must look professional and internationally competitive.

### Design Direction

- Premium minimalism
- Clean typography
- Balanced whitespace
- Modern cards
- Subtle animations
- Clear information hierarchy
- Consistent spacing
- Strong visual consistency

Avoid:
- Excessive gradients
- Too many colors
- Unnecessary glassmorphism
- Overloaded dashboards
- Excessive animation
- Generic AI-generated-looking layouts
- Unnecessary decorative elements

### Typography

Use a professional, readable font system.

Typography must have clear hierarchy for:
- Main headings
- Section headings
- Card titles
- Body text
- Metadata
- Buttons

### Color System

Establish a consistent brand color palette.

Use colors consistently across:
- Buttons
- Links
- Cards
- Status labels
- Navigation
- Admin dashboard

The final palette can be selected by the designer, provided the result remains premium, readable, and consistent.

### Animation

Use subtle and purposeful animations.

Examples:
- Smooth hover states
- Light page transitions
- Small card interactions
- Controlled globe animation

Respect reduced-motion preferences.

---

# 19. RESPONSIVE DESIGN REQUIREMENTS

Test the entire platform on:

- Android smartphones
- iPhones
- Tablets
- Laptops
- Desktop screens

### Mobile Requirements

- No horizontal overflow
- Readable typography
- Touch-friendly buttons
- Easy navigation
- Proper card stacking
- Responsive filters
- Fast loading
- Correct image cropping
- Mobile-friendly coupon input and download flow
- Responsive Admin Dashboard

The desktop design must not simply be scaled down. It should adapt to smaller screens intelligently.

---

# 20. SEO & SOCIAL SHARING

Implement technical SEO from the beginning.

### Requirements

- SEO-friendly URLs
- Unique page titles
- Meta descriptions
- Canonical URLs
- Open Graph metadata
- Social sharing previews
- XML sitemap
- Robots.txt
- Structured data where appropriate
- Proper heading hierarchy
- Image alt text
- Breadcrumbs on relevant pages

### Suggested URL Structure

- `/`
- `/scholarships`
- `/scholarships/[slug]`
- `/opportunities`
- `/opportunities/[slug]`
- `/events`
- `/events/[slug]`
- `/learning`
- `/learning/[slug]`
- `/resources`
- `/resources/[slug]`
- `/about`
- `/contact`

Use clean and permanent slugs.

Avoid changing published URLs without appropriate redirects.

---

# 21. SECURITY, PRIVACY & DATA PROTECTION

Security must be considered from the beginning.

### General Security

- Validate user input on the server.
- Protect Admin routes and APIs.
- Apply appropriate rate limiting.
- Protect against common web vulnerabilities.
- Use secure authentication.
- Keep secrets in environment variables.
- Never expose private API keys in frontend code.
- Sanitize user-generated content.
- Use secure file upload validation.

### Coupon Security

For the webinar-exclusive e-book system:

- Validate coupons on the server.
- Normalize coupon input consistently.
- Check coupon status, expiry, usage limit, and assigned e-book.
- Prevent redemption beyond the maximum usage limit.
- Prevent race conditions during simultaneous redemptions.
- Track successful redemptions.
- Do not expose private PDF storage URLs.
- Use short-lived signed download links or an equivalent secure delivery mechanism.
- Avoid revealing sensitive internal coupon information through API responses.

### Privacy

Collect only the information needed for the platform's features.

Publish a Privacy Policy and Terms & Conditions.

Protect newsletter subscriber information and other personal data.

Do not make newsletter subscription mandatory for browsing public opportunities.

---

# 22. PERFORMANCE & RELIABILITY

The website should load quickly, including on average mobile internet connections.

### Requirements

- Optimize images.
- Use modern image formats where appropriate.
- Lazy-load non-critical images.
- Optimize fonts.
- Minimize unnecessary JavaScript.
- Avoid loading the 3D globe before it is needed.
- Use caching for public content.
- Use server-side rendering or static generation where appropriate.
- Revalidate CMS-driven pages after content updates.
- Avoid unnecessary database queries.

### CMS Update Behaviour

When Admin publishes or updates content, the public website should reflect the change without requiring a full application redeployment.

Use CMS webhooks, on-demand revalidation, or an equivalent mechanism.

### Reliability

- Handle API errors gracefully.
- Show meaningful loading states.
- Show clear empty states.
- Prevent broken image layouts.
- Provide appropriate fallback content.
- Log important backend errors.

---

# 23. ANALYTICS & REPORTING

Integrate website analytics.

Track useful events such as:

- Page views
- Scholarship detail views
- Official application link clicks
- Opportunity detail views
- Event registration clicks
- E-book page views
- Successful coupon redemptions
- E-book download requests
- Newsletter subscriptions
- Search activity

### Admin Reporting

Where practical, show:
- Most viewed scholarships
- Most viewed opportunities
- Popular event pages
- Most accessed resources
- Coupon usage
- E-book download activity
- Newsletter growth

Do not count a failed coupon attempt as a successful redemption.

Respect privacy and applicable consent requirements for analytics.

---

# 24. CONTACT & ABOUT PAGES

### About Page

Include:
- The Scholar introduction
- Mission
- Vision
- What The Scholar does
- Main platform categories
- Team information, if approved
- Social media links

All relevant text and images should be CMS-editable.

### Contact Page

Include:
- Official email
- Social media links
- Contact information
- Optional contact form

If a contact form is implemented:
- Validate inputs
- Apply spam protection
- Show success and error messages
- Send submissions to the configured official email or store them securely for Admin review

Do not publish private team contact information without authorization.

---

# 25. DEVELOPMENT PHASES — REQUIRED IMPLEMENTATION ORDER

Do not attempt to build every feature simultaneously.

Follow a structured development process.

## Phase 1: Planning & Foundation

Tasks:
1. Confirm the final design direction.
2. Finalize information architecture.
3. Establish the database schema.
4. Establish CMS schemas.
5. Set up the repository.
6. Configure Next.js and TypeScript.
7. Configure Tailwind CSS.
8. Configure development and production environments.
9. Establish reusable UI components.

**Deliverable:** A working project foundation and approved structure.

## Phase 2: Design System & Core Frontend

Tasks:
1. Build the navigation.
2. Build the footer.
3. Establish typography and color tokens.
4. Build responsive layout components.
5. Build reusable cards.
6. Build buttons, forms, badges, and filters.
7. Implement loading and empty states.

**Deliverable:** A consistent, responsive design system.

## Phase 3: CMS & Admin Foundation

Tasks:
1. Configure CMS.
2. Create Admin authentication.
3. Implement role-based permissions.
4. Build the Admin dashboard.
5. Create content management modules.
6. Implement draft and publish workflows.
7. Configure image and file management.

**Deliverable:** Admin can manage core website content.

## Phase 4: Scholarships & Opportunities

Tasks:
1. Build scholarship listing pages.
2. Build scholarship detail pages.
3. Implement filters and search.
4. Build opportunity listing pages.
5. Build opportunity detail pages.
6. Implement source and verification fields.
7. Implement deadline status handling.

**Deliverable:** Fully functional scholarship and opportunity discovery.

## Phase 5: Events & Webinar Management

Tasks:
1. Build event listing pages.
2. Build event detail pages.
3. Implement event categories.
4. Implement event status management.
5. Implement registration CTAs.
6. Connect events with their associated e-books.

**Deliverable:** Complete event discovery and management.

## Phase 6: E-book Coupon System

Tasks:
1. Build e-book management.
2. Implement private PDF uploads.
3. Build coupon management.
4. Implement coupon validation.
5. Implement redemption tracking.
6. Implement secure download delivery.
7. Test invalid, expired, inactive, and exhausted coupon cases.

**Deliverable:** Fully working webinar-exclusive e-book access.

## Phase 7: Learning & Resources

Tasks:
1. Build the Free Learning section.
2. Build resource categories.
3. Build article management.
4. Build resource detail pages.
5. Connect external course links.
6. Connect public and webinar-exclusive resources.

**Deliverable:** Complete learning and resource library.

## Phase 8: Interactive Globe

Tasks:
1. Implement the 3D globe.
2. Connect country data.
3. Implement country markers.
4. Implement connection arcs.
5. Implement category filters.
6. Implement country details.
7. Implement 2D fallback.

**Deliverable:** Interactive, CMS-driven global opportunity visualization.

## Phase 9: Advertisement & Analytics

Tasks:
1. Implement desktop ad rail.
2. Implement mobile ad placements.
3. Build ad management controls.
4. Configure analytics.
5. Implement key event tracking.
6. Build basic reporting.

**Deliverable:** Advertisement-ready and measurable platform.

## Phase 10: SEO, Testing & Deployment

Tasks:
1. Implement SEO metadata.
2. Generate sitemap.
3. Configure robots.txt.
4. Test responsive layouts.
5. Test Admin permissions.
6. Test all forms and workflows.
7. Test coupon security.
8. Test PDF delivery.
9. Test performance.
10. Configure production domain and HTTPS.
11. Configure backups and monitoring.
12. Prepare handover documentation.

**Deliverable:** Production-ready website.

---

# 26. QUALITY ASSURANCE & ACCEPTANCE TESTING

Before final delivery, test the following.

### Public Website

- Homepage loads correctly.
- Navigation works.
- Hero slides update from CMS.
- Scholarship listings display correctly.
- Opportunity filters work.
- Event pages display correct information.
- Registration links work.
- Learning resources open correctly.
- Search returns relevant results.
- Footer links work.
- Mobile layouts are usable.

### CMS & Admin

- Admin can create and edit content.
- Admin can publish and unpublish content.
- Scheduled content behaves correctly.
- Role permissions work.
- Images upload successfully.
- Content changes appear on the public site.
- Archived content is not publicly listed.
- Destructive actions require confirmation.

### E-book System

- Admin can upload a PDF.
- Admin can assign an e-book to an event.
- Admin can create a coupon.
- A valid coupon unlocks the correct e-book.
- An invalid coupon is rejected.
- An expired coupon is rejected.
- An inactive coupon is rejected.
- A coupon with no remaining uses is rejected.
- Usage limits cannot be bypassed by simultaneous requests.
- Unauthorized visitors cannot access the private PDF directly.
- Successful redemptions are recorded.

### Performance & Security

- HTTPS works.
- Private credentials are not exposed.
- Admin APIs reject unauthorized access.
- Inputs are validated.
- Images are optimized.
- Mobile loading is acceptable.
- No critical console or server errors remain.

---

# 27. FINAL DELIVERABLES

The developer must provide:

1. Complete source code.
2. Working production website.
3. Configured CMS.
4. Admin dashboard.
5. Database schema and migration files.
6. Environment variable documentation.
7. Deployment documentation.
8. Admin usage guide.
9. CMS content-entry guide.
10. Coupon creation and management guide.
11. Secure file-storage configuration.
12. Analytics configuration details.
13. Domain and hosting handover information.
14. Backup and recovery instructions.
15. List of third-party services and associated costs.
16. Known limitations and future recommendations.

All source code, hosting, CMS, database, and platform accounts should be created under ownership or control of The Scholar or its authorized organization representative.

The developer must not retain exclusive control over essential production accounts.

---

# 28. IMPORTANT SCOPE BOUNDARIES

The following rules must be followed throughout development.

### Must Be Included

- Dynamic homepage
- CMS-driven hero
- Scholarship management
- Opportunity management
- Event and webinar management
- Free Learning section
- Webinar-exclusive e-book coupon access
- Interactive global opportunity map
- Admin dashboard
- Role-based access
- Search and filtering
- SEO
- Advertisement management
- Analytics
- Responsive design
- Security and performance optimization

### Not Required in the Initial MVP

- Student account registration
- Student login
- Student dashboard
- Student profiles
- Paid membership
- E-book marketplace
- Online payments
- Shopping cart
- Checkout
- Paid orders
- Affiliate coupon redemption
- Complex internal event ticketing
- Full learning management system
- Online course video hosting
- Mobile application

These may be considered in future versions only after separate approval.

### Particularly Important E-book Rule

The e-book system is exclusively a webinar-participant benefit.

It is not a store, marketplace, or payment-based product.

The only required process is:

**Admin Uploads E-book → Admin Creates Coupon → Student Enters Coupon → System Validates Coupon → E-book Unlocks → Student Downloads PDF.**

Do not add payment or checkout functionality.

---

# 29. FUTURE SCALABILITY — VERSION 2 AND BEYOND

Design the architecture so the following features can be added later without major restructuring:

- International language support
- Advanced student accounts
- Personalized opportunity recommendations
- Saved scholarships
- Application deadline reminders
- Individual webinar coupon distribution
- Unique coupon codes for each registrant
- Advanced newsletter campaigns
- More advanced analytics
- Verified university and organization profiles
- Dedicated mobile application
- Additional educational services

These are future possibilities, not mandatory MVP deliverables.

---

# 30. FINAL DEVELOPMENT INSTRUCTION

Build The Scholar as a professional, trustworthy, scalable, and content-driven international education platform.

Do not treat this project as a simple landing page or a generic blog website.

The most important priorities are:

1. Excellent user experience.
2. Accurate and well-organized opportunity information.
3. Easy content management through the Admin Dashboard.
4. Secure and reliable webinar-exclusive e-book access.
5. A distinctive global opportunity discovery experience.
6. Excellent mobile responsiveness.
7. Strong SEO and performance.
8. A maintainable technical architecture.

Before starting full implementation, review this specification and provide:

- Proposed system architecture
- Database and CMS schema
- Main page structure
- Admin dashboard structure
- Development timeline
- Hosting and third-party service requirements
- Estimated recurring costs
- Any technical limitations or implementation risks

Get approval for the architecture and major design direction before proceeding with the complete build.

**The final result should be a polished, production-ready platform that The Scholar's internal team can manage independently, with minimal ongoing developer involvement.**