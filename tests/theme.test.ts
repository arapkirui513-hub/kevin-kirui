import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

describe("theme components", () => {
  it("renders ThemeToggle with accessible button attributes in ThemeProvider", () => {
    const html = renderToStaticMarkup(
      createElement(
        ThemeProvider,
        null,
        createElement(ThemeToggle, null),
      ),
    );

    expect(html).toContain("<button");
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-label="Toggle theme"');
  });

  it("renders ThemeProvider wrapping children elements", () => {
    const html = renderToStaticMarkup(
      createElement(
        ThemeProvider,
        null,
        createElement("div", { id: "test-content" }, "Hello Theme"),
      ),
    );

    expect(html).toContain('id="test-content"');
    expect(html).toContain("Hello Theme");
  });
});
