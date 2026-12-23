/**
 * Generate crisp 1200x630 Open Graph portfolio cards using Next.js's built-in
 * @vercel/og (Satori + resvg) engine:
 *   - public/images/og/portfolio.png (lossless 1200x630 PNG, site defaultImage)
 *
 * Run from the repository root:
 *   node scripts/generate-portfolio-og.mjs
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const require = createRequire(import.meta.url);
const { ImageResponse } = require(
  path.join(repoRoot, "node_modules/next/dist/compiled/@vercel/og/index.node.js"),
);

const palette = {
  base: "#f8fafc",
  surface: "#ffffff",
  border: "#e2e8f0",
  ink: "#0f172a",
  muted: "#475569",
  teal: "#0f766e",
  tint: "#f0fdfa",
  tintBorder: "#ccfbf1",
};

function loadFonts() {
  const candidates = [
    { name: "PortfolioSans", file: "C:/Windows/Fonts/segoeui.ttf", weight: 400 },
    { name: "PortfolioSans", file: "C:/Windows/Fonts/segoeuib.ttf", weight: 700 },
    { name: "PortfolioMono", file: "C:/Windows/Fonts/consola.ttf", weight: 400 },
    { name: "PortfolioMono", file: "C:/Windows/Fonts/consolab.ttf", weight: 700 },
  ];

  const loaded = [];
  for (const item of candidates) {
    if (existsSync(item.file)) {
      loaded.push({
        name: item.name,
        data: readFileSync(item.file),
        weight: item.weight,
        style: "normal",
      });
    }
  }
  return loaded;
}

function el(type, style, ...children) {
  const flat = children.flat().filter((c) => c !== null && c !== undefined && c !== false);
  return {
    type,
    props: {
      style,
      children: flat.length === 0 ? undefined : flat.length === 1 ? flat[0] : flat,
    },
  };
}

const proofRows = [
  { value: "10,483", label: "Kenya facilities modeled (47 counties)", accent: false },
  { value: "3", label: "Kenyan referral hospitals (KMTC)", accent: false },
  { value: "65/65", label: "dbt quality tests · HL7 FHIR R4", accent: true },
];

const fonts = loadFonts();
const sansFont = fonts.some((f) => f.name === "PortfolioSans")
  ? "PortfolioSans"
  : "sans-serif";
const monoFont = fonts.some((f) => f.name === "PortfolioMono")
  ? "PortfolioMono"
  : sansFont;

const tree = el(
  "div",
  {
    width: "100%",
    height: "100%",
    display: "flex",
    backgroundColor: palette.base,
    color: palette.ink,
    fontFamily: sansFont,
  },
  // Left Clinical Teal rail
  el("div", {
    width: 22,
    height: "100%",
    backgroundColor: palette.teal,
    display: "flex",
  }),
  // Main 2-column content area
  el(
    "div",
    {
      flex: 1,
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "56px 64px",
      gap: 48,
    },
    // Left identity column
    el(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: 630,
        height: "100%",
      },
      el(
        "div",
        { display: "flex", flexDirection: "column" },
        // Eyebrow
        el(
          "div",
          {
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: palette.teal,
          },
          el("div", {
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: palette.teal,
            display: "flex",
          }),
          "Clinical Data & Healthcare AI",
        ),
        // Name
        el(
          "div",
          {
            display: "flex",
            marginTop: 22,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: -2.2,
            color: palette.ink,
          },
          "Kevin Kirui",
        ),
        // Canonical role title
        el(
          "div",
          {
            display: "flex",
            marginTop: 18,
            fontSize: 28,
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: -0.3,
            color: palette.teal,
          },
          "Healthcare Workflow and AI Systems Designer",
        ),
        // Concise positioning line
        el(
          "div",
          {
            display: "flex",
            marginTop: 18,
            fontSize: 22,
            fontWeight: 400,
            lineHeight: 1.48,
            color: palette.muted,
          },
          "Workflow-first clinical data pipelines and bounded AI tools for hospital operations.",
        ),
      ),
      // Domain pill
      el(
        "div",
        {
          display: "flex",
          alignItems: "center",
        },
        el(
          "div",
          {
            display: "flex",
            alignItems: "center",
            padding: "12px 24px",
            borderRadius: 999,
            border: `2px solid ${palette.tintBorder}`,
            backgroundColor: palette.tint,
            color: palette.teal,
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 700,
          },
          "kevinkirui.engineer",
        ),
      ),
    ),
    // Right verified proof card
    el(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        width: 396,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 10px 30px -15px rgba(15, 23, 42, 0.12)",
      },
      // Card top tint strip
      el(
        "div",
        {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "16px 24px",
          backgroundColor: palette.tint,
          borderBottom: `2px solid ${palette.tintBorder}`,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: palette.teal,
        },
        el("div", {
          width: 8,
          height: 8,
          borderRadius: 999,
          backgroundColor: palette.teal,
          display: "flex",
        }),
        "Verified Portfolio Proof",
      ),
      // Metric rows
      ...proofRows.map((row, idx) =>
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            padding: "22px 24px",
            borderTop: idx === 0 ? "none" : `1px solid ${palette.border}`,
          },
          el(
            "div",
            {
              display: "flex",
              fontFamily: monoFont,
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1,
              color: row.accent ? palette.teal : palette.ink,
            },
            row.value,
          ),
          el(
            "div",
            {
              display: "flex",
              marginTop: 6,
              fontSize: 16,
              fontWeight: 400,
              lineHeight: 1.35,
              color: palette.muted,
            },
            row.label,
          ),
        ),
      ),
    ),
  ),
);

const response = new ImageResponse(tree, {
  width: 1200,
  height: 630,
  ...(fonts.length > 0 ? { fonts } : {}),
});
const buffer = Buffer.from(await response.arrayBuffer());

const outPng = path.join(repoRoot, "public/images/og/portfolio.png");
writeFileSync(outPng, buffer);
console.log(`Wrote ${outPng} (${buffer.length} bytes, fonts=${fonts.length})`);
