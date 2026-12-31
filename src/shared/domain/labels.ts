/**
 * Joins an organization and a place for display.
 * The place is left out when the organization name already ends with it,
 * as in "Government of Japan" or "Honjo International Scholarship Foundation, Japan".
 */
export function organizationWithPlace(organization: string, place: string): string {
  const name = organization.trim();
  const where = place.trim();
  if (!where) return name;
  if (!name) return where;
  const normalize = (value: string) => value.toLowerCase().replace(/[\s.,]+$/, "");
  if (normalize(name).endsWith(normalize(where))) return name;
  return `${name}, ${where}`;
}
