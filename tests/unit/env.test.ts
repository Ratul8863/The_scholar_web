import { describe, expect, it } from "vitest";
import { EnvironmentValidationError, parseServerEnv } from "@/shared/validation/env";

const valid = {
  ENVIRONMENT: "test",
  MONGODB_URI: "mongodb://127.0.0.1:27018/?directConnection=true",
  MONGODB_DB: "the_scholar_test",
};

describe("server environment validation", () => {
  it("accepts a valid foundation configuration and defaults the log level", () => {
    expect(parseServerEnv(valid)).toEqual({ ...valid, LOG_LEVEL: "info" });
  });

  it("rejects a missing MongoDB URI", () => {
    expect(() => parseServerEnv({ ...valid, MONGODB_URI: undefined })).toThrow(
      EnvironmentValidationError,
    );
  });

  it("rejects a missing database name", () => {
    expect(() => parseServerEnv({ ...valid, MONGODB_DB: undefined })).toThrow(/MONGODB_DB/);
  });

  it("rejects a missing environment name", () => {
    expect(() => parseServerEnv({ ...valid, ENVIRONMENT: undefined })).toThrow(/ENVIRONMENT/);
  });

  it("rejects an unsupported MongoDB URI scheme", () => {
    expect(() => parseServerEnv({ ...valid, MONGODB_URI: "http://127.0.0.1:27018" })).toThrow(
      /mongodb:\/\//,
    );
  });

  it("rejects an invalid database name", () => {
    expect(() => parseServerEnv({ ...valid, MONGODB_DB: "bad/name" })).toThrow(/MONGODB_DB/);
  });

  it("rejects server-only values exposed through NEXT_PUBLIC_ variables", () => {
    expect(() => parseServerEnv({ ...valid, NEXT_PUBLIC_MONGODB_URI: valid.MONGODB_URI })).toThrow(
      /NEXT_PUBLIC_MONGODB_URI/,
    );
  });

  it("rejects production connections that disable TLS", () => {
    expect(() =>
      parseServerEnv({
        ...valid,
        ENVIRONMENT: "production",
        MONGODB_URI: "mongodb://db.example.com:27017/?tls=false",
      }),
    ).toThrow(/TLS/);
  });

  it("does not include the connection string in validation errors", () => {
    try {
      parseServerEnv({
        ...valid,
        MONGODB_URI: "http://user:secret-password@127.0.0.1",
      });
      throw new Error("expected validation failure");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvironmentValidationError);
      expect((error as Error).message).not.toContain("secret-password");
    }
  });
});
