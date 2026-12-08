/**
 * Remark plugin used in place of next-mdx-remote's default `blockJS`
 * behaviour.
 *
 * By default next-mdx-remote strips every JavaScript expression from MDX,
 * including JSX attribute expressions such as `width={1200}`. This plugin
 * does the same, except that components listed in `allow` may keep
 * attribute expressions that are plain data: arrays, objects, strings,
 * numbers, booleans and null. Anything else on an allowed component
 * (variables, calls, spreads, template expressions) fails the build.
 *
 * Every other component keeps the old behaviour exactly, so existing posts
 * and case studies render the same as before.
 */

type EstreeNode = {
  type: string;
  [key: string]: unknown;
};

type JsxAttribute = {
  type: string;
  name?: string;
  value?:
    | string
    | null
    | {
        type: string;
        value?: string;
        data?: { estree?: EstreeNode | null };
      };
};

type MdastNode = {
  type: string;
  name?: string | null;
  attributes?: JsxAttribute[];
  children?: MdastNode[];
};

export type LiteralPropsOptions = {
  allow: readonly string[];
};

function isLiteralData(node: EstreeNode | null | undefined): boolean {
  if (!node) {
    return false;
  }

  switch (node.type) {
    case "Literal":
      // Regular expressions and BigInts are literals but not plain data.
      return !("regex" in node && node.regex) && !("bigint" in node && node.bigint);

    case "TemplateLiteral":
      return (node.expressions as unknown[]).length === 0;

    case "UnaryExpression":
      return (
        node.operator === "-" &&
        isLiteralData(node.argument as EstreeNode) &&
        typeof (node.argument as { value?: unknown }).value === "number"
      );

    case "ArrayExpression":
      return (node.elements as (EstreeNode | null)[]).every(
        (element) => element !== null && isLiteralData(element),
      );

    case "ObjectExpression":
      return (node.properties as EstreeNode[]).every(
        (property) =>
          property.type === "Property" &&
          property.kind === "init" &&
          !property.computed &&
          !property.method &&
          !property.shorthand &&
          isLiteralData(property.value as EstreeNode),
      );

    default:
      return false;
  }
}

/** True when an attribute expression's estree is a single plain-data value. */
export function isLiteralExpression(estree: EstreeNode | null | undefined): boolean {
  if (!estree || estree.type !== "Program") {
    return false;
  }

  const body = estree.body as EstreeNode[];

  return (
    body.length === 1 &&
    body[0].type === "ExpressionStatement" &&
    isLiteralData(body[0].expression as EstreeNode)
  );
}

function isExpressionValue(value: JsxAttribute["value"]): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    value.type === "mdxJsxAttributeValueExpression"
  );
}

function filterAttributes(node: MdastNode, allow: readonly string[]) {
  if (!node.attributes) {
    return;
  }

  const isAllowed = typeof node.name === "string" && allow.includes(node.name);

  node.attributes = node.attributes.filter((attribute) => {
    if (attribute.type !== "mdxJsxAttribute") {
      // Spread attributes ({...props}) are always removed.
      return false;
    }

    if (!isExpressionValue(attribute.value)) {
      return true;
    }

    if (!isAllowed) {
      return false;
    }

    const value = attribute.value as { value?: string; data?: { estree?: EstreeNode | null } };

    if (!isLiteralExpression(value.data?.estree)) {
      throw new Error(
        `<${node.name} ${attribute.name}={${value.value ?? ""}}>: only plain data ` +
          "(arrays, objects, strings, numbers, booleans) is allowed in MDX attributes.",
      );
    }

    return true;
  });
}

function visit(node: MdastNode, allow: readonly string[]) {
  if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
    filterAttributes(node, allow);
  }

  if (!node.children) {
    return;
  }

  node.children = node.children.filter(
    (child) =>
      child.type !== "mdxFlowExpression" && child.type !== "mdxTextExpression",
  );

  for (const child of node.children) {
    visit(child, allow);
  }
}

export function remarkLiteralProps(options: LiteralPropsOptions) {
  return (tree: MdastNode) => {
    visit(tree, options.allow);
  };
}
