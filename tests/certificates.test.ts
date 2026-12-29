import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  certificates,
  formatIssued,
  verifyUrl,
} from "@/components/certificates/certificate-list";

describe("certificates", () => {
  it("points every linked card at a PDF that exists under public/", () => {
    for (const certificate of certificates) {
      if (!certificate.href) continue;
      const file = path.join(process.cwd(), "public", certificate.href);
      expect(fs.existsSync(file), certificate.href).toBe(true);
    }
  });

  it("keeps the internship evaluation out of public/", () => {
    const publicFiles = fs.readdirSync(path.join(process.cwd(), "public"), {
      recursive: true,
      encoding: "utf8",
    });

    expect(
      publicFiles.filter((file) => /evaluation/i.test(file)),
    ).toEqual([]);
    expect(
      certificates.some(
        (certificate) =>
          certificate.href && /evaluation/i.test(certificate.href),
      ),
    ).toBe(false);
  });

  it("lists both AI Fluency certificates with distinct issuers and dates", () => {
    const flyrankFluency = certificates.find(
      (c) => c.id === "FR-D11-7057A-6B466",
    );
    const anthropicFluency = certificates.find(
      (c) => c.issuer === "Anthropic Academy",
    );

    expect(flyrankFluency).toMatchObject({
      title: "AI Fluency",
      issuer: "FlyRank AI Internship",
      issued: "2026-09-21",
    });
    expect(anthropicFluency).toMatchObject({
      title: "AI Fluency: Framework and Foundations",
      issuer: "Anthropic Academy",
      issued: "2026-07",
    });
  });

  it("builds the FlyRank verify URL and the display date", () => {
    expect(verifyUrl("FR-D11-6E49A-BC453")).toBe(
      "https://internship.flyrank.ai/verify/FR-D11-6E49A-BC453?first_name=Kevin",
    );
    expect(formatIssued("2026-09-20")).toBe("20 Sep 2026");
    expect(formatIssued("2026-07")).toBe("Jul 2026");
  });
});
