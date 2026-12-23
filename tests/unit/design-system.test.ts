import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  academicLevels,
  articleCategories,
  degreeTypes,
  discoveryCategories,
  fundingLabel,
  fundingTypes,
  learningCategories,
  opportunityCategories,
  primaryNavigation,
} from "../../src/shared/domain/taxonomy";

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(value.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function contrast(foreground: string, background: string): number {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function token(css: string, name: string): string {
  const match = css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match?.[1]) throw new Error(`Missing token ${name}`);
  return match[1].toLowerCase();
}

const css = readFileSync("app/globals.css", "utf8");

describe("design tokens", () => {
  it("uses the navy and gold stored in the original logo", () => {
    expect(token(css, "--brand-navy")).toBe("#1f2b5b");
    expect(token(css, "--brand-gold")).toBe("#f2aa1d");
    const logo = readFileSync("public/brand/the-scholar-logo.svg", "utf8").toLowerCase();
    expect(logo).toContain('fill="#1f2b5b"');
    expect(logo).toContain('fill="#f2aa1d"');
  });

  it("keeps text combinations at WCAG AA contrast", () => {
    const white = token(css, "--brand-background");
    const muted = token(css, "--brand-background-secondary");
    const navy = token(css, "--brand-navy");
    const gold = token(css, "--brand-gold");
    const text = token(css, "--brand-text");
    const secondary = token(css, "--brand-text-secondary");

    expect(contrast(text, white)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(secondary, white)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(secondary, muted)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(navy, white)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(white, navy)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(gold, navy)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(navy, gold)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token(css, "--foreground-muted-inverse"), navy)).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(token(css, "--success"), token(css, "--success-surface")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(token(css, "--warning"), token(css, "--warning-surface")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token(css, "--danger"), token(css, "--danger-surface"))).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(
      contrast(token(css, "--neutral-status"), token(css, "--neutral-status-surface")),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps control borders distinguishable from their backgrounds", () => {
    expect(contrast(token(css, "--border-strong"), "#ffffff")).toBeGreaterThanOrEqual(3);
    expect(contrast(token(css, "--border-strong"), "#f7f8fc")).toBeGreaterThanOrEqual(3);
  });

  it("records that gold text on white does not meet text contrast", () => {
    expect(contrast(token(css, "--brand-gold"), "#ffffff")).toBeLessThan(4.5);
  });
});

describe("approved taxonomy", () => {
  it("uses the approved discovery labels", () => {
    expect(discoveryCategories).toContain("Exchange Programs");
    expect(discoveryCategories).toContain("Research Opportunities");
    expect(discoveryCategories).not.toContain("Exchange");
    expect(discoveryCategories).not.toContain("Research");
  });

  it("keeps Undergraduate as an academic level and Bachelor's as a degree type", () => {
    expect(academicLevels).toContain("Undergraduate");
    expect(academicLevels).not.toContain("Bachelor's");
    expect(degreeTypes).toContain("Bachelor's");
  });

  it("displays missing funding as Unknown", () => {
    expect(fundingLabel(undefined)).toBe("Unknown");
    expect(fundingTypes).toContain("Unknown");
  });

  it("keeps the seven primary navigation links", () => {
    expect(primaryNavigation.map((item) => item.label)).toEqual([
      "Home",
      "Scholarships",
      "Opportunities",
      "Events",
      "Free Learning",
      "Resources",
      "About",
    ]);
  });

  it("keeps ten opportunity categories and initial learning and article categories", () => {
    expect(opportunityCategories).toHaveLength(10);
    expect(learningCategories.length).toBeGreaterThan(0);
    expect(articleCategories).toEqual([
      "Articles",
      "Guides",
      "Announcements",
      "Educational Resources",
    ]);
  });
});

describe("logo assets", () => {
  it("crops the logo SVG to the original artwork bounds", () => {
    const svg = readFileSync("public/brand/the-scholar-logo.svg", "utf8");
    expect(svg).toContain('viewBox="263.033 382.738 473.934 234.524"');
  });

  it("derives the mark without the wordmark glyphs", () => {
    const mark = readFileSync("public/brand/the-scholar-mark.svg", "utf8");
    expect(mark).not.toContain("<use");
    expect(mark.toLowerCase()).toContain("#1f2b5b");
    expect(mark.toLowerCase()).toContain("#f2aa1d");
  });
});
