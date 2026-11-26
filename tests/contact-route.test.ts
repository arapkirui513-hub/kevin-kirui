import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/contact/route";
import { limitContactSubmission } from "@/lib/contact-rate-limit";

vi.mock("@/lib/contact-rate-limit", () => ({
  limitContactSubmission: vi.fn(),
}));

const validPayload = {
  name: "Example Sender",
  email: "sender@example.com",
  message: "A sufficiently long message.",
};

function createRequest(
  headers: Record<string, string> = {},
  includeForwardedFor = true,
) {
  return new Request("https://example.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(includeForwardedFor
        ? { "x-forwarded-for": "203.0.113.10" }
        : {}),
      ...headers,
    },
    body: JSON.stringify(validPayload),
  });
}

describe("contact route", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.mocked(limitContactSubmission).mockResolvedValue({
      success: true,
      limit: 5,
      remaining: 4,
      reset: Date.now() + 60_000,
      pending: Promise.resolve(),
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("rate-limits by client IP before sending email", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(createRequest());

    expect(response.status).toBe(200);
    expect(limitContactSubmission).toHaveBeenCalledWith("203.0.113.10", false);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("uses the last forwarded IP instead of client-supplied IP headers", async () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(
      createRequest({
        "x-forwarded-for": "198.51.100.20, 203.0.113.45",
        "x-real-ip": "192.0.2.10",
        "cf-connecting-ip": "192.0.2.20",
      }),
    );

    expect(response.status).toBe(200);
    expect(limitContactSubmission).toHaveBeenCalledWith("203.0.113.45", false);
    expect(infoSpy).toHaveBeenCalledWith(
      "Contact IP diagnostic:",
      expect.objectContaining({
        source: "x-forwarded-for:last",
        forwardedForEntries: 2,
        selectedMatchesFirstForwardedEntry: false,
        isFallback: false,
      }),
    );
    expect(JSON.stringify(infoSpy.mock.calls)).not.toContain("203.0.113.45");
  });

  it("uses x-real-ip only when x-forwarded-for is absent", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(
      createRequest({
        "x-real-ip": "192.0.2.10",
        "cf-connecting-ip": "192.0.2.20",
      }, false),
    );

    expect(response.status).toBe(200);
    expect(limitContactSubmission).toHaveBeenCalledWith("192.0.2.10", false);
  });

  it("uses the strict shared fallback bucket when no valid IP is available", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(
      createRequest({
        "x-forwarded-for": "not-an-ip, still-not-an-ip",
        "x-real-ip": "192.0.2.10",
        "cf-connecting-ip": "192.0.2.20",
      }),
    );

    expect(response.status).toBe(200);
    expect(limitContactSubmission).toHaveBeenCalledWith("unknown", true);
  });

  it("returns 429 and does not send when the IP is over the limit", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(limitContactSubmission).mockResolvedValue({
      success: false,
      limit: 5,
      remaining: 0,
      reset: Date.now() + 30_000,
      pending: Promise.resolve(),
    });

    const response = await POST(createRequest());

    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("skips Resend but still rate-limits when CONTACT_DRY_RUN=1", async () => {
    vi.stubEnv("CONTACT_DRY_RUN", "1");
    vi.stubEnv("RESEND_API_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(createRequest());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, dryRun: true });
    expect(limitContactSubmission).toHaveBeenCalledWith("203.0.113.10", false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 429 in dry-run mode when the IP is over the limit", async () => {
    vi.stubEnv("CONTACT_DRY_RUN", "1");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(limitContactSubmission).mockResolvedValue({
      success: false,
      limit: 5,
      remaining: 0,
      reset: Date.now() + 30_000,
      pending: Promise.resolve(),
    });

    const response = await POST(createRequest());

    expect(response.status).toBe(429);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("honours CONTACT_DRY_RUN on Preview even though NODE_ENV is production", async () => {
    vi.stubEnv("CONTACT_DRY_RUN", "1");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NODE_ENV", "production");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(createRequest());

    expect(process.env.NODE_ENV).toBe("production");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, dryRun: true });
    expect(limitContactSubmission).toHaveBeenCalledWith("203.0.113.10", false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("ignores CONTACT_DRY_RUN in production", async () => {
    vi.stubEnv("CONTACT_DRY_RUN", "1");
    vi.stubEnv("VERCEL_ENV", "production");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(createRequest());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("fails closed if the rate limiter is unavailable", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(limitContactSubmission).mockRejectedValue(
      new Error("Redis unavailable"),
    );

    const response = await POST(createRequest());

    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledOnce();
  });
});
