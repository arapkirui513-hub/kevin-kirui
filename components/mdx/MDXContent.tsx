import { compileMDX } from "next-mdx-remote/rsc";

import { Callout } from "./Callout";
import { CaseSummary } from "./CaseSummary";
import { DataTable } from "./DataTable";
import { MetricCard } from "./MetricCard";
import { MetricGrid } from "./MetricGrid";
import { Figure } from "./Figure";
import { FlowDiagram } from "./FlowDiagram";
import { isValidElement, type ReactNode } from "react";

import { remarkLiteralProps } from "@/lib/mdx-literal-props";
import { slugify } from "@/lib/slugify";

type MDXContentProps = {
  source: string;
  className?: string;
};

type HeadingProps = {
  children: ReactNode;
};

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function H2({ children }: HeadingProps) {
  const text = extractText(children);

  return (
    <h2 id={slugify(text)}>
      {children}
    </h2>
  );
}

function H3({ children }: HeadingProps) {
  const text = extractText(children);

  return (
    <h3 id={slugify(text)}>
      {children}
    </h3>
  );
}

const components = {
  Callout,
  CaseSummary,
  DataTable,
  Figure,
  FlowDiagram,
  MetricCard,
  MetricGrid,
  h2: H2,
  h3: H3,
};

// Components that may receive plain-data attribute expressions such as
// steps={[...]}. Every other component keeps next-mdx-remote's default of
// stripping attribute expressions (see lib/mdx-literal-props.ts).
const LITERAL_PROP_COMPONENTS = ["DataTable", "FlowDiagram", "MetricGrid"] as const;

export async function compileContent(source: string) {
  const { content } = await compileMDX({
    source,
    components,
    options: {
      // remarkLiteralProps takes over expression blocking; dangerous-call
      // blocking stays on as a second check.
      blockJS: false,
      blockDangerousJS: true,
      mdxOptions: {
        remarkPlugins: [
          [remarkLiteralProps, { allow: LITERAL_PROP_COMPONENTS }],
        ],
      },
    },
  });

  return content;
}

export async function MDXContent({
  source,
  className = "case-study-content",
}: MDXContentProps) {
  const content = await compileContent(source);

  return (
    <article className={className}>
      {content}
    </article>
  );
}