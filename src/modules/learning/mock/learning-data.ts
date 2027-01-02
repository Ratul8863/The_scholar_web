import "server-only";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";
import type {
  LearningAccessType,
  LearningRecord,
  LearningType,
  Visibility,
} from "@/shared/domain/public-content";

/**
 * Learning resources researched from official open-education pages.
 * The Scholar does not host these books or courses. Each record links to the provider.
 */

type Seed = {
  slug: string;
  title: string;
  summary: string;
  type: LearningType;
  category: string;
  access: LearningAccessType;
  author: string;
  platform: string;
  officialUrl: string;
  overview: string[];
  contents: string[];
  featured?: boolean;
  priority?: number;
  image?: PreviewImageKey;
  cost?: "FREE" | "PAID" | "UNKNOWN";
  certificate?: "YES" | "NO" | "UNKNOWN";
  visibility?: Visibility;
};

const seeds: Seed[] = [
  {
    slug: "openstax-college-algebra-2e",
    title: "College Algebra 2e",
    summary:
      "An OpenStax textbook for a typical introductory college algebra course. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/college-algebra-2e",
    featured: true,
    priority: 1,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "College Algebra 2e is published by OpenStax at Rice University.",
      "The official page describes it as covering the scope and sequence of a typical introductory algebra course, with examples and practice problems.",
      "OpenStax says the online book and PDF are free. A printed copy is optional and sold separately by the print partner. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where the book notes otherwise.",
    ],
    contents: [
      "Introductory algebra topics for a first college course",
      "Worked examples and practice problems",
      "Web view and download options on the official OpenStax page",
    ],
  },
  {
    slug: "openstax-writing-guide-with-handbook",
    title: "Writing Guide with Handbook",
    summary:
      "An OpenStax textbook for first-year writing. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/writing-guide",
    featured: true,
    priority: 2,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Writing Guide with Handbook is published by OpenStax at Rice University.",
      "The official page says the book is organised by genre and focuses on the writing process, writing strategies, and conventions of usage and style.",
      "It includes a handbook on grammar, mechanics, common usage errors and citation styles. OpenStax says the online book and PDF are free. A printed copy is optional and sold separately. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
    ],
    contents: [
      "Writing process and common academic genres",
      "Strategies for planning and revising",
      "Grammar, mechanics and citation handbook",
    ],
  },
  {
    slug: "openstax-biology-2e",
    title: "Biology 2e",
    summary:
      "An OpenStax textbook for a two-semester introductory biology course. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/biology-2e",
    featured: true,
    priority: 3,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Biology 2e is published by OpenStax at Rice University.",
      "The official page says it covers the scope and sequence of a typical two-semester biology course for science majors.",
      "OpenStax says the online book and PDF are free. A printed copy is optional and sold separately. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
    ],
    contents: [
      "Foundational biology concepts",
      "Scientific inquiry and practice questions",
      "Web view and download options on the official OpenStax page",
    ],
  },
  {
    slug: "openstax-psychology-2e",
    title: "Psychology 2e",
    summary:
      "An OpenStax textbook for a single-semester introduction to psychology. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/psychology-2e",
    priority: 4,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Psychology 2e is published by OpenStax at Rice University.",
      "The official page says it meets the scope and sequence of a single-semester introduction to psychology and includes classic studies and current research.",
      "OpenStax says the online book and PDF are free. A printed copy is optional and sold separately. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
    ],
    contents: [
      "Core concepts in introductory psychology",
      "Classic studies and current research",
      "Coverage of psychological disorders, including the DSM-5",
    ],
  },
  {
    slug: "openstax-introduction-to-sociology-3e",
    title: "Introduction to Sociology 3e",
    summary:
      "An OpenStax textbook for an introductory sociology course. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/introduction-sociology-3e",
    priority: 5,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Introduction to Sociology 3e is published by OpenStax at Rice University.",
      "The official page says the book introduces foundational sociological theories and then examines social institutions and interactions.",
      "OpenStax says the online book and PDF are free. A printed copy is optional and sold separately. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
    ],
    contents: [
      "Foundational sociological theories",
      "Social institutions and interactions",
      "Chapters on race and ethnicity, and on gender, sex and sexuality",
    ],
  },
  {
    slug: "openstax-principles-of-economics-3e",
    title: "Principles of Economics 3e",
    summary:
      "An OpenStax textbook covering most introductory economics courses. The online book and PDF are free. A printed copy is sold separately.",
    type: "E-book",
    category: "E-books",
    access: "External Resource",
    author: "OpenStax, Rice University",
    platform: "OpenStax",
    officialUrl: "https://openstax.org/details/books/principles-economics-3e",
    priority: 6,
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Principles of Economics 3e is published by OpenStax at Rice University.",
      "The official page says the book covers the scope and sequence of most introductory economics courses.",
      "OpenStax says the online book and PDF are free. A printed copy is optional and sold separately. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
    ],
    contents: [
      "Introductory microeconomics and macroeconomics",
      "Theory with examples",
      "Web view and download options on the official OpenStax page",
    ],
  },
  {
    slug: "purdue-owl",
    title: "Purdue OWL",
    summary:
      "Free writing guidance from Purdue University, including citation guides, résumés and general writing advice.",
    type: "Guide",
    category: "Learning Guides",
    access: "External Resource",
    author: "Purdue Online Writing Lab",
    platform: "Purdue OWL",
    officialUrl: "https://owl.purdue.edu/",
    featured: true,
    priority: 7,
    image: "studentDrafting",
    cost: "FREE",
    certificate: "NO",
    overview: [
      "The Purdue Online Writing Lab provides assistance with English for students, teachers and other writers.",
      "The official site offers reference materials for citations, cover letters, subject-specific writing and general writing advice.",
      "Purdue students and faculty can also schedule tutoring. Visitors from elsewhere can use the published reference materials.",
    ],
    contents: [
      "APA and MLA formatting guides",
      "Avoiding plagiarism",
      "Résumé and business-letter guidance",
    ],
  },
  {
    slug: "mit-opencourseware-classical-mechanics",
    title: "Classical Mechanics, MIT OpenCourseWare",
    summary:
      "Free MIT course materials for 8.01SC Classical Mechanics. MIT does not offer credit or a certificate for OpenCourseWare.",
    type: "Course",
    category: "Online Courses",
    access: "External Resource",
    author: "Massachusetts Institute of Technology",
    platform: "MIT OpenCourseWare",
    officialUrl: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
    priority: 8,
    image: "lectureRoom",
    cost: "FREE",
    certificate: "NO",
    overview: [
      "8.01SC Classical Mechanics is published on MIT OpenCourseWare.",
      "The course introduces space, time, mass, force, momentum, torque and angular momentum, and uses both force laws and conservation laws.",
      "MIT OpenCourseWare is free to browse. MIT does not offer credit or certification to users of OCW.",
    ],
    contents: [
      "Core concepts of classical mechanics",
      "Force and conservation-law approaches",
      "Problem sets and other course materials on the official page",
    ],
  },
  {
    slug: "khan-academy",
    title: "Khan Academy",
    summary:
      "A free learning platform with lessons and practice in mathematics and other subjects.",
    type: "Platform",
    category: "External Learning Platforms",
    access: "External Resource",
    author: "Khan Academy",
    platform: "Khan Academy",
    officialUrl: "https://www.khanacademy.org/",
    priority: 9,
    image: "classroomLaptopStudy",
    cost: "FREE",
    certificate: "NO",
    overview: [
      "Khan Academy is a nonprofit learning platform.",
      "The official site says it is free for students, teachers and families, and includes lessons and practice across subjects.",
      "Learners can study on their own. Teachers can also assign practice and track progress. District partnerships are a separate paid service for schools.",
    ],
    contents: [
      "Lessons and practice by subject",
      "Mastery-based practice",
      "Free access for students, teachers and families",
    ],
  },
  {
    slug: "british-council-learnenglish-learning",
    title: "British Council LearnEnglish free resources",
    summary:
      "The British Council free resource library for adult learners, with grammar, vocabulary and skills practice. Online courses and classes on the same site are paid.",
    type: "Platform",
    category: "External Learning Platforms",
    access: "External Resource",
    author: "British Council",
    platform: "LearnEnglish",
    officialUrl: "https://learnenglish.britishcouncil.org/free-resources",
    priority: 10,
    image: "studentHeadphones",
    cost: "FREE",
    certificate: "UNKNOWN",
    overview: [
      "The LearnEnglish free resources page is the British Council library of English learning materials for adult learners.",
      "The official getting-started page says the learning materials, including audio, video and interactive exercises, are free and do not require an account.",
      "The same British Council site also sells online courses, live classes and tutoring. Those paid services are separate from the free resource library.",
    ],
    contents: [
      "Skills, grammar and vocabulary",
      "Business English and general English",
      "Materials organised by language level",
    ],
  },
  {
    slug: "un-cc-learn-introductory-climate-course-learning",
    title: "Climate Change: From Learning to Action",
    summary:
      "A self-paced UN CC:Learn course on climate change. The course content is free. The digital certificate costs USD 20.",
    type: "Course",
    category: "Online Courses",
    access: "External Resource",
    author: "UN CC:Learn",
    platform: "UN CC:Learn",
    officialUrl: "https://unccelearn.org/course/view.php?id=48&page=overview",
    priority: 11,
    image: "lectureTheatre",
    cost: "FREE",
    certificate: "YES",
    overview: [
      "Climate Change: From Learning to Action is the current introductory climate course published by UN CC:Learn. The earlier Introductory e-Course on Climate Change points learners to this newer course.",
      "The official course page lists 8 hours and six modules. The UN CC:Learn help page says course content can be studied free of charge.",
      "The course page says the digital certificate is available after the quizzes are passed, and that the certificate costs USD 20. An account is required to enrol.",
    ],
    contents: [
      "What climate change is and how it affects people",
      "Adaptation, mitigation, planning and finance",
      "Climate negotiations and practical climate action",
    ],
  },
  {
    slug: "sample-draft-learning-resource",
    title: "Draft Learning Record",
    summary: "A synthetic draft that must not appear publicly.",
    type: "Guide",
    category: "Learning Guides",
    access: "Public",
    author: "The Scholar editors",
    platform: "The Scholar",
    officialUrl: "",
    visibility: "DRAFT_ONLY",
    overview: ["Draft."],
    contents: [],
  },
];

export const learningRecords: LearningRecord[] = seeds.map((seed, index) => ({
  id: `lrn-${String(index + 1).padStart(3, "0")}`,
  slug: seed.slug,
  title: seed.title,
  summary: seed.summary,
  visibility: seed.visibility ?? "PUBLISHED",
  deleted: false,
  featured: seed.featured ?? false,
  sortPriority: seed.priority ?? 100 + index,
  publishedAt: "2027-01-02T00:00:00Z",
  ...(seed.image ? { image: previewImages[seed.image] } : {}),
  synthetic: seed.visibility === "DRAFT_ONLY",
  type: seed.type,
  category: seed.category,
  overview: seed.overview,
  ...(seed.contents.length > 0 ? { contents: seed.contents } : {}),
  authorPublisher: seed.author,
  platform: seed.platform,
  accessType: seed.access,
  cost: seed.cost ?? "FREE",
  certificate: seed.certificate ?? "UNKNOWN",
  language: "en",
  ...(seed.officialUrl ? { officialUrl: seed.officialUrl } : {}),
}));
