/**
 * CV files served from public/cv/. Each CV comes in the same four
 * formats; the hero menu offers the health tech version only.
 */

export const cvFormats = [
  { ext: "pdf", label: "PDF" },
  { ext: "docx", label: "Word (.docx)" },
  { ext: "md", label: "Markdown" },
  { ext: "txt", label: "Plain text" },
] as const;

export const cvs = [
  { id: "healthtech", title: "Software and Healthcare AI CV", base: "Kevin-Kirui-HealthTech-CV" },
  {
    id: "biomedical",
    title: "Biomedical engineering CV",
    base: "Kevin-Kirui-Biomedical-Engineering-CV",
  },
] as const;

export type CvBase = (typeof cvs)[number]["base"];

export function cvFiles(base: CvBase) {
  return cvFormats.map((format) => {
    const filename = `${base}.${format.ext}`;
    return { ...format, filename, href: `/cv/${filename}` };
  });
}
