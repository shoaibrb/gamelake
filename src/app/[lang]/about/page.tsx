import { textViewport } from "@/lib/seo";
import { notFound } from "next/navigation";
import { AboutView, aboutMetadata } from "@/components/about/AboutView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? aboutMetadata(lang) : {};
}

export default async function LocaleAboutPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <AboutView locale={lang} />;
}

export const viewport = textViewport;
