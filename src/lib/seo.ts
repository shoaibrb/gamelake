import type { Metadata, Viewport } from "next";
import { hreflang, locales, type Locale } from "./i18n";

export const siteUrl = "https://gamelake.com";

/**
 * Reading pages (guides, About, Privacy, Terms) let people pinch-zoom the text. Games keep the lock above.
 */
export const textViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // set explicitly: Next keeps the layout's lock for any field a page leaves out
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#0D1420",
};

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
  themeColor: "#0D1420",
};

/** Titles past 60 characters get cut off in search results: those lose the " | GameLake" tail (Google adds the site name itself). */
export function fitTitle(title: string): string {
  const tail = " | GameLake";
  return title.length > 60 && title.endsWith(tail) ? title.slice(0, -tail.length) : title;
}

/** Descriptions past 160 characters end after their last whole sentence that fits (left alone when there is none). */
export function fitDescription(text: string): string {
  if (text.length <= 160) return text;
  const head = text.slice(0, 160);
  const cut = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "));
  return cut >= 70 ? text.slice(0, cut + 1) : text;
}

/** The share picture for pages that have none of their own (home, category pages, hubs, About …). */
const defaultImage = { url: `${siteUrl}/og-default.png`, width: 1200, height: 630, alt: "GameLake" };

/**
 * Metadata for a page that exists in only some languages (the guides):
 * canonical URL for `locale`, plus hreflang alternates for the language versions
 * that exist (with x-default pointing to English) when there is more than one.
 */
export function partialMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  /** Paths of the language versions that exist; must include `locale`. */
  alternates: Partial<Record<Locale, string>>;
  article?: { published: string; updated: string; image?: string };
}): Metadata {
  const path = opts.alternates[opts.locale];
  if (!path) throw new Error(`partialMetadata: no ${opts.locale} path`);
  const url = `${siteUrl}${path}`;
  const existing = locales.filter((l) => opts.alternates[l]);
  const languages =
    existing.length > 1
      ? {
          ...Object.fromEntries(
            existing.map((l) => [hreflang[l], `${siteUrl}${opts.alternates[l]}`]),
          ),
          ...(opts.alternates.en
            ? { "x-default": `${siteUrl}${opts.alternates.en}` }
            : {}),
        }
      : undefined;
  const title = fitTitle(opts.title);
  const description = fitDescription(opts.description);
  return {
    metadataBase: new URL(siteUrl),
    title: title,
    description: description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: title,
      description: description,
      url,
      siteName: "GameLake",
      locale: hreflang[opts.locale].replace("-", "_"),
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
        : { type: "website", images: [defaultImage] }),
    },
    ...(opts.article
      ? {}
      : { twitter: { card: "summary_large_image" as const, title: title, description: description, images: [defaultImage] } }),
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

/** Metadata for an English-only page: canonical URL, no hreflang alternates. */
export function englishMetadata(opts: {
  title: string;
  description: string;
  path: string;
  article?: { published: string; updated: string; image?: string };
}): Metadata {
  return partialMetadata({
    locale: "en",
    title: opts.title,
    description: opts.description,
    alternates: { en: opts.path },
    article: opts.article,
  });
}

/** Metadata with canonical URL and hreflang alternates for every language version. */
export function pageMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  alternates: Record<Locale, string>;
  /** The page's own picture (game cover): what search engines and link previews should show. */
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const images = opts.image ? [{ url: opts.image.url, width: opts.image.width, height: opts.image.height, alt: opts.image.alt }] : [defaultImage];
  const languages = Object.fromEntries(
    locales.map((l) => [hreflang[l], `${siteUrl}${opts.alternates[l]}`]),
  );
  const title = fitTitle(opts.title);
  const description = fitDescription(opts.description);
  return {
    metadataBase: new URL(siteUrl),
    title: title,
    description: description,
    alternates: {
      canonical: `${siteUrl}${opts.alternates[opts.locale]}`,
      languages: {
        ...languages,
        "x-default": `${siteUrl}${opts.alternates.en}`,
      },
    },
    openGraph: {
      title: title,
      description: description,
      url: `${siteUrl}${opts.alternates[opts.locale]}`,
      siteName: "GameLake",
      locale: hreflang[opts.locale].replace("-", "_"),
      type: "website",
      ...(images ? { images } : {}),
    },
    ...(images
      ? { twitter: { card: "summary_large_image", title: title, description: description, images } }
      : {}),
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
