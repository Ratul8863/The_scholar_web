/**
 * The design-system preview contains synthetic fixtures and is available only
 * during development and automated tests. Missing or unknown environments
 * keep the preview unavailable.
 */
export function isDesignSystemPreviewAvailable(environment: string | undefined): boolean {
  return environment === "development" || environment === "test";
}

export function isDesignSystemPreviewPath(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return normalized === "/design-system" || normalized.startsWith("/design-system/");
}
