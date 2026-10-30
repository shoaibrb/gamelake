import { notFound } from "next/navigation";
import { HomeView } from "@/components/HomeView";
import { getDictionary, isLocale, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const alternates = Object.fromEntries(locales.map((l) => [l, localePath(l)])) as Record<Locale, string>;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({ locale: lang, title: t.metaTitle, description: t.metaDescription, alternates });
}

export default async function LocaleHome({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <HomeView locale={lang} />;
}
