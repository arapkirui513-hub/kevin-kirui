import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import WorkPage from "@/app/work/page";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { Footer } from "@/components/layout/Footer";
import { getPublishedCaseStudies } from "@/lib/case-studies";

function headingLevels(html: string): number[] {
  return Array.from(html.matchAll(/<h([1-6])\b/g), (match) => Number(match[1]));
}

describe("Footer FlyRank verified credential link (WCAG 2.5.3)", () => {
  it("uses visible text plus an sr-only new-tab note instead of a mismatched aria-label", () => {
    const html = renderToStaticMarkup(createElement(Footer));
    const badgeMatch = html.match(
      /<a\b[^>]*href="[^"]*FR-D11-6E49A-BC453[^"]*"[^>]*>[\s\S]*?<\/a>/,
    );

    expect(badgeMatch).not.toBeNull();
    const badgeHtml = badgeMatch![0];

    expect(badgeHtml).not.toMatch(/\baria-label=/);
    expect(badgeHtml).toContain("FlyRank AI Internship");
    expect(badgeHtml).toContain("Verified credential");
    expect(badgeHtml).toContain("FR-D11-6E49A-BC453");
    expect(badgeHtml).toContain("Verify");
    expect(badgeHtml).toContain('<span class="sr-only"> (opens in a new tab)</span>');
  });
});

describe("Heading order on /work and CaseStudyCard", () => {
  const sampleProject = getPublishedCaseStudies()[0]!.frontmatter;

  it("renders h3 by default on CaseStudyCard and h2 when headingAs='h2'", () => {
    const defaultHtml = renderToStaticMarkup(
      createElement(CaseStudyCard, { project: sampleProject }),
    );
    const h2Html = renderToStaticMarkup(
      createElement(CaseStudyCard, { project: sampleProject, headingAs: "h2" }),
    );

    expect(headingLevels(defaultHtml)).toEqual([3]);
    expect(headingLevels(h2Html)).toEqual([2]);
  });

  it("never skips heading levels on /work", () => {
    const html = renderToStaticMarkup(createElement(WorkPage));
    const levels = headingLevels(html);

    expect(levels[0]).toBe(1);
    expect(levels[1]).toBe(2);

    for (let index = 1; index < levels.length; index += 1) {
      expect(levels[index] - levels[index - 1]).toBeLessThanOrEqual(1);
    }
  });
});

describe("Skip-to-main-content landmark wiring", () => {
  it("targets a focusable #main-content landmark", () => {
    const rootDir = process.cwd();
    const headerSource = readFileSync(
      join(rootDir, "components/layout/Header.tsx"),
      "utf8",
    );
    const layoutSource = readFileSync(join(rootDir, "app/layout.tsx"), "utf8");

    expect(headerSource).toContain('href="#main-content"');
    expect(headerSource).toContain("Skip to main content");
    expect(layoutSource).toContain('id="main-content"');
    expect(layoutSource).toContain("tabIndex={-1}");
  });
});
