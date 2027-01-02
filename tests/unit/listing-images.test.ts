import { describe, expect, it } from "vitest";
import {
  ownerEventRecords,
  ownerInternshipRecords,
  ownerOpportunityRecords,
  ownerScholarshipRecords,
} from "../../src/modules/catalog/content/owner-listings";
import { listingImage } from "../../src/shared/content/listing-images";
import { previewImages } from "../../src/shared/content/preview-images";

const namedPlaceSrc = [
  previewImages.campusStoneFacade.src,
  previewImages.libraryDome.src,
  previewImages.campusDusk.src,
  previewImages.campusBrickTower.src,
  previewImages.campusYellowBuilding.src,
  previewImages.campusBrickGarden.src,
  previewImages.campusCourtyardLawn.src,
  previewImages.libraryReadingRoom.src,
  previewImages.libraryDarkHall.src,
  previewImages.tsinghuaCampus.src,
  previewImages.osakaUniversityCampus.src,
  previewImages.aaltoCampus.src,
  previewImages.usdWarrenHall.src,
  previewImages.oistCampus.src,
  previewImages.kaustCampus.src,
  previewImages.nusUniversityHall.src,
  previewImages.harvardCampus.src,
];

describe("listing photographs", () => {
  it("does not put a named university photograph on an unrelated owner listing", () => {
    for (const record of [
      ...ownerScholarshipRecords,
      ...ownerInternshipRecords,
      ...ownerOpportunityRecords,
      ...ownerEventRecords,
    ]) {
      const identity = [
        record.title,
        "organization" in record ? record.organization.name : record.organizer,
        "host" in record ? (record.host ?? "") : "",
        "destination" in record ? record.destination : "",
        "location" in record ? (record.location ?? "") : "",
      ].join(" ");
      if (
        /\boxford\b|tsinghua|university of osaka|osaka university|\baalto\b|university of san diego|\boist\b|okinawa institute|\bkaust\b|king abdullah university|national university of singapore|\bnus\b|iris@nus|\bharvard\b/i.test(
          identity,
        )
      ) {
        continue;
      }
      expect(namedPlaceSrc).not.toContain(record.image?.src);
    }
  });

  it("keeps a named university photograph when the listing is about that place", () => {
    expect(
      listingImage({
        kind: "scholarship",
        index: 0,
        text: "Rhodes Scholarship, University of Oxford",
        preferred: "campusCourtyardLawn",
      }).src,
    ).toBe(previewImages.campusStoneFacade.src);
  });

  it("matches owner opportunity photographs to the listing subject", () => {
    const unicef = ownerInternshipRecords.find(
      (record) => record.slug === "unicef-global-internship-programme",
    );
    const cern = ownerInternshipRecords.find((record) =>
      record.slug.startsWith("cern-summer-student-programme"),
    );
    const openClassroom = ownerOpportunityRecords.find(
      (record) => record.slug === "hansen-leadership-institute-2027",
    );
    expect(unicef?.image?.src).toBe(previewImages.unicefTentClassroom.src);
    expect(cern?.image?.src).toBe(previewImages.physicsLabStudents.src);
    expect(openClassroom?.image?.src).toBe(previewImages.usdWarrenHall.src);
    expect(cern?.image?.src).not.toBe(unicef?.image?.src);
  });

  it("uses a Japan campus photograph for a Japan scholarship", () => {
    const mext = ownerScholarshipRecords.find((record) =>
      record.slug.startsWith("japanese-government-mext-scholarship"),
    );
    expect([previewImages.tokyoUniversity.src, previewImages.japanCampusHouse.src]).toContain(
      mext?.image?.src,
    );
    const chevening = ownerScholarshipRecords.find((record) =>
      record.slug.startsWith("chevening-scholarship"),
    );
    const hungary = ownerScholarshipRecords.find((record) =>
      record.slug.startsWith("stipendium-hungaricum"),
    );
    const turkiye = ownerScholarshipRecords.find((record) =>
      record.slug.startsWith("turkiye-scholarships"),
    );
    const cgs = ownerScholarshipRecords.find((record) =>
      record.slug.startsWith("chinese-government-scholarship"),
    );
    expect(chevening?.image?.src).toBe(previewImages.uclCruciform.src);
    expect(hungary?.image?.src).toBe(previewImages.hungaryDebrecenUniversity.src);
    expect(turkiye?.image?.src).toBe(previewImages.istanbulCampus.src);
    expect(cgs?.image?.src).toBe(previewImages.chinaUniversity.src);
    expect(chevening?.image?.src).not.toBe(previewImages.redBrickBuilding.src);
  });

  it("keeps Japan and United States scholarship photographs unique within each country", () => {
    const japan = ownerScholarshipRecords.filter((record) => record.country?.iso2 === "JP");
    const unitedStates = ownerScholarshipRecords.filter((record) => record.country?.iso2 === "US");
    expect(new Set(japan.map((record) => record.image?.src)).size).toBe(japan.length);
    expect(new Set(unitedStates.map((record) => record.image?.src)).size).toBe(unitedStates.length);
  });
});
