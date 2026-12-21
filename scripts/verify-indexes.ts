import { loadScriptEnv } from "./lib/env";
import { verifyIndexes } from "./lib/migrations";
import { describeTarget, withDatabase } from "./lib/target";

async function main(): Promise<void> {
  const env = loadScriptEnv();
  console.log(`Target: ${describeTarget(env)}`);
  await withDatabase(env, async (db) => {
    const results = await verifyIndexes(db);
    for (const result of results) {
      const detail = result.detail ? `  ${result.detail}` : "";
      console.log(`${result.status}  ${result.collection}.${result.name}${detail}`);
    }
    if (results.some((result) => result.status !== "present")) {
      process.exitCode = 1;
    }
  });
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Index verification failed");
  process.exitCode = 1;
});
