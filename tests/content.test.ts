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
    expect(getPublishedBlogArticles()).toHaveLength(5);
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

  it("keeps optional case-study fields the pages rely on", () => {
    const study = getMdxCaseStudyBySlug("clinical-workflow-signal-audit");

    expect(study?.frontmatter.featuredOrder).toBe(1);
    expect(study?.frontmatter.clinicalSetting).toBe(
      "ICU (synthetic data, not deployed)",
    );
  });

  it("fails clearly when frontmatter does not satisfy its schema", () => {
    expect(() =>
      parseFrontmatter(caseStudyFrontmatterSchema, { title: "Incomplete" }, "bad.mdx"),
    ).toThrow(/Invalid frontmatter in bad\.mdx/);
  });
});
