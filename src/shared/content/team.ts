/**
 * Owner-supplied team roster.
 * Names and designations come from "The Scholar Initial Member Informations.xlsx"
 * and the organizational structure supplied on 31 December 2026.
 * The consulting lead's published spelling follows the owner's 31 December 2026 choice:
 * Shraboni Das Shormi.
 * Aysha Rumi is included because the owner approved the spreadsheet entry.
 * Photos are unmodified copies of the spreadsheet images.
 * No biography, email or social link was supplied, so none is published.
 */

export type TeamMember = {
  name: string;
  designation: string;
  photo: string;
  photoPosition: string;
};

export type TeamGroup = {
  id: string;
  title: string;
  members: TeamMember[];
};

export const teamGroups: TeamGroup[] = [
  {
    id: "executive-leadership",
    title: "Executive Leadership Team",
    members: [
      {
        name: "Anidro Paul",
        designation: "Chief Executive Officer",
        photo: "/team/anidro-paul.jpg",
        photoPosition: "50% 18%",
      },
      {
        name: "Tahzib Ebad Chowdhury",
        designation: "Chief Operating Officer",
        photo: "/team/tahzib-ebad-chowdhury.jpg",
        photoPosition: "50% 16%",
      },
      {
        name: "Ratul Saha Roy",
        designation: "Chief Technology Officer",
        photo: "/team/ratul-saha-roy.jpg",
        photoPosition: "50% 18%",
      },
      {
        name: "Mohammed Abdul Fattah Mahdin",
        designation: "Chief Financial Officer",
        photo: "/team/mohammed-abdul-fattah-mahdin.jpg",
        photoPosition: "50% 28%",
      },
      {
        name: "Maisha Tarannum Newaz",
        designation: "Chief Marketing Officer",
        photo: "/team/maisha-tarannum-newaz.jpg",
        photoPosition: "50% 18%",
      },
    ],
  },
  {
    id: "research-documentation",
    title: "Research & Documentation Team",
    members: [
      {
        name: "Tahmina Akter Mahi",
        designation: "Lead Researcher & Consultant",
        photo: "/team/tahmina-akter-mahi.jpg",
        photoPosition: "50% 16%",
      },
      {
        name: "Mouly Baiga",
        designation: "Research & Consultant",
        photo: "/team/mouly-baiga.jpg",
        photoPosition: "50% 18%",
      },
      {
        name: "Fahad Fardus",
        designation: "Research Analyst",
        photo: "/team/fahad-fardus.jpg",
        photoPosition: "50% 16%",
      },
      {
        name: "Aheibam Surovi",
        designation: "Research Analyst",
        photo: "/team/aheibam-surovi.jpg",
        photoPosition: "58% 18%",
      },
      {
        name: "Jannatul Faria Labonno",
        designation: "Research Analyst",
        photo: "/team/jannatul-faria-labonno.jpg",
        photoPosition: "50% 12%",
      },
    ],
  },
  {
    id: "consulting",
    title: "Consulting Team",
    members: [
      {
        name: "Shraboni Das Shormi",
        designation: "Consulting Lead",
        photo: "/team/shraboni-das-shormi.jpg",
        photoPosition: "50% 14%",
      },
    ],
  },
  {
    id: "creative-media",
    title: "Creative & Media Team",
    members: [
      {
        name: "Aysha Rumi",
        designation: "Media Coordinator",
        photo: "/team/aysha-rumi.jpg",
        photoPosition: "62% 28%",
      },
      {
        name: "Rumpa Paul",
        designation: "Graphics Designer",
        photo: "/team/rumpa-paul.jpg",
        photoPosition: "50% 16%",
      },
      {
        name: "Abu Saleh Muhammad Nadim",
        designation: "Video Editor",
        photo: "/team/abu-saleh-muhammad-nadim.jpg",
        photoPosition: "48% 18%",
      },
    ],
  },
];
