import { notFound } from "next/navigation";
import { AuthorView, creditedAuthors } from "@/components/AuthorView";
import { authorById, authorIds } from "@/content/authors";
import { englishMetadata, fitDescription, textViewport } from "@/lib/seo";

/** /authors/<id>/: one page per person in Admin › Authors (src/content/authors.ts). */
export const dynamicParams = false;

export function generateStaticParams() {
  return authorIds().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = authorById(slug);
  if (!p) return {};
  const a = p.author;
  const md = englishMetadata({
    title: `${a.name}${a.role ? `, ${a.role}` : ""} | GameLake`,
    description: fitDescription(a.bio.split("\n")[0] || `Game guides by ${a.name} on GameLake.`),
    path: p.path,
  });
  // an author without guides yet: the page works, search engines skip it
  return creditedAuthors().includes(slug) ? md : { ...md, robots: { index: false, follow: true } };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = authorById(slug);
  if (!p) notFound();
  return <AuthorView person={p} />;
}

export const viewport = textViewport;
