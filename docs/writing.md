# Writing TILs and using diagram components

## Writing a TIL

A TIL ("Today I Learned") is a short note: one problem, what fixed it, what you learned. Aim for under 300 words.

1. Create `content/til/<slug>.mdx`. The filename is the URL: `content/til/node-engines-warning.mdx` becomes `/til/node-engines-warning`. Use lowercase words joined by hyphens.
2. Add the frontmatter:

```mdx
---
title: "npm's EBADENGINE warning is worth reading"
date: "2026-12-08"
tags: ["node", "tooling"]
summary: "One sentence that says what you learned."
draft: true
---

Write the note here. Markdown, code blocks and the MDX components below all work.
```

| Field     | Required | Notes                                                    |
| --------- | -------- | -------------------------------------------------------- |
| `title`   | yes      | Shown on `/til` and as the page title.                   |
| `date`    | yes      | `YYYY-MM-DD`, in quotes. The list is sorted newest first. |
| `tags`    | yes      | At least one string.                                     |
| `summary` | yes      | One sentence. Used on `/til` and as the meta description. |
| `draft`   | no       | Defaults to `false`.                                     |

3. Run `npm run dev` and open `/til`. Drafts show in development with a "Draft" badge.
4. When it is ready, set `draft: false` (or delete the line). Drafts are left out of production builds: no page, no list entry, no sitemap entry.

Bad frontmatter fails `npm run build` and `npm test` with the file name and the field that is wrong (schema: `tilFrontmatterSchema` in `lib/content-schemas.ts`).

## `<Figure>`

An image or SVG with required alt text and an optional caption. Works in blog posts, TILs and case studies.

```mdx
<Figure
  src="/images/case-studies/request-flow.svg"
  alt="A request passes through validation, then storage, then the response"
  caption="The request path after the retry change."
/>
```

- `src`: a path under `public/` (for example `/images/...`). SVG files are served as they are, without the image optimizer.
- `alt`: required. An empty or missing `alt` throws, so the build fails. Describe what the image shows.
- `caption`: optional.
- `width` and `height` are accepted but MDX strips `{...}` expressions on this component, so the defaults (1200 by 630) are used. The image always fills the column width.

## `<FlowDiagram>`

Boxes joined by arrows, built from props. No image file needed.

```mdx
<FlowDiagram
  title="Contact form request"
  direction="horizontal"
  steps={[
    { label: "Submit", note: "Browser posts the form" },
    { label: "Rate limit", note: "Upstash, per IP" },
    { label: "Validate" },
    { label: "Send", note: "Resend email" },
  ]}
/>
```

- `title`: required. Shown above the diagram and read by screen readers.
- `steps`: required, at least one. Each step has a `label` and an optional `note`.
- `direction`: `"horizontal"` (default) or `"vertical"`. Horizontal diagrams stack vertically when the column is narrow (phones), so nothing scrolls sideways.
- `steps` must be plain data: arrays, objects, strings and numbers. Variables or function calls fail the build.

Accessibility is built in: the diagram has `role="img"` with the title as its label, followed by a visually hidden ordered list of the steps.

Keep labels short (one to three words) and put detail in `note`. Four or five steps fit well in a row; for more, use `direction="vertical"`.
