import type { Metadata } from "next";
import { describe, expect, it } from "vitest";

import { metadata as about } from "@/app/about/page";
import { metadata as blog } from "@/app/blog/page";
import { metadata as contact } from "@/app/contact/page";
import { metadata as experience } from "@/app/experience/page";
import { metadata as notFound } from "@/app/not-found";
import { metadata as til } from "@/app/til/page";
import { metadata as work } from "@/app/work/page";
import { generateMetadata as blogPostMetadata } from "@/app/blog/[slug]/page";
import { generateMetadata as tilNoteMetadata } from "@/app/til/[slug]/page";
import { generateMetadata as workStudyMetadata } from "@/app/work/[slug]/page";
import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";

describe("socialMetadata", () => {
  const result = socialMetadata({
    title: "Page | Site",
    description: "A page.",
    path: "/page",
  });

  it("includes the default image in openGraph and twitter", () => {
    expect(result.openGraph).toMatchObject({
      url: `${site.url}/page`,
      siteName: site.name,
      images: [{ url: site.seo.defaultImage, width: 1200, height: 630 }],
    });
    expect(result.twitter).toMatchObject({
      title: "Page | Site",
      images: [{ url: site.seo.defaultImage, alt: "Page | Site" }],
    });
  });
});

// A page that sets openGraph or twitter replaces the root layout's object,
// so each of these pages must carry its own image, URL and title.
const pages: [string, Metadata][] = [
  ["/about", about],
  ["/blog", blog],
  ["/contact", contact],
  ["/experience", experience],
  ["/til", til],
  ["/work", work],
];

describe.each(pages)("%s metadata", (path, metadata) => {
  it("publishes an Open Graph image and its own URL", () => {
    expect(metadata.openGraph).toMatchObject({
      url: `${site.url}${path}`,
      images: [{ url: site.seo.defaultImage }],
    });
  });

  it("publishes its own Twitter title, not the homepage's", () => {
    const twitter = metadata.twitter as { title?: string } | undefined;
    expect(twitter?.title).toBeTruthy();
    expect(twitter?.title).toBe(
      (metadata.openGraph as { title?: string }).title,
    );
    expect(twitter?.title).not.toContain(site.author.role);
  });
});

describe("dynamic content route social metadata", () => {
  it("publishes og:site_name, og:locale, and twitter:image:alt on Kenya case study", async () => {
    const metadata = await workStudyMetadata({
      params: Promise.resolve({ slug: "kenya-health-dashboard" }),
    });

    expect(metadata.openGraph).toMatchObject({
      siteName: site.name,
      locale: "en_US",
      images: [
        {
          url: "/images/og/kenya-health-dashboard-v3.png",
          width: 1200,
          height: 630,
          alt: "Kenya Health Facilities Dashboard",
        },
      ],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      images: [
        {
          url: "/images/og/kenya-health-dashboard-v3.png",
          alt: "Kenya Health Facilities Dashboard",
        },
      ],
    });
  });

  it("publishes og:site_name and og:locale on blog and TIL detail pages", async () => {
    const blogMeta = await blogPostMetadata({
      params: Promise.resolve({
        slug: "designing-a-zero-phi-claim-check-fhir-pipeline",
      }),
    });
    expect(blogMeta.openGraph).toMatchObject({
      siteName: site.name,
      locale: "en_US",
    });

    const tilMeta = await tilNoteMetadata({
      params: Promise.resolve({
        slug: "fastapi-422-validation-errors-echo-phi",
      }),
    });
    expect(tilMeta.openGraph).toMatchObject({
      siteName: site.name,
      locale: "en_US",
    });
    expect(tilMeta.twitter).toMatchObject({
      images: [
        {
          url: site.seo.defaultImage,
          alt: expect.any(String),
        },
      ],
    });
  });
});

describe("404 not-found metadata", () => {
  it("exports a dedicated Page Not Found title and description", () => {
    expect(notFound.title).toBe("Page Not Found");
    expect(notFound.description).toBeTruthy();
  });
});
