import type { Page } from "@/shared/domain/public-content";

export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 24;

type CursorPayload = {
  /** Fingerprint of the normalized query, filters and sort. */
  f: string;
  /** Index of the first item on the page identified by this cursor. */
  i: number;
};

export class InvalidCursorError extends Error {
  constructor() {
    super("The pagination cursor is invalid for this query.");
    this.name = "InvalidCursorError";
  }
}

export function queryFingerprint(parts: Record<string, unknown>): string {
  const normalized = Object.keys(parts)
    .sort()
    .filter((key) => parts[key] !== undefined && parts[key] !== "")
    .map((key) => {
      const value = parts[key];
      const text = Array.isArray(value) ? [...value].map(String).sort().join(",") : String(value);
      return `${key}=${text}`;
    })
    .join("&");
  return Buffer.from(normalized).toString("base64url");
}

function encodeCursor(payload: CursorPayload): string {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

function decodeCursor(cursor: string, fingerprint: string): number {
  try {
    const parsed = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as CursorPayload;
    if (parsed.f !== fingerprint || !Number.isInteger(parsed.i) || parsed.i < 0) {
      throw new InvalidCursorError();
    }
    return parsed.i;
  } catch {
    throw new InvalidCursorError();
  }
}

export function normalizePageSize(limit: number | undefined, fallback = DEFAULT_PAGE_SIZE): number {
  if (limit === undefined || !Number.isFinite(limit)) return fallback;
  return Math.min(MAX_PAGE_SIZE, Math.max(1, Math.trunc(limit)));
}

export type PaginatedResult<T> = Page<T> & {
  previousCursor: string | null;
};

/**
 * Cursor pagination over an ordered, deduplicated list.
 *
 * One additional item beyond the page is inspected to determine hasMore and is
 * not returned on the current page. The next cursor starts at that withheld
 * item, which follows the lookahead placement described by BR-41.
 * A cursor issued for a different query or filter set is rejected.
 */
export function paginate<T extends { id: string }>(
  ordered: readonly T[],
  options: { cursor?: string | undefined; limit?: number | undefined; fingerprint: string },
): PaginatedResult<T> {
  const seen = new Set<string>();
  const unique = ordered.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });

  const pageSize = normalizePageSize(options.limit);
  const start = options.cursor ? decodeCursor(options.cursor, options.fingerprint) : 0;
  if (start > unique.length) throw new InvalidCursorError();

  const items = unique.slice(start, start + pageSize);
  const lookaheadIndex = start + pageSize;
  const hasMore = lookaheadIndex < unique.length;
  const previousStart = start - pageSize;

  return {
    items,
    nextCursor: hasMore ? encodeCursor({ f: options.fingerprint, i: lookaheadIndex }) : null,
    previousCursor:
      start > 0 ? encodeCursor({ f: options.fingerprint, i: Math.max(0, previousStart) }) : null,
    pageSize,
    hasMore,
    count: unique.length,
  };
}
