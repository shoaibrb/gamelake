import { notFound } from "next/navigation";
import { TogetherView, togetherMetadata } from "@/components/TogetherView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? togetherMetadata(lang) : {};
}

export default async function LocaleTogetherPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <TogetherView locale={lang} />;
}
