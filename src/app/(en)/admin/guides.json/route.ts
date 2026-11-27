import { gameOf } from "@/content/articles";
import { localizedArticlePath, localizedArticles, translationOf } from "@/lib/guides";
import { mergedInto } from "@/lib/indexPlan";
import { locales } from "@/lib/i18n";

export const dynamic = "force-static";

/**
 * /admin/guides.json: every guide for Admin › Authors' picker (English slug, title, game, number of languages, the translated ones), built at export time.
 * Under /admin/, so functions/admin/_middleware.ts serves it to the team only. Merged guides are left out (they redirect).
 */
export function GET() {
  const seen = new Set<string>();
  const rows: { s: string; t: string; g: string; n: number; l: string[] }[] = [];
  for (const l of locales) {
    for (const a of localizedArticles(l)) {
      if (seen.has(a.source) || mergedInto(localizedArticlePath(a))) continue;
      seen.add(a.source);
      const has = locales.filter((x) => translationOf(a.source, x));
      rows.push({ s: a.source, t: a.title, g: gameOf(a).name.en, n: has.length, l: has.filter((x) => x !== "en") });
    }
  }
  rows.sort((x, y) => x.g.localeCompare(y.g) || x.t.localeCompare(y.t));
  return Response.json(rows);
}
