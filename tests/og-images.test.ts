import { describe, expect, it } from "vitest";

import { generateImageMetadata as blogImageMetadata } from "@/app/blog/[slug]/opengraph-image";
import { generateImageMetadata as workImageMetadata } from "@/app/work/[slug]/opengraph-image";
import { getPublishedBlogArticles } from "@/lib/blog";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import { generatedOgImagePath, OG_IMAGE_ID } from "@/lib/og-card";

// Pages without an ogImage of their own get a generated card. Pages with
// one keep it: the generated route returns no image metadata for them.
const GENERATED_WORK = [
  "ai-image-content-matching",
  "fhir-telemetry-pipeline",
  "maintenance-reporting-pipeline",
];
const GENERATED_BLOG = [
  "designing-a-zero-phi-claim-check-fhir-pipeline",
  "keeping-hospital-equipment-in-service",
  "nodejs-abortcontroller-retry-cancellation",
  "preparing-healthcare-dashboard-for-technical-handover",
  "risk-first-healthcare-architecture",
  "when-ai-automates-implementation-ownership-is-the-real-edge",
];

describe("generated Open Graph images", () => {
  it("builds the card URL from the page path", () => {
    expect(generatedOgImagePath("/blog/a-post")).toBe(
      `/blog/a-post/opengraph-image/${OG_IMAGE_ID}`,
    );
  });

  it.each(getPublishedCaseStudies().map((study) => study.frontmatter))(
    "case study $slug: generated only without its own ogImage",
    async (frontmatter) => {
      const images = await workImageMetadata({
        params: Promise.resolve({ slug: frontmatter.slug }),
      });

      if (GENERATED_WORK.includes(frontmatter.slug)) {
        expect(frontmatter.ogImage).toBeUndefined();
        expect(images).toEqual([
          expect.objectContaining({
            id: OG_IMAGE_ID,
            alt: frontmatter.title,
            size: { width: 1200, height: 630 },
          }),
        ]);
      } else {
        expect(frontmatter.ogImage).toBeTruthy();
        expect(images).toEqual([]);
      }
    },
  );

  it.each(getPublishedBlogArticles().map((article) => article.frontmatter))(
    "blog post $slug: generated only without its own ogImage",
    async (frontmatter) => {
      const images = await blogImageMetadata({
        params: Promise.resolve({ slug: frontmatter.slug }),
      });

      if (GENERATED_BLOG.includes(frontmatter.slug)) {
        expect(frontmatter.ogImage).toBeUndefined();
        expect(images).toHaveLength(1);
      } else {
        expect(images).toEqual([]);
      }
    },
  );

  it("no longer uses the triage image for the AbortController post", () => {
    const post = getPublishedBlogArticles().find(
      (article) =>
        article.frontmatter.slug ===
        "nodejs-abortcontroller-retry-cancellation",
    );

    expect(post?.frontmatter.ogImage).toBeUndefined();
    expect(post?.frontmatter.featuredImage).toBeUndefined();
  });
});
