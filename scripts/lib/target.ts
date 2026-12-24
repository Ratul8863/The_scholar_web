import { MongoClient, type Db } from "mongodb";
import type { ServerEnv } from "../../src/shared/validation/env";

export type MigrationArgs = {
  dryRun: boolean;
  confirmDatabase?: string;
  allowProduction: boolean;
};

export function parseMigrationArgs(argv: string[]): MigrationArgs {
  const args: MigrationArgs = { dryRun: false, allowProduction: false };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--") {
      continue;
    } else if (arg === "--dry-run") {
      args.dryRun = true;
    } else if (arg === "--allow-production") {
      args.allowProduction = true;
    } else if (arg === "--confirm-db") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--confirm-db requires the database name");
      }
      args.confirmDatabase = value;
      index += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

export function assertMigrationTarget(env: ServerEnv, args: MigrationArgs): void {
  if (args.confirmDatabase !== env.MONGODB_DB) {
    throw new Error(
      `Refusing to run: pass --confirm-db ${env.MONGODB_DB} to confirm the target database.`,
    );
  }
  if (env.ENVIRONMENT === "production" && !args.allowProduction && !args.dryRun) {
    throw new Error("Refusing to apply migrations to production without --allow-production.");
  }
}

export async function withDatabase<T>(
  env: ServerEnv,
  operation: (db: Db, client: MongoClient) => Promise<T>,
): Promise<T> {
  const client = new MongoClient(env.MONGODB_URI, {
    appName: "the-scholar-migrations",
    serverSelectionTimeoutMS: 5_000,
    writeConcern: { w: "majority" },
  });
  try {
    await client.connect();
    return await operation(client.db(env.MONGODB_DB), client);
  } finally {
    await client.close();
  }
}

export function describeTarget(env: ServerEnv): string {
  const host = new URL(env.MONGODB_URI).host;
  return `environment=${env.ENVIRONMENT} database=${env.MONGODB_DB} host=${host}`;
}
