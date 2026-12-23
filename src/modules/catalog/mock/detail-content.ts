import "server-only";
import type { IeltsRequirement } from "@/shared/domain/public-content";
import type { FundingType } from "@/shared/domain/taxonomy";

/**
 * Detail text for fictional preview records.
 * Text is composed from each record's own facts, so detail pages can be reviewed at realistic length.
 * It describes no real program and must not be reused as published content.
 */

function list(values: readonly string[]): string {
  const lower = values.map((value) => value.toLowerCase());
  if (lower.length < 2) return lower[0] ?? "the listed subjects";
  return `${lower.slice(0, -1).join(", ")} and ${lower[lower.length - 1]}`;
}

/** Country names that take an article in running text. */
function inText(country: string): string {
  return /^(United|Netherlands)/.test(country) ? `the ${country}` : country;
}

const fundingCoverage: Partial<Record<FundingType, string>> = {
  "Fully Funded": "Full tuition, a monthly living allowance and health insurance.",
  "Partially Funded": "Part of the tuition fee. Recipients pay the remaining fee and living costs.",
  "Tuition Waiver": "The full tuition fee. Living costs and travel are not included.",
  "Professor Funded":
    "Tuition and a research salary paid from the supervising professor's project.",
  "Self-Funded / Financial Aid":
    "A reduced fee based on need. Applicants should plan to cover most living costs.",
};

export function scholarshipCoverage(funding: FundingType): string | undefined {
  return fundingCoverage[funding];
}

const levelText: Record<string, { stage: string; study: string; requirement: string }> = {
  Undergraduate: {
    stage: "first-year undergraduates",
    study:
      "Recipients begin with a shared foundation year, then choose modules that match their interests. A personal tutor meets each student twice a term.",
    requirement:
      "You have completed secondary school or will complete it before the program starts.",
  },
  "Master's": {
    stage: "master's students",
    study:
      "The program combines taught modules with a dissertation. Recipients also join a small seminar group that meets every two weeks.",
    requirement: "You hold a bachelor's degree, or will hold one before the program starts.",
  },
  PhD: {
    stage: "doctoral researchers",
    study:
      "Recipients join an existing research group, agree a plan with two supervisors and present their progress once a year.",
    requirement: "You hold a master's degree or can show equivalent research experience.",
  },
  Postdoctoral: {
    stage: "postdoctoral researchers",
    study:
      "Recipients lead their own project with laboratory access, a small research budget and support for publishing openly.",
    requirement: "You completed a doctorate within the last five years.",
  },
  Other: {
    stage: "graduates and working professionals",
    study:
      "The program suits people who are returning to study. Sessions are scheduled so that recipients can complete a practical project alongside them.",
    requirement: "You can show relevant study, work or volunteering.",
  },
};

export function scholarshipDetail(context: {
  organization: string;
  country: string;
  subjects: string[];
  level: string;
  funding: FundingType;
  ielts: IeltsRequirement;
}) {
  const level = levelText[context.level] ?? levelText.Other!;
  return {
    overview: [
      `${context.organization} offers this scholarship to ${level.stage} working in ${list(context.subjects)}. Study takes place in ${inText(context.country)}.`,
      level.study,
      "Reviewers look for curiosity, a realistic plan and evidence that you finish what you start. They read every statement alongside the applicant's circumstances.",
    ],
    eligibility: `${level.requirement} You have not already started the same program at ${context.organization}.`,
    documents: [
      "Academic transcripts, with a certified translation if needed",
      "A personal statement of up to two pages",
      context.level === "PhD" || context.level === "Postdoctoral"
        ? "A research proposal of up to three pages"
        : "A short plan for how you will use your studies",
      "Two reference letters",
      "A copy of your passport or national identity document",
      ...(context.ielts === "REQUIRED" ? ["An IELTS result that is still valid"] : []),
    ],
    process: [
      "Check the eligibility rules on the official website.",
      "Ask your referees early, and share your draft statement with them.",
      "Prepare the documents and submit the online form before the deadline.",
      "Shortlisted applicants attend a short video interview.",
      `${context.organization} sends decisions by email.`,
    ],
  };
}

const opportunityText: Record<string, { does: string; benefit: string; document: string }> = {
  Internships: {
    does: "Interns join a working team from the first week. You will own one small project, attend team meetings and present your results at the end.",
    benefit: "A mentor, regular feedback and a written reference on completion.",
    document: "A one-page CV",
  },
  Fellowships: {
    does: "Fellows set their own goals and work independently. The group meets every week to share progress and to question each other's ideas.",
    benefit: "Protected working time, a desk and access to the host's library.",
    document: "A proposal of up to two pages",
  },
  "Exchange Programs": {
    does: "Participants take regular courses with local students. Your home institution decides how the credits are recognized, so agree this before you leave.",
    benefit: "Course places, orientation week and help with finding a room.",
    document: "Approval from your home institution",
  },
  Conferences: {
    does: "Accepted participants give a short talk or show a poster. Sessions are small, with as much time for questions as for presenting.",
    benefit: "Written comments from reviewers and a place in the published program.",
    document: "An abstract of up to 300 words",
  },
  Competitions: {
    does: "Entries are read without names. Judges score originality, clarity and how well the idea would work outside the classroom.",
    benefit: "Feedback for every finalist and a public presentation for the winners.",
    document: "Your entry in the requested format",
  },
  "Research Grants": {
    does: "Funded teams agree a timetable at the start and send one short update halfway through. Results should be shared openly where possible.",
    benefit: "Support for travel, materials and participant costs.",
    document: "A research plan with a simple budget",
  },
  "Training Programs": {
    does: "The course mixes short lessons with practice. Each participant finishes with a piece of work they can use straight away.",
    benefit: "All course materials and individual feedback.",
    document: "A short statement about your experience",
  },
  "Leadership Programs": {
    does: "Participants work in groups of six on a problem brought by a community partner, with coaching along the way.",
    benefit: "Accommodation, meals during the program and follow-up coaching.",
    document: "An example of something you have organized",
  },
  "Volunteer Opportunities": {
    does: "Volunteers work beside experienced local staff. The first week covers safeguarding, communication and what the community has asked for.",
    benefit: "Training, supervision and local transport.",
    document: "Contact details for two referees",
  },
  "Other International Opportunities": {
    does: "The group is small and hands-on. Participants plan, make and review their work together, then share it at an open day.",
    benefit: "Workspace, tools and guidance from the host team.",
    document: "Up to five examples of your work",
  },
};

export function opportunityDetail(context: {
  category: string;
  organization: string;
  location: string;
  online: boolean;
  subjects: string[];
  level: string;
  funding: FundingType;
}) {
  const text =
    opportunityText[context.category] ?? opportunityText["Other International Opportunities"]!;
  const level = levelText[context.level] ?? levelText.Other!;
  return {
    overview: [
      context.online
        ? `${context.organization} runs this program entirely online, with a focus on ${list(context.subjects)}.`
        : `${context.organization} hosts this program in ${inText(context.location)}, with a focus on ${list(context.subjects)}.`,
      text.does,
    ],
    benefits: text.benefit,
    eligibility: `Open to ${level.stage} with an interest in ${list(context.subjects)}. Applicants should be able to take part for the full period.`,
    documents: [
      text.document,
      "A short letter explaining why you are applying",
      "Proof of current study or recent graduation",
    ],
    process: [
      "Read the program description on the official website.",
      "Prepare your documents in one PDF file.",
      "Submit the application form before the deadline.",
      "Wait for an email about the next step, which may include a short call.",
    ],
  };
}

export function eventDetail(context: {
  category: string;
  format: "ONLINE" | "OFFLINE" | "HYBRID";
  summary: string;
}) {
  const workshop = context.category === "Workshops";
  const conference = context.category === "Conferences";
  return {
    overview: [
      workshop
        ? "This is a working session, so bring something you are writing or planning. Groups stay small and everyone leaves with a next step."
        : conference
          ? "The program moves between short talks and longer conversations. You can follow one theme all day or choose sessions as you go."
          : "The session starts with a clear introduction and leaves a third of the time for questions. No earlier knowledge is needed.",
      context.format === "ONLINE"
        ? "Captions are planned, and you can ask questions in writing if you prefer not to speak."
        : "The venue has step-free access. Tell the organizer if you need a seat near the front or any other arrangement.",
    ],
    agenda: conference
      ? [
          "Welcome and opening talk",
          "Parallel sessions, part one",
          "Lunch and poster viewing",
          "Parallel sessions, part two",
          "Closing discussion",
        ]
      : workshop
        ? [
            "Introductions and goals",
            "Guided exercise",
            "Work in pairs with feedback",
            "Plan your next two weeks",
          ]
        : ["Welcome and introduction", "Main talk with examples", "Questions from participants"],
  };
}

const learningText: Record<string, { overview: string[]; contents: string[] }> = {
  "E-book": {
    overview: [
      "The book is written in short chapters that can be read in any order. Each one ends with an exercise that takes less than twenty minutes.",
      "It suits first-time applicants, and anyone who wants to help a friend or student prepare.",
    ],
    contents: [
      "Where to begin",
      "Gathering what you need",
      "Writing a first draft",
      "Reading it like a stranger",
      "Checking and sending",
    ],
  },
  Guide: {
    overview: [
      "This guide answers practical questions in the order they usually appear. Checklists at the end of each part make it easy to pick up again later.",
      "Rules differ between countries and institutions, so use it beside official information.",
    ],
    contents: ["Before you decide", "Making a plan", "The first weeks", "When things go wrong"],
  },
  Course: {
    overview: [
      "Lessons last between ten and fifteen minutes, with a short task after each one. You can stop and return without losing your place.",
      "The provider decides availability, price and certificates.",
    ],
    contents: [
      "Asking a good question",
      "Finding and judging sources",
      "Building an argument",
      "Editing and presenting",
    ],
  },
  "Study Material": {
    overview: [
      "The material is designed for independent study or for use in class. Answers and explanations are included at the end.",
    ],
    contents: ["Warm-up exercises", "Core practice", "Mixed review", "Answers and explanations"],
  },
  Career: {
    overview: [
      "Short, direct advice for students and recent graduates who are looking for their first role or a move abroad.",
    ],
    contents: ["Know what you offer", "Find the right openings", "Apply well", "Prepare to talk"],
  },
  Platform: {
    overview: [
      "The platform is run by an outside provider. Browse by subject, then check the length, language and cost of each item before you start.",
    ],
    contents: ["Science and technology", "Writing and languages", "Design and media", "Careers"],
  },
};

const banglaLearning = {
  overview: [
    "সংক্ষিপ্ত অধ্যায় ও অনুশীলনের মাধ্যমে গবেষণার প্রাথমিক ধাপগুলো ব্যাখ্যা করা হয়েছে। নিজে পড়া বা শ্রেণিকক্ষে ব্যবহার, দুই ক্ষেত্রেই উপযোগী।",
  ],
  contents: ["প্রশ্ন ঠিক করা", "তথ্যসূত্র খোঁজা", "নোট নেওয়া", "লেখার প্রস্তুতি"],
};

export function learningDetail(type: string, language: "en" | "bn") {
  if (language === "bn") return banglaLearning;
  return learningText[type] ?? learningText.Guide!;
}
