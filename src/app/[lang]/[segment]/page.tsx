import { notFound } from "next/navigation";
import { DailyHubView, dailyMetadata } from "@/components/DailyHubView";
import { GuidesIndexView, guidesIndexMeta } from "@/components/GuidesIndexView";
import { DevelopersView, developersMetadata } from "@/components/DevelopersView";
import { developersSegment } from "@/lib/developerStrings";
import { dailySegment } from "@/lib/dailyRoute";
import { guideLocales, guidesIndexAlternates, guidesSegment } from "@/lib/guides";
import { isLocale, prefixedLocales, type Locale } from "@/lib/i18n";
import { partialMetadata } from "@/lib/seo";

/**
 * One-segment localized pages:
 * - the Daily hub (/es/diarios/, /de/taeglich/ …), in every prefixed language;
 * - the guides index (/es/guias/, /de/ratgeber/ …), only for languages that have guides;
 * - the developers page (/es/desarrolladores/, /de/entwickler/ …), in every prefixed language.
 */
type Params = Promise<{ lang: string; segment: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const daily = prefixedLocales.map((lang) => ({ lang, segment: dailySegment[lang] }));
  const guides = guideLocales()
    .filter((lang) => lang !== "en")
    .map((lang) => ({ lang, segment: guidesSegment[lang] }));
  const developers = prefixedLocales.map((lang) => ({ lang, segment: developersSegment[lang] }));
  return [...daily, ...guides, ...developers];
}

type Resolved = { lang: Locale; page: "daily" | "guides" | "developers" } | null;

async function resolve(params: Params): Promise<Resolved> {
  const { lang, segment } = await params;
  if (!isLocale(lang) || lang === "en") return null;
  if (segment === dailySegment[lang]) return { lang, page: "daily" };
  if (segment === developersSegment[lang]) return { lang, page: "developers" };
  if (segment === guidesSegment[lang] && guideLocales().includes(lang))
    return { lang, page: "guides" };
  return null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) return {};
  if (r.page === "daily") return dailyMetadata(r.lang);
  if (r.page === "developers") return developersMetadata(r.lang);
  return partialMetadata({
    locale: r.lang,
    ...guidesIndexMeta(r.lang),
    alternates: guidesIndexAlternates(),
  });
}

export default async function LocaleSegmentPage({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  if (r.page === "developers") return <DevelopersView locale={r.lang} />;
  return r.page === "daily" ? (
    <DailyHubView locale={r.lang} />
  ) : (
    <GuidesIndexView locale={r.lang} />
  );
}
