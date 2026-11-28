import type { MusicTrack } from "./sfx";
import type { Quality, RomanceSpec } from "./velvet/romance";
import { lazyTrack } from "./lazyTrack";
import { loadRomance, romanceNow } from "./velvet/romanceLazy";

/**
 * Every game's own music (Shoaib, 21 Nov 2026: "each game needs its own suitable unique music, not the standard GameLake one").
 * Games with a soundtrack of their own (Pinball, Drift, Rooftop Scramble, Mini Golf, Escape Room, Water Sort, the couples games …)
 * set it themselves; every other game gets a track here, played by GameShell instead of the old lake music. A track is one spec
 * for the shared synthesized band (`romanceTrack`): its own key, chords, tempo, instrument, tune and groove, chosen to suit the
 * game (lounge piano for card tables, harp and bells for calm puzzles, a café trio for word games …). Music stays OFF until the
 * player turns it on. The band's code loads on the first bar that plays, so pages carry only this table.
 */

const P: Record<string, [number, Quality][]> = {
  bright: [[0, "maj7"], [9, "m7"], [5, "maj7"], [7, "7"]],
  jazz: [[2, "m9"], [7, "13"], [0, "maj9"], [9, "m7"]],
  dusk: [[0, "m9"], [8, "maj7"], [3, "maj7"], [10, "7"]],
  folk: [[0, "add9"], [7, "sus"], [9, "m7"], [5, "6"]],
  bossa: [[0, "maj9"], [5, "9"], [2, "m9"], [7, "13"]],
  dream: [[0, "maj9"], [4, "m7"], [5, "maj7"], [5, "m6"]],
  drive: [[0, "m7"], [5, "m7"], [10, "7"], [3, "maj7"]],
  parlour: [[0, "6"], [2, "m7"], [7, "7"], [0, "maj7"]],
  float: [[0, "maj9"], [7, "sus"], [9, "m9"], [5, "maj9"]],
};

type S = Omit<RomanceSpec, "prog" | "seed"> & { p: keyof typeof P };
const s = (p: keyof typeof P, key: number, bpm: number, comp: RomanceSpec["comp"], lead: RomanceSpec["lead"], groove: RomanceSpec["groove"], more: Partial<RomanceSpec> = {}): S => ({
  p,
  key,
  bpm,
  comp,
  lead,
  groove,
  ...more,
});

/** Game id → its music. A game not listed here (or with music of its own) never gets the lake music from GameShell. */
const SPECS: Record<string, S> = {
  // word games: a café trio, each in its own key and tempo
  // card tables: a lounge after hours
  solitaire: s("jazz", 48, 74, "piano", "none", "brush", { upright: true }),
  spider: s("dusk", 45, 70, "piano", "sax", "brush", { upright: true, minor: true }),
  freecell: s("bossa", 50, 82, "nylon", "flute", "bossa"),
  hearts: s("parlour", 52, 86, "piano", "hum", "brush", { upright: true }),
  crazyeights: s("bright", 55, 108, "piano", "whistle", "rim"),
  spades: s("drive", 43, 84, "ep", "sax", "brush", { upright: true, minor: true }),
  pyramid: s("dream", 47, 76, "harp", "bell", "none", { pad: true }),
  belote: s("parlour", 53, 96, "box", "whistle", "rim"),
  klaverjassen: s("parlour", 50, 88, "box", "hum", "brush", { upright: true }),
  toepen: s("bright", 52, 100, "piano", "whistle", "rim", { upright: true }),
  plump: s("folk", 48, 84, "nylon", "flute", "brush"),
  batak: s("dusk", 50, 92, "nylon", "flute", "rim", { minor: true }),
  golf: s("bright", 53, 94, "nylon", "whistle", "shaker"),
  tripeaks: s("float", 55, 86, "bell", "flute", "shaker"),
  cribbage: s("parlour", 45, 78, "piano", "hum", "brush", { upright: true }),
  pinochle: s("jazz", 47, 82, "ep", "sax", "brush", { upright: true }),
  burraco: s("bossa", 52, 90, "nylon", "hum", "bossa"),
  scala40: s("jazz", 50, 88, "piano", "flute", "brush", { upright: true }),
  machiavelli: s("dusk", 48, 80, "box", "hum", "rim", { minor: true }),
  briscola: s("folk", 53, 98, "nylon", "whistle", "rim"),
  scopa: s("bossa", 55, 102, "nylon", "flute", "shaker"),
  tressette: s("parlour", 50, 84, "box", "whistle", "brush"),
  truco: s("drive", 45, 108, "nylon", "whistle", "bossa", { minor: true }),
  // calm puzzles: harp, bells and soft keys
  mahjong: s("float", 50, 68, "harp", "flute", "none", { pad: true }),
  jigsaw: s("dream", 52, 70, "piano", "none", "none", { pad: true }),
  "2048": s("drive", 48, 92, "ep", "bell", "rim", { minor: true }),
  // Block Puzzle: a chapel at dusk, harp and bells over a held pad
  blockpuzzle: s("dream", 50, 76, "harp", "bell", "none", { pad: true }),
  nonograms: s("float", 55, 72, "harp", "bell", "none", { pad: true }),
  starbattle: s("dusk", 46, 66, "bell", "none", "none", { pad: true, minor: true }),
  tangram: s("folk", 51, 74, "box", "flute", "none", { pad: true }),
  fruitmerge: s("bright", 57, 108, "nylon", "whistle", "shaker"),
  // Karuta: an airy harp and a slow flute over a held pad, a quiet tatami room between the poems
  karuta: s("float", 53, 60, "harp", "flute", "none", { pad: true }),
  // Daifugō: a late-night izakaya groove, electric piano and bells over a shaker
  daifugo: s("drive", 49, 104, "ep", "bell", "shaker", { minor: true }),
  // French Tarot: a café musette, accordion and a tin whistle over brushes
  tarot: s("parlour", 52, 92, "box", "whistle", "brush"),
  // Koi-Koi: a koto-like harp and a breathy flute over a held pad, in a minor pentatonic
  koikoi: s("dusk", 50, 70, "harp", "flute", "none", { pad: true, minor: true }),
  applegame: s("folk", 55, 104, "nylon", "whistle", "shaker"),
  // Spot the Difference plays its look's own track (spotdiff/looks.ts); this is the fallback
  spotdiff: s("bright", 55, 100, "piano", "whistle", "rim", { upright: true }),
  // Hidden Objects plays its look's own track (hidden/looks.ts); this is the fallback
  hidden: s("bright", 60, 108, "piano", "whistle", "shaker", { upright: true }),
  // Stop!: a bouncy game-show combo, electric piano and bells over a shaker
  // Color by Number: a calm studio afternoon, nylon guitar and a soft flute over a brush groove
  colorbynumber: s("folk", 50, 84, "nylon", "flute", "rim", { pad: true }),
  // Color Lines: a late-night velvet lounge, electric piano and vibes over brushes
  // Arrow Words: a lazy seaside afternoon, nylon guitar and bells over a bossa groove
  colorlines: s("dusk", 48, 92, "ep", "bell", "brush", { pad: true }),
  // Word Chain: a plucked harp like a gayageum over a soft rim groove
  // Word Tiles: a sunny print-shop bossa, vibes over brushes
  // Cinder Cove: a warm night by the sea, plucked strings and bells over a soft rim groove
  cindercove: s("drive", 47, 96, "nylon", "bell", "rim", { pad: true }),
  // Huddle Up: a sunny little band, ukulele-like plucks and a whistle over a skipping shaker
  huddleup: s("folk", 53, 108, "nylon", "whistle", "shaker"),
  // Goo Squad: a bouncy little pop band, bells and a whistle over a skipping beat
  goosquad: s("bright", 57, 116, "bell", "whistle", "shaker"),
  // Kite Fight: golden-hour air, harp and a soaring flute over a light shaker
  kitefight: s("float", 50, 96, "harp", "flute", "shaker", { pad: true }),
  // Shadow Tag: a sunny schoolyard afternoon, plucked strings and a whistle over a skipping brush
  shadowtag: s("folk", 55, 112, "nylon", "whistle", "brush"),
  // Domino Rush: a bright poster-pop band, a bouncing electric piano and bells over a shaker
  dominorush: s("drive", 52, 120, "ep", "bell", "shaker"),
  // Maze: a slow night garden, bells over a held pad with a low flute
  maze: s("dusk", 44, 62, "bell", "flute", "none", { pad: true }),
  // Puddle to Sea: rain on a meadow, harp and soft bells over a pad, slow
  puddle: s("dream", 50, 66, "harp", "bell", "none", { pad: true }),
  starseed: s("dusk", 45, 58, "bell", "flute", "none", { pad: true }),
  // Candy Counter: a sweet-shop afternoon, music box and a light waltz over a shaker
  candycounter: s("float", 50, 92, "bell", "flute", "shaker", { pad: true }),
  lanternnight: s("dusk", 62, 74, "harp", "flute", "rim", { pad: true }),
  sudoku: s("float", 48, 70, "piano", "none", "none", { pad: true }),
  rivercrossing: s("folk", 50, 84, "harp", "flute", "shaker"),
  memory: s("dream", 55, 82, "bell", "bell", "none", { pad: true }),
  // arcade games without a soundtrack of their own
  reaction: s("dusk", 45, 90, "bell", "none", "rim", { pad: true, minor: true }),
  brickbreaker: s("bossa", 55, 92, "ep", "flute", "bossa"),
  snake: s("dream", 53, 92, "harp", "flute", "brush", { pad: true }),
  spacerocks: s("float", 43, 96, "bell", "none", "rim", { pad: true, minor: true }),
  whackamole: s("bright", 55, 120, "box", "whistle", "rim"),
  // Dino Run: a warm sunset groove, bells and flute over a pad, driving along the lava trail
  dinorun: s("drive", 50, 118, "bell", "flute", "shaker", { pad: true, minor: true }),
  pingpong: s("bright", 50, 112, "ep", "bell", "rim"),
  // Penalty Shootout: a floodlit terrace anthem, piano and whistle over a pad, driving shaker
  penalty: s("drive", 52, 124, "piano", "whistle", "shaker", { pad: true }),
  // Street Football: a warehouse groove, plucked strings and a whistle over a shaker
  streetfootball: s("drive", 55, 112, "nylon", "whistle", "shaker"),
  dirtflip: s("drive", 57, 128, "nylon", "whistle", "shaker"),
  // board games: a quiet study, a cosy parlour
  dominoes: s("bossa", 48, 94, "nylon", "hum", "bossa", { upright: true }),
  // the Christmas and New Year Bingo pages (the main page plays its room track, "Pier Pop")
  bingo: s("bright", 53, 108, "box", "whistle", "rim"),
  battleship: s("drive", 43, 86, "ep", "none", "rim", { pad: true, minor: true }),
  ludo: s("bright", 55, 104, "piano", "flute", "shaker"),
  // Yut Nori: a light 풍물 groove under a bamboo flute (the mockup's note)
  yutnori: s("folk", 48, 100, "harp", "flute", "rim"),
  // Janggi: a slow plucked line like a geomungo over a low pad
  // Shogi: a quiet koto-like harp and shakuhachi-ish flute over a pad, slow, in a minor-ish key
  shogi: s("float", 50, 58, "harp", "flute", "none", { pad: true }),
  // Go: slow bells and a breathy flute over a pad, like a quiet tea room
  go: s("float", 45, 54, "bell", "flute", "none", { pad: true }),
  janggi: s("dusk", 43, 64, "nylon", "none", "none", { pad: true }),
  connect4: s("drive", 50, 100, "ep", "bell", "rim"),
  okey: s("dusk", 50, 92, "nylon", "flute", "rim", { minor: true }),
};

const made = new Map<string, MusicTrack>();

/** The game's own track, or null when it has none here. The band's code is fetched when the first bar is due. */
export function gameTrack(id: string): MusicTrack | null {
  const spec = SPECS[id];
  if (!spec) return null;
  let t = made.get(id);
  if (t) return t;
  const { p, ...rest } = spec;
  const full: RomanceSpec = { ...rest, prog: P[p], seed: [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 997 };
  t = lazyTrack(romanceNow, loadRomance, (m) => m.romanceTrack(full), full.gain ?? 0.62, (60 / full.bpm) * (full.meter ?? 4));
  made.set(id, t);
  return t;
}

