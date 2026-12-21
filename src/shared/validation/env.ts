import { z } from "zod";

const mongoUriSchema = z
  .string()
  .min(1, "MONGODB_URI is required")
  .refine(
    (value) => value.startsWith("mongodb://") || value.startsWith("mongodb+srv://"),
    "MONGODB_URI must use the mongodb:// or mongodb+srv:// scheme",
  );

const databaseNameSchema = z
  .string()
  .min(1, "MONGODB_DB is required")
  .max(63, "MONGODB_DB must be at most 63 characters")
  .regex(/^[A-Za-z0-9_-]+$/, "MONGODB_DB contains unsupported characters");

export const serverEnvSchema = z.object({
  ENVIRONMENT: z.enum(["development", "test", "staging", "production"]),
  MONGODB_URI: mongoUriSchema,
  MONGODB_DB: databaseNameSchema,
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

const serverOnlyKeys = [
  "MONGODB_URI",
  "MONGODB_DB",
  "BETTER_AUTH_SECRET",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "COUPON_HMAC_SECRET",
  "GRANT_HMAC_SECRET",
  "GUEST_NONCE_SECRET",
  "IP_HASH_SECRET",
  "RESEND_API_KEY",
  "SMTP_PASS",
  "TURNSTILE_SECRET_KEY",
  "CRON_SECRET",
];

export class EnvironmentValidationError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(`Invalid environment configuration: ${issues.join("; ")}`);
    this.name = "EnvironmentValidationError";
    this.issues = issues;
  }
}

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const issues: string[] = [];

  for (const key of serverOnlyKeys) {
    if (source[`NEXT_PUBLIC_${key}`] !== undefined) {
      issues.push(`NEXT_PUBLIC_${key} must not expose a server-only value`);
    }
  }

  const result = serverEnvSchema.safeParse({
    ENVIRONMENT: source.ENVIRONMENT,
    MONGODB_URI: source.MONGODB_URI,
    MONGODB_DB: source.MONGODB_DB,
    LOG_LEVEL: source.LOG_LEVEL,
  });

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path.join(".") || "environment";
      issues.push(`${field}: ${issue.message}`);
    }
  }

  if (issues.length > 0 || !result.success) {
    throw new EnvironmentValidationError(issues);
  }

  const env = result.data;
  if (env.ENVIRONMENT === "production" && env.MONGODB_URI.startsWith("mongodb://")) {
    const url = new URL(env.MONGODB_URI);
    if (url.searchParams.get("tls") === "false" || url.searchParams.get("ssl") === "false") {
      throw new EnvironmentValidationError([
        "MONGODB_URI: production connections must not disable TLS",
      ]);
    }
  }

  return env;
}
