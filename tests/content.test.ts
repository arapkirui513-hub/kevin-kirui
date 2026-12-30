import { describe, expect, it } from "vitest";

import { getPublishedBlogArticles, getPublishedBlogArticleBySlug } from "@/lib/blog";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import {
  caseStudyFrontmatterSchema,
  parseFrontmatter,
} from "@/lib/content-schemas";
import {
  getAllMdxCaseStudies,
  getMdxCaseStudyBySlug,
} from "@/lib/mdx";

describe("content loaders", () => {
  it("validates and loads published case studies and blog articles", () => {
    expect(getAllMdxCaseStudies()).toHaveLength(7);
    expect(getPublishedCaseStudies()).toHaveLength(7);
    expect(
      getMdxCaseStudyBySlug("fhir-telemetry-pipeline")?.frontmatter.published,
    ).toBe(true);
    expect(getPublishedBlogArticles()).toHaveLength(6);
    expect(
      getPublishedBlogArticleBySlug(
        "when-ai-automates-implementation-ownership-is-the-real-edge",
      ),
    ).toBeDefined();
    expect(
      getPublishedBlogArticleBySlug(
        "preparing-healthcare-dashboard-for-technical-handover",
      ),
    ).toBeDefined();
    expect(
      getPublishedBlogArticleBySlug("nodejs-abortcontroller-retry-cancellation"),
    ).toBeDefined();
    expect(
      getPublishedBlogArticleBySlug(
        "designing-a-zero-phi-claim-check-fhir-pipeline",
      ),
    ).toBeDefined();
    expect(
      getPublishedBlogArticleBySlug("risk-first-healthcare-architecture"),
    ).toBeDefined();
  });

  it("rejects case-study slugs that do not match a content file", () => {
    expect(getMdxCaseStudyBySlug("../README")).toBeNull();
    expect(getMdxCaseStudyBySlug("unknown-case-study")).toBeNull();
  });

  it("keeps optional case-study fields and orders Kenya first on /work", () => {
    const studies = getPublishedCaseStudies();
    expect(studies[0]?.frontmatter.slug).toBe("kenya-health-dashboard");

    const study = getMdxCaseStudyBySlug("clinical-workflow-signal-audit");
    expect(study?.frontmatter.featuredOrder).toBe(2);
    expect(study?.frontmatter.clinicalSetting).toBe(
      "ICU (synthetic data, not deployed)",
    );
  });

  it("calculates reading time automatically from content words at 230 wpm", () => {
    const kenya = getMdxCaseStudyBySlug("kenya-health-dashboard");
    const handover = getPublishedBlogArticleBySlug(
      "preparing-healthcare-dashboard-for-technical-handover",
    );

    expect(kenya?.frontmatter.readingTime).toMatch(/^\d+ min$/);
    // Kenya case study was trimmed from ~3,600 words to ~1,000 words (~3-6 min).
    const kenyaMinutes = Number.parseInt(kenya!.frontmatter.readingTime, 10);
    expect(kenyaMinutes).toBeGreaterThanOrEqual(2);
    expect(kenyaMinutes).toBeLessThanOrEqual(6);
    expect(handover?.frontmatter.readingTime).toMatch(/^\d+ min$/);
  });

  it("fails clearly when frontmatter does not satisfy its schema", () => {
    expect(() =>
      parseFrontmatter(caseStudyFrontmatterSchema, { title: "Incomplete" }, "bad.mdx"),
    ).toThrow(/Invalid frontmatter in bad\.mdx/);
  });
});
