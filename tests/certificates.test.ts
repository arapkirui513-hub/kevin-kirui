import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  certificates,
  formatIssued,
  verifyUrl,
} from "@/components/certificates/certificate-list";

describe("certificates", () => {
  it("points every card at a PDF that exists under public/", () => {
    for (const certificate of certificates) {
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
      certificates.some((certificate) =>
        /evaluation/i.test(certificate.href),
      ),
    ).toBe(false);
  });

  it("builds the FlyRank verify URL and the display date", () => {
    expect(verifyUrl("FR-D11-6E49A-BC453")).toBe(
      "https://internship.flyrank.ai/verify/FR-D11-6E49A-BC453?first_name=Kevin",
    );
    expect(formatIssued("2026-09-20")).toBe("20 Sep 2026");
  });
});
