import type { Metadata } from "next";

import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/**
 * Metadatos compartidos por cada root layout. El canonical y los alternates
 * se declaran por página para que cada idioma apunte a su propia URL.
 */
export function rootMetadata(locale: Locale): Metadata {
  const site = getSite(locale);
  const defaultTitle = `${site.legalName} — ${site.tagline}`;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: defaultTitle,
      template: `%s — ${site.legalName}`,
    },
    description: site.description,
    applicationName: site.legalName,
    authors: [{ name: site.legalName, url: site.url }],
    creator: site.legalName,
    publisher: site.legalName,
    category: "technology",
    keywords: [...site.keywords],
    openGraph: {
      type: "website",
      locale: site.locale,
      url: site.url,
      siteName: site.legalName,
      title: defaultTitle,
      description: site.description,
      images: [
        {
          url: new URL("/opengraph-image", site.url),
          width: 1200,
          height: 630,
          alt: `${site.legalName} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: site.description,
      images: [new URL("/opengraph-image", site.url)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: {
      telephone: false,
      address: false,
      email: false,
    },
  };
}
