import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Callout, calloutLabels } from "@/components/mdx/Callout";
import { CaseSummary, type CaseSummaryProps } from "@/components/mdx/CaseSummary";
import { DataTable } from "@/components/mdx/DataTable";
import { Figure } from "@/components/mdx/Figure";
import { FlowDiagram, type FlowDiagramProps } from "@/components/mdx/FlowDiagram";
import { compileContent } from "@/components/mdx/MDXContent";

function render(element: Parameters<typeof renderToStaticMarkup>[0]) {
  return renderToStaticMarkup(element);
}

function countOf(haystack: string, needle: string) {
  return haystack.split(needle).length - 1;
}

type CalloutOptions = Omit<Parameters<typeof Callout>[0], "children">;

function renderCallout(props: CalloutOptions) {
  return render(
    createElement(Callout, props as Parameters<typeof Callout>[0], "Body"),
  );
}

describe("<Callout>", () => {
  it.each([
    ["warning", "Limitation"],
    ["decision", "Design decision"],
    ["info", "Note"],
    ["success", "Result"],
  ] as const)("labels the %s variant as %s", (variant, label) => {
    const html = renderCallout({ variant });

    expect(calloutLabels[variant]).toBe(label);
    expect(html).toContain(`>${label}</p>`);
    expect(html).toContain("Body");
  });

  it("defaults to the Note label", () => {
    expect(renderCallout({})).toContain(">Note</p>");
  });

  it("keeps a title under the label without skipping heading levels", () => {
    const withTitle = renderCallout({ variant: "warning", title: "Main weakness" });
    const withoutTitle = renderCallout({ variant: "warning" });

    expect(withTitle.indexOf(">Limitation</p>")).toBeLessThan(
      withTitle.indexOf("Main weakness"),
    );
    expect(withTitle).not.toContain("<h4");
    expect(withTitle).toContain(">Main weakness</p>");
    expect(withoutTitle).not.toContain("Main weakness");
  });

  it("uses the same neutral styling for every variant", () => {
    const classes = (["warning", "decision", "info", "success"] as const).map(
      (variant) => renderCallout({ variant }).match(/<aside class="([^"]+)"/)?.[1],
    );

    expect(new Set(classes).size).toBe(1);
    expect(classes[0]).toContain("border-line");
    expect(classes[0]).not.toMatch(/amber|emerald|sky|lilac|border-l-4/);
  });
});

describe("<Figure>", () => {
  it.each([
    ["empty", ""],
    ["blank", "   "],
    ["missing", undefined],
  ])("requires alt text (%s alt throws)", (_name, alt) => {
    expect(() =>
      render(
        createElement(Figure, {
          src: "/images/example.png",
          alt: alt as string,
        }),
      ),
    ).toThrow(/"alt" is required/);
  });

  it("renders alt and an optional theme-aware caption", () => {
    const withCaption = render(
      createElement(Figure, {
        src: "/images/example.png",
        alt: "Request flow",
        caption: "How a request moves",
      }),
    );
    const withoutCaption = render(
      createElement(Figure, { src: "/images/example.png", alt: "Request flow" }),
    );

    expect(withCaption).toContain('alt="Request flow"');
    expect(withCaption).toContain("<figcaption");
    expect(withCaption).toContain("How a request moves");
    expect(withCaption).toContain("text-ink-muted");
    expect(withCaption).not.toContain("text-black/60");
    expect(withoutCaption).not.toContain("<figcaption");
  });

  it("serves SVG files without the image optimizer", () => {
    const html = render(
      createElement(Figure, { src: "/images/diagram.svg", alt: "Diagram" }),
    );

    expect(html).toContain('src="/images/diagram.svg"');
  });
});

const steps = [
  { label: "Request", note: "Client calls the API" },
  { label: "Validate" },
  { label: "Store", note: "Write to Postgres" },
  { label: "Respond" },
];

function renderFlow(props: FlowDiagramProps) {
  return render(createElement(FlowDiagram, props));
}

describe("<FlowDiagram>", () => {
  it("renders every step, in order, with notes", () => {
    const html = renderFlow({ title: "Request lifecycle", steps });

    let lastIndex = -1;
    for (const step of steps) {
      const index = html.indexOf(step.label, lastIndex + 1);
      expect(index).toBeGreaterThan(lastIndex);
      lastIndex = index;
    }

    expect(html).toContain("Client calls the API");
    expect(html).toContain("Write to Postgres");
    // One arrow between each pair of steps.
    expect(countOf(html, "<svg")).toBe(steps.length - 1);
  });

  it("is labelled for screen readers with a hidden ordered list", () => {
    const html = renderFlow({ title: "Request lifecycle", steps });

    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Request lifecycle"');

    const list = html.slice(html.indexOf('<ol class="sr-only"'));
    expect(list).toContain("<li>Request: Client calls the API</li>");
    expect(list).toContain("<li>Validate</li>");
    expect(list).toContain("<li>Store: Write to Postgres</li>");
    expect(list).toContain("<li>Respond</li>");
    expect(countOf(list, "<li>")).toBe(steps.length);
  });

  it("only switches to a row layout in horizontal mode", () => {
    const horizontal = renderFlow({ title: "Flow", steps, direction: "horizontal" });
    const vertical = renderFlow({ title: "Flow", steps, direction: "vertical" });

    expect(horizontal).toContain("@2xl:flex-row");
    expect(vertical).not.toContain("@2xl:flex-row");
  });

  it.each([
    ["no steps", { title: "Flow", steps: [] }],
    ["a blank label", { title: "Flow", steps: [{ label: " " }] }],
    ["a blank title", { title: "", steps }],
    ["an unknown direction", { title: "Flow", steps, direction: "diagonal" }],
  ])("rejects %s", (_name, props) => {
    expect(() => renderFlow(props as FlowDiagramProps)).toThrow(
      /Invalid <FlowDiagram> props/,
    );
  });
});

const summary = {
  problem: "Reports are routed by hand.",
  built: "A routing pipeline.",
  result: "8 of 8 cases matched.",
};

function renderSummary(props: CaseSummaryProps) {
  return render(createElement(CaseSummary, props));
}

describe("<CaseSummary>", () => {
  it("renders Problem, What I built and Result in order", () => {
    const html = renderSummary(summary);

    const order = ["Problem", "What I built", "Result"].map((term) =>
      html.indexOf(`>${term}</dt>`),
    );
    expect(order.every((index) => index > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain("8 of 8 cases matched.");
    expect(html).toContain('aria-label="60-second summary"');
  });

  it("only shows Problem when given", () => {
    const withoutProblem = { built: summary.built, result: summary.result };

    expect(renderSummary(withoutProblem)).not.toContain(">Problem</dt>");
    expect(renderSummary(withoutProblem)).toContain(">What I built</dt>");
  });

  it("only shows Limits when given", () => {
    expect(renderSummary(summary)).not.toContain(">Limits</dt>");
    expect(
      renderSummary({ ...summary, limits: "Eight curated cases only." }),
    ).toContain(">Limits</dt>");
  });

  it("marks TODO values so they stay visible", () => {
    const html = renderSummary({ ...summary, problem: "TODO: state the problem" });

    expect(html).toContain('<span class="italic text-ink-subtle">TODO: state the problem</span>');
  });

  it.each([
    ["a missing result", { ...summary, result: undefined }],
    ["a blank problem", { ...summary, problem: " " }],
    ["a blank result", { ...summary, result: " " }],
    ["a blank limits", { ...summary, limits: "" }],
  ])("rejects %s", (_name, props) => {
    expect(() => renderSummary(props as CaseSummaryProps)).toThrow(
      /Invalid <CaseSummary> props/,
    );
  });
});

describe("<DataTable>", () => {
  const props = {
    caption: "Tiers",
    columns: ["Tier", "Target", "Events"],
    rows: [
      ["Review", "30 min", 157],
      ["Activate", "5 min", 36],
    ],
    numeric: [2],
  };

  it("renders a header row, row headers and cells in order", () => {
    const html = render(createElement(DataTable, props));

    expect(html).toContain('<th scope="col"');
    expect(countOf(html, 'scope="row"')).toBe(2);
    expect(html.indexOf("Review")).toBeLessThan(html.indexOf("Activate"));
    expect(html).toContain(">157</td>");
  });

  it("right-aligns numeric columns only", () => {
    const html = render(createElement(DataTable, props));

    expect(html).toMatch(/<td class="num">157<\/td>/);
    expect(html).toMatch(/<td>30 min<\/td>/);
  });

  it("gives the table a caption and keyboard-scrollable region for screen readers", () => {
    const html = render(createElement(DataTable, props));
    expect(html).toContain('<caption class="sr-only">Tiers</caption>');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('role="region"');
    expect(html).toContain('aria-label="Tiers"');
  });

  it("rejects a row with the wrong number of cells", () => {
    expect(() =>
      render(createElement(DataTable, { ...props, rows: [["Review", 1]] })),
    ).toThrow(/rows\.0: has 2 cells, expected 3/);
  });
});

describe("MDX components map", () => {
  async function renderMdx(source: string) {
    return render(await compileContent(source));
  }

  it("passes array props to <FlowDiagram> from MDX", async () => {
    const html = await renderMdx(`
<FlowDiagram
  title="From MDX"
  direction="vertical"
  steps={[{ label: "One", note: "first" }, { label: "Two" }]}
/>
`);

    expect(html).toContain('aria-label="From MDX"');
    expect(html).toContain("<li>One: first</li>");
    expect(html).toContain("<li>Two</li>");
  });

  it("renders <CaseSummary> from string attributes in MDX", async () => {
    const html = await renderMdx(`
<CaseSummary
  problem="P"
  built="B"
  result="R"
  limits="L"
/>
`);

    expect(html).toContain(">Limits</dt>");
    expect(html).toContain(">L</dd>");
  });

  it("passes array props to <DataTable> and columns to <MetricGrid> from MDX", async () => {
    const html = await renderMdx(`
<DataTable caption="T" columns={["A", "B"]} rows={[["x", 1]]} numeric={[1]} />

<MetricGrid columns={4}>
<MetricCard label="L" value="V" />
</MetricGrid>
`);

    expect(html).toContain('<th scope="row" class="font-semibold text-ink">x</th>');
    expect(html).toContain("lg:grid-cols-4");
  });

  it("rejects non-literal expressions on <FlowDiagram>", async () => {
    await expect(
      renderMdx(`<FlowDiagram title="X" steps={globalThis.steps} />`),
    ).rejects.toThrow(/only plain data/);
  });

  it("keeps stripping attribute expressions on other components", async () => {
    // Existing posts pass width={...} to Figure; that was always dropped,
    // so they must keep rendering at the default size.
    const html = await renderMdx(
      `<Figure src="/images/example.png" alt="Example" width={1896} height={882} />`,
    );

    expect(html).toContain('width="1200"');
    expect(html).not.toContain("1896");
  });

  it("fails when a Figure in MDX has an empty alt", async () => {
    await expect(
      renderMdx(`<Figure src="/images/example.png" alt="" />`).then((html) => html),
    ).rejects.toThrow(/"alt" is required/);
  });
});
