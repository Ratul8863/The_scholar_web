import type { ListQuery } from "@/modules/catalog/application/public-queries";

export type SearchParams = Record<string, string | string[] | undefined>;

export function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Converts URL search parameters into the list query shape, preserving repeated keys. */
export function toListQuery(params: SearchParams): ListQuery {
  const query: ListQuery = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (key === "limit") {
      const parsed = Number(firstParam(value));
      if (Number.isFinite(parsed)) query.limit = parsed;
      else query.limit = Number.NaN;
      continue;
    }
    query[key] = value;
  }
  return query;
}

export function paramValues(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.flatMap((item) => item.split(",")).filter(Boolean);
}

export function buildHref(
  path: string,
  params: SearchParams,
  changes: Record<string, string | string[] | null | undefined> = {},
  options: { keepCursor?: boolean; hash?: string } = {},
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (key === "cursor" && !options.keepCursor) continue;
    if (key in changes) continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== "") search.append(key, item);
    }
  }
  for (const [key, value] of Object.entries(changes)) {
    if (value === null || value === undefined || value === "") continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== "") search.append(key, item);
    }
  }
  const query = search.toString();
  return `${path}${query ? `?${query}` : ""}${options.hash ?? ""}`;
}

export function advertisementScenario(params: SearchParams): "default" | "inactive" {
  return firstParam(params.ads) === "inactive" ? "inactive" : "default";
}
