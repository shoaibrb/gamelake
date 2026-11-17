import type { Locale } from "./i18n";
import type { Game, GameArt } from "./games";
import { DECKS, type CoupleId } from "@/games/couples/decks";
import type { Scene } from "@/games/shared/scenes";
import { ltStrings } from "@/games/lovetester/strings";
import { mdStrings } from "@/games/minddial/strings";
import { hsStrings } from "@/games/heartstring/strings";
import { seesawStrings } from "@/games/seesaw/strings";
import { duetStrings } from "@/games/duet/strings";
import { ttStrings } from "@/games/twotruths/strings";
import { erStrings } from "@/games/escaperoom/strings";

/**
 * The couples question games (src/games/couples/decks) as entries for the site's registries, so adding a
 * game there lists it everywhere: the game list, scenes, quick-start card, genre and the online table.
 */
export const coupleGames: Game[] = DECKS.map((d) => ({
  id: d.id,
  art: d.id as GameArt,
  category: "couples",
  original: true,
  name: d.name,
  slug: d.slug,
  blurb: d.blurb,
}));

export const coupleIds = DECKS.map((d) => d.id as CoupleId);

export const coupleScenes: Record<string, Scene> = Object.fromEntries(
  DECKS.map((d) => [
    d.id,
    {
      c: d.scene.c,
      blobs: d.scene.glow ? [[50, -8, 340, d.scene.glow]] : [],
      marks: [
        [d.scene.mark, 3, 4, 110, -10],
        [d.scene.mark, 97, 96, 110, 170],
      ],
    } satisfies Scene,
  ]),
);

export const coupleQuick: Record<string, Record<Locale, readonly [string, string, string]>> = Object.fromEntries(DECKS.map((d) => [d.id, d.quickstart]));

/** Pack names for the online table's option pills, per language. */
export function couplePackNames(locale: Locale): Record<string, string> {
  const lt = ltStrings(locale);
  // Love Tester's tracks ride along here (option "track", keys lt_<id>; lt_label names the option)
  const out: Record<string, string> = { lt_label: lt.track, lt_slow: lt.tracks.slow, lt_pop: lt.tracks.pop, lt_speed: lt.tracks.speed, md_label: mdStrings(locale).length };
  // Heartstring's first level (option "level", keys hs_<n>; hs_label names the option)
  const hs = hsStrings(locale);
  out.hs_label = hs.startLevel;
  hs.names.forEach((nm, k) => (out[`hs_${k + 1}`] = nm));
  // Seesaw's starting world (option "world", keys ss_<n>; ss_label names the option)
  const ss = seesawStrings(locale);
  out.ss_label = ss.startWorld;
  ss.worlds.forEach((nm, k) => (out[`ss_${k + 1}`] = nm));
  // Duet Rhythm's song and difficulty (options "song" du_<n>, "diff" dd_<id>)
  const du = duetStrings(locale);
  out.du_label = du.startSong;
  du.songNames.forEach((nm, k) => (out[`du_${k + 1}`] = nm));
  out.dd_label = du.difficulty;
  out.dd_easy = du.diffs.easy;
  out.dd_medium = du.diffs.medium;
  out.dd_hard = du.diffs.hard;
  // Two Truths and a Lie: its idea packs (option "pack", keys tt_*) and turns each (option "tells", tt_label, tt_tells_<n>)
  const tt = ttStrings(locale);
  for (const [id, nm] of Object.entries(tt.packs)) out[id] = nm;
  out.tt_label = tt.length;
  [1, 2, 3].forEach((v) => (out[`tt_tells_${v}`] = tt.tells(v)));
  // Escape room for two: the case picked when inviting (option "case", er_label, er_<case>)
  const er = erStrings(locale);
  out.er_label = er.caseFiles;
  for (const [id, cs] of Object.entries(er.cases)) out[`er_${id}`] = cs.name;
  for (const d of DECKS) for (const p of d.packs) out[p.id] = p.name[locale];
  return out;
}
