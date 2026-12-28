import { z } from "zod";

export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const dateSchema = z.iso.date();
const imageSchema = z
  .string()
  .min(1)
  .refine((value) => {
    if (value.startsWith("/") && !value.startsWith("//")) {
      return true;
    }

    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }, "Expected a root-relative path or HTTP(S) URL");

const webUrlSchema = z.url({
  protocol: /^https?$/,
});

export const caseStudyFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: slugSchema,
  summary: z.string().min(1),
  published: z.boolean(),
  featured: z.boolean(),
  featuredOrder: z.number().int().positive().optional(),
  date: dateSchema,
  year: z.string().regex(/^\d{4}$/),
  // May be empty until filled in (not rendered on any page).
  client: z.string(),
  // May be empty: the project page shows a TODO until it is filled in.
  clinicalSetting: z.string().optional(),
  role: z.array(z.string().min(1)).min(1),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  repository: webUrlSchema,
  demo: webUrlSchema.optional(),
  status: z.enum(["Completed", "In Progress", "Published"]),
  readingTime: z.string().min(1).optional(),
  featuredImage: imageSchema,
  // Optional: without it, app/work/[slug]/opengraph-image.tsx generates one.
  ogImage: imageSchema.optional(),
});

export const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: slugSchema,
  summary: z.string().min(1),
  published: z.boolean(),
  date: dateSchema,
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  readingTime: z.string().min(1).optional(),
  featuredImage: imageSchema.optional(),
  ogImage: imageSchema.optional(),
});

// TIL ("Today I Learned") notes. The slug comes from the filename, so there
// is no slug field. Drafts are shown in development only (see lib/til.ts).
export const tilFrontmatterSchema = z.object({
  title: z.string().trim().min(1),
  date: dateSchema,
  tags: z.array(z.string().trim().min(1)).min(1),
  summary: z.string().trim().min(1),
  draft: z.boolean().default(false),
});

export function parseFrontmatter<T>(
  schema: z.ZodType<T>,
  data: unknown,
  filename: string,
): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid frontmatter in ${filename}: ${details}`);
  }

  return result.data;
}
