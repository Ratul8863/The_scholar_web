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
      "A free OpenStax textbook for a typical introductory college algebra course, available to read online or download from OpenStax.",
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
      "The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where the book notes otherwise. Read or download it from the OpenStax page.",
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
      "A free OpenStax textbook for first-year writing, covering the writing process, genres and a handbook of grammar and citation.",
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
      "It includes a handbook on grammar, mechanics, common usage errors and citation styles. The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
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
      "A free OpenStax textbook for a two-semester introductory biology course for science majors.",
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
      "The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted. Read or download it from the OpenStax page.",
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
    summary: "A free OpenStax textbook for a single-semester introduction to psychology.",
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
      "The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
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
    summary: "A free OpenStax textbook for an introductory sociology course.",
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
      "The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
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
    summary: "A free OpenStax textbook covering the scope of most introductory economics courses.",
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
      "The book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0, except where noted.",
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
      "Learners can study on their own. Teachers can also assign practice and track progress.",
    ],
    contents: [
      "Lessons and practice by subject",
      "Mastery-based practice",
      "Free access for students, teachers and families",
    ],
  },
  {
    slug: "british-council-learnenglish-learning",
    title: "British Council LearnEnglish",
    summary:
      "Free online English lessons for adult learners, including grammar, vocabulary and skills practice.",
    type: "Platform",
    category: "External Learning Platforms",
    access: "External Resource",
    author: "British Council",
    platform: "LearnEnglish",
    officialUrl: "https://learnenglish.britishcouncil.org/",
    priority: 10,
    image: "studentHeadphones",
    cost: "FREE",
    certificate: "UNKNOWN",
    overview: [
      "LearnEnglish is the British Council site for adult learners who want to improve their English online.",
      "The official getting-started page says the learning materials, including audio, video and interactive exercises, are free and do not require an account.",
      "A free account is optional and is used for the level test, saved pages and community features.",
    ],
    contents: [
      "Skills, grammar and vocabulary",
      "Business English and general English",
      "Materials organised by language level",
    ],
  },
  {
    slug: "un-cc-learn-introductory-climate-course-learning",
    title: "Introductory e-Course on Climate Change",
    summary:
      "A self-paced UN CC:Learn course on climate science, policy, adaptation, mitigation, finance and planning.",
    type: "Course",
    category: "Online Courses",
    access: "External Resource",
    author: "UN CC:Learn",
    platform: "UN CC:Learn",
    officialUrl: "https://www.uncclearn.org/courses/introductory-e-course-on-climate-change/",
    priority: 11,
    image: "lectureTheatre",
    cost: "UNKNOWN",
    certificate: "YES",
    overview: [
      "The Introductory e-Course on Climate Change is published by UN CC:Learn.",
      "The course page estimates about 12 hours and lists six modules, each with a short quiz.",
      "A certificate of completion is issued after all six modules are completed with scores above 70 percent. The course page checked for this listing does not state a fee.",
    ],
    contents: [
      "Climate change science",
      "International legal and policy framework",
      "Adaptation, mitigation, finance and planning",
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
