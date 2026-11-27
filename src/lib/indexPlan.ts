/**
 * Which pages ask search engines to index them (Shoaib, 27 Nov 2026: the pruning after Google's November 2026 core update).
 *
 * The plan (src/data/indexing/plan.json, written from Search Console data and Shoaib's approval) holds:
 * - `merged`: guides folded into a stronger page of the same game. Permanent: a 301 at the edge (scripts/indexing/redirects.mjs
 *   writes them into out/_redirects and removes the old page), never in the sitemap, hreflang or guide lists.
 * - `noindex`: pages kept for players but never for search: translated About/Privacy/Terms/Developers/Contribute pages ("utility"),
 *   couples/party/geography guides that aren't about playing a game ("offtopic"). Permanent.
 * - `steps`: pages held back for now, brought back in order: translated guides that had no impressions (batches of ~75), then
 *   the paused languages one at a time. A step is released in Admin › Search indexing; every build reads the released steps from
 *   the live site (scripts/indexing/pull.mjs → src/data/indexing/released.json).
 * - `watch`: the milestone rules the tables Worker's daily check uses to say when the next step is due (server/indexWatch.ts).
 *
 * A held page still works for players; it says noindex (still followed), leaves the sitemap and drops out of other pages'
 * hreflang. Used by src/lib/seo.ts (metadata) and src/app/sitemap.ts.
 */
import plan from "@/data/indexing/plan.json";
import released from "@/data/indexing/released.json";

export type PlanStep = { id: string; kind: "guides" | "language"; label: string; locale?: string; paths: string[] };
export type IndexPlan = {
  v: number;
  made: string;
  merged: Record<string, string>;
  noindex: Record<string, "utility" | "offtopic" | "manual">;
  steps: PlanStep[];
  watch: Record<string, unknown>;
};
export type HeldReason = "merged" | "utility" | "offtopic" | "manual" | "waiting" | "paused";

const PLAN = plan as IndexPlan;
const done = new Set((released as { steps: string[] }).steps);

const held = new Map<string, HeldReason>();
for (const [p, r] of Object.entries(PLAN.noindex)) held.set(p, r);
for (const s of PLAN.steps) {
  if (done.has(s.id)) continue;
  for (const p of s.paths) if (!held.has(p)) held.set(p, s.kind === "language" ? "paused" : "waiting");
}
for (const p of Object.keys(PLAN.merged)) held.set(p, "merged");

/** The page a merged guide now redirects to, or null. */
export function mergedInto(path: string): string | null {
  return PLAN.merged[path] ?? null;
}

/** Why a page is kept out of search, or null when it may be indexed. `path` is a site path like "/es/guias/x/". */
export function heldReason(path: string): HeldReason | null {
  return held.get(path) ?? null;
}

export function indexable(path: string): boolean {
  return !held.has(path);
}

/** Absolute URL → its site path, for filtering hreflang lists. */
export function pathOf(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}
