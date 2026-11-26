import { readFileSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { contactRateLimitPrefix } from "@/lib/contact-rate-limit";

describe("contactRateLimitPrefix", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("keeps the Production prefixes unchanged", () => {
    vi.stubEnv("VERCEL_ENV", "production");

    expect(contactRateLimitPrefix(false)).toBe("portfolio-contact");
    expect(contactRateLimitPrefix(true)).toBe("portfolio-contact-fallback");
  });

  it.each([
    ["preview", "preview"],
    ["unset", undefined],
  ])("adds preview- when VERCEL_ENV is %s", (_label, vercelEnv) => {
    vi.stubEnv("VERCEL_ENV", vercelEnv);

    expect(contactRateLimitPrefix(false)).toBe("preview-portfolio-contact");
    expect(contactRateLimitPrefix(true)).toBe(
      "preview-portfolio-contact-fallback",
    );
  });
});

describe("reset-preview-limiter.sh", () => {
  it("only matches keys that start with preview-", () => {
    const script = readFileSync(
      path.join(__dirname, "..", "scripts", "reset-preview-limiter.sh"),
      "utf8",
    );
    const matchPattern = /^MATCH_PATTERN="([^"]*)"/m.exec(script)?.[1];

    expect(matchPattern?.startsWith("preview-")).toBe(true);
  });
});
