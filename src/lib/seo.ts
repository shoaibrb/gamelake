import type { Metadata, Viewport } from "next";
import { hreflang, locales, type Locale } from "./i18n";
import { SHARE_H, SHARE_W, shareForCover, shareForSet, type ShareSet } from "./shareImage";
import { indexable, pathOf } from "./indexPlan";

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

export { fitDescription } from "./fitText";
import { fitDescription } from "./fitText";

type Pic = { url: string; width: number; height: number; alt: string };

/**
 * The page's share picture: a game's cover becomes its 1200 x 630 share card (scripts/og/make.py), a page about
 * many games gets its set's card, everything else the home card. The cover itself is only the fallback (a cover
 * drawn after the cards were last made).
 */
function sharePic(image: { url: string; alt: string; width?: number; height?: number } | undefined, share: ShareSet | undefined, alt: string): Pic {
  const card = image ? shareForCover(image.url) : null;
  if (card) return { url: `${siteUrl}${card}`, width: SHARE_W, height: SHARE_H, alt: image!.alt };
  if (image && !share) {
    const url = image.url.startsWith("http") ? image.url : `${siteUrl}${image.url}`;
    return { url, width: image.width ?? 720, height: image.height ?? 720, alt: image.alt };
  }
  return { url: `${siteUrl}${shareForSet(share ?? "home")}`, width: SHARE_W, height: SHARE_H, alt };
}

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
  /** Pages about many games: which share card (home if none). */
  share?: ShareSet;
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
  const pic = sharePic(opts.article?.image ? { url: opts.article.image, alt: title } : undefined, opts.share, title);
  return applyPlan({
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
          }
        : { type: "website" }),
      images: [pic],
    },
    twitter: { card: "summary_large_image" as const, title: title, description: description, images: [pic] },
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
  });
}

/** Metadata for an English-only page: canonical URL, no hreflang alternates. */
export function englishMetadata(opts: {
  title: string;
  description: string;
  path: string;
  article?: { published: string; updated: string; image?: string };
  share?: ShareSet;
}): Metadata {
  return partialMetadata({
    locale: "en",
    title: opts.title,
    description: opts.description,
    alternates: { en: opts.path },
    article: opts.article,
    share: opts.share,
  });
}

/**
 * A page indexed in only some languages (games with `indexIn`): hreflang lists just those versions, and the others say noindex
 * (still followed, so their links count). No `indexIn` = the metadata as it is.
 */
export function indexOnly(md: Metadata, locale: Locale, alternates: Record<Locale, string>, indexIn?: Locale[]): Metadata {
  if (!indexIn) return applyPlan(md);
  const kept = locales.filter((l) => indexIn.includes(l));
  const languages =
    kept.length > 1
      ? {
          ...Object.fromEntries(kept.map((l) => [hreflang[l], `${siteUrl}${alternates[l]}`])),
          ...(kept.includes("en") ? { "x-default": `${siteUrl}${alternates.en}` } : {}),
        }
      : undefined;
  return applyPlan({
    ...md,
    alternates: { canonical: `${siteUrl}${alternates[locale]}`, ...(languages ? { languages } : {}) },
    ...(indexIn.includes(locale) ? {} : { robots: { index: false, follow: true } }),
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
  /** Pages about many games: which share card (home if none). */
  share?: ShareSet;
}): Metadata {
  const images = [sharePic(opts.image, opts.share, fitTitle(opts.title))];
  const languages = Object.fromEntries(
    locales.map((l) => [hreflang[l], `${siteUrl}${opts.alternates[l]}`]),
  );
  const title = fitTitle(opts.title);
  const description = fitDescription(opts.description);
  return applyPlan({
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
      images,
    },
    twitter: { card: "summary_large_image", title: title, description: description, images },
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
  });
}

/**
 * The index plan (src/lib/indexPlan.ts) on a page's metadata: a held page says noindex (still followed), and every page's
 * hreflang list leaves out the held versions (a list of one is dropped, and x-default goes when English is held).
 */
export function applyPlan(md: Metadata): Metadata {
  const canonical = md.alternates?.canonical;
  const own = typeof canonical === "string" ? pathOf(canonical) : null;
  const langs = md.alternates?.languages as Record<string, string> | undefined;
  let alternates = md.alternates;
  if (langs) {
    const kept = withDefault(Object.entries(langs).filter(([, u]) => typeof u === "string" && indexable(pathOf(u))));
    alternates = { ...md.alternates, languages: kept.length > 2 ? Object.fromEntries(kept) : undefined };
    if (!alternates.languages) delete alternates.languages;
  }
  const out: Metadata = { ...md, ...(alternates ? { alternates } : {}) };
  if (own && !indexable(own)) out.robots = { index: false, follow: true };
  // A page that asks not to be indexed lists no other languages: the indexed versions leave it out of theirs, so a
  // one-way list is a broken hreflang group (Ahrefs: "Missing reciprocal hreflang").
  const robots = out.robots as { index?: boolean } | undefined;
  if (robots && robots.index === false && out.alternates?.languages) {
    out.alternates = { ...out.alternates };
    delete out.alternates.languages;
  }
  return out;
}

/**
 * An hreflang list with its x-default: English when it's in the list, else the first language there (a group with no
 * English page still needs one, or Ahrefs and Google read it as incomplete). Lists of one language get none.
 */
export function withDefault(entries: [string, string][]): [string, string][] {
  const real = entries.filter(([k]) => k !== "x-default");
  if (real.length < 2) return real;
  const en = real.find(([k]) => k === hreflang.en);
  return [...real, ["x-default", (en ?? real[0])[1]]];
}
