import "server-only";

export type CountryRecord = {
  iso2: string;
  name: string;
  lat: number;
  lng: number;
  active: boolean;
};

/** Reference geography used to position globe markers. Coordinates do not represent opportunity claims. */
export const countries: CountryRecord[] = [
  { iso2: "BD", name: "Bangladesh", lat: 23.68, lng: 90.36, active: true },
  { iso2: "GB", name: "United Kingdom", lat: 54.0, lng: -2.0, active: true },
  { iso2: "DE", name: "Germany", lat: 51.17, lng: 10.45, active: true },
  { iso2: "CA", name: "Canada", lat: 56.13, lng: -106.35, active: true },
  { iso2: "AU", name: "Australia", lat: -25.27, lng: 133.78, active: true },
  { iso2: "JP", name: "Japan", lat: 36.2, lng: 138.25, active: true },
  { iso2: "NL", name: "Netherlands", lat: 52.13, lng: 5.29, active: true },
  { iso2: "SE", name: "Sweden", lat: 60.13, lng: 18.64, active: true },
  { iso2: "US", name: "United States", lat: 39.83, lng: -98.58, active: true },
  { iso2: "KR", name: "South Korea", lat: 35.91, lng: 127.77, active: true },
  { iso2: "FR", name: "France", lat: 46.23, lng: 2.21, active: true },
  { iso2: "MY", name: "Malaysia", lat: 4.21, lng: 101.98, active: true },
  { iso2: "IN", name: "India", lat: 20.59, lng: 78.96, active: true },
  { iso2: "NZ", name: "New Zealand", lat: -40.9, lng: 174.89, active: true },
  { iso2: "CN", name: "China", lat: 35.86, lng: 104.2, active: true },
  { iso2: "TW", name: "Taiwan", lat: 23.7, lng: 120.96, active: true },
  { iso2: "HK", name: "Hong Kong", lat: 22.32, lng: 114.17, active: true },
  { iso2: "TH", name: "Thailand", lat: 15.87, lng: 100.99, active: true },
  { iso2: "BN", name: "Brunei", lat: 4.54, lng: 114.73, active: true },
  { iso2: "TR", name: "Türkiye", lat: 38.96, lng: 35.24, active: true },
  { iso2: "HU", name: "Hungary", lat: 47.16, lng: 19.5, active: true },
  { iso2: "CH", name: "Switzerland", lat: 46.82, lng: 8.23, active: true },
  { iso2: "BE", name: "Belgium", lat: 50.5, lng: 4.47, active: true },
  { iso2: "IT", name: "Italy", lat: 41.87, lng: 12.57, active: true },
  { iso2: "RO", name: "Romania", lat: 45.94, lng: 24.97, active: true },
  { iso2: "SG", name: "Singapore", lat: 1.35, lng: 103.82, active: true },
  { iso2: "SA", name: "Saudi Arabia", lat: 23.89, lng: 45.08, active: true },
  { iso2: "IL", name: "Israel", lat: 31.05, lng: 34.85, active: true },
  { iso2: "FI", name: "Finland", lat: 61.92, lng: 25.75, active: true },
  { iso2: "LV", name: "Latvia", lat: 56.88, lng: 24.6, active: true },
];

export function countryByIso2(iso2: string): CountryRecord | undefined {
  return countries.find((country) => country.iso2 === iso2);
}

/** Fictional organizations. Slugs are stable identifiers used by filters and tests. */
export const organizations = [
  { slug: "sample-university", name: "Ashcombe University", country: "GB", type: "UNIVERSITY" },
  {
    slug: "northbridge-institute",
    name: "Northbridge Institute",
    country: "CA",
    type: "UNIVERSITY",
  },
  { slug: "meridian-college", name: "Meridian College", country: "AU", type: "UNIVERSITY" },
  { slug: "lakeside-university", name: "Lakeside University", country: "DE", type: "UNIVERSITY" },
  {
    slug: "harbour-institute",
    name: "Harbour Institute of Learning",
    country: "NL",
    type: "UNIVERSITY",
  },
  {
    slug: "example-foundation",
    name: "Shapla Bridge Foundation",
    country: "BD",
    type: "OTHER",
  },
  {
    slug: "sample-research-council",
    name: "Norrholm Research Council",
    country: "SE",
    type: "OTHER",
  },
  {
    slug: "fictional-exchange-network",
    name: "Kitahama Exchange Network",
    country: "JP",
    type: "OTHER",
  },
] as const;

export const subjects = [
  { slug: "engineering", name: "Engineering" },
  { slug: "computer-science", name: "Computer Science" },
  { slug: "business", name: "Business" },
  { slug: "public-health", name: "Public Health" },
  { slug: "environmental-science", name: "Environmental Science" },
  { slug: "social-sciences", name: "Social Sciences" },
  { slug: "arts-and-humanities", name: "Arts and Humanities" },
  { slug: "education", name: "Education" },
  { slug: "physics", name: "Physics" },
  { slug: "mathematics", name: "Mathematics" },
  { slug: "biology", name: "Biology" },
  { slug: "chemistry", name: "Chemistry" },
] as const;
