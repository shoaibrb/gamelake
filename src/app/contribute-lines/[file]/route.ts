import { quickStart } from "@/content/quickstart";
import { games } from "@/lib/games";
import { getDictionary, isLocale, prefixedLocales } from "@/lib/i18n";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ file: `${lang}.json` }));
}

/** Every string in the dictionary as { "footer.about": "About", "install.iosSteps.0": "…" }. */
function flatten(value: unknown, prefix: string, out: Record<string, string>) {
  if (typeof value === "string") out[prefix] = value;
  else if (Array.isArray(value)) value.forEach((v, i) => flatten(v, `${prefix}.${i}`, out));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
}

/**
 * /contribute-lines/<locale>.json: the lines the Contribute page lets people review for one language:
 * the site's words and each game's three
 * "How to play" lines, as { id, en, text }. Built at export time, so the page reads a plain file.
 * Line ids (ui:<path>, qs:<game>:<n>) tell the admin export where each fix belongs.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const lang = file.replace(/\.json$/, "");
  if (!isLocale(lang) || lang === "en") return new Response("not found", { status: 404 });
  const en: Record<string, string> = {};
  const tr: Record<string, string> = {};
  flatten(getDictionary("en"), "", en);
  flatten(getDictionary(lang), "", tr);
  const lines: { id: string; en: string; text: string }[] = [];
  for (const [k, v] of Object.entries(en)) if (tr[k] && tr[k] !== v) lines.push({ id: `ui:${k}`, en: v, text: tr[k] });
  for (const g of games) {
    const a = quickStart("en", g.id, g.id);
    const b = quickStart(lang, g.id, g.id);
    if (a && b) a.forEach((line, i) => b[i] && lines.push({ id: `qs:${g.id}:${i}`, en: line, text: b[i] }));
  }
  return Response.json({ lines });
}
