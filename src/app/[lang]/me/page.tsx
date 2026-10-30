import { notFound } from "next/navigation";
import { MyGamesView, meMetadata } from "@/components/MyGamesView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? meMetadata(lang) : {};
}

export default async function LocaleMePage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <MyGamesView locale={lang} />;
}
