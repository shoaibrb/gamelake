import { gameOf } from "@/content/articles";
import { localizedArticlePath, localizedArticles } from "@/lib/guides";
import { mergedInto } from "@/lib/indexPlan";
import { locales } from "@/lib/i18n";

export const dynamic = "force-static";

/**
 * /admin/guides.json: every guide for Admin › Authors and Pages (English slug, game name and id, and its title in each language it has a page in),
 * built at export time. Under /admin/, so functions/admin/_middleware.ts serves it to the team only. Merged pages are left out
 * (they redirect), so a language's list is exactly the guide pages that language has.
 */
export function GET() {
  const rows = new Map<string, { s: string; g: string; i: string; t: Record<string, string> }>();
  for (const l of locales) {
    for (const a of localizedArticles(l)) {
      if (mergedInto(localizedArticlePath(a))) continue;
      const r = rows.get(a.source) ?? { s: a.source, g: gameOf(a).name.en, i: gameOf(a).id, t: {} };
      r.t[l] = a.title;
      rows.set(a.source, r);
    }
  }
  const out = [...rows.values()].sort((x, y) => x.g.localeCompare(y.g) || (x.t.en ?? x.s).localeCompare(y.t.en ?? y.s));
  return Response.json(out);
}
