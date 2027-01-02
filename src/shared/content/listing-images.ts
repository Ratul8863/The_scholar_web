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
  { key: "tsinghuaCampus", match: /\btsinghua\b/i },
  { key: "osakaUniversityCampus", match: /university of osaka|\bosaka university\b/i },
  { key: "aaltoCampus", match: /\baalto\b/i },
  { key: "usdWarrenHall", match: /university of san diego/i },
  { key: "oistCampus", match: /\boist\b|okinawa institute of science and technology/i },
  { key: "kaustCampus", match: /\bkaust\b|king abdullah university of science and technology/i },
  {
    key: "nusUniversityHall",
    match: /national university of singapore|\bnus\b|iris@nus/i,
  },
  { key: "harvardCampus", match: /\bharvard\b/i },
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

const destinationPools: { match: RegExp; keys: PreviewImageKey[] }[] = [
  {
    match: /\bjapan\b/i,
    keys: ["tokyoUniversity", "japanCampusHouse"],
  },
  { match: /\bchina\b/i, keys: ["chinaUniversity"] },
  {
    match: /south korea|\bkorea\b/i,
    keys: ["seoulCampus", "modernColonnade", "campusGlassModern"],
  },
  { match: /\bmalaysia\b/i, keys: ["tropicalCampus"] },
  { match: /\bsingapore\b/i, keys: ["tropicalCampus"] },
  { match: /hong kong/i, keys: ["hongKongCollege", "libraryLongAisle", "campusGlassModern"] },
  {
    match: /t[uü]rkiye|\bturkey\b/i,
    keys: ["istanbulCampus"],
  },
  { match: /\btaiwan\b/i, keys: ["tropicalCampus", "libraryReadingTable"] },
  { match: /\bthailand\b/i, keys: ["tropicalCampus"] },
  {
    match: /united states|\busa\b|\bu\.s\./i,
    keys: ["stanfordCampus", "uncCampus", "floridaCampus", "lectureRoom"],
  },
  {
    match: /united kingdom|\bengland\b|\bbritain\b/i,
    keys: ["uclCruciform", "imperialCollegeLondon"],
  },
  { match: /\bcanada\b/i, keys: ["libraryGalleries", "modernColonnade"] },
  { match: /\bbrunei\b/i, keys: ["tropicalCampus"] },
  { match: /\baustralia\b/i, keys: ["melbourneCampus"] },
  { match: /\bhungary\b/i, keys: ["hungaryDebrecenUniversity"] },
  {
    match:
      /\bgermany\b|\bfrance\b|\bswitzerland\b|\bsweden\b|\bbelgium\b|\bitaly\b|\bromania\b|europe/i,
    keys: ["sorbonneParis"],
  },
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

function destinationPool(text: string): PreviewImageKey[] | undefined {
  const pool = destinationPools.find((item) => item.match.test(text))?.keys;
  return pool && pool.length > 0 ? pool : undefined;
}

function destinationKey(text: string, index: number): PreviewImageKey | undefined {
  const pool = destinationPool(text);
  if (!pool) return undefined;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return pool[((hash >>> 0) + index) % pool.length];
}

export function isNamedPlaceImage(key: PreviewImageKey): boolean {
  return namedPlaceKeys.has(key);
}

/** Chooses a photograph that matches the listing subject and does not show a different university. */
export function listingImage(input: {
  kind: ListingImageKind;
  index: number;
  text: string;
  preferred?: PreviewImageKey;
}): PublicImage {
  const place = namedPlaceKey(input.text);
  if (place) return previewImages[place];

  if (
    (input.kind === "internship" || input.kind === "opportunity") &&
    input.preferred &&
    !namedPlaceKeys.has(input.preferred)
  ) {
    return previewImages[input.preferred];
  }

  if (input.kind === "scholarship") {
    const pool = destinationPool(input.text);
    if (pool) {
      if (input.preferred && pool.includes(input.preferred)) {
        return previewImages[input.preferred];
      }
      const destination = destinationKey(input.text, input.index);
      if (destination) return previewImages[destination];
    }
  }

  if (input.preferred && !namedPlaceKeys.has(input.preferred)) {
    return previewImages[input.preferred];
  }

  const pool = poolFor(input.kind, input.text);
  return previewImages[pool[input.index % pool.length]!];
}
