import "server-only";

import { parseServerEnv, type ServerEnv } from "@/shared/validation/env";

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  cached ??= parseServerEnv(process.env);
  return cached;
}

export function resetServerEnvCache(): void {
  cached = undefined;
}
