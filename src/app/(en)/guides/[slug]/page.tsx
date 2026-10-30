import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { articlePath, articles, findArticle, gameOf } from "@/content/articles";
import { coverUrl } from "@/lib/games";
import { englishMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};
  return englishMetadata({
    title: article.seoTitle,
    description: article.description,
    path: articlePath(article),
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
  const article = findArticle(slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
