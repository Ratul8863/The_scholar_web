import { describe, expect, it } from "vitest";
import { mockPublicContentQueries } from "../../src/modules/catalog/mock/mock-provider";
import { isMockContentAllowed } from "../../src/server/mock-content";
import { parseNewsletterStatus } from "../../src/modules/newsletter/presentation/newsletter-form";
import { unavailablePublicContentQueries } from "../../src/modules/catalog/application/unavailable-provider";
import { InvalidCursorError, paginate, queryFingerprint } from "../../src/shared/domain/pagination";
import {
  discoveryDestinations,
  learningTypeQuerySlugs,
  opportunityCategoryDisplayLabel,
  opportunityCategoryQuerySlugs,
} from "../../src/shared/domain/query-slugs";
import { searchContentTypes } from "../../src/shared/domain/public-content";
import {
  academicLevels,
  degreeTypes,
  opportunityCategories,
} from "../../src/shared/domain/taxonomy";
import {
  ownerEventRecords,
  ownerInternshipRecords,
  ownerScholarshipRecords,
} from "../../src/modules/catalog/content/owner-listings";

describe("mock content availability", () => {
  it.each(["development", "test"])("allows mock content in %s when explicitly enabled", (env) => {
    expect(isMockContentAllowed(env, "true")).toBe(true);
  });

  it.each([
    ["staging", "true"],
    ["production", "true"],
    [undefined, "true"],
    ["", "true"],
    ["Production", "true"],
    ["development", undefined],
    ["development", "false"],
    ["development", "TRUE"],
    ["test", "1"],
  ])("fails closed for ENVIRONMENT=%s and MOCK_CONTENT_ENABLED=%s", (env, flag) => {
    expect(isMockContentAllowed(env, flag)).toBe(false);
  });

  it("returns no synthetic homepage content from the unavailable provider", async () => {
    const homepage = await unavailablePublicContentQueries.getHomepage();
    expect(homepage.heroSlides).toEqual([]);
    expect(homepage.opportunities).toEqual([]);
    expect(homepage.scholarships).toEqual([]);
    expect(homepage.events).toEqual([]);
    expect(homepage.learning).toEqual([]);
    expect(homepage.articles).toEqual([]);
    expect(homepage.advertisements).toEqual({ banner: null, secondary: null });
    expect(await unavailablePublicContentQueries.getAdvertisement("homepage-banner")).toBeNull();
    expect(await unavailablePublicContentQueries.listScholarships({})).toEqual({
      state: "unavailable",
    });
  });
});

describe("cursor pagination lookahead", () => {
  const items = Array.from({ length: 7 }, (_, index) => ({ id: `item-${index + 1}` }));
  const fingerprint = queryFingerprint({ type: "scholarships" });

  it("starts the next page with the withheld lookahead item and has no gaps or duplicates", () => {
    const first = paginate(items, { limit: 3, fingerprint });
    expect(first.items.map((item) => item.id)).toEqual(["item-1", "item-2", "item-3"]);
    expect(first.hasMore).toBe(true);

    const second = paginate(items, { limit: 3, fingerprint, cursor: first.nextCursor! });
    expect(second.items[0]?.id).toBe("item-4");
    const third = paginate(items, { limit: 3, fingerprint, cursor: second.nextCursor! });
    expect(third.items.map((item) => item.id)).toEqual(["item-7"]);
    expect(third.hasMore).toBe(false);
    expect(third.nextCursor).toBeNull();

    const all = [...first.items, ...second.items, ...third.items].map((item) => item.id);
    expect(all).toEqual(items.map((item) => item.id));
  });

  it("removes duplicate identifiers", () => {
    const result = paginate([{ id: "a" }, { id: "a" }, { id: "b" }], { fingerprint });
    expect(result.items.map((item) => item.id)).toEqual(["a", "b"]);
  });

  it("rejects a cursor issued for different filters and malformed cursors", () => {
    const first = paginate(items, { limit: 3, fingerprint });
    expect(() =>
      paginate(items, {
        limit: 3,
        fingerprint: queryFingerprint({ type: "opportunities" }),
        cursor: first.nextCursor!,
      }),
    ).toThrow(InvalidCursorError);
    expect(() => paginate(items, { fingerprint, cursor: "not-a-cursor" })).toThrow(
      InvalidCursorError,
    );
  });
});

describe("mock public search", () => {
  it("returns up to three results per content type on the All tab", async () => {
    const result = await mockPublicContentQueries.searchPublicContent({ q: "scholarship" });
    expect(result.state).toBe("grouped");
    if (result.state !== "grouped") return;
    expect(result.groups.map((group) => group.type)).toEqual([...searchContentTypes]);
    for (const group of result.groups) {
      expect(group.items.length).toBeLessThanOrEqual(3);
      for (const item of group.items) {
        expect(item.type).toBe(group.type);
        expect(Object.keys(item).sort()).toEqual(
          expect.arrayContaining(["id", "type", "title", "summary", "slug"]),
        );
        expect(item).not.toHaveProperty("text");
      }
    }
  });

  it("paginates an individual type tab with a cursor", async () => {
    const first = await mockPublicContentQueries.searchPublicContent({
      q: "scholarship",
      type: "scholarship",
      limit: 2,
    });
    expect(first.state).toBe("typed");
    if (first.state !== "typed") return;
    expect(first.page.items).toHaveLength(2);
    expect(first.page.hasMore).toBe(true);
    const second = await mockPublicContentQueries.searchPublicContent({
      q: "scholarship",
      type: "scholarship",
      limit: 2,
      cursor: first.page.nextCursor!,
    });
    if (second.state !== "typed") throw new Error("Expected typed results");
    const ids = new Set(first.page.items.map((item) => item.id));
    for (const item of second.page.items) expect(ids.has(item.id)).toBe(false);
  });

  it("validates query length and reports the unavailable demonstration", async () => {
    expect((await mockPublicContentQueries.searchPublicContent({ q: "a" })).state).toBe(
      "invalid-query",
    );
    expect(
      (await mockPublicContentQueries.searchPublicContent({ q: "unavailable-preview" })).state,
    ).toBe("unavailable");
  });
});

describe("mock listings and visibility", () => {
  it("maps deadlineFrom and deadlineTo filters and rejects invalid ranges", async () => {
    const valid = await mockPublicContentQueries.listScholarships({
      deadlineFrom: "2027-01-01",
      deadlineTo: "2027-12-31",
    });
    expect(valid.state).toBe("ok");
    const reversed = await mockPublicContentQueries.listScholarships({
      deadlineFrom: "2027-12-31",
      deadlineTo: "2027-01-01",
    });
    expect(reversed.state).toBe("invalid-filter");
    const malformed = await mockPublicContentQueries.listScholarships({ deadlineFrom: "soon" });
    expect(malformed.state).toBe("invalid-filter");
  });

  it("rejects unsupported filter values", async () => {
    const result = await mockPublicContentQueries.listOpportunities({
      category: "unknown-category",
    });
    expect(result.state).toBe("invalid-filter");
  });

  it("hides draft and archived records from slug lookup and redirects old slugs", async () => {
    expect(
      (await mockPublicContentQueries.getScholarshipBySlug("sample-closing-scholarship-old")).state,
    ).toBe("not-found");
    expect(
      (
        await mockPublicContentQueries.getScholarshipBySlug(
          "japanese-government-mext-scholarship-monbukagakusho-scholarship",
        )
      ).state,
    ).toBe("found");
    const list = await mockPublicContentQueries.listScholarships({ limit: 24 });
    if (list.state !== "ok") throw new Error("Expected scholarship list");
    const slugs = list.page.items.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("supplies homepage content and advertisement scenarios", async () => {
    const homepage = await mockPublicContentQueries.getHomepage();
    expect(homepage.heroSlides.length).toBeGreaterThan(0);
    expect(homepage.opportunities.length).toBeGreaterThan(0);
    expect(homepage.opportunities.length).toBeLessThanOrEqual(6);
    expect(homepage.events.length).toBeLessThanOrEqual(4);
    expect(homepage.scholarships.length).toBeLessThanOrEqual(6);
    expect(homepage.learning.length).toBeLessThanOrEqual(4);
    expect(homepage.articles.length).toBeLessThanOrEqual(4);
    expect(homepage.advertisements.banner?.placement).toBe("homepage-banner");
    expect(homepage.advertisements.secondary).toBeNull();

    const inactive = await mockPublicContentQueries.getHomepage({ advertisements: "inactive" });
    expect(inactive.advertisements.banner).toBeNull();
    const secondary = await mockPublicContentQueries.getHomepage({ advertisements: "secondary" });
    expect(secondary.advertisements.secondary?.placement).toBe("homepage-secondary");
  });

  it("places Bangladesh first in globe results when Bangladesh has active listings", async () => {
    const globe = await mockPublicContentQueries.getGlobeCountries();
    const bangladesh = globe.countries.find((country) => country.iso2 === "BD");
    if (bangladesh) expect(globe.countries[0]?.iso2).toBe("BD");
    else expect(globe.countries.length).toBeGreaterThan(0);
  });
});

describe("owner listing integrity", () => {
  const owner = [...ownerScholarshipRecords, ...ownerInternshipRecords];

  it("keeps all 110 source scholarships, 16 calendar scholarships, 8 internships and 1 event", () => {
    expect(
      ownerScholarshipRecords.filter((record) => record.id.startsWith("sch-real-")),
    ).toHaveLength(110);
    expect(
      ownerScholarshipRecords.filter((record) => record.id.startsWith("sch-cal-")),
    ).toHaveLength(16);
    expect(ownerScholarshipRecords).toHaveLength(126);
    expect(ownerInternshipRecords).toHaveLength(8);
    expect(ownerEventRecords).toHaveLength(1);
    expect(new Set(owner.map((record) => record.slug)).size).toBe(owner.length);
    expect(new Set(ownerEventRecords.map((record) => record.slug)).size).toBe(1);
  });

  it("keeps every owner listing unverified, without invented links", () => {
    for (const record of owner) {
      expect(record.synthetic).toBe(false);
      expect(record.verification.status).toBe("NEEDS_REVIEW");
      expect(record.verification).not.toHaveProperty("verifiedAt");
      if (record.id.startsWith("sch-cal-")) {
        expect(record.officialUrl).toMatch(/^https:\/\//);
        expect(record.sourceUrl).toMatch(/^https:\/\//);
      } else {
        expect(record.officialUrl).toBe("");
        expect(record.sourceUrl).toBe("");
      }
    }
    for (const record of ownerInternshipRecords) {
      expect(record.fundingDetails).toBeTruthy();
      expect(record.host).toBeTruthy();
      expect(record.duration).toBeTruthy();
      expect(record.nationalityNote).toBeTruthy();
    }
    expect(ownerEventRecords[0]?.recordingUrl).toContain("youtu.be/RvPTJwrmLnQ");
    expect(ownerEventRecords[0]?.startsAt).toBeUndefined();
  });

  it("keeps owner listings out of production and staging", () => {
    expect(isMockContentAllowed("production", "true")).toBe(false);
    expect(isMockContentAllowed("staging", "true")).toBe(false);
  });
});

describe("newsletter preview status", () => {
  it.each([
    "invalid",
    "invalid-email",
    "invalid-consent",
    "success",
    "error",
    "unavailable",
  ] as const)("recognizes the %s status", (status) => {
    expect(parseNewsletterStatus(status)).toBe(status);
  });

  it("ignores unknown status values", () => {
    expect(parseNewsletterStatus("unknown")).toBeUndefined();
    expect(parseNewsletterStatus(undefined)).toBeUndefined();
    expect(parseNewsletterStatus("toString")).toBeUndefined();
  });
});

describe("taxonomy query slugs", () => {
  it("uses approved discovery destinations", () => {
    expect(discoveryDestinations.Conferences).toBe("/opportunities?category=conferences");
    expect(discoveryDestinations["Online Learning"]).toBe("/learning?type=course");
    expect(discoveryDestinations["Exchange Programs"]).toBe(
      "/opportunities?category=exchange-programs",
    );
    expect(discoveryDestinations["Research Opportunities"]).toBe(
      "/opportunities?category=research-grants",
    );
  });

  it("maps slugs back to approved taxonomy values", () => {
    expect(opportunityCategoryQuerySlugs.conferences).toBe("Conferences");
    expect(opportunityCategoryQuerySlugs["research-grants"]).toBe("Research Grants");
    expect(Object.values(opportunityCategoryQuerySlugs).sort()).toEqual(
      [...opportunityCategories].sort(),
    );
    expect(learningTypeQuerySlugs.course).toBe("Course");
    expect(opportunityCategoryDisplayLabel("Research Grants")).toBe("Research Opportunities");
    expect(academicLevels).toContain("Undergraduate");
    expect(degreeTypes).toContain("Bachelor's");
    expect(academicLevels).not.toContain("Bachelor's");
  });
});
