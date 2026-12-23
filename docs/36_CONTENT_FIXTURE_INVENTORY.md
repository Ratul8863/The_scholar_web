# 36 — Content fixture inventory

23 December 2026. Applies to the Phase 02C premium redesign.

**Every record in this document is fictional.** Organizations, people, opportunities, deadlines, events, advertisers and articles were written for private design review. None describes a real offer, partner or relationship. No record carries the verification status VERIFIED (0 found).

## 1. How fixtures are identified and restricted

- Fixtures load only when `ENVIRONMENT` is `development` or `test` and `MOCK_CONTENT_ENABLED=true`. See [35](35_PHASE_02C_IMPLEMENTATION_REPORT.md) for the exposure check.
- A fixed notice on public pages states that organizations, opportunities, events and dates are fictional examples.
- Advertisements carry the labels “Advertisement” and “Fictional advertiser”.
- Application, registration, course and advertisement links open the reserved domain `example.com`.
- Slugs beginning `sample-` are kept for the earliest fixtures so that existing links, redirects and tests continue to work.

## 2. Totals and sources

| Content | Records | Source file |
|---|---:|---|
| Scholarships | 32 | `src/modules/scholarships/mock/scholarship-data.ts` |
| Opportunities | 31 | `src/modules/opportunities/mock/opportunity-data.ts` |
| Events | 20 | `src/modules/events/mock/event-data.ts` |
| Learning resources | 21 | `src/modules/learning/mock/learning-data.ts` |
| Articles | 17 | `src/modules/articles/mock/article-data.ts` |
| Advertisements | 5 | `src/modules/ads/mock/advertisement-data.ts` |
| Hero slides | 2 | `src/modules/hero/mock/hero-data.ts` |
| Countries, organizations, subjects | 14, 8, 8 | `src/modules/taxonomy/mock/taxonomy-data.ts` |
| Shared detail text (overview, eligibility, documents, process, agenda, contents) | generated per record | `src/modules/catalog/mock/detail-content.ts` |

Totals include draft, archived and withdrawn records that exist to prove they stay hidden. Photographs and their licence and approval status are recorded in `docs/evidence/phase-02c/assets/image-sources.md`.

## 3. Organizations

- Ashcombe University (`sample-university`)
- Northbridge Institute (`northbridge-institute`)
- Meridian College (`meridian-college`)
- Lakeside University (`lakeside-university`)
- Harbour Institute of Learning (`harbour-institute`)
- Shapla Bridge Foundation (`example-foundation`)
- Norrholm Research Council (`sample-research-council`)
- Kitahama Exchange Network (`fictional-exchange-network`)

## 4. Advertisements

| Advertiser | Placement | Fixture name |
|---|---|---|
| Tandem & Tide Languages | homepage-banner | Homepage banner preview |
| Wayfare Luggage | homepage-secondary | Homepage secondary preview |
| Foxglove Paper | right-rail | Listing right rail and detail sidebar preview |
| Pencil & Proof | inline-mobile | Listing inline preview |
| Weekday Planner | detail-banner | Detail page preview |

## 5. Scholarships

| Title | Slug | Organization, country, funding | Publication |
|---|---|---|---|
| Ashcombe International Scholarship | `sample-international-scholarship` | Ashcombe University, United Kingdom, Fully Funded | PUBLISHED |
| Northbridge Graduate Award | `northbridge-graduate-award` | Northbridge Institute, Canada, Partially Funded | PUBLISHED |
| Lakeside Doctoral Scholarship in Freshwater Ecology | `lakeside-doctoral-fellowship-scholarship` | Lakeside University, Germany, Professor Funded | PUBLISHED |
| Meridian Tuition Support Scholarship | `meridian-tuition-support-scholarship` | Meridian College, Australia, Tuition Waiver | PUBLISHED |
| Harbour Master's Scholarship in Computing | `harbour-masters-scholarship` | Harbour Institute of Learning, Netherlands, Self-Funded / Financial Aid | PUBLISHED |
| Shapla Bridge Public Health Study Grant | `example-foundation-study-grant` | Shapla Bridge Foundation, Bangladesh, Unknown | PUBLISHED |
| Norrholm Postdoctoral Scholarship | `sample-postdoctoral-scholarship` | Norrholm Research Council, Sweden, Fully Funded | PUBLISHED |
| Kitahama Scholarship for International Students of Literature, Translation and Cultural Heritage | `sample-scholarship-with-a-deliberately-long-title-for-checking-how-cards-wrap-on-narrow-screens` | Kitahama Exchange Network, Japan, Partially Funded | PUBLISHED |
| Ashcombe Scholarship for Robotics Engineers | `sample-upcoming-scholarship` | Ashcombe University, South Korea, Fully Funded | PUBLISHED |
| Northbridge Scholarship in Social Policy | `sample-closed-scholarship` | Northbridge Institute, France, Tuition Waiver | PUBLISHED |
| Meridian Business Foundation Scholarship | `sample-closing-soon-scholarship` | Meridian College, Malaysia, Partially Funded | PUBLISHED |
| Draft Scholarship Record | `sample-draft-scholarship` | Ashcombe University, United States, Fully Funded | DRAFT_ONLY |
| Archived Scholarship Record | `sample-archived-scholarship` | Lakeside University, New Zealand, Fully Funded | ARCHIVED |
| Global Studies Scholarship | `global-studies-scholarship` | Ashcombe University, United Kingdom, Fully Funded | PUBLISHED |
| Engineering Excellence Scholarship | `engineering-excellence-scholarship` | Northbridge Institute, Canada, Partially Funded | PUBLISHED |
| Northbridge Access Scholarship | `northbridge-access-scholarship` | Northbridge Institute, Australia, Tuition Waiver | PUBLISHED |
| Meridian Research Preparation Scholarship | `meridian-research-preparation-scholarship` | Meridian College, Germany, Professor Funded | PUBLISHED |
| Lakeside Language Scholarship | `lakeside-language-scholarship` | Lakeside University, Netherlands, Self-Funded / Financial Aid | PUBLISHED |
| Harbour Public Health Scholarship | `harbour-public-health-scholarship` | Harbour Institute of Learning, Sweden, Unknown | PUBLISHED |
| Community Leadership Scholarship | `community-leadership-scholarship` | Norrholm Research Council, Japan, Fully Funded | PUBLISHED |
| Science Discovery Scholarship | `science-discovery-scholarship` | Kitahama Exchange Network, South Korea, Partially Funded | PUBLISHED |
| Humanities Research Scholarship | `humanities-research-scholarship` | Ashcombe University, Malaysia, Tuition Waiver | PUBLISHED |
| Future Educators Scholarship | `future-educators-scholarship` | Northbridge Institute, France, Professor Funded | PUBLISHED |
| Northbridge Doctoral Support Scholarship | `northbridge-doctoral-support-scholarship` | Northbridge Institute, United States, Self-Funded / Financial Aid | PUBLISHED |
| Meridian International Student Scholarship | `meridian-international-student-scholarship` | Meridian College, New Zealand, Unknown | PUBLISHED |
| Lakeside Sustainability Scholarship | `lakeside-sustainability-scholarship` | Lakeside University, India, Fully Funded | PUBLISHED |
| Harbour Technology Scholarship | `harbour-technology-scholarship` | Harbour Institute of Learning, United Kingdom, Partially Funded | PUBLISHED |
| Women in Research Scholarship | `women-in-research-scholarship` | Norrholm Research Council, Canada, Tuition Waiver | PUBLISHED |
| Creative Arts Scholarship | `creative-arts-scholarship` | Kitahama Exchange Network, Australia, Professor Funded | PUBLISHED |
| Development Studies Scholarship | `development-studies-scholarship` | Ashcombe University, Germany, Self-Funded / Financial Aid | PUBLISHED |
| Data Science Scholarship | `data-science-scholarship` | Northbridge Institute, Netherlands, Unknown | PUBLISHED |
| Business Leadership Scholarship | `business-leadership-scholarship` | Meridian College, Sweden, Fully Funded | PUBLISHED |

## 6. Opportunities

| Title | Slug | Category, organization | Publication |
|---|---|---|---|
| Product and Operations Internship in Leipzig | `sample-international-internship` | Internships, Lakeside University | PUBLISHED |
| Norrholm Climate Research Fellowship | `sample-research-fellowship` | Fellowships, Norrholm Research Council | PUBLISHED |
| Kitahama Semester Exchange | `sample-exchange-program` | Exchange Programs, Kitahama Exchange Network | PUBLISHED |
| Northbridge Public Health Research Grant | `sample-research-grant` | Research Grants, Northbridge Institute | PUBLISHED |
| Open Classroom Innovation Challenge | `sample-innovation-competition` | Competitions, Shapla Bridge Foundation | PUBLISHED |
| Call for Speakers: Learning Across Borders | `sample-academic-conference-call` | Conferences, Harbour Institute of Learning | PUBLISHED |
| Foundations of Community Teaching | `sample-training-program` | Training Programs, Shapla Bridge Foundation | PUBLISHED |
| Ashcombe Young Leaders Program | `sample-leadership-program` | Leadership Programs, Ashcombe University | PUBLISHED |
| Community Health Volunteer in Sylhet | `sample-volunteer-opportunity` | Volunteer Opportunities, Shapla Bridge Foundation | PUBLISHED |
| Visiting Engineering Studio in Melbourne | `sample-international-opportunity` | Other International Opportunities, Meridian College | PUBLISHED |
| Withdrawn Opportunity Record | `sample-withdrawn-opportunity` | Internships, Ashcombe University | WITHDRAWN |
| Museum Education Internship | `museum-education-internship` | Internships, Ashcombe University | PUBLISHED |
| Writers in Residence Fellowship | `writers-in-residence-fellowship` | Fellowships, Northbridge Institute | PUBLISHED |
| Summer Exchange in Urban Design | `summer-exchange-in-urban-design` | Exchange Programs, Meridian College | PUBLISHED |
| Fieldwork Grant for Graduate Researchers | `fieldwork-grant-for-graduate-researchers` | Research Grants, Lakeside University | PUBLISHED |
| Young Economists Essay Prize | `young-economists-essay-prize` | Competitions, Harbour Institute of Learning | PUBLISHED |
| Student Research Conference: Poster Call | `student-research-conference-poster-call` | Conferences, Shapla Bridge Foundation | PUBLISHED |
| Laboratory Skills Training | `laboratory-skills-training` | Training Programs, Norrholm Research Council | PUBLISHED |
| Student Government Exchange Week | `student-government-exchange-week` | Leadership Programs, Kitahama Exchange Network | PUBLISHED |
| Library Reading Partner | `library-reading-partner` | Volunteer Opportunities, Ashcombe University | PUBLISHED |
| International Student Film Residency | `international-student-film-residency` | Other International Opportunities, Northbridge Institute | PUBLISHED |
| Data Journalism Internship | `data-journalism-internship` | Internships, Meridian College | PUBLISHED |
| Teaching Practice Fellowship | `teaching-practice-fellowship` | Fellowships, Lakeside University | PUBLISHED |
| Nordic Autumn Exchange | `nordic-autumn-exchange` | Exchange Programs, Norrholm Research Council | PUBLISHED |
| Small Grants for Open Science | `small-grants-for-open-science` | Research Grants, Shapla Bridge Foundation | PUBLISHED |
| Sustainable Materials Design Contest | `sustainable-materials-design-contest` | Competitions, Norrholm Research Council | PUBLISHED |
| Forum on Multilingual Classrooms | `forum-on-multilingual-classrooms` | Conferences, Kitahama Exchange Network | PUBLISHED |
| Academic English Training Course | `academic-english-training-course` | Training Programs, Ashcombe University | PUBLISHED |
| Women in Engineering Leadership Lab | `women-in-engineering-leadership-lab` | Leadership Programs, Northbridge Institute | PUBLISHED |
| River Cleanup Coordinator | `river-cleanup-coordinator` | Volunteer Opportunities, Meridian College | PUBLISHED |
| Heritage Conservation Camp | `heritage-conservation-camp` | Other International Opportunities, Lakeside University | PUBLISHED |

## 7. Events

| Title | Slug | Category, format, start | Publication |
|---|---|---|---|
| How to Write a Scholarship Application That Sounds Like You | `sample-scholarship-application-webinar` | Webinars, ONLINE, 2027-01-15 | PUBLISHED |
| Finding Your First Research Project | `sample-research-opportunities-seminar` | Seminars, HYBRID, 2027-01-22 | PUBLISHED |
| Study Skills Workshop: Reading, Notes and Time | `sample-study-skills-workshop` | Workshops, OFFLINE, 2027-02-05 | PUBLISHED |
| International Career Pathways Evening | `sample-career-pathways-event` | Career Events, ONLINE, 2027-02-18 | PUBLISHED |
| Exchange Program Information Session | `sample-cancelled-information-session` | Online Sessions, ONLINE, 2027-03-02 | PUBLISHED |
| Learning Across Borders Conference 2026 | `sample-past-education-conference` | Conferences, OFFLINE, 2026-09-10 | PUBLISHED |
| Draft Event Record | `sample-draft-event` | Webinars, ONLINE, 2027-04-01 | DRAFT_ONLY |
| Ask an Admissions Reader | `ask-an-admissions-reader` | Webinars, ONLINE, 2027-03-01 | PUBLISHED |
| Climate Research Seminar | `climate-research-seminar` | Seminars, OFFLINE, 2027-03-02 | PUBLISHED |
| Academic Writing Clinic | `academic-writing-clinic` | Workshops, HYBRID, 2027-03-03 | PUBLISHED |
| Graduate Careers Fair | `graduate-careers-fair` | Career Events, ONLINE, 2027-03-04 | PUBLISHED |
| Visa and Housing Questions, Answered | `visa-and-housing-questions-answered` | Online Sessions, ONLINE, 2027-03-05 | PUBLISHED |
| Student Research Conference | `student-research-conference` | Conferences, HYBRID, 2027-03-06 | PUBLISHED |
| Teaching with Limited Internet | `teaching-with-limited-internet` | Training Programs, ONLINE, 2027-03-07 | PUBLISHED |
| Evening at the Old Library | `evening-at-the-old-library` | Other Educational Events, OFFLINE, 2027-03-08 | PUBLISHED |
| Library Research Skills Online | `library-research-skills-online` | Webinars, ONLINE, 2026-03-09 | PUBLISHED |
| Research Methods Seminar | `research-methods-seminar` | Seminars, ONLINE, 2026-04-10 | PUBLISHED |
| Presentation Skills Workshop | `presentation-skills-workshop` | Workshops, OFFLINE, 2026-05-11 | PUBLISHED |
| Alumni Career Conversations | `alumni-career-conversations` | Career Events, HYBRID, 2026-06-12 | PUBLISHED |
| Winter Academic Writing Circle | `sample-ongoing-writing-circle` | Online Sessions, ONLINE, 2026-12-07 | PUBLISHED |

## 8. Learning resources

| Title | Slug | Type, access, language | Publication |
|---|---|---|---|
| The Honest Application | `sample-scholarship-application-ebook` | E-book, Public, en | PUBLISHED |
| Your Story, Clearly Told | `sample-webinar-ebook` | E-book, Webinar Exclusive, en | PUBLISHED |
| First Months Abroad | `sample-study-abroad-guide` | Guide, Public, en | PUBLISHED |
| Academic Writing, Step by Step | `sample-academic-writing-course` | Course, External Resource, en | PUBLISHED |
| গবেষণা শুরুর সহজ পাঠ | `sample-bangla-study-material` | Study Material, Public, bn | PUBLISHED |
| Draft Learning Record | `sample-draft-learning-resource` | Guide, Public, en | DRAFT_ONLY |
| Reading Hard Books Slowly | `reading-hard-books-slowly` | E-book, Public, en | PUBLISHED |
| Planning a Study Budget | `planning-a-study-budget` | Guide, External Resource, en | PUBLISHED |
| Introduction to Research Methods | `introduction-to-research-methods` | Course, Public, en | PUBLISHED |
| Statistics Practice Sheets | `statistics-practice-sheets` | Study Material, Public, en | PUBLISHED |
| Writing a First Academic CV | `writing-a-first-academic-cv` | Career, External Resource, en | PUBLISHED |
| Openfold Course Library | `openfold-course-library` | Platform, External Resource, en | PUBLISHED |
| The Quiet Interview | `the-quiet-interview` | E-book, Public, en | PUBLISHED |
| Choosing a Supervisor | `choosing-a-supervisor` | Guide, External Resource, en | PUBLISHED |
| Everyday Data Skills | `everyday-data-skills` | Course, Public, en | PUBLISHED |
| Vocabulary for University Seminars | `vocabulary-for-university-seminars` | Study Material, Public, en | PUBLISHED |
| Your First International Job Search | `your-first-international-job-search` | Career, External Resource, en | PUBLISHED |
| Lakelight Open Lectures | `lakelight-open-lectures` | Platform, External Resource, en | PUBLISHED |
| Notes from the Field | `notes-from-the-field` | E-book, Public, en | PUBLISHED |
| A Guide to Reference Letters | `a-guide-to-reference-letters` | Guide, External Resource, en | PUBLISHED |
| Public Speaking for Researchers | `public-speaking-for-researchers` | Course, Public, en | PUBLISHED |

## 9. Articles

| Title | Slug | Category, author, language | Publication |
|---|---|---|---|
| The scholarship application, one month at a time | `sample-guide-preparing-scholarship-applications` | Guides, Nadia Rahman, en | PUBLISHED |
| Nine questions to ask before you choose a country | `sample-article-choosing-a-study-destination` | Articles, Arif Chowdhury, en | PUBLISHED |
| What you can explore in the learning library | `sample-announcement-learning-resources` | Announcements, The Scholar editors, en | PUBLISHED |
| How to build a paragraph that carries an argument | `sample-educational-resource-academic-writing` | Educational Resources, Elise Moreau, en | PUBLISHED |
| বিদেশে পড়াশোনার প্রস্তুতি: কোথা থেকে শুরু করবেন | `sample-bangla-article` | Articles, ফারহান কবির, bn | PUBLISHED |
| What a rejection letter can and cannot tell you | `sample-article-without-thumbnail` | Articles, Tomas Lindqvist, en | PUBLISHED |
| Draft article record | `sample-draft-article` | Articles, The Scholar editors, en | DRAFT_ONLY |
| A room, a key and a bank account: your first week abroad | `a-room-a-key-and-a-bank-account` | Articles, Hana Sato, en | PUBLISHED |
| Fully funded, partly funded, waived: what the words mean | `a-guide-to-reading-funding-descriptions` | Guides, Arif Chowdhury, en | PUBLISHED |
| How we label example content in this preview | `how-we-label-example-content` | Announcements, The Scholar editors, en | PUBLISHED |
| Reading an academic paper in three passes | `reading-an-academic-paper-in-three-passes` | Educational Resources, Mina Okafor, en | PUBLISHED |
| The case for applying to fewer programs | `the-case-for-a-smaller-list` | Articles, Tomas Lindqvist, en | PUBLISHED |
| How to ask for a reference letter | `a-guide-to-asking-for-a-reference` | Guides, Nadia Rahman, en | PUBLISHED |
| Using The Scholar with a keyboard, a phone or larger text | `accessibility-in-the-preview` | Announcements, The Scholar editors, en | PUBLISHED |
| Notes you will actually use again | `notes-that-you-will-actually-use` | Educational Resources, Grace Albright, en | PUBLISHED |
| The language you need in seminars is not in the textbook | `learning-a-language-for-seminars` | Articles, Hana Sato, en | PUBLISHED |
| A guide to video interviews | `a-guide-to-video-interviews` | Guides, Jonas Weber, en | PUBLISHED |
