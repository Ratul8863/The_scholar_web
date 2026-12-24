import { getPublicContentQueries } from "@/server/public-content";
import { searchContentTypes } from "@/shared/domain/public-content";

const headers = {
  "Cache-Control": "no-store",
};

function requestId(): string {
  return crypto.randomUUID();
}

function errorResponse(
  status: number,
  code: string,
  message: string,
  fields?: Record<string, string>,
): Response {
  return Response.json(
    {
      ok: false,
      error: { code, message, ...(fields ? { fields } : {}) },
      requestId: requestId(),
    },
    { status, headers },
  );
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.trim() ?? "";
  const type = url.searchParams.get("type") ?? undefined;
  const cursor = url.searchParams.get("cursor") ?? undefined;
  const limitValue = url.searchParams.get("limit");
  const limit = limitValue === null ? undefined : Number(limitValue);

  if (q.length < 2 || q.length > 100) {
    return errorResponse(400, "VALIDATION_ERROR", "Enter between 2 and 100 characters.", {
      q: "Enter between 2 and 100 characters.",
    });
  }
  if (
    type !== undefined &&
    type !== "all" &&
    !(searchContentTypes as readonly string[]).includes(type)
  ) {
    return errorResponse(400, "VALIDATION_ERROR", "Choose a supported content type.", {
      type: "Choose a supported content type.",
    });
  }
  if (limit !== undefined && (!Number.isInteger(limit) || limit < 1 || limit > 24)) {
    return errorResponse(400, "VALIDATION_ERROR", "Choose a limit between 1 and 24.", {
      limit: "Choose a limit between 1 and 24.",
    });
  }

  const { queries } = await getPublicContentQueries();
  const result = await queries.searchPublicContent({ q, type, cursor, limit });

  if (result.state === "invalid-query") {
    return errorResponse(400, "VALIDATION_ERROR", result.message);
  }
  if (result.state === "invalid-cursor") {
    return errorResponse(400, "INVALID_CURSOR", "This page of results is no longer available.");
  }
  if (result.state === "unavailable") {
    return errorResponse(503, "TEMP_UNAVAILABLE", "Search is temporarily unavailable.");
  }
  if (result.state === "grouped") {
    return Response.json(
      { ok: true, data: { query: q, groups: result.groups }, requestId: requestId() },
      { headers },
    );
  }

  return Response.json(
    {
      ok: true,
      data: {
        query: q,
        type: result.type,
        items: result.page.items,
        nextCursor: result.page.nextCursor,
        pageSize: result.page.pageSize,
        hasMore: result.page.hasMore,
      },
      requestId: requestId(),
    },
    { headers },
  );
}
