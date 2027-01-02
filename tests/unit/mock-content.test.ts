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
  articlePath,
  degreeTypes,
  newsCategory,
  opportunityCategories,
} from "../../src/shared/domain/taxonomy";
import { articleRecords } from "../../src/modules/articles/mock/article-data";
import {
  ownerEventRecords,
  ownerInternshipRecords,
  ownerOpportunityRecords,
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
          expect.arrayContaining(["id", "type", "title", "summary", "slug", "href"]),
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
          "japanese-government-mext-scholarship-2027-embassy-recommendation",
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
    expect(
      homepage.events.some(
        (event) => event.slug === "career-readiness-and-linkedin-mastery-webinar-2026",
      ),
    ).toBe(true);
    expect(homepage.scholarships.length).toBeGreaterThan(0);
    expect(homepage.scholarships.length).toBeLessThanOrEqual(6);
    expect(
      homepage.scholarships.every((item) =>
        ownerScholarshipRecords.some((record) => record.slug === item.slug),
      ),
    ).toBe(true);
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

describe("news and resources", () => {
  async function articles(section?: string) {
    const result = await mockPublicContentQueries.listArticles({
      limit: 24,
      ...(section ? { section } : {}),
    });
    if (result.state !== "ok") throw new Error("Expected article list");
    return result.page.items;
  }

  it("lists News articles only under /news and the other articles only under /resources", async () => {
    const news = await articles("news");
    const resources = await articles("resources");
    expect(news.length).toBeGreaterThan(0);
    expect(resources.length).toBeGreaterThan(0);
    for (const item of news) {
      expect(item.category).toBe(newsCategory);
      expect(item.href).toBe(`/news/${item.slug}`);
    }
    for (const item of resources) {
      expect(item.category).not.toBe(newsCategory);
      expect(item.href).toBe(`/resources/${item.slug}`);
    }
    const all = await articles();
    expect(all).toHaveLength(news.length + resources.length);
    expect(new Set(all.map((item) => item.slug)).size).toBe(all.length);
  });

  it("gives every article record exactly one canonical path", () => {
    for (const record of articleRecords) {
      const path = articlePath(record.slug, record.category);
      expect(path).toBe(
        record.category === newsCategory ? `/news/${record.slug}` : `/resources/${record.slug}`,
      );
    }
    const slugs = articleRecords.map((record) => record.slug);
    const aliases = articleRecords.flatMap((record) => record.oldSlugs ?? []);
    expect(new Set([...slugs, ...aliases]).size).toBe(slugs.length + aliases.length);
  });

  it("rejects an unsupported section and hides draft news", async () => {
    expect((await mockPublicContentQueries.listArticles({ section: "blog" })).state).toBe(
      "invalid-filter",
    );
    expect((await mockPublicContentQueries.getArticleBySlug("sample-draft-news")).state).toBe(
      "not-found",
    );
    const news = await articles("news");
    expect(news.map((item) => item.slug)).not.toContain("sample-draft-news");
  });

  it("redirects an old news slug to the current slug", async () => {
    expect(await mockPublicContentQueries.getArticleBySlug("header-search-launch")).toEqual({
      state: "redirect",
      slug: "search-from-every-page",
    });
  });

  it("links search results and homepage resources to canonical paths", async () => {
    const search = await mockPublicContentQueries.searchPublicContent({
      q: "listings",
      type: "article",
      limit: 24,
    });
    if (search.state !== "typed") throw new Error("Expected typed results");
    expect(search.page.items.some((item) => item.href.startsWith("/news/"))).toBe(true);
    for (const item of search.page.items) {
      const record = articleRecords.find((candidate) => candidate.id === item.id)!;
      expect(item.href).toBe(articlePath(record.slug, record.category));
    }
    const homepage = await mockPublicContentQueries.getHomepage();
    for (const item of homepage.articles) expect(item.href.startsWith("/resources/")).toBe(true);
  });
});

describe("owner listing integrity", () => {
  const owner = [...ownerScholarshipRecords, ...ownerInternshipRecords, ...ownerOpportunityRecords];

  it("keeps the 16 calendar scholarships, 8 internships, 15 opportunities and 1 event", () => {
    expect(
      ownerScholarshipRecords.filter((record) => record.id.startsWith("sch-real-")),
    ).toHaveLength(0);
    expect(
      ownerScholarshipRecords.filter((record) => record.id.startsWith("sch-cal-")),
    ).toHaveLength(16);
    expect(ownerScholarshipRecords).toHaveLength(16);
    expect(ownerInternshipRecords).toHaveLength(8);
    expect(ownerOpportunityRecords).toHaveLength(15);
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
    for (const record of [...ownerInternshipRecords, ...ownerOpportunityRecords]) {
      expect(record.fundingDetails).toBeTruthy();
      expect(record.host).toBeTruthy();
      expect(record.duration).toBeTruthy();
      expect(record.nationalityNote).toBeTruthy();
    }
    expect(
      ownerOpportunityRecords.find((record) => record.slug === "hansen-leadership-institute-2027")
        ?.fundingType,
    ).toBe("Fully Funded");
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "global-undergraduate-exchange-program-global-ugrad-2027-28",
      )?.fundingType,
    ).toBe("Unknown");
    expect(
      ownerOpportunityRecords.find((record) => record.slug === "amgen-scholars-asia-program-2027")
        ?.category,
    ).toBe("Research Grants");
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "global-impact-fellowship-summer-2027",
      )?.deadline.opensAt,
    ).toBe("2027-01-18T00:00:00Z");
    expect(
      ownerOpportunityRecords
        .filter((record) => record.id >= "opp-real-014" && record.id <= "opp-real-018")
        .every(
          (record) =>
            record.category === "Research Grants" && record.fundingType !== "Fully Funded",
        ),
    ).toBe(true);
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "international-summer-program-2027-university-of-osaka",
      )?.deadline.deadlineAt,
    ).toBe("2027-01-08T00:00:00Z");
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "asci-international-summer-research-programme-2027",
      )?.deadline.opensAt,
    ).toBe("2027-01-07T00:00:00Z");
    expect(
      ownerOpportunityRecords
        .filter((record) => record.category === "Leadership Programs")
        .every((record) => record.fundingType !== "Fully Funded"),
    ).toBe(true);
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "friends-forever-international-global-immersion-2027",
      )?.deadline.mode,
    ).toBe("ROLLING");
    expect(
      ownerOpportunityRecords.find(
        (record) => record.slug === "sister-cities-international-youth-leadership-summit-2027",
      )?.documents,
    ).toBeUndefined();
    expect(ownerEventRecords[0]?.recordingUrl).toContain("youtu.be/RvPTJwrmLnQ");
    expect(ownerEventRecords[0]?.startsAt).toBe("2026-12-18T14:00:00Z");
    expect(ownerEventRecords[0]?.timezone).toBe("Asia/Dhaka");
    expect(ownerEventRecords[0]?.format).toBe("ONLINE");
    expect(ownerEventRecords[0]?.venue).toBe("Google Meet");
    expect(ownerEventRecords[0]?.status).toBe("completed");
    expect(ownerEventRecords[0]?.endsAt).toBeUndefined();
    expect(ownerEventRecords[0]?.speakers.map((speaker) => speaker.name)).toEqual([
      "Aitijya Sarkar",
      "Shraboni Das Shormi",
    ]);
    expect(ownerEventRecords[0]?.image?.src).toBe(
      "/media/events/career-readiness-and-linkedin-mastery-webinar-2026.jpg",
    );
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
