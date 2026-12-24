import { site } from "@/data/site";
import { generatedOgImagePath } from "@/lib/og-card";
import type { BlogFrontmatter } from "@/types/blog";
import type { CaseStudyFrontmatter } from "@/types/case-study";
import type { TilFrontmatter } from "@/types/til";

export function serializeJsonLd(data: Record<string, unknown>): string {
  // Escape "<" so embedded content can never break out of <script>.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,

    name: site.author.name,

    url: site.url,

    jobTitle: site.author.role,

    description: site.description,

    image: `${site.url}${site.seo.defaultImage}`,

    email: site.author.email,

    sameAs: [
      site.social.github,
      site.social.linkedin,
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",

    name: site.name,

    url: site.url,

    description: site.description,

    author: {
      "@id": `${site.url}/#person`,
    },

    inLanguage: "en",
  };
}

export function articleSchema(
  frontmatter: CaseStudyFrontmatter
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: frontmatter.title,

    description: frontmatter.summary,

    image: `${site.url}${
      frontmatter.ogImage ??
      generatedOgImagePath(`/work/${frontmatter.slug}`)
    }`,

    datePublished: frontmatter.date,

    author: {
      "@id": `${site.url}/#person`,
    },

    publisher: {
      "@id": `${site.url}/#person`,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/work/${frontmatter.slug}`,
    },

    keywords: frontmatter.tags,
  };
}

export function softwareSourceCodeSchema(
  frontmatter: CaseStudyFrontmatter
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",

    name: frontmatter.title,

    description: frontmatter.summary,

    url: `${site.url}/work/${frontmatter.slug}`,

    codeRepository: frontmatter.repository,

    datePublished: frontmatter.date,

    author: {
      "@id": `${site.url}/#person`,
    },

    keywords: frontmatter.tags,
  };
}

export function blogArticleSchema(
  frontmatter: BlogFrontmatter
) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",

    headline: frontmatter.title,

    description: frontmatter.summary,

    url: `${site.url}/blog/${frontmatter.slug}`,

    image: `${site.url}${
      frontmatter.ogImage ??
      generatedOgImagePath(`/blog/${frontmatter.slug}`)
    }`,

    datePublished: frontmatter.date,

    author: {
      "@id": `${site.url}/#person`,
    },

    publisher: {
      "@id": `${site.url}/#person`,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/blog/${frontmatter.slug}`,
    },

    keywords: frontmatter.tags,
  };
}

export function tilNoteSchema(
  slug: string,
  frontmatter: TilFrontmatter
) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",

    headline: frontmatter.title,

    description: frontmatter.summary,

    url: `${site.url}/til/${slug}`,

    image: `${site.url}${site.seo.defaultImage}`,

    datePublished: frontmatter.date,

    author: {
      "@id": `${site.url}/#person`,
    },

    publisher: {
      "@id": `${site.url}/#person`,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/til/${slug}`,
    },

    keywords: frontmatter.tags,
  };
}

export function sectionBreadcrumbSchema(
  sectionName: "Work" | "Blog" | "Today I Learned",
  sectionPath: "/work" | "/blog" | "/til",
  title: string,
  slug: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: sectionName,
        item: `${site.url}${sectionPath}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${site.url}${sectionPath}/${slug}`,
      },
    ],
  };
}

export function breadcrumbSchema(
  title: string,
  slug: string
) {
  return sectionBreadcrumbSchema("Work", "/work", title, slug);
}
