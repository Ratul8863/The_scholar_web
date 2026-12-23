export const globeFilterValues = [
  "ALL",
  "scholarships",
  "internships",
  "fellowships",
  "research",
  "events",
  "other",
] as const;

export type GlobeFilter = (typeof globeFilterValues)[number];

export function normalizeGlobeFilter(type: string | undefined): GlobeFilter {
  if (!type) return "ALL";
  const match = globeFilterValues.find((value) => value.toLowerCase() === type.toLowerCase());
  return match ?? "ALL";
}
