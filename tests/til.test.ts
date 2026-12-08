import { describe, expect, it } from "vitest";

import {
  parseFrontmatter,
  tilFrontmatterSchema,
} from "@/lib/content-schemas";
import {
  getAllTils,
  getVisibleTilBySlug,
  getVisibleTils,
  shouldShowDrafts,
} from "@/lib/til";

const SAMPLE_DRAFT = "tests-crashed-node-version-mismatch";

const valid = {
  title: "A thing I learned",
  date: "2026-12-08",
  tags: ["node"],
  summary: "One sentence about it.",
};

describe("TIL frontmatter schema", () => {
  it("accepts valid frontmatter and defaults draft to false", () => {
    const parsed = parseFrontmatter(tilFrontmatterSchema, valid, "ok.mdx");

    expect(parsed).toEqual({ ...valid, draft: false });
  });

  it("keeps an explicit draft flag", () => {
    const parsed = parseFrontmatter(
      tilFrontmatterSchema,
      { ...valid, draft: true },
      "draft.mdx",
    );

    expect(parsed.draft).toBe(true);
  });

  it.each([
    ["missing title", { ...valid, title: undefined }, /title/],
    ["blank title", { ...valid, title: "  " }, /title/],
    ["date not YYYY-MM-DD", { ...valid, date: "08/12/2026" }, /date/],
    ["impossible date", { ...valid, date: "2026-02-30" }, /date/],
    ["tags as a string", { ...valid, tags: "node" }, /tags/],
    ["empty tags", { ...valid, tags: [] }, /tags/],
    ["blank tag", { ...valid, tags: ["node", ""] }, /tags\.1/],
    ["missing summary", { ...valid, summary: undefined }, /summary/],
    ["draft as a string", { ...valid, draft: "yes" }, /draft/],
  ])("rejects %s", (_name, data, field) => {
    expect(() => parseFrontmatter(tilFrontmatterSchema, data, "bad.mdx")).toThrow(
      /Invalid frontmatter in bad\.mdx/,
    );
    expect(() => parseFrontmatter(tilFrontmatterSchema, data, "bad.mdx")).toThrow(
      field,
    );
  });

  it("validates every TIL file in content/til", () => {
    expect(() => getAllTils()).not.toThrow();
    expect(getAllTils().map((til) => til.slug)).toContain(SAMPLE_DRAFT);
  });
});

describe("TIL drafts", () => {
  it("are hidden in production", () => {
    expect(shouldShowDrafts("production")).toBe(false);

    const slugs = getVisibleTils("production").map((til) => til.slug);
    expect(slugs).not.toContain(SAMPLE_DRAFT);
    expect(getVisibleTils("production").every((til) => !til.frontmatter.draft)).toBe(true);
    expect(getVisibleTilBySlug(SAMPLE_DRAFT, "production")).toBeUndefined();
  });

  it("are shown in development and test", () => {
    expect(shouldShowDrafts("development")).toBe(true);
    expect(getVisibleTilBySlug(SAMPLE_DRAFT, "development")?.frontmatter.draft).toBe(true);
    expect(getVisibleTils("test").map((til) => til.slug)).toContain(SAMPLE_DRAFT);
  });

  it("are listed newest first", () => {
    const dates = getVisibleTils("development").map((til) => til.frontmatter.date);

    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("do not resolve slugs that are not content files", () => {
    expect(getVisibleTilBySlug("../blog/nodejs-abortcontroller-retry-cancellation", "development")).toBeUndefined();
    expect(getVisibleTilBySlug("unknown-note", "development")).toBeUndefined();
  });
});
