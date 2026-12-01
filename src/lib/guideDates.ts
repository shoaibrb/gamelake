/**
 * Guide dates (Shoaib, 1 Dec 2026): the published and updated dates of any guide page can be changed in Admin › Publish dates,
 * one page or many at once. Kept in D1 `settings` key `guide_dates` and read by every build through /api/sitedata
 * (scripts/indexing/pull.mjs → src/data/guideDates.json); src/lib/guides.ts lays them over the dates in the guide files.
 * Only pages whose dates differ from their file are stored. Pure: shared by the API (server/guideDates.ts), the site and the admin.
 *
 * Google: the "updated" date is the one that says a guide is fresh, and only after a real change; dates in the future are not
 * allowed (Google: "Don't specify future dates"), and an updated date is never earlier than the published one.
 */
import { PAGE_LOCALES, type PageLocale } from "./authorsData";

/** One page's own dates; a missing one keeps the file's. YYYY-MM-DD. */
export type DatePair = { p?: string; u?: string };
export type GuideDates = {
  v: 1;
  pages: Record<string, Partial<Record<PageLocale, DatePair>>>;
};

/** GameLake went live on 5 Nov 2026: the admin warns about dates before it (some guides were written in the weeks before). */
export const LAUNCH_DAY = "2026-11-05";
/** Nothing earlier than this is accepted (a typo, not a choice). */
export const FIRST_DAY = "2026-01-01";
const MAX_PAGES = 3000;

export const emptyGuideDates = (): GuideDates => ({ v: 1, pages: {} });

const isSlug = (s: unknown): s is string => typeof s === "string" && /^[a-z0-9][a-z0-9-]{0,119}$/.test(s);
const isLocale = (s: string): s is PageLocale => (PAGE_LOCALES as readonly string[]).includes(s);

/** A real calendar day, YYYY-MM-DD (no 2026-02-31). */
export function isDay(s: unknown): s is string {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Day arithmetic in UTC, so it never shifts with the reader's time zone. */
export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);

/**
 * Keeps only well-formed entries: known locales, real days from FIRST_DAY up to `latest` (the server passes tomorrow in UTC,
 * so a day that is already today somewhere east of Greenwich is accepted; the build passes nothing).
 */
export function cleanGuideDates(raw: unknown, latest?: string): GuideDates {
  const out = emptyGuideDates();
  const pages = raw && typeof raw === "object" ? (raw as { pages?: unknown }).pages : null;
  if (!pages || typeof pages !== "object") return out;
  const ok = (d: unknown): d is string => isDay(d) && d >= FIRST_DAY && (!latest || d <= latest);
  let n = 0;
  for (const [slug, byLang] of Object.entries(pages as Record<string, unknown>)) {
    if (n >= MAX_PAGES) break;
    if (!isSlug(slug) || !byLang || typeof byLang !== "object") continue;
    const keep: Partial<Record<PageLocale, DatePair>> = {};
    for (const [l, v] of Object.entries(byLang as Record<string, unknown>)) {
      if (!isLocale(l) || !v || typeof v !== "object") continue;
      const { p, u } = v as DatePair;
      const pair: DatePair = {};
      if (ok(p)) pair.p = p;
      if (ok(u)) pair.u = u;
      if (pair.p && pair.u && pair.u < pair.p) pair.u = pair.p;
      if (pair.p || pair.u) keep[l] = pair;
    }
    if (Object.keys(keep).length) {
      out.pages[slug] = keep;
      n++;
    }
  }
  return out;
}

/** A page's dates: its own where set, else the file's; updated never before published. */
export function datesOn(file: { published: string; updated: string }, own?: DatePair): { published: string; updated: string } {
  const published = own?.p ?? file.published;
  let updated = own?.u ?? file.updated;
  if (updated < published) updated = published;
  return { published, updated };
}
