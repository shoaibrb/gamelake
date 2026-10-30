import type { Metadata, Viewport } from "next";
import { hreflang, locales, type Locale } from "./i18n";

export const siteUrl = "https://gamelake.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A1F2B",
};

/** Metadata with canonical URL and hreflang alternates for every language version. */
export function pageMetadata(opts: {
  locale: Locale;
  title: string;
  description: string;
  alternates: Record<Locale, string>;
}): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [hreflang[l], `${siteUrl}${opts.alternates[l]}`]));
  return {
    metadataBase: new URL(siteUrl),
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: `${siteUrl}${opts.alternates[opts.locale]}`,
      languages: { ...languages, "x-default": `${siteUrl}${opts.alternates.en}` },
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
    appleWebApp: { capable: true, title: "GameLake", statusBarStyle: "black-translucent" },
  };
}
