import type { z } from "zod";

import type { tilFrontmatterSchema } from "@/lib/content-schemas";

export type TilFrontmatter = z.output<typeof tilFrontmatterSchema>;

export type Til = {
  slug: string;
  frontmatter: TilFrontmatter;
  content: string;
};
