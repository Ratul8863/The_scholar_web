import type { PublicImage } from "@/shared/domain/public-content";
import { previewImages, type PreviewImageKey } from "@/shared/content/preview-images";

/**
 * Preview photographs that depict a named university or library.
 * Use them only when the listing itself is about that place.
 * Source pages are recorded in docs/evidence/phase-02c/assets/image-sources.md.
 */
const namedPlaceImages: { key: PreviewImageKey; match: RegExp }[] = [
  { key: "campusStoneFacade", match: /\boxford\b/i },
  { key: "libraryDome", match: /\boxford\b/i },
  { key: "campusDusk", match: /\bmilwaukee\b/i },
  { key: "campusBrickTower", match: /\bmanchester\b/i },
  { key: "campusYellowBuilding", match: /j[oö]nk[oö]ping/i },
  { key: "campusBrickGarden", match: /\bucla\b|university of california,? los angeles/i },
  { key: "campusCourtyardLawn", match: /\bglasgow\b/i },
  { key: "libraryReadingRoom", match: /\badelaide\b/i },
  { key: "libraryDarkHall", match: /suzzallo|university of washington/i },
];

const namedPlaceKeys = new Set(namedPlaceImages.map((item) => item.key));

const scholarshipPool: PreviewImageKey[] = [
  "historicQuadrangle",
  "redBrickBuilding",
  "buildingByWater",
  "modernColonnade",
  "campusRedModern",
  "campusGlassModern",
  "libraryLongAisle",
  "libraryGalleries",
  "libraryReadingTable",
  "libraryStudyTogether",
  "lectureHall",
  "lectureTheatre",
  "studentCampusSteps",
  "scholarWithNotebook",
  "studentsCollaborating",
];

const laboratoryPool: PreviewImageKey[] = [
  "laboratorySamples",
  "researcherMicroscope",
  "engineeringTeam",
  "engineeringTeamPortrait",
];

const officePool: PreviewImageKey[] = [
  "officeTeam",
  "internWithLaptop",
  "professionalsCollaborating",
];

const opportunityPool: PreviewImageKey[] = [
  "studentsCollaborating",
  "lectureHall",
  "discussionCircle",
  "seminarListening",
  "studentCampusSteps",
  "scholarWithNotebook",
  "workshopAudience",
  "raisedHand",
];

const articlePool: PreviewImageKey[] = [
  "studentDrafting",
  "handsWriting",
  "studyNotes",
  "booksOnTable",
  "studentWriting",
  "libraryLongAisle",
  "deskYellowNotebook",
  "libraryReadingTable",
];

const eventPool: PreviewImageKey[] = [
  "speakerOnStage",
  "workshopAudience",
  "conferenceAudience",
  "seminarAudience",
];

export type ListingImageKind = "scholarship" | "internship" | "opportunity" | "event" | "article";

function poolFor(kind: ListingImageKind, text: string): PreviewImageKey[] {
  const haystack = text.toLowerCase();
  if (kind === "internship" || kind === "opportunity") {
    if (
      /physics|chemistry|biology|laboratory|research|engineering|computer|mathematics|quantum|science/.test(
        haystack,
      )
    ) {
      return laboratoryPool;
    }
    if (kind === "internship") return officePool;
    return opportunityPool;
  }
  if (kind === "event") return eventPool;
  if (kind === "article") return articlePool;
  return scholarshipPool;
}

function namedPlaceKey(text: string): PreviewImageKey | undefined {
  return namedPlaceImages.find((item) => item.match.test(text))?.key;
}

export function isNamedPlaceImage(key: PreviewImageKey): boolean {
  return namedPlaceKeys.has(key);
}

/** Chooses a preview photograph that does not show a different university from the listing. */
export function listingImage(input: {
  kind: ListingImageKind;
  index: number;
  text: string;
  preferred?: PreviewImageKey;
}): PublicImage {
  const place = namedPlaceKey(input.text);
  if (place) return previewImages[place];

  if (input.kind === "internship" || input.kind === "opportunity") {
    const pool = poolFor(input.kind, input.text);
    return previewImages[pool[input.index % pool.length]!];
  }

  if (input.preferred && !namedPlaceKeys.has(input.preferred)) {
    return previewImages[input.preferred];
  }

  const pool = poolFor(input.kind, input.text);
  return previewImages[pool[input.index % pool.length]!];
}
