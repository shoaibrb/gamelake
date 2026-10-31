import { notFound } from "next/navigation";
import { DailyHubView, dailyMetadata } from "@/components/DailyHubView";
import { isLocale, prefixedLocales } from "@/lib/i18n";
import { dailySegment } from "@/lib/dailyRoute";

type Params = Promise<{ lang: string; segment: string }>;

export const dynamicParams = false;

/** The Daily hub under its localized name: /es/diarios/, /de/taeglich/ … */
export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang, segment: dailySegment[lang] }));
}

async function resolve(params: Params) {
  const { lang, segment } = await params;
  return isLocale(lang) && segment === dailySegment[lang] ? lang : null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const lang = await resolve(params);
  return lang ? dailyMetadata(lang) : {};
}

export default async function LocaleDailyPage({ params }: { params: Params }) {
  const lang = await resolve(params);
  if (!lang) notFound();
  return <DailyHubView locale={lang} />;
}
