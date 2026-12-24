import { describe, expect, it } from "vitest";
import { migrationChecksum, migrations } from "../../scripts/lib/migrations";
import { parseMigrationArgs } from "../../scripts/lib/target";

describe("migration definitions", () => {
  it("defines the M000 baseline with a unique ledger index", () => {
    expect(migrations.map((migration) => migration.id)).toEqual(["M000"]);
    expect(migrations[0]?.indexes).toContainEqual(
      expect.objectContaining({
        collection: "schemaMigrations",
        name: "schemaMigrations_id_unique",
        unique: true,
      }),
    );
  });

  it("produces a stable checksum", () => {
    const migration = migrations[0];
    expect(migration).toBeDefined();
    if (migration) {
      expect(migrationChecksum(migration)).toMatch(/^[a-f0-9]{64}$/);
      expect(migrationChecksum(migration)).toBe(migrationChecksum(migration));
    }
  });

  it("parses migration command arguments", () => {
    expect(parseMigrationArgs(["--dry-run", "--confirm-db", "the_scholar_test"])).toEqual({
      dryRun: true,
      allowProduction: false,
      confirmDatabase: "the_scholar_test",
    });
    expect(parseMigrationArgs(["--dry-run", "--", "--confirm-db", "the_scholar_test"])).toEqual({
      dryRun: true,
      allowProduction: false,
      confirmDatabase: "the_scholar_test",
    });
    expect(() => parseMigrationArgs(["--unknown"])).toThrow(/Unknown argument/);
  });
});
