import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { site } from "@/data/site";
import "@/styles/mdx.css";
import {
  personSchema,
  websiteSchema,
} from "@/lib/structured-data";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#090D16" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  alternates: {
    canonical: `${site.url}/`,
  },

  title: {
    default: `${site.name} | Healthcare AI Product Systems Specialist`,
    template: `%s | ${site.name}`,
  },

  description: site.description,

  keywords: [...site.seo.keywords],

  authors: [
    {
      name: site.author.name,
    },
  ],

  creator: site.author.name,

  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: `${site.name} | Healthcare AI Product Systems Specialist`,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: site.seo.defaultImage,
        width: 1200,
        height: 630,
        alt: `${site.name} | Healthcare AI Product Systems Specialist`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Healthcare AI Product Systems Specialist`,
    description: site.description,
    images: [site.seo.defaultImage],
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const person = personSchema();
  const website = websiteSchema();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(website),
          }}
        />
      </head>

      <body>
        <ThemeProvider>
          <Header />

          <main id="main-content">{children}</main>

          <Footer />

          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
