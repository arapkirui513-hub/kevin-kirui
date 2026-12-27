import { slugify } from "@/lib/slugify";

export type TocHeading = {
  id: string;
  text: string;
};

export function extractHeadings(
  source: string
): TocHeading[] {
  const headings: TocHeading[] = [];
  const withoutCodeBlocks = source.replace(/^```[\s\S]*?^```/gm, "");

  const regex = /^##\s+(.+)$/gm;

  let match: RegExpExecArray | null;

  while ((match = regex.exec(withoutCodeBlocks)) !== null) {
    const text = match[1].trim().replace(/[`*_]/g, "");

    const id = slugify(text);

    headings.push({
      id,
      text,
    });
  }

  return headings;
}