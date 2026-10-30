import type { Metadata, Viewport } from "next";
import { hreflang, locales, type Locale } from "./i18n";

export const siteUrl = "https://gamelake.com";

/**
 * No pinch/auto zoom: this is a game, and iPhones otherwise zoom into text
 * fields and leave the page scrolled sideways. Inputs are also kept at 16px,
 * which is the other half of the iPhone zoom rule.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0A1F2B",
};

/**
 * Metadata for an English-only page (the guides): canonical URL, no hreflang
 * alternates, since there is no other language version yet.
 */
export function englishMetadata(opts: {
  title: string;
  description: string;
  path: string;
  article?: { published: string; updated: string; image?: string };
}): Metadata {
  const url = `${siteUrl}${opts.path}`;
  return {
    metadataBase: new URL(siteUrl),
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: "GameLake",
      locale: "en",
      ...(opts.article
        ? {
            type: "article",
            publishedTime: opts.article.published,
            modifiedTime: opts.article.updated,
            authors: ["GameLake"],
            ...(opts.article.image
              ? { images: [{ url: opts.article.image }] }
              : {}),
          }
        : { type: "website" }),
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      title: "GameLake",
      statusBarStyle: "black-translucent",
    },
  };
}

/** Metadata with canonical URL and hreflang alternates for every language version. */
export function pageMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  alternates: Record<Locale, string>;
}): Metadata {
  const languages = Object.fromEntries(
    locales.map((l) => [hreflang[l], `${siteUrl}${opts.alternates[l]}`]),
  );
  return {
    metadataBase: new URL(siteUrl),
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: `${siteUrl}${opts.alternates[opts.locale]}`,
      languages: {
        ...languages,
        "x-default": `${siteUrl}${opts.alternates.en}`,
      },
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: `${siteUrl}${opts.alternates[opts.locale]}`,
      siteName: "GameLake",
      locale: hreflang[opts.locale].replace("-", "_"),
      type: "website",
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      title: "GameLake",
      statusBarStyle: "black-translucent",
    },
  };
}
