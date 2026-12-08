export type CaseStudyStatus = "Completed" | "In Progress" | "Published";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;

  category: string;
  year: string;

  featured: boolean;

  status: CaseStudyStatus;

  client: string;

  readingTime: string;

  tags: readonly string[];
};

export type CaseStudyFrontmatter = {
  title: string;
  slug: string;
  summary: string;

  published: boolean;
  featured: boolean;
  /** Position among featured projects on the home page (1 first). Unset goes last. */
  featuredOrder?: number;

  date: string;
  year: string;

  client: string;

  /** Where the work applies (e.g. ward, facility type). Empty until filled in. */
  clinicalSetting?: string;

  role: readonly string[];

  category: string;

  tags: readonly string[];

  repository: string;
  demo?: string;

  status: CaseStudyStatus;

  readingTime: string;

  featuredImage: string;

  ogImage?: string;
};

export type PublishedCaseStudy = {
  frontmatter: CaseStudyFrontmatter;
  source: string;
};