import { connection } from "next/server";
import { getPublicContentQueries } from "@/server/public-content";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function originFor(request: Request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  return new URL(request.url).origin;
}

async function allItems<T extends { href: string }>(
  load: (
    cursor?: string,
  ) => Promise<
    { state: "ok"; page: { items: T[]; nextCursor: string | null } } | { state: string }
  >,
) {
  const items: T[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < 20; page++) {
    const result = await load(cursor);
    if (result.state !== "ok" || !("page" in result)) break;
    items.push(...result.page.items);
    if (!result.page.nextCursor) break;
    cursor = result.page.nextCursor;
  }
  return items;
}

export async function GET(request: Request) {
  await connection();
  const origin = originFor(request);
  const { queries, mock } = await getPublicContentQueries();
  const paths = [
    "/",
    "/scholarships",
    "/opportunities",
    "/events",
    "/learning",
    "/resources",
    "/news",
    "/about",
    "/team",
    "/contact",
  ];

  if (mock) {
    const [scholarships, opportunities, eventsUpcoming, eventsPast, learning, articles] =
      await Promise.all([
        allItems((cursor) => queries.listScholarships({ limit: 24, cursor })),
        allItems((cursor) => queries.listOpportunities({ limit: 24, cursor })),
        allItems((cursor) => queries.listEvents({ limit: 24, cursor, tab: "upcoming" })),
        allItems((cursor) => queries.listEvents({ limit: 24, cursor, tab: "past" })),
        allItems((cursor) => queries.listLearning({ limit: 24, cursor })),
        allItems((cursor) => queries.listArticles({ limit: 24, cursor })),
      ]);
    for (const item of [
      ...scholarships,
      ...opportunities,
      ...eventsUpcoming,
      ...eventsPast,
      ...learning,
      ...articles,
    ]) {
      paths.push(item.href);
    }
  }

  const unique = [...new Set(paths)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((path) => `  <url><loc>${escapeXml(`${origin}${path}`)}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
