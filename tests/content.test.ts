import { describe, expect, it } from "vitest";

import { getPublishedBlogArticles, getPublishedBlogArticleBySlug } from "@/lib/blog";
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
    expect(getAllMdxCaseStudies()).toHaveLength(4);
    expect(getPublishedBlogArticles()).toHaveLength(1);
    expect(
      getPublishedBlogArticleBySlug("nodejs-abortcontroller-retry-cancellation"),
    ).toBeDefined();
  });

  it("rejects case-study slugs that do not match a content file", () => {
    expect(getMdxCaseStudyBySlug("../README")).toBeNull();
    expect(getMdxCaseStudyBySlug("unknown-case-study")).toBeNull();
  });

  it("fails clearly when frontmatter does not satisfy its schema", () => {
    expect(() =>
      parseFrontmatter(caseStudyFrontmatterSchema, { title: "Incomplete" }, "bad.mdx"),
    ).toThrow(/Invalid frontmatter in bad\.mdx/);
  });
});
