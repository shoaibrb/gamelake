import type { MusicTrack } from "./sfx";
import type { Quality, RomanceSpec } from "./velvet/romance";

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
  crossword: s("jazz", 50, 76, "ep", "hum", "brush", { upright: true }),
  wordhive: s("bright", 53, 88, "ep", "flute", "shaker"),
  typing: s("float", 48, 78, "ep", "none", "rim", { pad: true, upright: true }),
  wordguess: s("bossa", 52, 84, "piano", "flute", "bossa"),
  wordquad: s("drive", 47, 96, "ep", "bell", "rim", { minor: true }),
  wordsearch: s("folk", 55, 90, "nylon", "whistle", "shaker"),
  scramble: s("bright", 57, 104, "piano", "bell", "rim"),
  groups: s("dream", 49, 72, "harp", "flute", "none", { pad: true }),
  wordladder: s("parlour", 51, 80, "piano", "hum", "brush"),
  hopsketch: s("bright", 55, 112, "box", "whistle", "shaker"),
  xmasquiz: s("parlour", 53, 92, "bell", "bell", "shaker"),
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
  blockpuzzle: s("bright", 53, 100, "bell", "bell", "shaker"),
  nonograms: s("float", 55, 72, "harp", "bell", "none", { pad: true }),
  starbattle: s("dusk", 46, 66, "bell", "none", "none", { pad: true, minor: true }),
  tangram: s("folk", 51, 74, "box", "flute", "none", { pad: true }),
  fruitmerge: s("bright", 57, 108, "nylon", "whistle", "shaker"),
  // Daifugō: a late-night izakaya groove, electric piano and bells over a shaker
  daifugo: s("drive", 49, 104, "ep", "bell", "shaker", { minor: true }),
  // Koi-Koi: a koto-like harp and a breathy flute over a held pad, in a minor pentatonic
  koikoi: s("dusk", 50, 70, "harp", "flute", "none", { pad: true, minor: true }),
  applegame: s("folk", 55, 104, "nylon", "whistle", "shaker"),
  // Word Chain: a plucked harp like a gayageum over a soft rim groove
  wordchain: s("folk", 46, 88, "harp", "none", "rim"),
  // Maze: a slow night garden, bells over a held pad with a low flute
  maze: s("dusk", 44, 62, "bell", "flute", "none", { pad: true }),
  sudoku: s("float", 48, 70, "piano", "none", "none", { pad: true }),
  minesweeper: s("drive", 45, 90, "ep", "bell", "rim", { minor: true, pad: true }),
  rivercrossing: s("folk", 50, 84, "harp", "flute", "shaker"),
  flags: s("bright", 52, 96, "box", "flute", "shaker"),
  mapquiz: s("bossa", 53, 88, "nylon", "flute", "bossa"),
  memory: s("dream", 55, 82, "bell", "bell", "none", { pad: true }),
  // arcade games without a soundtrack of their own
  reaction: s("dusk", 45, 90, "bell", "none", "rim", { pad: true, minor: true }),
  snake: s("drive", 48, 112, "ep", "bell", "rim", { minor: true }),
  spacerocks: s("float", 43, 96, "bell", "none", "rim", { pad: true, minor: true }),
  whackamole: s("bright", 55, 120, "box", "whistle", "rim"),
  dinorun: s("drive", 52, 116, "nylon", "whistle", "shaker"),
  pingpong: s("bright", 50, 112, "ep", "bell", "rim"),
  // board games: a quiet study, a cosy parlour
  chess: s("dusk", 45, 64, "piano", "none", "none", { pad: true, minor: true }),
  checkers: s("parlour", 50, 84, "piano", "hum", "brush"),
  dominoes: s("bossa", 48, 94, "nylon", "hum", "bossa", { upright: true }),
  tictactoe: s("bright", 57, 100, "bell", "whistle", "shaker"),
  bingo: s("bright", 53, 108, "box", "whistle", "rim"),
  shutthebox: s("folk", 50, 96, "nylon", "whistle", "rim"),
  battleship: s("drive", 43, 86, "ep", "none", "rim", { pad: true, minor: true }),
  ludo: s("bright", 55, 104, "piano", "flute", "shaker"),
  // Yut Nori: a light 풍물 groove under a bamboo flute (the mockup's note)
  yutnori: s("folk", 48, 100, "harp", "flute", "rim"),
  // Janggi: a slow plucked line like a geomungo over a low pad
  janggi: s("dusk", 43, 64, "nylon", "none", "none", { pad: true }),
  chinesecheckers: s("float", 52, 76, "harp", "flute", "none"),
  connect4: s("drive", 50, 100, "ep", "bell", "rim"),
  reversi: s("jazz", 47, 78, "piano", "sax", "brush", { upright: true }),
  mancala: s("folk", 48, 82, "harp", "flute", "shaker"),
  farkle: s("bright", 52, 102, "nylon", "whistle", "rim"),
  okey: s("dusk", 50, 92, "nylon", "flute", "rim", { minor: true }),
  backgammon: s("dusk", 47, 88, "nylon", "flute", "bossa", { minor: true }),
  yatzy: s("parlour", 55, 98, "piano", "whistle", "rim"),
  morris: s("float", 45, 72, "harp", "none", "none", { pad: true }),
  dotsandboxes: s("bright", 53, 92, "bell", "bell", "shaker"),
};

let romance: typeof import("./velvet/romance") | null = null;
let loading: Promise<unknown> | null = null;
const made = new Map<string, MusicTrack>();

/** The game's own track, or null when it has none here. The band's code is fetched when the first bar is due. */
export function gameTrack(id: string): MusicTrack | null {
  const spec = SPECS[id];
  if (!spec) return null;
  let t = made.get(id);
  if (t) return t;
  const { p, ...rest } = spec;
  const full: RomanceSpec = { ...rest, prog: P[p], seed: [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 997 };
  let real: MusicTrack | null = null;
  t = {
    gain: full.gain ?? 0.62,
    play(a, at, out, bar, intensity) {
      if (!real && romance) real = romance.romanceTrack(full);
      if (real) return real.play(a, at, out, bar, intensity);
      // first bar: a moment of silence while the band loads
      loading ??= import("./velvet/romance").then((m) => (romance = m));
      return (60 / full.bpm) * (full.meter ?? 4);
    },
  };
  made.set(id, t);
  return t;
}

