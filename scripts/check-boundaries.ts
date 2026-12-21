import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const sourceRoots = ["app", "src", "scripts"];
const violations: string[] = [];

function walk(directory: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      files.push(...walk(path));
    } else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry)) {
      files.push(path);
    }
  }
  return files;
}

const importPattern =
  /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

function importsOf(content: string): string[] {
  return [...content.matchAll(importPattern)].map((match) => match[1] ?? match[2] ?? "");
}

function moduleName(file: string): string | undefined {
  const parts = relative(join(root, "src", "modules"), file).split(sep);
  if (relative(join(root, "src", "modules"), file).startsWith("..")) {
    return undefined;
  }
  return parts[0];
}

for (const sourceRoot of sourceRoots) {
  const directory = join(root, sourceRoot);
  let files: string[] = [];
  try {
    files = walk(directory);
  } catch {
    continue;
  }

  for (const file of files) {
    const content = readFileSync(file, "utf8");
    const relativeFile = relative(root, file).split(sep).join("/");
    const isClient = /^\s*(?:\/\*[\s\S]*?\*\/\s*)?["']use client["']/.test(content);
    const imports = importsOf(content);

    if (isClient) {
      for (const specifier of imports) {
        if (
          specifier === "mongodb" ||
          specifier === "server-only" ||
          specifier.startsWith("better-auth") ||
          specifier.includes("shared/infrastructure") ||
          specifier.includes("/server/") ||
          specifier.startsWith("@/server") ||
          specifier.includes("/infrastructure/")
        ) {
          violations.push(
            `${relativeFile}: client module imports server-only dependency "${specifier}"`,
          );
        }
      }
    }

    if (relativeFile.startsWith("src/shared/ui/")) {
      for (const specifier of imports) {
        if (specifier === "mongodb" || specifier.includes("infrastructure")) {
          violations.push(
            `${relativeFile}: UI module imports database infrastructure "${specifier}"`,
          );
        }
      }
    }

    const owner = moduleName(file);
    if (owner) {
      for (const specifier of imports) {
        const match = specifier.match(/(?:@\/modules\/|^.*\/modules\/)([^/]+)\/infrastructure/);
        if (match && match[1] !== owner) {
          violations.push(
            `${relativeFile}: module "${owner}" imports repository infrastructure of module "${match[1]}"`,
          );
        }
      }
    }
  }
}

const serverFiles = [
  "src/shared/infrastructure/mongodb.ts",
  "src/server/env.ts",
  "src/shared/application/transaction.ts",
];
for (const file of serverFiles) {
  const content = readFileSync(join(root, file), "utf8");
  if (!/import\s+["']server-only["']/.test(content)) {
    violations.push(`${file}: missing server-only import`);
  }
}

if (violations.length > 0) {
  for (const violation of violations) {
    console.error(violation);
  }
  process.exitCode = 1;
} else {
  console.log("Boundary check passed");
}
