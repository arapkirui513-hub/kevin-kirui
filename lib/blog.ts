import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import type { BlogArticle, BlogFrontmatter } from "@/types/blog";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function getBlogFiles() {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"));
}

function readBlogArticle(filename: string): BlogArticle {
  const filePath = path.join(BLOG_DIR, filename);
  const source = fs.readFileSync(filePath, "utf8");

  const { data, content } = matter(source);

  return {
    frontmatter: data as BlogFrontmatter,
    content,
  };
}

export function getAllBlogArticles(): BlogArticle[] {
  return getBlogFiles()
    .map(readBlogArticle)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime(),
    );
}

export function getPublishedBlogArticles(): BlogArticle[] {
  return getAllBlogArticles().filter(
    (article) => article.frontmatter.published,
  );
}

export function getPublishedBlogArticleBySlug(
  slug: string,
): BlogArticle | undefined {
  return getPublishedBlogArticles().find(
    (article) => article.frontmatter.slug === slug,
  );
}