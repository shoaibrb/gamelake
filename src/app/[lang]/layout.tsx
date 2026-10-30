import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { RootHtml } from "@/components/RootHtml";
import { isLocale, prefixedLocales } from "@/lib/i18n";

export { viewport } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === "en") notFound();
  return <RootHtml locale={lang}>{children}</RootHtml>;
}
