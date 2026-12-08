import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import {
  parseFrontmatter,
  slugSchema,
  tilFrontmatterSchema,
} from "@/lib/content-schemas";
import type { Til } from "@/types/til";

const TIL_DIR = path.join(process.cwd(), "content", "til");

function getTilFiles(): string[] {
  if (!fs.existsSync(TIL_DIR)) {
    return [];
  }

  return fs
    .readdirSync(TIL_DIR)
    .filter((file) => file.endsWith(".mdx"));
}

function readTil(filename: string): Til {
  const filePath = path.join(TIL_DIR, filename);
  const slug = filename.replace(/\.mdx$/, "");

  if (!slugSchema.safeParse(slug).success) {
    throw new Error(
      `Invalid TIL filename ${filePath}: use lowercase words joined by hyphens`,
    );
  }

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));

  return {
    slug,
    frontmatter: parseFrontmatter(tilFrontmatterSchema, data, filePath),
    content,
  };
}

/** Drafts are visible everywhere except production builds and servers. */
export function shouldShowDrafts(
  nodeEnv: string | undefined = process.env.NODE_ENV,
): boolean {
  return nodeEnv !== "production";
}

/** Every TIL, drafts included, newest first. */
export function getAllTils(): Til[] {
  return getTilFiles()
    .map(readTil)
    .sort(
      (a, b) =>
        b.frontmatter.date.localeCompare(a.frontmatter.date) ||
        a.frontmatter.title.localeCompare(b.frontmatter.title),
    );
}

/** TILs that may be shown in the given environment, newest first. */
export function getVisibleTils(
  nodeEnv: string | undefined = process.env.NODE_ENV,
): Til[] {
  const showDrafts = shouldShowDrafts(nodeEnv);

  return getAllTils().filter((til) => showDrafts || !til.frontmatter.draft);
}

export function getVisibleTilBySlug(
  slug: string,
  nodeEnv: string | undefined = process.env.NODE_ENV,
): Til | undefined {
  if (!getTilFiles().includes(`${slug}.mdx`)) {
    return undefined;
  }

  return getVisibleTils(nodeEnv).find((til) => til.slug === slug);
}
