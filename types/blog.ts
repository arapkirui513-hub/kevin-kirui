export type BlogFrontmatter = {
  title: string;
  slug: string;
  summary: string;
  published: boolean;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  featuredImage?: string;
  ogImage?: string;
};

export type BlogArticle = {
  frontmatter: BlogFrontmatter;
  content: string;
};