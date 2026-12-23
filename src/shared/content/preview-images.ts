import type { PublicImage } from "@/shared/domain/public-content";

/**
 * Photographs used by the private frontend preview.
 * Each file comes from Pexels under the Pexels License.
 * Owner approval of these images is pending. They are temporary review assets.
 * They do not depict The Scholar students, partners or verified opportunities.
 * Source details are recorded in docs/evidence/phase-02c/assets/image-sources.md.
 */
const base = "/media/preview";

function image(file: string, alt: string, width: number, height: number): PublicImage {
  return { src: `${base}/${file}.jpg`, alt, width, height };
}

export const previewImages = {
  heroStudentsBuilding: image(
    "hero-students-academic-building",
    "Three students carrying books and folders walk down the steps of an academic building",
    1800,
    1200,
  ),
  heroCampusCourtyard: image(
    "hero-students-campus-courtyard",
    "Four students talk together outside a modern campus building",
    1800,
    1200,
  ),
  historicQuadrangle: image(
    "campus-historic-quadrangle",
    "Historic university quadrangle building with towers, seen across a lawn",
    1200,
    800,
  ),
  redBrickBuilding: image(
    "campus-red-brick-building",
    "Red-brick academic building with arched windows",
    1200,
    1200,
  ),
  buildingByWater: image(
    "campus-building-by-water",
    "University buildings with red roofs beside a pond",
    1200,
    800,
  ),
  modernColonnade: image(
    "campus-modern-colonnade",
    "Covered walkway with columns beside a glass campus building",
    1200,
    800,
  ),
  studentsCollaborating: image(
    "students-collaborating",
    "Students gathered around a table working together on a project",
    1200,
    800,
  ),
  studentsWithBooks: image(
    "students-with-books",
    "Three students holding books and talking outside a building",
    1200,
    800,
  ),
  professionalsCollaborating: image(
    "professionals-collaborating",
    "Young professionals discussing work around a laptop in an office",
    1200,
    800,
  ),
  lectureHall: image(
    "lecture-hall-students",
    "Students seated in a bright lecture hall",
    1200,
    800,
  ),
  seminarAudience: image(
    "seminar-audience",
    "Audience members listening during a seminar",
    1200,
    675,
  ),
  conferenceAudience: image(
    "conference-audience",
    "Attendees seated at a conference session",
    1200,
    800,
  ),
  stackOfBooks: image("stack-of-books", "A stack of hardcover books on a wooden table", 1400, 2100),
  booksOnTable: image("books-on-table", "Books stacked on a table", 1200, 1800),
  libraryStudyTogether: image(
    "library-study-together",
    "Two students studying together with a laptop and books in a library",
    1400,
    933,
  ),
  libraryReadingTable: image(
    "library-reading-table",
    "Students reading at a long table in a library lined with bookshelves",
    1200,
    800,
  ),
  libraryShelves: image(
    "library-shelves-study",
    "A student studying at a desk beside library catalogue drawers",
    1200,
    800,
  ),
  studentWriting: image(
    "student-writing-notes",
    "A student writing notes at a desk in a library",
    1200,
    800,
  ),
} as const satisfies Record<string, PublicImage>;

export type PreviewImageKey = keyof typeof previewImages;
