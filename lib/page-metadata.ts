import type { Metadata } from "next";

import { site } from "@/data/site";

type SocialMetadataInput = {
  /** Full title for social previews, e.g. "About | Kevin Kirui". */
  title: string;
  description: string;
  /** Page path, e.g. "/about". */
  path: string;
};

/**
 * openGraph and twitter metadata for a page without an image of its own.
 *
 * Next.js merges metadata shallowly: a page that sets openGraph or twitter
 * replaces the root layout's object, default image included. Pages build
 * both objects here so they keep the site's default image and fields.
 */
export function socialMetadata({
  title,
  description,
  path,
}: SocialMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: `${site.url}${path}`,
      title,
      description,
      images: [
        {
          url: site.seo.defaultImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: site.seo.defaultImage,
          alt: title,
        },
      ],
    },
  };
}
