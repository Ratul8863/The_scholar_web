import { loadScriptEnv } from "./lib/env";
import { applyMigrations, planMigrations } from "./lib/migrations";
import {
  assertMigrationTarget,
  describeTarget,
  parseMigrationArgs,
  withDatabase,
} from "./lib/target";

async function main(): Promise<void> {
  const args = parseMigrationArgs(process.argv.slice(2));
  const env = loadScriptEnv();
  assertMigrationTarget(env, args);
  console.log(`Target: ${describeTarget(env)}`);
  console.log(args.dryRun ? "Mode: dry-run; no changes will be written" : "Mode: apply");

  await withDatabase(env, async (db) => {
    const plan = args.dryRun ? await planMigrations(db) : await applyMigrations(db);
    for (const item of plan) {
      console.log(`${item.id}  ${item.state}  ${item.checksum}  ${item.description}`);
    }
    if (plan.some((item) => item.state === "checksum-mismatch")) {
      process.exitCode = 1;
    }
  });
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Migration failed");
  process.exitCode = 1;
});
