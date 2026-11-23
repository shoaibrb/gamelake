import { textViewport } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { gameOf } from "@/content/articles";
import { coverUrl } from "@/lib/gameCovers";
import {
  articleAlternates,
  findLocalizedArticle,
  localizedArticles,
  validateTranslations,
} from "@/lib/guides";
import { partialMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  validateTranslations();
  return localizedArticles("en").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findLocalizedArticle("en", slug);
  if (!article) return {};
  return partialMetadata({
    locale: "en",
    title: article.seoTitle,
    description: article.description,
    alternates: articleAlternates(article.source),
    article: {
      published: article.published,
      updated: article.updated,
      image: coverUrl(gameOf(article).art) ?? undefined,
    },
  });
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findLocalizedArticle("en", slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}

export const viewport = textViewport;
