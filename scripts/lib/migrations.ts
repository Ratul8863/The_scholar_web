import { createHash } from "node:crypto";
import type { Db, Document, IndexSpecification } from "mongodb";

export const MIGRATION_COLLECTION = "schemaMigrations";

export type IndexDefinition = {
  collection: string;
  name: string;
  key: IndexSpecification;
  unique?: boolean;
  partialFilterExpression?: Document;
  expireAfterSeconds?: number;
};

export type Migration = {
  id: string;
  description: string;
  indexes: IndexDefinition[];
  up: (db: Db) => Promise<void>;
};

export function migrationChecksum(migration: Migration): string {
  const payload = JSON.stringify({
    id: migration.id,
    description: migration.description,
    indexes: migration.indexes,
  });
  return createHash("sha256").update(payload).digest("hex");
}

async function ensureCollection(db: Db, name: string): Promise<void> {
  const existing = await db.listCollections({ name }, { nameOnly: true }).toArray();
  if (existing.length === 0) {
    await db.createCollection(name);
  }
}

export async function ensureIndexes(db: Db, indexes: IndexDefinition[]): Promise<void> {
  for (const index of indexes) {
    await ensureCollection(db, index.collection);
    await db.collection(index.collection).createIndex(index.key, {
      name: index.name,
      ...(index.unique === undefined ? {} : { unique: index.unique }),
      ...(index.partialFilterExpression === undefined
        ? {}
        : { partialFilterExpression: index.partialFilterExpression }),
      ...(index.expireAfterSeconds === undefined
        ? {}
        : { expireAfterSeconds: index.expireAfterSeconds }),
    });
  }
}

const m000: Migration = {
  id: "M000",
  description: "Baseline migration ledger and its unique migration identifier index",
  indexes: [
    {
      collection: MIGRATION_COLLECTION,
      name: "schemaMigrations_id_unique",
      key: { id: 1 },
      unique: true,
    },
  ],
  async up(db) {
    await ensureIndexes(db, this.indexes);
  },
};

export const migrations: Migration[] = [m000];

export type MigrationRecord = {
  id: string;
  checksum: string;
  appliedAt: Date;
};

export type MigrationPlanItem = {
  id: string;
  description: string;
  checksum: string;
  state: "pending" | "applied" | "checksum-mismatch";
};

export async function planMigrations(db: Db): Promise<MigrationPlanItem[]> {
  const collections = await db
    .listCollections({ name: MIGRATION_COLLECTION }, { nameOnly: true })
    .toArray();
  const applied =
    collections.length === 0
      ? []
      : await db.collection<MigrationRecord>(MIGRATION_COLLECTION).find({}).toArray();
  const appliedById = new Map(applied.map((record) => [record.id, record]));

  return migrations.map((migration) => {
    const checksum = migrationChecksum(migration);
    const record = appliedById.get(migration.id);
    let state: MigrationPlanItem["state"] = "pending";
    if (record) {
      state = record.checksum === checksum ? "applied" : "checksum-mismatch";
    }
    return {
      id: migration.id,
      description: migration.description,
      checksum,
      state,
    };
  });
}

export async function applyMigrations(db: Db): Promise<MigrationPlanItem[]> {
  const plan = await planMigrations(db);
  const mismatch = plan.find((item) => item.state === "checksum-mismatch");
  if (mismatch) {
    throw new Error(
      `Migration ${mismatch.id} was applied with a different checksum. Refusing to continue.`,
    );
  }

  for (const migration of migrations) {
    const item = plan.find((entry) => entry.id === migration.id);
    if (item?.state === "applied") {
      continue;
    }
    await migration.up(db);
    await db.collection<MigrationRecord>(MIGRATION_COLLECTION).updateOne(
      { id: migration.id },
      {
        $setOnInsert: {
          id: migration.id,
          checksum: migrationChecksum(migration),
          appliedAt: new Date(),
        },
      },
      { upsert: true },
    );
  }

  return planMigrations(db);
}

export type IndexVerification = {
  collection: string;
  name: string;
  status: "present" | "missing" | "mismatch";
  detail?: string;
};

function stable(value: unknown): string {
  return JSON.stringify(value);
}

export async function verifyIndexes(db: Db): Promise<IndexVerification[]> {
  const results: IndexVerification[] = [];
  const expected = migrations.flatMap((migration) => migration.indexes);

  for (const index of expected) {
    const collections = await db
      .listCollections({ name: index.collection }, { nameOnly: true })
      .toArray();
    if (collections.length === 0) {
      results.push({
        collection: index.collection,
        name: index.name,
        status: "missing",
        detail: "collection does not exist",
      });
      continue;
    }

    const actual = await db.collection(index.collection).indexes();
    const found = actual.find((candidate) => candidate.name === index.name);
    if (!found) {
      results.push({ collection: index.collection, name: index.name, status: "missing" });
      continue;
    }

    const problems: string[] = [];
    if (stable(found.key) !== stable(index.key)) {
      problems.push(`key is ${stable(found.key)}, expected ${stable(index.key)}`);
    }
    if (Boolean(found.unique) !== Boolean(index.unique)) {
      problems.push(`unique is ${Boolean(found.unique)}, expected ${Boolean(index.unique)}`);
    }
    if (
      index.partialFilterExpression !== undefined &&
      stable(found.partialFilterExpression) !== stable(index.partialFilterExpression)
    ) {
      problems.push("partial filter expression differs");
    }
    if (
      index.expireAfterSeconds !== undefined &&
      found.expireAfterSeconds !== index.expireAfterSeconds
    ) {
      problems.push("TTL differs");
    }

    results.push({
      collection: index.collection,
      name: index.name,
      status: problems.length === 0 ? "present" : "mismatch",
      ...(problems.length === 0 ? {} : { detail: problems.join("; ") }),
    });
  }

  return results;
}
