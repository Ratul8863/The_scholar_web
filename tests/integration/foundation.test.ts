import { MongoClient } from "mongodb";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { GET } from "../../app/api/v1/health/route";
import {
  applyMigrations,
  planMigrations,
  verifyIndexes,
  MIGRATION_COLLECTION,
} from "../../scripts/lib/migrations";
import { assertMigrationTarget } from "../../scripts/lib/target";
import { withTransaction } from "@/shared/application/transaction";
import {
  closeMongoClient,
  getDatabase,
  getMongoClientPromise,
} from "@/shared/infrastructure/mongodb";

const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27018/?directConnection=true";
const databaseName = `the_scholar_phase01_${Date.now()}`;

process.env.ENVIRONMENT = "test";
process.env.MONGODB_URI = uri;
process.env.MONGODB_DB = databaseName;

let client: MongoClient;

beforeAll(async () => {
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 5_000 });
  await client.connect();
});

afterAll(async () => {
  await closeMongoClient();
  await client.db(databaseName).dropDatabase();
  await client.close();
});

describe("isolated replica-set connection", () => {
  it("connects to a replica set", async () => {
    const hello = await client.db("admin").command({ hello: 1 });
    expect(hello.setName).toBeTypeOf("string");
    expect(hello.isWritablePrimary).toBe(true);
  });

  it("reuses one pooled client", async () => {
    const first = await getMongoClientPromise();
    const second = await getMongoClientPromise();
    expect(first).toBe(second);
    const ping = await first.db(databaseName).command({ ping: 1 });
    expect(ping.ok).toBe(1);
  });
});

describe("transactions", () => {
  it("commits writes made in one transaction", async () => {
    const collection = (await getDatabase()).collection("transaction_commit");
    await withTransaction(async (session) => {
      await collection.insertOne({ value: "first" }, { session });
      await collection.insertOne({ value: "second" }, { session });
    });
    expect(await collection.countDocuments()).toBe(2);
  });

  it("rolls back writes when the transaction fails", async () => {
    const collection = (await getDatabase()).collection("transaction_rollback");
    await expect(
      withTransaction(async (session) => {
        await collection.insertOne({ value: "rolled-back" }, { session });
        throw new Error("forced rollback");
      }),
    ).rejects.toThrow("forced rollback");
    expect(await collection.countDocuments()).toBe(0);
  });
});

describe("migration and index verification", () => {
  it("requires confirmation of the target database", () => {
    expect(() =>
      assertMigrationTarget(
        {
          ENVIRONMENT: "test",
          MONGODB_URI: uri,
          MONGODB_DB: databaseName,
          LOG_LEVEL: "info",
        },
        { dryRun: false, allowProduction: false },
      ),
    ).toThrow(/--confirm-db/);
  });

  it("reports pending migrations during a dry run without writing", async () => {
    const db = client.db(databaseName);
    const plan = await planMigrations(db);
    expect(plan).toEqual([expect.objectContaining({ id: "M000", state: "pending" })]);
    const collections = await db.listCollections({ name: MIGRATION_COLLECTION }).toArray();
    expect(collections).toHaveLength(0);
  });

  it("applies M000, records its checksum, and is idempotent", async () => {
    const db = client.db(databaseName);
    const first = await applyMigrations(db);
    expect(first).toEqual([expect.objectContaining({ id: "M000", state: "applied" })]);
    const second = await applyMigrations(db);
    expect(second).toEqual([expect.objectContaining({ id: "M000", state: "applied" })]);
    expect(await db.collection(MIGRATION_COLLECTION).countDocuments({ id: "M000" })).toBe(1);
  });

  it("verifies expected indexes and detects a missing index", async () => {
    const db = client.db(databaseName);
    expect(await verifyIndexes(db)).toEqual([
      expect.objectContaining({ name: "schemaMigrations_id_unique", status: "present" }),
    ]);

    await db.collection(MIGRATION_COLLECTION).dropIndex("schemaMigrations_id_unique");
    expect(await verifyIndexes(db)).toEqual([
      expect.objectContaining({ name: "schemaMigrations_id_unique", status: "missing" }),
    ]);
    await applyMigrations(db);
    await db
      .collection(MIGRATION_COLLECTION)
      .createIndex({ id: 1 }, { name: "schemaMigrations_id_unique", unique: true });
    expect(await verifyIndexes(db)).toEqual([
      expect.objectContaining({ name: "schemaMigrations_id_unique", status: "present" }),
    ]);
  });

  it("detects a checksum mismatch for an applied migration", async () => {
    const db = client.db(databaseName);
    await db
      .collection(MIGRATION_COLLECTION)
      .updateOne({ id: "M000" }, { $set: { checksum: "changed" } });
    expect(await planMigrations(db)).toEqual([
      expect.objectContaining({ id: "M000", state: "checksum-mismatch" }),
    ]);
    await expect(applyMigrations(db)).rejects.toThrow(/different checksum/);
  });
});

describe("health endpoint", () => {
  it("returns a minimal ok response when the database is reachable", async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });
});
