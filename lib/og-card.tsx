import { ImageResponse } from "next/og";

import { site } from "@/data/site";

/**
 * Pastel Open Graph card used for case studies and blog posts that have no
 * image of their own: category, page title and the author's name.
 *
 * Colours are the raw palette values from styles/tokens.css (ImageResponse
 * cannot read CSS variables). Text uses ImageResponse's built-in font.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
/** id passed through generateImageMetadata; it ends up in the image URL. */
export const OG_IMAGE_ID = "card";

const palette = {
  base: "#f9f7fd",
  lilac: "#cdb8d9",
  sky: "#bccdec",
  lavender: "#b5adcf",
  ink: "#0d0e11",
  blue: "#1228ea",
  muted: "rgba(13, 14, 17, 0.68)",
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
  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: palette.base,
          backgroundImage: `radial-gradient(circle at 92% 8%, ${palette.sky} 0%, rgba(188, 205, 236, 0) 45%), radial-gradient(circle at 6% 100%, ${palette.lilac} 0%, rgba(205, 184, 217, 0) 50%)`,
          color: palette.ink,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: palette.blue,
          }}
        >
          {category}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            lineHeight: 1.12,
            letterSpacing: -1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 30,
            color: palette.muted,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 6,
              borderRadius: 3,
              backgroundColor: palette.lavender,
            }}
          />
          {site.author.name}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
