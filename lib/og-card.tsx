import { ImageResponse } from "next/og";

import { site } from "@/data/site";

/**
 * Clinical Teal + Deep Slate Open Graph card used for case studies and blog
 * posts that have no image of their own: category, page title, and author.
 *
 * Colours match styles/tokens.css directly (ImageResponse cannot read CSS
 * variables). Text uses ImageResponse's built-in vector font.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
/** id passed through generateImageMetadata; it ends up in the image URL. */
export const OG_IMAGE_ID = "card";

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

/** URL of the generated card for a page, e.g. /work/slug/opengraph-image/card. */
export function generatedOgImagePath(pagePath: string): string {
  return `${pagePath}/opengraph-image/${OG_IMAGE_ID}`;
}

type OgCardProps = {
  title: string;
  category: string;
};

export function ogCardResponse({ title, category }: OgCardProps) {
  const titleSize = title.length > 70 ? 52 : title.length > 40 ? 60 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: palette.base,
          color: palette.ink,
        }}
      >
        <div
          style={{
            width: 18,
            height: "100%",
            backgroundColor: palette.teal,
            display: "flex",
          }}
        />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 76px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: palette.teal,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: palette.teal,
                display: "flex",
              }}
            />
            {category}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1.5,
              color: palette.ink,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 28,
              borderTop: `2px solid ${palette.border}`,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 26,
                  fontWeight: 700,
                  color: palette.ink,
                }}
              >
                {site.author.name}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  color: palette.muted,
                }}
              >
                Healthcare Workflow and AI Systems Designer
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 22px",
                borderRadius: 999,
                border: `2px solid ${palette.tintBorder}`,
                backgroundColor: palette.tint,
                color: palette.teal,
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              kevinkirui.engineer
            </div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
