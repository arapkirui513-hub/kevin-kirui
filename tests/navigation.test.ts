import { describe, expect, it } from "vitest";

import { isNavItemActive, navItems } from "@/data/navigation";

describe("primary and footer navigation", () => {
  it("omits TIL from top-level navigation (kept inside Blog tabs)", () => {
    expect(navItems.map((item) => item.href)).toEqual([
      "/about",
      "/experience",
      "/work",
      "/blog",
      "/contact",
    ]);
  });

  it("highlights Blog as active when browsing /til routes", () => {
    expect(isNavItemActive("/til", "/blog")).toBe(true);
    expect(isNavItemActive("/til/working-application-not-ready-for-handover", "/blog")).toBe(true);
    expect(isNavItemActive("/blog", "/blog")).toBe(true);
    expect(isNavItemActive("/work", "/blog")).toBe(false);
  });
});
