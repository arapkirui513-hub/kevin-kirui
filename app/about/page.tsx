import type { Metadata } from "next";

import { AboutContent } from "@/components/about/AboutContent";
import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";

const description =
  "About Kevin Kirui, a Healthcare AI Product Systems Specialist building toward Clinical Systems Architect work across clinical workflows, predictive hospital maintenance, and smart clinical infrastructure.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: {
    canonical: `${site.url}/about`,
  },
  ...socialMetadata({
    title: `About | ${site.name}`,
    description,
    path: "/about",
  }),
};

export default function AboutPage() {
  return <AboutContent />;
}
