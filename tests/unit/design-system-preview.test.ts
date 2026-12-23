import { NextRequest } from "next/server";
import { afterEach, describe, expect, it } from "vitest";
import { proxy } from "../../proxy";
import {
  isDesignSystemPreviewAvailable,
  isDesignSystemPreviewPath,
} from "../../src/shared/design-system-preview";

const originalEnvironment = process.env.ENVIRONMENT;

afterEach(() => {
  if (originalEnvironment === undefined) delete process.env.ENVIRONMENT;
  else process.env.ENVIRONMENT = originalEnvironment;
});

function request(path: string): NextRequest {
  return new NextRequest(new URL(path, "http://localhost:3200"));
}

describe("design-system preview availability", () => {
  it.each(["development", "test"])("allows the preview when ENVIRONMENT is %s", (environment) => {
    expect(isDesignSystemPreviewAvailable(environment)).toBe(true);
  });

  it.each(["staging", "production", undefined, "", "Production"])(
    "blocks the preview when ENVIRONMENT is %s",
    (environment) => {
      expect(isDesignSystemPreviewAvailable(environment)).toBe(false);
    },
  );

  it("recognizes the preview path and its nested paths", () => {
    expect(isDesignSystemPreviewPath("/design-system")).toBe(true);
    expect(isDesignSystemPreviewPath("/design-system/")).toBe(true);
    expect(isDesignSystemPreviewPath("/design-system/components")).toBe(true);
    expect(isDesignSystemPreviewPath("/")).toBe(false);
    expect(isDesignSystemPreviewPath("/design-systems")).toBe(false);
  });
});

describe("design-system preview proxy", () => {
  it.each(["development", "test"])(
    "passes the request through when ENVIRONMENT is %s",
    (environment) => {
      process.env.ENVIRONMENT = environment;
      const response = proxy(request("/design-system"));
      expect(response.headers.get("x-middleware-rewrite")).toBeNull();
      expect(response.headers.get("x-middleware-next")).toBe("1");
    },
  );

  it.each(["staging", "production"])(
    "rewrites the preview to the not-found route when ENVIRONMENT is %s",
    (environment) => {
      process.env.ENVIRONMENT = environment;
      for (const path of ["/design-system", "/design-system/", "/design-system/components"]) {
        const response = proxy(request(path));
        const rewrite = response.headers.get("x-middleware-rewrite");
        expect(rewrite).not.toBeNull();
        expect(new URL(rewrite!).pathname).toBe("/design-system-not-found");
      }
    },
  );

  it("rewrites the preview when ENVIRONMENT is missing", () => {
    delete process.env.ENVIRONMENT;
    const response = proxy(request("/design-system"));
    expect(new URL(response.headers.get("x-middleware-rewrite")!).pathname).toBe(
      "/design-system-not-found",
    );
  });
});
