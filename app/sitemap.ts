import type { MetadataRoute } from "next";

import { site } from "@/data/site";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import { getPublishedBlogArticles } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = getPublishedCaseStudies();
  const blogArticles = getPublishedBlogArticles();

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
      url: `${site.url}/contact`,
      lastModified: new Date(),
    },
    {
      url: `${site.url}/blog`,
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
  ];
}
