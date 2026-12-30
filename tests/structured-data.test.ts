import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { generateMetadata as workMetadata } from "@/app/work/[slug]/page";
import { site } from "@/data/site";
import { getPublishedBlogArticleBySlug } from "@/lib/blog";
import { getPublishedCaseStudyBySlug } from "@/lib/case-studies";
import { generatedOgImagePath } from "@/lib/og-card";
import {
  articleSchema,
  blogArticleSchema,
  breadcrumbSchema,
  personSchema,
  sectionBreadcrumbSchema,
  serializeJsonLd,
  softwareSourceCodeSchema,
  tilNoteSchema,
} from "@/lib/structured-data";
import { getVisibleTilBySlug } from "@/lib/til";

describe("robots.txt and sitemap.xml", () => {
  it("allows crawling content routes while disallowing /api/ and pointing to sitemap.xml", () => {
    const result = robots();

    expect(result.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    });
    expect(result.sitemap).toBe(`${site.url}/sitemap.xml`);
  });

  it("includes the FHIR case study, blog post, and FastAPI 422 TIL in sitemap.xml", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain(`${site.url}/work/fhir-telemetry-pipeline`);
    expect(urls).toContain(
      `${site.url}/blog/designing-a-zero-phi-claim-check-fhir-pipeline`,
    );
    expect(urls).toContain(
      `${site.url}/til/fastapi-422-validation-errors-echo-phi`,
    );
  });
});

describe("JSON-LD structured data", () => {
  it("builds Person schema using the author headshot image", () => {
    const person = personSchema();

    expect(person).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.author.name,
      url: site.url,
      jobTitle: site.author.role,
      image: `${site.url}${site.author.headshot}`,
      email: site.author.email,
      sameAs: [site.social.github, site.social.linkedin],
    });
  });

  it("escapes < characters in serializeJsonLd so script tags cannot break out", () => {
    const serialized = serializeJsonLd({
      headline: "</script><script>alert(1)</script>",
    });

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
  });

  it("builds Article, SoftwareSourceCode, and BreadcrumbList schemas for case studies", async () => {
    const study = getPublishedCaseStudyBySlug("fhir-telemetry-pipeline");
    expect(study).not.toBeNull();
    const fm = study!.frontmatter;

    const article = articleSchema(fm);
    const code = softwareSourceCodeSchema(fm);
    const crumbs = breadcrumbSchema(fm.title, fm.slug);

    expect(article["@type"]).toBe("Article");
    expect(article.image).toBe(
      `${site.url}${generatedOgImagePath("/work/fhir-telemetry-pipeline")}`,
    );

    expect(code).toMatchObject({
      "@type": "SoftwareSourceCode",
      name: fm.title,
      url: `${site.url}/work/fhir-telemetry-pipeline`,
      codeRepository: "https://github.com/arapkirui513-hub/fhir-telemetry-pipeline",
      datePublished: fm.date,
      author: { "@id": `${site.url}/#person` },
    });

    expect(crumbs.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
      {
        "@type": "ListItem",
        position: 3,
        name: fm.title,
        item: `${site.url}/work/fhir-telemetry-pipeline`,
      },
    ]);

    const metadata = await workMetadata({
      params: Promise.resolve({ slug: "fhir-telemetry-pipeline" }),
    });
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: fm.date,
      tags: fm.tags,
    });
  });

  it("builds TechArticle and BreadcrumbList schemas for blog posts", () => {
    const article = getPublishedBlogArticleBySlug(
      "designing-a-zero-phi-claim-check-fhir-pipeline",
    );
    expect(article).toBeDefined();
    const fm = article!.frontmatter;

    const schema = blogArticleSchema(fm);
    const crumbs = sectionBreadcrumbSchema("Blog", "/blog", fm.title, fm.slug);

    expect(schema).toMatchObject({
      "@type": "TechArticle",
      headline: fm.title,
      url: `${site.url}/blog/designing-a-zero-phi-claim-check-fhir-pipeline`,
      image: `${site.url}${generatedOgImagePath("/blog/designing-a-zero-phi-claim-check-fhir-pipeline")}`,
      datePublished: fm.date,
      author: { "@id": `${site.url}/#person` },
      keywords: fm.tags,
    });

    expect(crumbs.itemListElement[1]).toEqual({
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${site.url}/blog`,
    });
  });

  it("builds TechArticle and BreadcrumbList schemas for TIL notes", () => {
    const til = getVisibleTilBySlug(
      "fastapi-422-validation-errors-echo-phi",
      "production",
    );
    expect(til).toBeDefined();

    const schema = tilNoteSchema(til!.slug, til!.frontmatter);
    const crumbs = sectionBreadcrumbSchema(
      "Today I Learned",
      "/til",
      til!.frontmatter.title,
      til!.slug,
    );

    expect(schema).toMatchObject({
      "@type": "TechArticle",
      headline: til!.frontmatter.title,
      url: `${site.url}/til/fastapi-422-validation-errors-echo-phi`,
      image: `${site.url}${site.seo.defaultImage}`,
      datePublished: til!.frontmatter.date,
      author: { "@id": `${site.url}/#person` },
      keywords: til!.frontmatter.tags,
    });

    expect(crumbs.itemListElement[1]).toEqual({
      "@type": "ListItem",
      position: 2,
      name: "Today I Learned",
      item: `${site.url}/til`,
    });
  });
});
