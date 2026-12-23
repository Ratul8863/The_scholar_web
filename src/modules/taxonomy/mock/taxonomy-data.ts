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
] as const;
