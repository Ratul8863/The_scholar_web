import { previewImages } from "@/shared/content/preview-images";
import type { PublicImage } from "@/shared/domain/public-content";
import { discoveryDestinations } from "@/shared/domain/query-slugs";

export type NavigationMenu = {
  summary: string;
  groups: { title: string; links: { label: string; href: string }[] }[];
  all: { label: string; href: string };
  image: PublicImage;
};

/** Menus opened from the desktop navigation. Every link leads to an existing filtered listing. */
export const navigationMenus: Record<string, NavigationMenu> = {
  "/scholarships": {
    summary: "Funding for every level of study, sorted by the facts that decide it.",
    groups: [
      {
        title: "Academic level",
        links: [
          { label: "Undergraduate", href: "/scholarships?level=undergraduate" },
          { label: "Master’s", href: "/scholarships?level=masters" },
          { label: "PhD", href: "/scholarships?level=phd" },
        ],
      },
      {
        title: "Destination",
        links: [
          { label: "United Kingdom", href: "/scholarships?country=GB" },
          { label: "Canada", href: "/scholarships?country=CA" },
          { label: "Germany", href: "/scholarships?country=DE" },
          { label: "Australia", href: "/scholarships?country=AU" },
        ],
      },
      {
        title: "Start with",
        links: [
          { label: "Fully funded", href: "/scholarships?funding=fully-funded" },
          { label: "Closing soon", href: "/scholarships?status=closing-soon" },
          { label: "No IELTS required", href: "/scholarships?ielts=NOT_REQUIRED" },
        ],
      },
    ],
    all: { label: "View all scholarships", href: "/scholarships" },
    image: previewImages.studentBrickWall,
  },
  "/opportunities": {
    summary: "Experience beyond the classroom, at home, abroad or online.",
    groups: [
      {
        title: "Work and study",
        links: [
          { label: "Internships", href: discoveryDestinations.Internships },
          { label: "Fellowships", href: discoveryDestinations.Fellowships },
          { label: "Exchange Programs", href: discoveryDestinations["Exchange Programs"] },
        ],
      },
      {
        title: "Research and events",
        links: [
          {
            label: "Research Opportunities",
            href: discoveryDestinations["Research Opportunities"],
          },
          { label: "Competitions", href: discoveryDestinations.Competitions },
          { label: "Conferences", href: discoveryDestinations.Conferences },
        ],
      },
      {
        title: "Start with",
        links: [
          { label: "Fully funded", href: "/opportunities?funding=fully-funded" },
          { label: "Closing soon", href: "/opportunities?status=closing-soon" },
        ],
      },
    ],
    all: { label: "View all opportunities", href: "/opportunities" },
    image: previewImages.studentsCollaborating,
  },
  "/learning": {
    summary: "Events, free learning, guides and news from The Scholar.",
    groups: [
      {
        title: "Sessions",
        links: [{ label: "Events", href: "/events" }],
      },
      {
        title: "Reading and updates",
        links: [
          { label: "Free Learning", href: "/learning" },
          { label: "Resources", href: "/resources" },
          { label: "News", href: "/news" },
        ],
      },
    ],
    all: { label: "View free learning", href: "/learning" },
    image: previewImages.libraryReadingRoom,
  },
  "/about": {
    summary: "Who we are, the people behind The Scholar, and how to reach us.",
    groups: [
      {
        title: "The Scholar",
        links: [
          { label: "About The Scholar", href: "/about" },
          { label: "Our Team", href: "/team" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    all: { label: "About The Scholar", href: "/about" },
    image: previewImages.studentsCollaborating,
  },
};
