import type { MetadataRoute } from "next";

import { site } from "@/data/site";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import { getPublishedBlogArticles } from "@/lib/blog";
import { getVisibleTils } from "@/lib/til";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = getPublishedCaseStudies();
  const blogArticles = getPublishedBlogArticles();
  // Drafts are excluded in production builds.
  const tils = getVisibleTils();

  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/work`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/about`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/experience`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/contact`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/blog`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/til`,
      lastModified: new Date(),
    },
    ...caseStudies.map((caseStudy) => ({
      url: `${site.url}/work/${caseStudy.frontmatter.slug}`,
      lastModified: new Date(caseStudy.frontmatter.date),
    })),
    ...blogArticles.map((article) => ({
      url: `${site.url}/blog/${article.frontmatter.slug}`,
      lastModified: new Date(article.frontmatter.date),
    })),
    ...tils.map((til) => ({
      url: `${site.url}/til/${til.slug}`,
      lastModified: new Date(til.frontmatter.date),
    })),
  ];
}
