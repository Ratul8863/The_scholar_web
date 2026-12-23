import { connection } from "next/server";

export async function GET(request: Request) {
  await connection();
  const environment = process.env.ENVIRONMENT;
  const development = environment !== "production";
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const origin = configured ? configured.replace(/\/$/, "") : new URL(request.url).origin;

  const lines = development
    ? ["User-agent: *", "Disallow: /"]
    : [
        "User-agent: *",
        "Disallow: /admin",
        "Disallow: /api/",
        "Disallow: /newsletter/confirm",
        "Disallow: /newsletter/unsubscribe",
        "Disallow: /search",
        "Disallow: /design-system",
        "",
        `Sitemap: ${origin}/sitemap.xml`,
      ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
