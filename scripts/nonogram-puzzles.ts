/**
 * Builds src/games/nonograms/puzzles.json from the pixel pictures below and checks every one:
 * the size must match its level, the clues must fit a phone screen, and the line solver must
 * finish it alone (which also proves the picture is the only answer).
 * Run: npx esbuild scripts/nonogram-puzzles.ts --bundle --platform=node --outfile=/tmp/np.js && node /tmp/np.js
 * Palette letters are in engine.ts; "." is an empty square.
 */
import { writeFileSync } from "node:fs";
import {
  PALETTE,
  cluesOf,
  lineSolve,
  type Puzzle,
} from "../src/games/nonograms/engine";

type Art = { id: string; art: string[] };

const easy: Art[] = [
  { id: "heart", art: [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."] },
  { id: "house", art: ["..r..", ".rrr.", "rrrrr", ".tbt.", ".tnt."] },
  { id: "star", art: ["..y..", ".yyy.", "yyyyy", ".yyy.", ".y.y."] },
  {
    id: "fish",
    art: ["..ooo...", ".ooooo.o", "okoooooo", ".ooooo.o", "..ooo..."],
  },
  {
    id: "leaf",
    art: ["..gggg", ".ggggg", "gggGgg", "ggGgg.", "gGgg..", "G....."],
  },
  {
    id: "moon",
    art: ["..yyy.", ".yy...", "yy....", "yy....", ".yy...", "..yyy."],
  },
  {
    id: "mushroom",
    art: [
      "..rrr..",
      ".rwrrr.",
      "rrrrwrr",
      "rwrrrrr",
      "..ttt..",
      "..ttt..",
      ".ttttt.",
    ],
  },
  {
    id: "sun",
    art: [
      "...y...",
      ".yyyyy.",
      ".yyyyy.",
      "yyyyyyy",
      ".yyyyy.",
      ".yyyyy.",
      "...y...",
    ],
  },
  {
    id: "tree",
    art: [
      "..GGG..",
      ".GGGGG.",
      "GGGGGGG",
      "GGGGGGG",
      ".GGGGG.",
      "...n...",
      "..nnn..",
    ],
  },
  {
    id: "flower",
    art: [
      "..ppp..",
      ".ppypp.",
      ".pyyyp.",
      ".ppypp.",
      "..ppp..",
      "gg.g.gg",
      "...g...",
    ],
  },
  {
    id: "cherries",
    art: [
      "...GGG.",
      "...G...",
      "..G.G..",
      ".G...G.",
      "rrr.rrr",
      "rrr.rrr",
      ".r...r.",
    ],
  },
  {
    id: "butterfly",
    art: ["vv...vv", "vvv.vvv", "vvvkvvv", "..vkv..", ".vvkvv.", "vv...vv"],
  },
  {
    id: "boat",
    art: [
      "...rw...",
      "...rww..",
      "...rwww.",
      "...rwwww",
      "...n....",
      "nnnnnnnn",
      ".nnnnnn.",
      "b.b..b.b",
    ],
  },
  {
    id: "duck",
    art: [
      "...yyy..",
      "..yyky..",
      "..yyyyoo",
      "...yy...",
      "y.yyyy..",
      "yyyyyyy.",
      ".yyyyy..",
      "bbbbbbbb",
    ],
  },
  {
    id: "snail",
    art: [
      ".......k",
      "..nnn..k",
      ".n...n.g",
      ".n.n.n.g",
      ".n..nn.g",
      "..nnn.gg",
      "gggggggg",
    ],
  },
  {
    id: "frog",
    art: [
      ".gg..gg.",
      "gwkggkwg",
      "gggggggg",
      "grggggrg",
      "ggrrrrgg",
      ".gggggg.",
      "gg....gg",
    ],
  },
];

const medium: Art[] = [
  {
    id: "frog",
    art: [
      ".ggg..ggg.",
      "gwkwggwkwg",
      "gggggggggg",
      "gggggggggg",
      "grggggggrg",
      "ggrrrrrrgg",
      ".gggggggg.",
      "..gggggg..",
      ".gg....gg.",
      "ggg....ggg",
    ],
  },
  {
    id: "lotus",
    art: [
      "....pp....",
      "..p.pp.p..",
      "..pppppp..",
      "...pyyp...",
      "....pp....",
      ".gggggggg.",
      "gggggGgggg",
      "ggggGggggg",
      "gggg..gggg",
      ".ggg..ggg.",
    ],
  },
  {
    id: "turtle",
    art: [
      "..........",
      "...GGGG...",
      "..GgGgGG..",
      ".GgGGGgGgg",
      "gGGgGgGGkg",
      ".GgGGGGg..",
      "..gg..gg..",
      "..gg..gg..",
      "bb..bb..bb",
      "..bb..bb..",
    ],
  },
  {
    id: "fish",
    art: [
      "........b.",
      "...ooy..b.",
      ".oooooo.oo",
      "okowoooooo",
      "ooowooooo.",
      ".oowoooooo",
      "..ooooo.oo",
      "....yy....",
      "..b.......",
      ".bbb......",
    ],
  },
  {
    id: "sailboat",
    art: [
      "....r.....",
      "....rw....",
      "...wrww...",
      "..wwrwww..",
      ".wwwrwwww.",
      "....n.....",
      "nnnnnnnnnn",
      ".nnnnnnnn.",
      "..nnnnnn..",
      "bb..bb..bb",
    ],
  },
  {
    id: "bee",
    art: [
      "..ww..ww..",
      ".wwww.www.",
      ".wwwwwwww.",
      "..wwkkww..",
      ".yykyykyy.",
      "kyykyykyyk",
      "yyykyykyyy",
      ".yykyykyy.",
      "..kkyykk..",
      "....kk....",
    ],
  },
  {
    id: "apple",
    art: [
      ".....n....",
      "....n.GG..",
      "....nGG...",
      ".rrrnrrr..",
      "rrrrrrrrr.",
      "rwrrrrrrrr",
      "rwrrrrrrrr",
      "rrrrrrrrrr",
      ".rrrrrrrr.",
      "..rrr.rr..",
    ],
  },
  {
    id: "owl",
    art: [
      ".n......n.",
      ".nn....nn.",
      ".nnnnnnnn.",
      "nwwnnnnwwn",
      "nwknnnnkwn",
      "nnnnoonnnn",
      "nnttnnttnn",
      ".nttttttn.",
      "..nttttn..",
      "..o.oo.o..",
    ],
  },
  {
    id: "crab",
    art: [
      "rr......rr",
      "r.r....r.r",
      "rr..kk..rr",
      ".r.r..r.r.",
      "..rrrrrr..",
      ".rrrrrrrr.",
      "rrrrrrrrrr",
      "r.rrrrrr.r",
      ".r.r..r.r.",
      "r..r..r..r",
    ],
  },
  {
    id: "whale",
    art: [
      "..b.b.....",
      "...b......",
      "..BBBB....",
      ".BBBBBB..B",
      "BkBBBBBBBB",
      "BBBBBBBBB.",
      "wwwBBBBBB.",
      ".wwwwBBB..",
      "..........",
      "bbb..bbb..",
    ],
  },
  {
    id: "mushroom",
    art: [
      "...rrrr...",
      ".rrwwrrrr.",
      "rrwwrrrwwr",
      "rrrrrrrwwr",
      "rwwrrrrrrr",
      ".rrrrrrrr.",
      "...tttt...",
      "...tkkt...",
      "g..tttt..g",
      "gggggggggg",
    ],
  },
  {
    id: "cat",
    art: [
      "oo....oo..",
      "oo....oo..",
      "oooooooo..",
      "okooooko..",
      "oooppooo..",
      ".oooooo...",
      "..oooo...o",
      ".oooooo..o",
      "oooooooooo",
      "oo.oo.ooo.",
    ],
  },
  {
    id: "bird",
    art: [
      "...bbb....",
      "..bbkbb...",
      "..bbbbbyy.",
      "...bbbb...",
      "b..bbbbb..",
      "bbbbbbbbb.",
      ".bbbbbbbb.",
      "..bbbbbb..",
      "....y.y...",
      "nnnnnnnnnn",
    ],
  },
  {
    id: "dragonfly",
    art: [
      "cc..k..cc.",
      "ccc.k.ccc.",
      ".cccbccc..",
      "...bbb....",
      ".cccbccc..",
      "ccc.b.ccc.",
      "cc..b..cc.",
      "....b.....",
      "....b.....",
      "....b.....",
    ],
  },
  {
    id: "rocket",
    art: [
      "....ww....",
      "...wwww...",
      "...wbbw...",
      "...wbbw...",
      "...wwww...",
      "..rwwwwr..",
      ".rrwwwwrr.",
      ".r.wwww.r.",
      "....oo....",
      "...oyyo...",
    ],
  },
  {
    id: "umbrella",
    art: [
      "....rr....",
      "..rrrrrr..",
      ".rrrrrrrr.",
      "rrrrrrrrrr",
      "rr.rnnr.rr",
      "....n.....",
      "....n.....",
      "....n.....",
      "..n.n.....",
      "...nn.....",
    ],
  },
  {
    id: "key",
    art: [
      "..yyyy....",
      ".yy..yy...",
      ".y....y...",
      ".yy..yy...",
      "..yyyy....",
      "...yy.....",
      "...yy.....",
      "...yyyy...",
      "...yy.....",
      "...yyy....",
    ],
  },
  {
    id: "cup",
    art: [
      "..s..s....",
      "...s..s...",
      "..s..s....",
      "bbbbbbbb..",
      "bwwwwwwbbb",
      "bwwwwwwb.b",
      "bwwwwwwbbb",
      "bwwwwwwb..",
      ".bwwwwb...",
      "..bbbb....",
    ],
  },
  {
    id: "bell",
    art: [
      "....yy....",
      "...yyyy...",
      "..yyyyyy..",
      "..yyyyyy..",
      "..yyyyyy..",
      ".yyyyyyyy.",
      ".yyyyyyyy.",
      "yyyyyyyyyy",
      "....oo....",
      "..........",
    ],
  },
  {
    id: "cactus",
    art: [
      "....gg....",
      "....gg....",
      "g...gg....",
      "g...gg..g.",
      "gg..gg..g.",
      ".gggggggg.",
      "....gggg..",
      "....gg....",
      "..oooooo..",
      "...oooo...",
    ],
  },
  {
    id: "icecream",
    art: [
      "...pp.....",
      "..pppp....",
      ".ppppww...",
      ".pppwwww..",
      "..wwwwww..",
      "..oooooo..",
      "...oooo...",
      "...oooo...",
      "....oo....",
      "....oo....",
    ],
  },
  {
    id: "crown",
    art: [
      "y...y...y.",
      "yy..y..yy.",
      "yy.yyy.yy.",
      "yyyyyyyyy.",
      "yryyryyry.",
      "yyyyyyyyy.",
      "yyyyyyyyy.",
      "..........",
      "..........",
      "..........",
    ],
  },
  {
    id: "anchor",
    art: [
      "....BB....",
      "...B..B...",
      "....BB....",
      "..BBBBBB..",
      "....BB....",
      "....BB....",
      "B...BB...B",
      "BB..BB..BB",
      ".BB.BB.BB.",
      "..BBBBBB..",
    ],
  },
  {
    id: "car",
    art: [
      "..........",
      "...rrrr...",
      "..rbbbbr..",
      ".rrbbbbrr.",
      "rrrrrrrrrr",
      "rrrrrrrrrr",
      "r.kk..kk.r",
      "..kk..kk..",
      "..........",
      "..........",
    ],
  },
  {
    id: "pine",
    art: [
      "....GG....",
      "...GGGG...",
      "..GGGGGG..",
      "....GG....",
      "..GGGGGG..",
      ".GGGGGGGG.",
      "...GGGG...",
      ".GGGGGGGG.",
      "GGGGGGGGGG",
      "....nn....",
    ],
  },
  {
    id: "kite",
    art: [
      "....v.....",
      "...vvv....",
      "..vvpvv...",
      ".vvpppvv..",
      "vvpppppvv.",
      ".vvpppvv..",
      "..vvpvv...",
      "...vvv....",
      "....v.r...",
      ".....r.r..",
    ],
  },
  {
    id: "penguin",
    art: [
      "...kkkk...",
      "..kkkkkk..",
      "..kwkkwk..",
      "..kkookk..",
      ".kkwwwwkk.",
      "kkwwwwwwkk",
      "k.wwwwww.k",
      "..wwwwww..",
      "...wwww...",
      "..oo..oo..",
    ],
  },
  {
    id: "rabbit",
    art: [
      ".ww...ww..",
      ".wp...pw..",
      ".wp...pw..",
      ".ww...ww..",
      "..wwwww...",
      ".wwwwwww..",
      ".wkwwwkw..",
      ".wwwpwww..",
      "..wwwww...",
      ".ww...ww..",
    ],
  },
  {
    id: "balloon",
    art: [
      "...rrrr...",
      "..rrrrrr..",
      ".rrwrrrrr.",
      ".rwrrrrrr.",
      ".rrrrrrrr.",
      "..rrrrrr..",
      "...rrrr...",
      "....rr....",
      ".....s....",
      "....s.....",
    ],
  },
  {
    id: "strawberry",
    art: [
      "...gGGg...",
      "..rrggrr..",
      ".rrrrrrrr.",
      ".ryrrryrr.",
      ".rrrryrrr.",
      "..ryrrrr..",
      "..rrrryr..",
      "...rrrr...",
      "....rr....",
      "..........",
    ],
  },
];

const hard: Art[] = [
  {
    id: "frog",
    art: [
      "...ggg...ggg...",
      "..gwwwg.gwwwg..",
      "..gwkwgggwkwg..",
      ".ggwwwgggwwwgg.",
      ".ggggggggggggg.",
      "ggpgggggggggpgg",
      "gggrgggggggrggg",
      "ggggrrrrrrrgggg",
      ".ggggggggggggg.",
      "..ggggggggggg..",
      ".gggg.....gggg.",
      "ggggg.....ggggg",
      "GGGGGGGGGGGGGGG",
      ".GGGGGGGGGGGGG.",
      "...GGGGGGGGG...",
    ],
  },
  {
    id: "sailboat",
    art: [
      ".......r.......",
      ".......rw......",
      ".......rww.....",
      "......wrwww....",
      ".....wwrwwww...",
      "....wwwrwwwww..",
      "...wwwwrwwwwww.",
      "..wwwwwrwwwwwww",
      ".......n.......",
      "nnnnnnnnnnnnnnn",
      ".nnnnnnnnnnnnn.",
      "..nnnnnnnnnnn..",
      "..bb...bb...bb.",
      ".b..bb...bb..b.",
      "bbbbbbbbbbbbbbb",
    ],
  },
  {
    id: "turtle",
    art: [
      "...............",
      "......ggg......",
      ".....gkgkg.....",
      "......ggg......",
      ".gg..GGGGG..gg.",
      ".ggGGgGGGgGGgg.",
      "..GGgGGgGGgGG..",
      ".GGGGgGGGgGGGG.",
      ".GgGGGgGgGGGgG.",
      ".GGGGgGGGgGGGG.",
      "..GGgGGgGGgGG..",
      ".ggGGgGGGgGGgg.",
      ".gg..GGGGG..gg.",
      ".......g.......",
      "...............",
    ],
  },
  {
    id: "owl",
    art: [
      "..n.........n..",
      "..nn.......nn..",
      "..nnnnnnnnnnn..",
      ".nnwwwnnnwwwnn.",
      ".nwwkwwnwwkwwn.",
      ".nwkkkwnwkkkwn.",
      ".nwwkwwnwwkwwn.",
      ".nnwwwnoonwwwnn",
      ".nnnnnnoonnnnn.",
      ".nnttnttnttnnn.",
      ".nntttttttttnn.",
      "..nttnttnttnn..",
      "...nttttttnn...",
      "NNNNoNNNNoNNNNN",
      "...............",
    ],
  },
  {
    id: "fish",
    art: [
      ".........bb....",
      "....oooo...b...",
      "..ooyyyooo.....",
      ".oooyoyyooo..oo",
      "okooyooyoooooo.",
      "oooooyoyyooooo.",
      "ooooyyoooyoooo.",
      ".oooyooyooo..oo",
      "..ooooyyooo....",
      "....ooooo......",
      "...............",
      "..b.......G..G.",
      ".bbb......G.G..",
      "..b.....G.GGG.G",
      "GGGGGGGGGGGGGGG",
    ],
  },
  {
    id: "duck",
    art: [
      "....GGGG.......",
      "...GGGGGG......",
      "...GGkGGGoo....",
      "...GGGGGGooo...",
      "....wwwww......",
      ".....nnn.......",
      "....nnnnn......",
      "n...nnnnnnn....",
      "nn.nnnnnwwnn...",
      "nnnnnnnwwwwnn..",
      ".nnnnnnnnnnnn..",
      "..nnnnnnnnnn...",
      "...........b...",
      "bbb..bbbbbb.bbb",
      "..bbb......bb..",
    ],
  },
  {
    id: "tree",
    art: [
      ".....GGGGG.....",
      "...GGGGGGGGG...",
      "..GGGGrGGGGGG..",
      ".GGGGGGGGGrGGG.",
      ".GGrGGGGGGGGGG.",
      "GGGGGGGGrGGGGGG",
      "GGGGGGGGGGGGrGG",
      ".GGGrGGGGGGGGG.",
      "..GGGGGGGrGGG..",
      "....GGnnnGG....",
      "......nnn......",
      "......nnn......",
      "......nnn......",
      ".....nnnnn.....",
      "ggggggggggggggg",
    ],
  },
  {
    id: "mushroomhouse",
    art: [
      "......rrr......",
      "....rrrrrrr....",
      "...rrwwrrrwrr..",
      "..rrwwwrrrrrrr.",
      ".rrrrwrrrrwwrrr",
      ".rrrrrrrrrwwrrr",
      "rrwwrrrrrrrrrrr",
      "rrrrrrrrrrrrrrr",
      "...ttttttttt...",
      "...tbbttttbbt..",
      "...tbbttnntbbt.",
      "...ttttnnnttt..",
      "...ttttnnnttt..",
      ".g.ttttnnnttt.g",
      "ggggggggggggggg",
    ],
  },
  {
    id: "butterfly",
    art: [
      ".vvv.......vvv.",
      "vvvvv.k.k.vvvvv",
      "vvyvvv.k.vvvyvv",
      "vyyyvvvkvvvyyyv",
      "vvyvvvvkvvvvyvv",
      ".vvvvvvkvvvvvv.",
      "..vvvvvkvvvvv..",
      "....vvvkvvv....",
      "..ppppkkkpppp..",
      ".pppppykyppppp.",
      "ppyypppkpppyypp",
      "ppyypp.k.ppyypp",
      ".pppp..k..pppp.",
      "..pp...k...pp..",
      "...............",
    ],
  },
  {
    id: "lighthouse",
    art: [
      "......yyy......",
      ".....rrrrr.....",
      "yyy..wwyww..yyy",
      ".....wwyww.....",
      ".....rrrrr.....",
      "......rrr......",
      "......www......",
      "......www......",
      ".....rrrrr.....",
      ".....rrrrr.....",
      ".....wwwww.....",
      "....wwwwwww....",
      "....rrrrrrr....",
      "ssssrrrrrrrssss",
      "bbbbbbbbbbbbbbb",
    ],
  },
  {
    id: "snail",
    art: [
      "............k.k",
      ".............kk",
      "....nnnnn....gg",
      "...nnNNNnn...gg",
      "..nnNnnnNnn..gg",
      "..nNnnNnnNn..gg",
      "..nNnNNnnNn..gg",
      "..nNnnnnNnn..gg",
      "..nnNNNNnn..ggg",
      "...nnnnnn..ggg.",
      ".ggggggggggggg.",
      "ggggggggggggg..",
      "...............",
      "G...G...G...G..",
      "GGGGGGGGGGGGGGG",
    ],
  },
  {
    id: "whale",
    art: [
      "....b.b........",
      ".....b.........",
      "....BBB........",
      "..BBBBBBB......",
      ".BBBBBBBBB...BB",
      "BBkBBBBBBBB.BBB",
      "BBBBBBBBBBBBBB.",
      "BBBBBBBBBBBBB..",
      "wwBBBBBBBBBBB..",
      "wwwwBBBBBBBB...",
      ".wwwwwwBBBB....",
      "...............",
      "b..bb.....bb..b",
      ".bb..bb.bb..bb.",
      "bbbbbbbbbbbbbbb",
    ],
  },
];

const levels = { easy, medium, hard } as const;
const SIZE = {
  easy: (w: number, h: number) => w >= 5 && w <= 8 && h >= 5 && h <= 8,
  medium: (w: number, h: number) => w === 10 && h === 10,
  hard: (w: number, h: number) => w === 15 && h === 15,
};

/** Rough width of a row clue in px at 10px bold (what the phone layout budgets). */
function clueWidth(cl: number[]) {
  const chars = cl.reduce((a, n) => a + String(n).length, 0);
  return chars * 6.2 + Math.max(0, cl.length - 1) * 3 + 6;
}

let bad = 0;
const out: Record<string, Puzzle[]> = {};
for (const [lvl, arts] of Object.entries(levels)) {
  out[lvl] = [];
  for (const a of arts) {
    const h = a.art.length;
    const w = a.art[0].length;
    const tag = `${lvl}/${a.id}`;
    if (a.art.some((r) => r.length !== w)) {
      console.log(
        `✗ ${tag}: ragged rows`,
        a.art.map((r) => r.length).join(","),
      );
      bad++;
      continue;
    }
    const pix = a.art.join("");
    const unknown = [...pix].filter((ch) => ch !== "." && !PALETTE[ch]);
    if (unknown.length) {
      console.log(`✗ ${tag}: unknown colours ${unknown.join("")}`);
      bad++;
    }
    if (!SIZE[lvl as keyof typeof SIZE](w, h)) {
      console.log(`✗ ${tag}: size ${w}×${h}`);
      bad++;
    }
    const p: Puzzle = { id: `${lvl[0]}-${a.id}`, w, h, pix };
    const clues = cluesOf(p);
    const widest = Math.max(...clues.rows.map(clueWidth));
    if (lvl === "hard" && widest > 46) {
      console.log(`✗ ${tag}: row clues too wide (${widest.toFixed(0)}px)`);
      bad++;
    }
    const tallest = Math.max(...clues.cols.map((c) => c.length));
    const res = lineSolve(p, clues);
    if (!res.solved) {
      bad++;
      console.log(`✗ ${tag}: not solvable by line logic. Stuck at:`);
      for (let r = 0; r < h; r++)
        console.log(
          "   " +
            a.art[r] +
            "   " +
            Array.from(
              { length: w },
              (_, c) =>
                ".#?"[
                  res.grid[r * w + c] === 0
                    ? 2
                    : res.grid[r * w + c] === 1
                      ? 1
                      : 0
                ],
            ).join(""),
        );
    } else
      console.log(
        `✓ ${tag} ${w}×${h}, ${res.steps} passes, clue width ${widest.toFixed(0)}px, col clue height ${tallest}`,
      );
    out[lvl].push(p);
  }
}
if (bad) {
  console.log(`\n${bad} problem(s); puzzles.json not written.`);
  process.exit(1);
}
writeFileSync("src/games/nonograms/puzzles.json", JSON.stringify(out) + "\n");
console.log(
  `\nWrote ${Object.values(out).reduce((a, l) => a + l.length, 0)} puzzles.`,
);
