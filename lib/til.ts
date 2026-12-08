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

function getTilFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"));
}

function readTil(dir: string, filename: string): Til {
  const filePath = path.join(dir, filename);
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

// `dir` defaults to content/til; tests pass a fixtures folder.

/** Every TIL, drafts included, newest first. */
export function getAllTils(dir: string = TIL_DIR): Til[] {
  return getTilFiles(dir)
    .map((filename) => readTil(dir, filename))
    .sort(
      (a, b) =>
        b.frontmatter.date.localeCompare(a.frontmatter.date) ||
        a.frontmatter.title.localeCompare(b.frontmatter.title),
    );
}

/** TILs that may be shown in the given environment, newest first. */
export function getVisibleTils(
  nodeEnv: string | undefined = process.env.NODE_ENV,
  dir: string = TIL_DIR,
): Til[] {
  const showDrafts = shouldShowDrafts(nodeEnv);

  return getAllTils(dir).filter((til) => showDrafts || !til.frontmatter.draft);
}

/** True when at least one TIL is published (not a draft), in any environment. */
export function hasPublishedTils(dir: string = TIL_DIR): boolean {
  return getAllTils(dir).some((til) => !til.frontmatter.draft);
}

export function getVisibleTilBySlug(
  slug: string,
  nodeEnv: string | undefined = process.env.NODE_ENV,
  dir: string = TIL_DIR,
): Til | undefined {
  if (!getTilFiles(dir).includes(`${slug}.mdx`)) {
    return undefined;
  }

  return getVisibleTils(nodeEnv, dir).find((til) => til.slug === slug);
}
