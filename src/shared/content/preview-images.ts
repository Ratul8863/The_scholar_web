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
  heroLibraryHall: image(
    "hero-library-hall",
    "Readers at long tables with green lamps beneath the vaulted ceiling of a library hall",
    1600,
    1067,
  ),
  heroCityCrossing: image(
    "hero-city-crossing",
    "A young traveller with a shoulder bag looks across a busy city crossing at night",
    900,
    1350,
  ),
  heroGraduateSmile: image(
    "hero-graduate-smile",
    "A smiling graduate holds her cap against a pale sky",
    900,
    1350,
  ),
  heroNightSkyline: image(
    "hero-night-skyline",
    "A person looks out over a city skyline at night",
    900,
    1349,
  ),
  heroTravellersMap: image(
    "hero-travellers-map",
    "Two backpackers check directions together in a city centre",
    900,
    1350,
  ),
  heroFriendsSquare: image(
    "hero-friends-square",
    "Three friends in denim jackets laugh together in a town square",
    1200,
    675,
  ),
  studentBrickWall: image(
    "student-brick-wall",
    "A smiling student holds notebooks and a folder in front of a brick wall",
    900,
    1334,
  ),
  internWithLaptop: image(
    "intern-with-laptop",
    "A young professional works on a laptop while standing in an office",
    900,
    1350,
  ),
  scholarWithNotebook: image(
    "scholar-with-notebook",
    "A student in a cream headscarf holds a notebook beside a concrete wall",
    900,
    1350,
  ),
  studentCampusSteps: image(
    "student-campus-steps",
    "A student with a backpack reads on the stone steps of a campus building",
    900,
    1350,
  ),
  researcherMicroscope: image(
    "researcher-microscope",
    "A researcher in a lab coat and safety glasses works beside a microscope",
    900,
    1350,
  ),
  engineeringTeamPortrait: image(
    "engineering-team-portrait",
    "Two engineering students assemble a machine in a dark workshop",
    900,
    1350,
  ),
  speakerOnStage: image(
    "speaker-on-stage",
    "A speaker holding a microphone addresses an audience from a stage",
    900,
    1350,
  ),
  studentHeadphones: image(
    "student-headphones",
    "A student wearing headphones studies on a laptop",
    1200,
    800,
  ),
  travellersWhiteWall: image(
    "travellers-white-wall",
    "Two travellers with backpacks walk beside a white wall",
    1200,
    800,
  ),
  laboratorySamples: image(
    "laboratory-samples",
    "A scientist in gloves examines a sample in a laboratory",
    900,
    1349,
  ),
  engineeringTeam: image(
    "engineering-team",
    "Three students gather around a robotics project in a workshop",
    1200,
    800,
  ),
  officeTeam: image(
    "office-team",
    "Three colleagues review work on a laptop in an industrial office",
    900,
    1350,
  ),
  workshopAudience: image(
    "workshop-audience",
    "Participants seated in a bright studio follow a workshop",
    1200,
    800,
  ),
  lectureTheatre: image(
    "lecture-theatre",
    "Students in a wooden lecture theatre talk with their lecturer",
    1200,
    800,
  ),
  raisedHand: image(
    "raised-hand",
    "A participant in a yellow shirt raises a hand during a presentation",
    900,
    1348,
  ),
  discussionCircle: image(
    "discussion-circle",
    "Students sit in a circle for a classroom discussion",
    1200,
    800,
  ),
  seminarListening: image(
    "seminar-listening",
    "A participant in a checked shirt listens closely in a seminar",
    1200,
    800,
  ),
  campusStoneFacade: image(
    "campus-stone-facade",
    "The long stone facade and tower of a historic college",
    900,
    1200,
  ),
  campusDusk: image(
    "campus-dusk",
    "A collegiate gothic building seen across lawns at dusk",
    1200,
    800,
  ),
  campusBrickTower: image(
    "campus-brick-tower",
    "A red-brick university tower with a pointed roof",
    900,
    1350,
  ),
  campusYellowBuilding: image(
    "campus-yellow-building",
    "A yellow campus building behind a row of trees",
    1200,
    800,
  ),
  campusBrickGarden: image(
    "campus-brick-garden",
    "A brick campus building rising above a garden",
    900,
    1350,
  ),
  campusCourtyardLawn: image(
    "campus-courtyard-lawn",
    "Arched stone windows above a striped courtyard lawn",
    900,
    1350,
  ),
  campusRedModern: image(
    "campus-red-modern",
    "Red modern campus buildings above a line of trees",
    1200,
    800,
  ),
  campusGlassModern: image(
    "campus-glass-modern",
    "A contemporary glass campus building with a planted terrace",
    900,
    1125,
  ),
  libraryDome: image(
    "library-dome",
    "A circular library reading room with warm wooden galleries",
    1000,
    1158,
  ),
  libraryReadingRoom: image(
    "library-reading-room",
    "Tall windows light a classical library reading room",
    900,
    1200,
  ),
  libraryLongAisle: image(
    "library-long-aisle",
    "A long library aisle with warm lamps and arched shelving",
    900,
    1350,
  ),
  libraryDarkHall: image(
    "library-dark-hall",
    "A dark, long library hall lined with tall bookcases",
    1200,
    800,
  ),
  libraryGalleries: image(
    "library-galleries",
    "Rows of reading desks beneath the iron galleries of a library",
    900,
    1350,
  ),
  deskYellowNotebook: image(
    "desk-yellow-notebook",
    "An open notebook with yellow pages on a white desk",
    1200,
    800,
  ),
  deskGlassesNotebook: image(
    "desk-glasses-notebook",
    "A notebook, pen and glasses on a blue surface",
    900,
    1125,
  ),
  handsWriting: image(
    "hands-writing",
    "Hands writing a list in a notebook on a wooden table",
    1200,
    800,
  ),
  studentDrafting: image(
    "student-drafting",
    "A student concentrates on written work at a desk",
    1200,
    709,
  ),
  airportWindow: image(
    "airport-window",
    "A traveller with a suitcase looks out of an airport window",
    1200,
    800,
  ),
  airportFriends: image(
    "airport-friends",
    "Two travellers sit beside their suitcases and plan a trip",
    1200,
    800,
  ),
  studyNotes: image(
    "study-notes",
    "A desk covered with study notes, a laptop and sticky labels",
    1200,
    800,
  ),
  studentStepsLaptop: image(
    "student-steps-laptop",
    "A student with a backpack works on a laptop on outdoor steps",
    1200,
    800,
  ),
  deskBlueNotebook: image(
    "desk-blue-notebook",
    "A blue notebook and pen on a white table beside a wooden chair",
    1200,
    800,
  ),
  learnerHeadphones: image(
    "learner-headphones",
    "A learner with headphones smiles while following an online lesson",
    1200,
    800,
  ),
  pencilDrawing: image(
    "pencil-drawing",
    "A person writes on paper with a yellow pencil",
    1200,
    800,
  ),
  studentStaircase: image(
    "student-staircase",
    "A student carrying books stands on a staircase landing",
    900,
    1350,
  ),
  friendsReadingMap: image(
    "friends-reading-map",
    "Four friends with backpacks read a map in a town square",
    1200,
    675,
  ),
  studentHoodie: image(
    "student-hoodie",
    "A smiling student with a backpack stands beside a brick wall",
    900,
    1350,
  ),
  studentBackpackSmile: image(
    "student-backpack-smile",
    "A smiling student with a backpack stands beside a white wall",
    900,
    1350,
  ),
  twoGraduatesReading: image(
    "two-graduates-reading",
    "Two friends in traditional dress read together on campus steps",
    900,
    1350,
  ),
} as const satisfies Record<string, PublicImage>;

export type PreviewImageKey = keyof typeof previewImages;
