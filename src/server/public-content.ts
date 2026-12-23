import "server-only";
import type { PublicContentQueries } from "@/modules/catalog/application/public-queries";
import { unavailablePublicContentQueries } from "@/modules/catalog/application/unavailable-provider";
import { mockPublicContentQueries } from "@/modules/catalog/mock/mock-provider";
import { mockContentEnabled } from "@/server/mock-content";

/**
 * Composition root for public content.
 * Pages depend on the query interface. The provider is selected here, so a
 * production service can replace the mock provider without changing pages.
 */
export async function getPublicContentQueries(): Promise<{
  queries: PublicContentQueries;
  mock: boolean;
}> {
  if (await mockContentEnabled()) {
    return { queries: mockPublicContentQueries, mock: true };
  }
  return { queries: unavailablePublicContentQueries, mock: false };
}
