import { NextResponse, type NextRequest } from "next/server";
import { articleRecords } from "@/modules/articles/mock/article-data";
import { isPubliclyVisible } from "@/modules/catalog/application/visibility";
import { eventRecords } from "@/modules/events/mock/event-data";
import { learningRecords } from "@/modules/learning/mock/learning-data";
import { opportunityRecords } from "@/modules/opportunities/mock/opportunity-data";
import { scholarshipRecords } from "@/modules/scholarships/mock/scholarship-data";
import { isMockContentAllowed } from "@/server/mock-content";
import { articlePath } from "@/shared/domain/taxonomy";
import {
  isDesignSystemPreviewAvailable,
  isDesignSystemPreviewPath,
} from "@/shared/design-system-preview";

/**
 * Blocks the development design-system preview before rendering starts.
 *
 * With Cache Components, a request-time notFound() inside the page runs after
 * the prerendered shell has been sent, so the response keeps HTTP 200.
 * Rewriting here to an unmatched route happens before the response begins and
 * returns the not-found page with HTTP 404.
 *
 * Detail routes use the same rewrite for unknown, unpublished and unavailable
 * slugs. Explicit old-slug aliases receive a permanent redirect. An article
 * requested under the other article family (/news or /resources) receives a
 * permanent redirect to its one canonical URL.
 */
export function proxy(request: NextRequest) {
  if (
    isDesignSystemPreviewPath(request.nextUrl.pathname) &&
    !isDesignSystemPreviewAvailable(process.env.ENVIRONMENT)
  ) {
    return NextResponse.rewrite(new URL("/design-system-not-found", request.url));
  }

  const match = request.nextUrl.pathname.match(
    /^\/(scholarships|opportunities|events|learning|resources|news)\/([^/]+)\/?$/,
  );
  if (match) {
    const family = match[1]!;
    let slug = match[2]!;
    try {
      slug = decodeURIComponent(slug);
    } catch {
      return NextResponse.rewrite(new URL("/detail-not-found", request.url));
    }

    const mock = isMockContentAllowed(process.env.ENVIRONMENT, process.env.MOCK_CONTENT_ENABLED);
    if (!mock) return NextResponse.rewrite(new URL("/detail-not-found", request.url));

    const records =
      family === "scholarships"
        ? scholarshipRecords
        : family === "opportunities"
          ? opportunityRecords
          : family === "events"
            ? eventRecords
            : family === "learning"
              ? learningRecords
              : articleRecords;
    const now = new Date();
    const canonicalPath = (record: (typeof records)[number]) =>
      "category" in record && (family === "resources" || family === "news")
        ? articlePath(record.slug, record.category)
        : `/${family}/${record.slug}`;
    const redirectTo = (pathname: string) => {
      const destination = request.nextUrl.clone();
      destination.pathname = pathname;
      return NextResponse.redirect(destination, 308);
    };

    const current = records.find((record) => record.slug === slug);
    if (current && isPubliclyVisible(current, now)) {
      const canonical = canonicalPath(current);
      if (canonical === `/${family}/${slug}`) return NextResponse.next();
      return redirectTo(canonical);
    }

    const alias = records.find((record) => record.oldSlugs?.includes(slug));
    if (alias && isPubliclyVisible(alias, now) && alias.slug !== slug) {
      return redirectTo(canonicalPath(alias));
    }
    return NextResponse.rewrite(new URL("/detail-not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/design-system",
    "/design-system/:path*",
    "/scholarships/:slug",
    "/opportunities/:slug",
    "/events/:slug",
    "/learning/:slug",
    "/resources/:slug",
    "/news/:slug",
  ],
};
