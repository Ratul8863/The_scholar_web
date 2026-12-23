import "server-only";
import { connection } from "next/server";

/**
 * Mock content is available only for private development and test previews.
 *
 * Both conditions are required:
 * - ENVIRONMENT is "development" or "test".
 * - MOCK_CONTENT_ENABLED is exactly "true".
 *
 * Missing, unknown, staging and production environments fail closed, even when
 * MOCK_CONTENT_ENABLED is set. The check runs at request time so a build made
 * with one environment cannot carry mock content into another environment.
 */
export function isMockContentAllowed(
  environment: string | undefined,
  mockContentEnabled: string | undefined,
): boolean {
  const privatePreview = environment === "development" || environment === "test";
  return privatePreview && mockContentEnabled === "true";
}

export async function mockContentEnabled(): Promise<boolean> {
  await connection();
  return isMockContentAllowed(process.env.ENVIRONMENT, process.env.MOCK_CONTENT_ENABLED);
}

/** Development-only review scenarios, such as inactive advertisements. */
export async function mockScenarioAllowed(): Promise<boolean> {
  return mockContentEnabled();
}
