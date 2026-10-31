import { notFound } from "next/navigation";
import { GuidesIndexView, guidesIndexMeta } from "@/components/GuidesIndexView";
import { guideLocales, guidesIndexAlternates, guidesSegment } from "@/lib/guides";
import { isLocale } from "@/lib/i18n";
import { partialMetadata } from "@/lib/seo";

/** Localized guides index (/es/guias/, /de/ratgeber/ …), only for languages that have guides. */
type Params = Promise<{ lang: string; segment: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const params = guideLocales()
    .filter((lang) => lang !== "en")
    .map((lang) => ({ lang, segment: guidesSegment[lang] }));
  // Static export refuses an empty list. With no translations at all, emit one
  // placeholder that renders the not-found page (never linked anywhere).
  return params.length ? params : [{ lang: "es", segment: "_" }];
}

async function resolve(params: Params) {
  const { lang, segment } = await params;
  if (!isLocale(lang) || lang === "en" || segment !== guidesSegment[lang]) return null;
  return guideLocales().includes(lang) ? lang : null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const lang = await resolve(params);
  if (!lang) return {};
  return partialMetadata({
    locale: lang,
    ...guidesIndexMeta(lang),
    alternates: guidesIndexAlternates(),
  });
}

export default async function LocaleGuidesPage({ params }: { params: Params }) {
  const lang = await resolve(params);
  if (!lang) notFound();
  return <GuidesIndexView locale={lang} />;
}
