import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import {
  caseStudyFrontmatterSchema,
  parseFrontmatter,
} from "@/lib/content-schemas";
import { estimateReadingTime } from "@/lib/reading-time";
import type { CaseStudyFrontmatter } from "@/types/case-study";

const CONTENT_DIRECTORY = path.join(
  process.cwd(),
  "content",
  "case-studies"
);

export type MdxCaseStudy = {
  frontmatter: CaseStudyFrontmatter;
  source: string;
};

function getFilePath(slug: string): string {
  return path.join(CONTENT_DIRECTORY, `${slug}.mdx`);
}

export function getCaseStudySlugs(): string[] {
  return fs
    .readdirSync(CONTENT_DIRECTORY)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getMdxCaseStudyBySlug(
  slug: string
): MdxCaseStudy | null {
  if (!getCaseStudySlugs().includes(slug)) {
    return null;
  }

  const filePath = getFilePath(slug);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const file = fs.readFileSync(filePath, "utf8");

  const { data, content } = matter(file);
  const parsed = parseFrontmatter(
    caseStudyFrontmatterSchema,
    data,
    filePath,
  );

  if (parsed.slug !== slug) {
    throw new Error(
      `Invalid frontmatter in ${filePath}: slug must match the filename`,
    );
  }

  const frontmatter: CaseStudyFrontmatter = {
    ...parsed,
    readingTime: estimateReadingTime(content),
  };

  return {
    frontmatter,
    source: content,
  };
}

export function getAllMdxCaseStudies(): MdxCaseStudy[] {
  return getCaseStudySlugs()
    .map(getMdxCaseStudyBySlug)
    .filter(
      (study): study is MdxCaseStudy =>
        study !== null
    )
    .sort((a, b) => {
      const orderA = a.frontmatter.featuredOrder ?? Number.POSITIVE_INFINITY;
      const orderB = b.frontmatter.featuredOrder ?? Number.POSITIVE_INFINITY;
      if (orderA !== orderB) {
        return orderA - orderB;
      }

      const dateDiff =
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime();
      if (dateDiff !== 0) {
        return dateDiff;
      }

      return a.frontmatter.slug.localeCompare(b.frontmatter.slug);
    });
}