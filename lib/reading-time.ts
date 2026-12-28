/**
 * Estimates reading time from MDX body content (frontmatter already stripped)
 * at 230 words per minute, excluding JSX tags, fenced code blocks, and
 * markdown punctuation.
 */
export function estimateReadingTime(source: string): string {
  const plainText = source
    .replace(/^```[\s\S]*?^```/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~>#-]/g, " ")
    .trim();

  const words = plainText ? plainText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 230));
  return `${minutes} min`;
}
