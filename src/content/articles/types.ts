/**
 * Strategy guides (/guides/<slug>/): long-form articles written as typed data
 * and rendered by `ArticleView`. English is the source; translations live in
 * `<locale>/<english-slug>.ts` as a `TranslatedArticle` (see TRANSLATING.md).
 *
 * Inline text in paragraphs, list items, tips, table cells and FAQ answers may
 * use two bits of markup: **bold** and [link text](/path/).
 */

/** Tic-tac-toe: 9 cells, row by row. "X1" = X placed on move 1, "O" = O with no number, "" = empty. */
export type TttDiagram = {
  kind: "ttt";
  cells: string[];
  /** Cells to ring in lime (a winning line or the two squares of a fork). */
  highlight?: number[];
  /** Cells to ring in orange (a square that must be blocked). */
  warn?: number[];
};

/**
 * Chessboard (or a part of one). `position` lists pieces as "Ke1", "pe4", "Ng8":
 * upper case = white, lower case = black (K Q R B N P).
 */
export type ChessDiagram = {
  kind: "chess";
  position: string[];
  /** Squares the highlighted piece can move to (small lime dots). */
  dots?: string[];
  /** Squares it can capture on (orange rings). */
  captures?: string[];
  /** Squares to tint lime (the piece that moves, or key squares). */
  highlight?: string[];
  /** Arrows from square to square. */
  arrows?: [string, string][];
  /** Show only these files/ranks, e.g. { files: "abcdefgh", ranks: [1, 2] }. Default: the whole board. */
  files?: string;
  ranks?: number[];
};

/** A Klondike layout. "setup" = a fresh deal; "build" = an example column built down in alternating colours. */
export type SolitaireDiagram = {
  kind: "solitaire";
  layout: "setup" | "build" | "kingSpace";
};

/**
 * Minesweeper grid, one string per row:
 * "#" closed, "." open and empty, "1"–"8" open number, "F" flag,
 * "M" deduced mine (shown as an orange marker), "S" deduced safe square (lime tick).
 */
export type MinesDiagram = {
  kind: "mines";
  rows: string[];
  /** Cells "r,c" whose numbers are being read (lime outline). */
  focus?: string[];
};

/**
 * Sudoku grid (or a window of one). `grid` is 81 characters, "." for empty.
 * Coordinates are 0-based "r,c".
 */
export type SudokuDiagram = {
  kind: "sudoku";
  grid: string;
  /** Window to draw: first row/column and size (default the full 9×9). */
  window?: { r: number; c: number; h: number; w: number };
  /** Pencil marks: "r,c" -> "128". */
  notes?: Record<string, string>;
  /** Cells to fill lime (the answer / the key cells). */
  highlight?: string[];
  /** Cells to tint teal (the row, column or box being looked at). */
  shade?: string[];
  /** Pencil marks to strike out: "r,c" -> digits removed. */
  strike?: Record<string, string>;
  /** Digits drawn in lime as the newly placed answer: "r,c" -> digit. */
  answer?: Record<string, string>;
  /** Lines showing where a digit "sees": [from "r,c", to "r,c"]. */
  lines?: [string, string][];
};

/**
 * A corner of the Gomoku board (Sumi Ink look), strings of equal length, top row first:
 * "X" ink stone (Black), "O" vermilion stone (White), "." empty point. Points are 0-based "r,c" from the top left.
 */
/**
 * Hanafuda cards in Koi-Koi's lacquer-and-gold look: rows of card ids (month × 4 + slot, as in koikoi/engine.ts CARDS),
 * each row with an optional label on its left (a month name, a set's name).
 */
export type HanafudaDiagram = {
  kind: "hanafuda";
  rows: number[][];
  labels?: string[];
  /** Cards to ring in gold. */
  ring?: number[];
};
/**
 * Daifugō / President cards in the game's neon izakaya look: rows of card ids (rank × 4 + suit, rank 0 = 3 … 12 = 2, suit ♠♥♦♣;
 * 52 = Joker, as in daifugo/engine.ts), each row with an optional label; `ring` cards glow pink.
 */
/** French Tarot cards on green baize (the real card faces): rows of engine ids (tarot/engine.ts), optional row labels, `ring` glows gold. */
export type TarotDiagram = {
  kind: "tarot";
  rows: number[][];
  labels?: string[];
  ring?: number[];
};
export type DaifugoDiagram = {
  kind: "daifugo";
  rows: number[][];
  labels?: string[];
  ring?: number[];
};
/**
 * A piece of a shogi board in the game's 「榧と墨」 look (kaya wood, ink kanji). `rows` are space-separated cells, top row first:
 * "." empty, sente's pieces in capitals P L N S G B R K and promoted +P +L +N +S +B +R, gote's the same in lower case (drawn
 * upside down). `move` squares glow green (where the piece can go), `mark` squares amber; [row, col] counted from the top left.
 * `files` labels the columns from the left (default 9 down to 1 for a full-width board); `hand` shows pieces in hand under it.
 */
export type ShogiDiagram = {
  kind: "shogi";
  rows: string[];
  move?: [number, number][];
  mark?: [number, number][];
  files?: number[];
  hand?: string[];
};
/**
 * A piece of a Go board in the game's 「白磁と青磁」 look. `rows` are space-separated points, top row first: "." empty, "X" black,
 * "O" white, "b"/"w" dead black/white (faded), "x"/"o" black/white territory, "*" a point to play (celadon ring), "!" a point that
 * may not be played (red cross). `labels` [row, col, text] go on stones (move numbers) or empty points (letters). `edges` false
 * on a side means the board carries on past it (lines run out). `last` rings the last stone; `stars` draws star points.
 */
export type GoDiagram = {
  kind: "go";
  rows: string[];
  labels?: [number, number, string][];
  edges?: { top?: boolean; bottom?: boolean; left?: boolean; right?: boolean };
  last?: [number, number];
  stars?: [number, number][];
};
export type GomokuDiagram = {
  kind: "gomoku";
  rows: string[];
  /** Points to ring in red: where to play. */
  play?: string[];
  /** Points to cross out: where the other side must not get to (or a blocked end). */
  block?: string[];
  /** A dotted seal line from one point to another (a five, or the line of a threat). */
  line?: [string, string];
  /** Small labels on points ("1", "A" …). */
  labels?: Record<string, string>;
};

/**
 * Connect 4 board, 6 strings of 7 characters, top row first:
 * "." empty, "G" green disc (you / first player), "O" orange disc,
 * "g" / "o" an empty square where green / orange would complete four.
 */
export type Connect4Diagram = {
  kind: "connect4";
  rows: string[];
  /** 0-based columns to mark with an arrow above the board. */
  arrows?: number[];
  /** Show row numbers 1–6 from the bottom (for odd/even threats). */
  rowNumbers?: boolean;
  /** Cells "r,c" (r from the top) to ring in lime. */
  highlight?: string[];
};

/**
 * Checkers board, 8 strings of 8 characters, top row first (Hops / ivory at the top,
 * you / teal at the bottom): "g" teal man, "G" teal king, "w" ivory man, "W" ivory king,
 * "." empty. Squares are 0-based "r,c" from the top left; pieces stand on squares where
 * r + c is odd (the dark plum squares).
 */
export type CheckersDiagram = {
  kind: "checkers";
  rows: string[];
  /** Squares a piece can move to (small lime dots). */
  dots?: string[];
  /** Pieces that are captured (orange ring). */
  captures?: string[];
  /** Squares to tint lime (the piece that moves). */
  highlight?: string[];
  /** Pieces that must jump (dashed orange ring, as in the game). */
  must?: string[];
  /** Squares a piece may NOT move to (orange cross). */
  crosses?: string[];
  /** Moves as lists of squares; each hop is drawn as an arrow. */
  paths?: string[][];
  /** Label the two sides above and below the board. */
  sides?: boolean;
};

/**
 * Bubble Shooter field. Rows top first; even rows have 9 bubbles, odd rows 8 and are shifted
 * right by half a bubble. "a"–"f" are the six colours (pink heart, yellow star, green leaf,
 * blue drop, purple moon, orange flower); "." is empty. Cells are 0-based "r,c".
 */
export type BubbleDiagram = {
  kind: "bubble";
  rows: string[];
  /** Colour in the launcher, and the next bubble. */
  shooter: string;
  next?: string;
  /** Where the shot sticks; the aim line is drawn from the launcher to it. */
  target?: string;
  /** Bounce once off this wall on the way. */
  bounce?: "left" | "right";
  /** Bubbles that pop (lime ring). */
  pop?: string[];
  /** Bubbles that fall once the popped ones are gone (dashed orange ring). */
  fall?: string[];
  /** Rows of space between the ceiling and the line (default 11). */
  depth?: number;
};

/**
 * Block Puzzle board, 9 strings of 9 characters: "." empty, "1"–"6" a block of that colour,
 * "p" the piece just placed (lime), "c" a block in a line that clears, "h" an empty square
 * to worry about (orange ring), "o" an empty square to keep open (teal tint).
 */
export type BlocksDiagram = {
  kind: "blocks";
  rows: string[];
  /** Pieces waiting in the tray, each as rows of "#" and ".". */
  tray?: string[][];
};

/**
 * Jigsaw puzzle. "kinds" draws a loose corner, edge and middle piece; "board" draws a
 * cols × rows board cut into tab-and-blank pieces, painted as sky, water and grass.
 */
export type JigsawDiagram = {
  kind: "jigsaw";
  layout: "kinds" | "board";
  cols?: number;
  rows?: number;
  /** Pieces already on the board (index = row * cols + col), or "frame" for every border piece. */
  placed?: number[] | "frame";
  /** Pieces to ring in lime (the next ones to place). */
  highlight?: number[];
};

/**
 * Word Guess rows. Each guess is coloured against `answer` with the game's own scoring,
 * so the tiles always match what the game would show. Default is Word Quad's "Type Case": sage = right spot,
 * mustard with a dot = in the word but elsewhere, slate = not in the word.
 */
export type WordGuessDiagram = {
  kind: "wordguess";
  answer: string;
  guesses: string[];
  /** Empty rows to draw under the guesses (default 0). */
  blank?: number;
  /** Word Guess's Letterpress Café look (sage / ochre / greige on cream); the default is Word Quad's type case. */
  cafe?: boolean;
};

/**
 * Ludo board, drawn with the game's own board and geometry (4 players: seat 0 bottom-left
 * pink = you, 1 top-left lime = Hops, 2 top-right yellow = Pip, 3 bottom-right blue = Shelly).
 * Positions are a token's progress from its own start square, as in the game engine:
 * -1 in the pond, 0–50 on the shared loop (0 = start square), 51–55 the home lane, 56 home.
 */
export type LudoDiagram = {
  kind: "ludo";
  tokens?: { seat: number; p: number }[];
  /** Squares a token passes through, as lime dots: progress `from` (exclusive) to `to`. */
  route?: { seat: number; from: number; to: number };
  /** Squares to ring in orange (danger), as progress for a seat. */
  danger?: { seat: number; p: number[] };
  /** Ring every safe square (stars and start squares) in lime. */
  showSafe?: boolean;
  /** Crop to a window of the 15×15 grid: first column/row and size. */
  window?: { c: number; r: number; w: number; h: number };
};

/**
 * Reversi board, 8 strings of 8 characters, row 1 at the top: "G" a black disc
 * (moves first), "P" a white disc, "." empty. Squares are named a1 (top left) to h8.
 */
export type ReversiDiagram = {
  kind: "reversi";
  rows: string[];
  /** Legal moves to show as small dots. */
  dots?: string[];
  /** Squares to ring in lime (good move / corner). */
  good?: string[];
  /** Squares to ring in orange (risky). */
  bad?: string[];
  /** Discs that flip (drawn with a lime outline). */
  flips?: string[];
  /** Text labels on empty squares: "b2" -> "X". */
  labels?: Record<string, string>;
};

/**
 * Water Sort jars, bottom layer first, colour indexes as in the game:
 * 0 red heart, 1 yellow star, 2 blue drop, 3 green leaf, 4 purple moon, 5 orange triangle.
 * Each jar holds 4 layers.
 */
export type WaterSortDiagram = {
  kind: "watersort";
  jars: number[][];
  /** A pour from jar to jar (0-based), drawn as an arrow. */
  pour?: [number, number];
  /** Jars to ring in lime. */
  good?: number[];
  /** Jars to ring in orange. */
  bad?: number[];
};

/**
 * Nonogram grid (or a single line). Rows are strings: "." unknown, "#" filled,
 * "x" crossed out, "+" newly filled (lime), "*" newly crossed (orange ✕),
 * "a" a possible block position (teal), for showing where a block can slide.
 */
export type NonogramDiagram = {
  kind: "nonogram";
  rows: string[];
  /** Clue (or label) beside each row, e.g. "3 1". */
  rowClues: string[];
  /** Clues above each column, e.g. "1 2" (drawn stacked). */
  colClues?: string[];
  /** Rows (0-based) to ring in lime: the line being read. */
  focusRows?: number[];
  /** Columns (0-based) to ring in lime. */
  focusCols?: number[];
};

/**
 * Dominoes: a straight line of play, left to right, drawn with the game's ivory tiles and teal pips.
 * Each tile is [left half, right half]; a double is drawn crosswise. The touching halves of
 * neighbouring tiles must match (the diagram refuses to draw an illegal line).
 */
export type DominoesDiagram = {
  kind: "dominoes";
  line?: [number, number][];
  /** Tiles in the line (0-based) to ring in lime. */
  highlight?: number[];
  /** Label the two open ends with their numbers. */
  ends?: boolean;
  /** Tiles in a hand, drawn upright below the line. */
  hand?: [number, number][];
  /** Hand tiles (0-based) that fit an open end of the line (lime ring). */
  fits?: number[];
  /** Label above the hand, e.g. "Your hand". */
  handLabel?: string;
};

/**
 * 2048 board, drawn with the game's lake tile colours. `rows` holds the numbers, 0 = empty.
 * Cells are 0-based "r,c" from the top left.
 */
export type G2048Diagram = {
  kind: "g2048";
  rows: number[][];
  /** The swipe being made, shown as an arrow above the board. */
  swipe?: "up" | "down" | "left" | "right";
  /** The board shows the result of `swipe` (label "After swiping …" instead of "Swipe …"). */
  after?: boolean;
  /** Tiles to ring in lime (the corner tile, or tiles about to merge). */
  good?: string[];
  /** Tiles to ring in orange (a stuck or out-of-place tile). */
  bad?: string[];
  /** A chain of tiles, smallest first, drawn as a lime line with an arrow toward the corner. */
  chain?: string[];
};

/**
 * Sea Battle lake (or a window of one), one string per row:
 * "." water, "x" hit, "o" miss, "e" known empty (a boat can't be here), "t" a square worth
 * firing at (lime ring), "c" a checkerboard search square (small teal dot). Cells are 0-based "r,c".
 */
export type SeaBattleDiagram = {
  kind: "seabattle";
  rows: string[];
  /** Boats to draw as wooden hulls. Sunk ones are drawn darker. */
  boats?: {
    r: number;
    c: number;
    len: number;
    vertical?: boolean;
    sunk?: boolean;
  }[];
  /** Label the columns A, B, C… and rows 1, 2, 3… (for talking about squares). */
  coords?: boolean;
};

/**
 * Snake board (the game uses 15×15; a diagram can show a smaller one). `body` lists the
 * snake's cells from head to tail as "x,y" (x = column, y = row, 0-based from the top left).
 */
export type SnakeDiagram = {
  kind: "snake";
  cols: number;
  rows: number;
  body: string[];
  food?: { at: string; kind: "apple" | "berry" | "pear" }[];
  /** Hard mode: the edges are walls (orange border). Otherwise the snake wraps around. */
  walls?: boolean;
  /** A planned route on from the head, as cells, drawn as a dashed lime line. */
  path?: string[];
  /** Cells to ring in orange (where the snake would crash or get trapped). */
  danger?: string[];
};

/** Word search grid, one string of letters per row. Cells are 0-based "r,c". */
export type WordSearchDiagram = {
  kind: "wordsearch";
  rows: string[];
  /** Found words, each drawn as a highlighter capsule from its first to its last letter. */
  found?: [string, string][];
  /** Letters to ring (lime, gold in the ladder look): a rare letter spotted, or a starting letter. */
  focus?: string[];
  /** Draw the eight directions a word can run from this cell. */
  compass?: string;
  /** Word Ladder's "Library Ladder" look: ivory tiles on walnut, gold rings, sage for found words. */
  ladder?: boolean;
};

/**
 * Crossword grid, one string per row: "#" no square (or a black square with `blocks`),
 * "." an empty square, a letter a filled-in square. Clue numbers are worked out from the
 * grid: a square gets a number when an across or down word of two or more letters starts there.
 */
export type CrosswordDiagram = {
  kind: "crossword";
  rows: string[];
  /** Older specs set this; every grid now draws "#" as a black square, as the game does. */
  blocks?: boolean;
  /** Squares of the word being solved (highlighter yellow), as "r,c". */
  active?: string[];
  /** The selected square (pink). */
  cursor?: string;
  /** Letters marked wrong by Check (red). */
  wrong?: string[];
};

/**
 * A card table for Klondike, Spider and FreeCell: columns of cards plus an optional
 * row of slots above them (stock, waste, free cells, foundations). Cards are written
 * "10♦", "K♠", "A♥". Places on the table are named by refs:
 * "c3" the last card of column 3 (0-based), "c3.1" its second face-up card,
 * "c3+" the spot just below its last card (where a card would land), "t2" top slot 2.
 */
export type CardsDiagram = {
  kind: "cards";
  /** Slots above the columns, lined up with them; null leaves a gap. */
  top?: (null | {
    /** A face-up card in the slot. */
    card?: string;
    /** Face-down cards stacked in the slot (a stock). */
    backs?: number;
    /** Text inside an empty slot, e.g. "A". */
    text?: string;
  })[];
  /** Labels over runs of top slots: from and to are slot indexes. */
  topLabels?: { from: number; to: number; text: string }[];
  /** Face-down cards first, then the face-up cards from the back of the column to the front. */
  columns: { down?: number; up?: string[] }[];
  /** Cards or places to ring in lime. */
  ring?: string[];
  /** Cards to ring in orange. */
  warn?: string[];
  /** Arrows from ref to ref. */
  arrows?: [string, string][];
  /** Number the columns underneath (1, 2, 3…). */
  numbers?: boolean;
  /** One line of text under the table. */
  note?: string;
};

/**
 * Mahjong Solitaire tiles in layers, drawn with the game's own tile faces.
 * Each layer is a list of rows of space-separated tile codes, bottom layer first:
 * "L1"–"L9" characters, "P1"–"P9" circles, "K1"–"K9" bamboo, "WN" "WE" "WS" "WW" winds,
 * "G1"–"G3" dragons (red, green, white), "F1"–"F4" flowers, "S1"–"S4" seasons, "." no tile.
 * Which tiles are free is worked out with the game engine; blocked tiles are dimmed.
 * Tiles are named "x,y,z" (column, row, layer, all 0-based).
 */
export type MahjongDiagram = {
  kind: "mahjong";
  layers: string[][];
  /** Tiles to ring in lime (a good pair). */
  pick?: string[];
  /** Tiles to ring in orange (a trap). */
  warn?: string[];
  /** Dim the tiles that can't be picked yet (default true). */
  dim?: boolean;
};

/**
 * Sea Battle lake (10×10 unless fewer rows are given). Rows A–J from the top, columns 1–10.
 * One string per row: "." water, "o" a miss, "x" a hit, "-" a square that can't hold a boat
 * (next to a sunk one), "*" a suggested shot (lime ring), "+" a square in the shooting
 * pattern (teal tint).
 */
export type SeaGridDiagram = {
  kind: "seagrid";
  rows: string[];
  /** Boats to draw (your own fleet, or sunk ones), 0-based row and column of the bow end. */
  boats?: { r: number; c: number; len: number; vertical?: boolean }[];
  /** Shade open water by how many ways the boats in `fleet` could cover each square. */
  heat?: boolean;
  /** Boat lengths for the heat map (default the full fleet 5, 4, 3, 3, 2). */
  fleet?: number[];
  /** Print the heat count in each square. */
  numbers?: boolean;
};

/**
 * Mexican Train layout: the engine double in the station and trains running out of it,
 * one row per train, drawn with numbers instead of pips (a double-twelve set goes up to 12).
 * Each tile is [inner half, outer half]; the first tile's inner half must match the engine
 * and touching halves must match (the diagram refuses to draw an illegal train).
 */
export type TrainsDiagram = {
  kind: "trains";
  /** The engine double, e.g. 12 for the 12-12. */
  engine: number;
  trains: {
    label: string;
    tiles: [number, number][];
    /** A marker at the end of the train: it's open for everyone to play on. */
    marker?: boolean;
    /** Ring the last tile in lime (the tile just played, or the open end to aim at). */
    highlight?: boolean;
  }[];
};

/**
 * A hole of the 3D Mini Golf Lake Course (Lily Lake, holes 1–18) from above, drawn from the game's course
 * data. Putts are rolled with the game's engine: `angle` in degrees (90 = straight up the page, the way the
 * hole starts), `power` 0–100, `from` an offset from the tee in course units (y = up the page).
 */
export type LakeGolfDiagram = {
  kind: "lakegolf";
  /** Which course: "garden" Hedgerow Park, "neon", "canyon", "frost" ("lily" is the old Lily Lake, default). */
  course?: "lily" | "garden" | "neon" | "canyon" | "frost";
  hole: number;
  /** Part of the hole to show, as [from, to] in course units up from the tee (default: all of it). */
  crop?: [number, number];
  /** Moment for windmills and sliding logs, in ticks (120 a second). */
  tick?: number;
  shots?: { from?: [number, number]; angle: number; power: number; tick?: number; tone?: "good" | "bad" | "plain" }[];
  maxWidth?: number;
};

/**
 * Brick Breaker field, in the game's units (240 wide, 320 tall; bricks 20×10 from y = 28).
 * `rows` use the level legend: a–f shells, S stone, I ice, # rock, G golden shell, . empty (12 per row).
 * A `shot` is traced with the game's engine: the dotted path, a lime dot at each bounce, and the
 * bricks it breaks drawn faded.
 */
export type BrickBreakerDiagram = {
  kind: "brickbreaker";
  rows: string[];
  /** The log's centre x (default 120) and width (default 46, Medium). */
  paddle?: number;
  paddleWidth?: number;
  /** Launch from the log at u (−1 left end … 1 right end), traced for up to `seconds` (default 6). */
  shot?: { u: number; seconds?: number };
  /** Arrows showing the angle each part of the log gives the pearl. */
  zones?: boolean;
  /** Power-up bubbles. */
  drops?: { kind: "wide" | "multi" | "slow" | "sticky" | "laser" | "fire" | "shield" | "magnet" | "shrink" | "fast"; x: number; y: number }[];
  /** Draw the bubbles bigger than in the game (for a row of them on their own). */
  dropScale?: number;
  /** A pearl at [x, y]. */
  ball?: [number, number];
  /** Bricks "row,col" to ring in lime. */
  good?: string[];
  /** Show only this vertical slice of the field (game units). */
  from?: number;
  to?: number;
  maxWidth?: number;
};

/** A labelled part of the pinball table (the words come from diagrams/strings.ts). */
export type PinballPart =
  | "lanes"
  | "bumpers"
  | "moon"
  | "drops"
  | "whirlpool"
  | "bay"
  | "light"
  | "scoops"
  | "orbits"
  | "slings"
  | "inlanes"
  | "outlanes"
  | "flippers"
  | "plunger"
  | "drain"
  | "mult"
  | "kickbacks";

/**
 * GameLake's pinball table, drawn from the game's own geometry. Positions are in table units:
 * 560 wide, 1000 tall, y down; the flipper pivots are at (158, 922) and (366, 922).
 */
export type PinballDiagram = {
  kind: "pinball";
  /** The whole table, or only the bottom (slingshots, lanes and flippers). */
  view: "full" | "flippers";
  /** Left and right flipper: raised or resting (default resting). */
  flippers?: ["up" | "down", "up" | "down"];
  balls?: { x: number; y: number }[];
  /** Shots as lines through points, drawn as lime arrows (orange when `bad`, e.g. a drain). */
  shots?: { pts: [number, number][]; bad?: boolean }[];
  /** Parts to point out with a label. */
  labels?: PinballPart[];
};

/** Dots and Boxes board (see DotsBoxesDiagram.tsx for the line and box codes). */
export type DotsBoxesDiagram = {
  kind: "dotsboxes";
  cols: number;
  rows: number;
  /** rows + 1 strings of cols characters: "." none, "-" drawn, "g" draw now (lime), "x" gives boxes away (orange). */
  h: string[];
  /** rows strings of cols + 1 characters: "." none, "|" drawn, "g" draw now, "x" gives boxes away. */
  v: string[];
  /** rows strings of cols characters: "." open, "Y" yours, "H" Hops', "c" chain, "!" about to be taken. */
  boxes?: string[];
};

/** Memory Match cards: "?" face down, a picture number (0–35) face up, "-" a found pair's empty place. */
export type MemoryDiagram = {
  kind: "memory";
  cells: string[][];
  /** "r,c" places to ring lime / orange. */
  ring?: string[];
  warn?: string[];
};

/**
 * Pool (8-ball) in the game's look: walnut rails, green cloth, brass diamonds. The playing area is 100 × 50 units
 * (head string at x 25, foot spot at 75, 25). `rack` draws the 15 balls racked on the foot spot in the order given
 * (5 rows, apex first); `view: "rack"` zooms to the foot end.
 */
/**
 * Penalty Shootout's goal mouth under the floodlights, seen from behind the ball, on a 100 × 70 field: the goal spans x 14–86,
 * the bar is at y 12 and the goal line at y 48; the ball sits at (50, 62). `swipes`: amber finger paths (`bend` bows the
 * middle sideways, in units), `flights`: dashed ball paths, `rings`: targets on the goal, `zones` draws the six areas the
 * game names, `corners` lights the two top corners, `keeper` stands at x (`dive` left or right stretches him that way),
 * `kicker` shows the run-up from x, `labels` write anywhere.
 */
export type PenaltyDiagram = {
  kind: "penalty";
  swipes?: { from: [number, number]; to: [number, number]; bend?: number; label?: string }[];
  flights?: { from: [number, number]; to: [number, number]; bend?: number; lob?: boolean }[];
  rings?: [number, number][];
  zones?: boolean;
  corners?: boolean;
  keeper?: { x: number; dive?: "left" | "right"; early?: boolean };
  kicker?: { x: number };
  labels?: { x: number; y: number; text: string; small?: boolean }[];
};

export type PoolDiagram = {
  kind: "pool";
  view?: "table" | "rack";
  /** [ball number (0 = cue ball), x, y] */
  balls?: [number, number, number][];
  rack?: number[];
  /** The wooden triangle round the rack. */
  triangle?: boolean;
  /** Shade the kitchen behind the head string. */
  kitchen?: boolean;
  /** Mark the head spot and foot spot. */
  spots?: boolean;
  /** Brass arrows: ball paths, aim lines. */
  lines?: { from: [number, number]; to: [number, number]; ghost?: boolean }[];
  /** A pocket to circle (0 top left, 1 top middle, 2 top right, 3 bottom left, 4 bottom middle, 5 bottom right). */
  pocket?: number;
  labels?: { x: number; y: number; text: string }[];
};

/**
 * Three-Legged Dash in its Sports Day look. `beats`: the step track, P1 and P2 rows of TIE (red) / OUT (white) squares, one character
 * a beat: g tapped on the beat (green), a tapped off the beat (amber), m missed (grey cross), - not yet; `now` rings a column in gold,
 * `words` labels the columns (TIE, OUT), `notes` writes under each column. `hurdle`: a lane with a hurdle, the pair `at` metres before
 * it, `zone` shades the 3.2 m where a jump pressed together is kept for the hurdle, `arc` draws the leap over it.
 */
export type DashDiagram = {
  kind: "dash";
  view: "beats" | "hurdle";
  p1?: string;
  p2?: string;
  now?: number;
  words?: [string, string];
  notes?: string[];
  at?: number;
  zone?: string;
  arc?: boolean;
  arcLabel?: string;
  pairLabel?: string;
};

/**
 * Huddle Up in its Clay Sunset look: one string per tile row. # ground, . air, a–h friends (red, blue, orange, green, purple, pink,
 * teal, yellow), K key, D the door's bottom-left tile (2 × 2; `open` lights it), 1 plate, ! gate, ^ spikes. Crates in tiles from the
 * top left with an optional label such as "2/3"; arrows from tile to tile.
 */
export type HuddleDiagram = {
  kind: "huddle";
  rows: string[];
  crates?: { x: number; y: number; w: number; h: number; label?: string }[];
  arrows?: [[number, number], [number, number]][];
  open?: boolean;
};

/**
 * Goo Squad: a corner of the mat. `rows`: one character per cell, "0"–"7" = that squad's land, anything else = empty mat.
 * `lines`: slime lines as cell coordinates in order; `blobs` at cells (`ghost` = a splatted blob's ghost); `stripes`: rows with
 * "x" on the cells a line would claim (the striped preview), in `stripeTeam`'s colour.
 */
/**
 * The Hardest Game: a level from levels.ts drawn from the top like the game. `level` = a level id, `at` = the step the
 * orbs stand at, `paths` draws their dashed routes, `player` the red cube, `route` its way (tile units, centres at .5),
 * `marks` ghost cubes where fails happened, `rings` gold circles, `crop` = tiles x0, y0, x1, y1, `labels` anywhere.
 */
export type HardestDiagram = {
  kind: "hardest";
  level: string;
  at?: number;
  paths?: boolean;
  player?: [number, number];
  route?: [number, number][];
  marks?: [number, number][];
  rings?: [number, number][];
  crop?: [number, number, number, number];
  labels?: { x: number; y: number; text: string }[];
};

export type GooDiagram = {
  kind: "goo";
  rows: string[];
  lines?: { team: number; pts: [number, number][] }[];
  blobs?: { team: number; x: number; y: number; ghost?: boolean; label?: string }[];
  stripes?: string[];
  stripeTeam?: number;
};

/**
 * Kite Fight: a patch of sky (400 × 240 by default). `kites`: each with its string as points from the far end to the kite
 * (the last `neck` units are drawn as the gold neck), heading in degrees (0 = up), paint 0–7, shape 0 diamond / 1 fighter /
 * 2 hexagon; `cut` = tumbling away. `marks` = snips (cut at a neck, chop further back), `spools` [x, y, gold], `arrows` [from, to].
 */
export type KiteDiagram = {
  kind: "kite";
  w?: number;
  h?: number;
  neck?: number;
  kites: { x: number; y: number; ang: number; paint: number; shape?: number; label?: string; cut?: boolean; path?: [number, number][] }[];
  marks?: { x: number; y: number; kind: "cut" | "chop" }[];
  spools?: [number, number, boolean?][];
  arrows?: [[number, number], [number, number]][];
};

/** Spot the Difference: a real level (the game's builder), both pictures, `marks` = differences circled, `hint` = Hops' dashed ring. */
export type SpotDiffDiagram = {
  kind: "spotdiff";
  scene: string;
  seed: number;
  d?: "easy" | "medium" | "hard";
  look?: "ink" | "wash" | "clay";
  marks?: number[];
  hint?: number;
};

/** Hidden Objects: a real level (the game's builder) in a look with its find list; `found` = ticked and ringed, `hint` = Hops' ring. */
export type HiddenDiagram = {
  kind: "hidden";
  scene: string;
  seed: number;
  d?: "easy" | "medium" | "hard";
  look?: "sticker" | "curio" | "pencil";
  found?: number[];
  hint?: number;
};

/**
 * Firefly Choir: a patch of the night garden (400 × 240 by default). `choirs`: a lead with `n` followers round it in glow 0–7,
 * an optional song ring (`ring` radius, `perfect` doubles it) and a label. `wild` = wild fireflies, `arrows` = fireflies on their
 * way [from, to], `beats` = the beat meter (eight dots, `now` the one glowing, `sung` the ones you blinked on).
 */
export type FireflyDiagram = {
  kind: "firefly";
  w?: number;
  h?: number;
  choirs: { x: number; y: number; n: number; glow: number; label?: string; ring?: number; perfect?: boolean; dim?: boolean }[];
  wild?: [number, number][];
  arrows?: [[number, number], [number, number]][];
  beats?: { now: number; sung: boolean[]; off?: number };
};

/**
 * Shadow Tag: a patch of the schoolyard (400 × 240 by default). `sun` = the hour, 0 sunrise … 1 sunset (sets which way and how
 * long shadows fall; `night` = none). `kids`: players (radius `r`, shirt `look` 0–7, facing `face` radians, `you` gets the dashed
 * shadow edge, `held` 0–1 = the tag ring), `trees` [x, y, r] with their shade, `motes`, `arrows`, `chalk` = a chalk target there.
 */
export type ShadowDiagram = {
  kind: "shadow";
  w?: number;
  h?: number;
  sun: number;
  night?: boolean;
  kids: { x: number; y: number; r: number; look: number; label?: string; you?: boolean; held?: number; dim?: boolean; face?: number }[];
  trees?: [number, number, number][];
  motes?: [number, number][];
  arrows?: [[number, number], [number, number]][];
  chalk?: [number, number];
};

/**
 * Domino Rush: a patch of the paper floor (400 × 240 by default) in the Bauhaus Blocks look. `lines`: a runner's line of dominoes
 * along the points `pts` (one domino every 16), colour `look` 0–7; the first `fell` of them lie flat (knocked over by `by`, default
 * the owner), `tip` = the next one is tipping. `runners` (`you` gets the dashed ring, `danger` the red ring), `packs`, `arrows`.
 */
export type DominoDiagram = {
  kind: "domino";
  w?: number;
  h?: number;
  lines: { pts: [number, number][]; look: number; fell?: number; by?: number; tip?: boolean }[];
  runners: { x: number; y: number; ang: number; look: number; label?: string; you?: boolean; danger?: boolean }[];
  packs?: [number, number][];
  arrows?: [[number, number], [number, number]][];
};

export type DiagramSpec =
  | GooDiagram
  | HardestDiagram
  | DominoDiagram
  | ShadowDiagram
  | KiteDiagram
  | FireflyDiagram
  | HiddenDiagram
  | SpotDiffDiagram
  | DashDiagram
  | HuddleDiagram
  | PoolDiagram
  | PenaltyDiagram
  | CrossingDiagram
  | DotsBoxesDiagram
  | MemoryDiagram
  | PinballDiagram
  | G2048Diagram
  | SeaBattleDiagram
  | SnakeDiagram
  | WordSearchDiagram
  | CrosswordDiagram
  | CardsDiagram
  | ThisOrThatDiagram
  | MahjongDiagram
  | SeaGridDiagram
  | TrainsDiagram
  | DominoesDiagram
  | WordGuessDiagram
  | LudoDiagram
  | ReversiDiagram
  | WaterSortDiagram
  | NonogramDiagram
  | TttDiagram
  | ChessDiagram
  | SolitaireDiagram
  | MinesDiagram
  | SudokuDiagram
  | Connect4Diagram
  | CheckersDiagram
  | BubbleDiagram
  | BlocksDiagram
  | JigsawDiagram
  | SpaceRocksDiagram
  | LakeGolfDiagram
  | BrickBreakerDiagram
  | WhackAMoleDiagram
  | AirHockeyDiagram
  | DinoRunDiagram
  | PingPongDiagram
  | TableTennisDiagram
  | DriftDiagram
  | RooftopDiagram
  | SeesawDiagram
  | DuetDiagram
  | TwoTruthsDiagram
  | EscapeDiagram
  | RuckusDiagram
  | MancalaDiagram
  | GomokuDiagram
  | HanafudaDiagram
  | DaifugoDiagram
  | TarotDiagram
  | ShogiDiagram
  | GoDiagram
  | HeartsDiagram
  | PyramidDiagram
  | LettersDiagram
  | GroupsDiagram
  | DiceDiagram
  | OkeyDiagram
  | StarDiagram
  | BackgammonDiagram
  | BriscolaDiagram
  | FlagsDiagram
  | MapQuizDiagram
  | StarBattleDiagram
  | TangramDiagram
  | WordHiveDiagram
  | FruitMergeDiagram;

/**
 * A Star Battle grid in the game's Moonlit Chapel look: one string per row, one letter per cell naming its region
 * (a, b, c …, each region a stained-glass colour). Cells are "r,c" from the top left.
 */
export type StarBattleDiagram = {
  kind: "starbattle";
  rows: string[];
  stars?: string[];
  /** Cells marked with a dot: no star can go there. */
  dots?: string[];
  /** Cells ringed in gold: where the next star goes, or the cells a rule is about. */
  ring?: string[];
  /** Only these regions (letters) stay bright; the others dim. */
  focus?: string;
  /** Rows "r2" or columns "c3" to light up. */
  lines?: string[];
};

/**
 * A tangram in the game's Paper Craft look. Pieces are placed as in the game's puzzles.json:
 * [piece, rot, flip, x, y] with piece 0 bigA, 1 bigB, 2 mid, 3 smA, 4 smB, 5 square, 6 parallelogram; rot in eighths of a turn.
 */
export type TangramDiagram = {
  kind: "tangram";
  places: [number, number, number, number, number][];
  /** pieces = coloured paper (default), outline = the kraft silhouette to fill, seams = silhouette with faint piece edges. */
  show?: "pieces" | "outline" | "seams";
  /** Pieces (0–6) drawn bright; the rest pale. */
  focus?: number[];
};

/** Word Hive's honeycomb: seven letters (the first is the centre, gold), optionally a word under it with its letters lit. */
export type WordHiveDiagram = {
  kind: "wordhive";
  letters: string;
  word?: string;
  /** Mark the word as a pangram (uses all seven letters): gold word and every cell lit. */
  pangram?: boolean;
};

/**
 * Fruit Merge in its Picnic Crate look. chain = the fruit sizes from..to (0 cherry … 10 watermelon) in a row;
 * crate = the crate with fruits [kind, x, y] in game units (100 wide, 132 tall, y down).
 */
export type FruitMergeDiagram = {
  kind: "fruitmerge";
  view: "chain" | "crate";
  from?: number;
  to?: number;
  fruits?: [number, number, number][];
  /** crate: the next fruit's kind and the x it drops at (a dashed line). */
  drop?: [number, number];
  /** crate: fruits (by index) ringed in red. */
  ring?: number[];
};

/**
 * A region map from Map Quiz (the game's own map, a lighter copy): some countries lit up and labelled, one with a
 * lime ring. `crop` zooms to part of the map: [x, y, width, height] as fractions of the map (0–1).
 */
export type MapQuizDiagram = {
  kind: "mapquiz";
  region: "world" | "europe" | "africa" | "asia" | "middle-east" | "north-america" | "central-america" | "south-america" | "oceania";
  marks: { code: string; color?: "lime" | "teal" | "orange"; label?: string; ring?: boolean }[];
  crop?: [number, number, number, number];
  note?: string;
};

/**
 * A row of national flags (Flag Quiz guides): ISO codes like "td", "ro"; an optional short label under each
 * (a country name in the article's language) and a lime ring to point at one.
 */
export type FlagsDiagram = {
  kind: "flags";
  flags: { code: string; label?: string; ring?: boolean }[];
  note?: string;
};

/**
 * A row of Italian-deck cards (Briscola): a trick, a hand, the Aces and Threes. Cards are "1d" (Ace of coins), "3c", "10s", "7b":
 * rank 1–10 and the suit letter d coins, c cups, s swords, b clubs. `trump` is the turned-up card, drawn sideways under a deck.
 */
export type BriscolaDiagram = {
  kind: "briscola";
  cards: { code: string; ring?: "lime" | "orange"; /** Show the card's points under it. */ pts?: boolean; /** A short word under the card. */ tag?: string }[];
  trump?: string;
  note?: string;
};

/**
 * A Hearts table from above: you at the bottom, Hops left, Pip top, Shelly right (seats 0–3).
 * Cards are written "Qs", "10h", "Ac", "2d".
 */
export type HeartsDiagram = {
  kind: "hearts";
  /** The trick by seat ("" = not played yet). */
  trick?: [string, string, string, string];
  /** Seat that led the trick (small lime dot under its card). */
  lead?: number;
  /** Seat taking the trick: its name turns lime and an arrow points to it. */
  winner?: number;
  /** Your hand, left to right. */
  hand?: string[];
  /** Cards to ring in lime (the card to play, cards to pass). */
  ring?: string[];
  /** Cards to ring in orange (danger). */
  warn?: string[];
  /** Arrow from your hand to the player you pass to. */
  pass?: "left" | "right" | "across";
  /** Points each seat has, shown after its name. */
  points?: [number, number, number, number];
  /** Short text after each seat's name instead of points, e.g. a Spades bid ("bid 4", "nil"); "" for none. */
  tags?: [string, string, string, string];
  /** Spades (and Batak) seating: Pip left, Hops across, Shelly right. Belote: Shelly left, Hops across, Pip right.
   * Default: the Hearts table. Arrays are always by position: bottom, left, top, right. */
  seats?: "spades" | "belote";
  maxWidth?: number;
};

/**
 * Mancala board in the game's own order: `board[0..5]` are your pits (bottom row, left to right),
 * `board[6]` your store (right), `board[7..12]` Hops' pits (top row, right to left), `board[13]` Hops'
 * store (left). With `sow`, that pit is sown with the game's engine: every pit that gets a stone shows
 * the order it got it (1, 2, 3…), an arrow runs from the pit to where the last stone lands, and a
 * capture is drawn as an orange arrow into your store. `after` draws the board after the move.
 */
export type MancalaDiagram = {
  kind: "mancala";
  board: number[];
  sow?: number;
  /** Which side sows `sow` (default 0, you). */
  side?: 0 | 1;
  after?: boolean;
  /** Pits to ring in lime (good) and orange (danger). */
  good?: number[];
  bad?: number[];
  /** Small labels next to pits, e.g. how many stones each needs for an extra turn. */
  labels?: Record<number, string>;
  maxWidth?: number;
};

/**
 * Air Hockey table in the game's own units (500 wide, 800 long; your goal at the bottom, Hops' at the
 * top). A `shot` is traced with the game's engine from `puck` towards `aim`, bouncing off the rails
 * (and off Hops' mallet if `hop` is drawn), with a lime dot at each bounce.
 */
export type AirHockeyDiagram = {
  kind: "airhockey";
  /** Your mallet (lime), Hops' mallet (pink) and the pearl. */
  you?: [number, number];
  hop?: [number, number];
  puck?: [number, number];
  shot?: { aim: [number, number]; speed?: number };
  /** Lime dashed rings: where to stand. */
  spots?: [number, number][];
  /** Cream dashed line from the middle of your goal to the pearl (the line to guard). */
  guardLine?: boolean;
  /** The goal reflected beyond the left or right rail, with a line from the pearl to it (aiming a bank). */
  mirror?: "left" | "right";
  /** Lime shaded areas [x, y, w, h]. */
  zones?: [number, number, number, number][];
  arrows?: { from: [number, number]; to: [number, number]; color?: "lime" | "orange" | "cream" }[];
  /** Show only this slice of the table, [y from, y to]. */
  window?: [number, number];
  maxWidth?: number;
};

/**
 * Ping Pong's realistic table tennis (Neon Club). "3d" (default) is the game's own view from behind your paddle;
 * "side" shows the table from the side to compare spins. Shots are traced with the game's engine.
 */
/**
 * Drift Racing's circuits from above (the real track data). "map" = a whole circuit with numbered marks
 * (s = metres from the start line); "bend" = one corner around `apex` (metres from the start line), with a
 * dotted line and cars placed by [metres from the apex, side], side −1 = outside edge, 0 = middle,
 * 1 = inside edge of the bend; slip = degrees the nose points into the bend; `vectors` draws where the car is
 * going (white, dashed) and where its nose points (lime).
 */
/** One Ragdoll Ruckus picture: a short script played with the game's engine, drawn at the moment it ends. */
export type RuckusPanel = {
  /** Fighter on the left (the one the steps' `a` buttons drive), by name. */
  a: string;
  /** Fighter on the right; null leaves them out. */
  b?: string | null;
  /** Starting distance between them (game units, default 150). */
  gap?: number;
  /** Buttons held, in order: fwd/back are relative to the way each fighter faces; s = seconds. ghost: leave a faint after-image of the left fighter here. */
  steps: { a?: ("fwd" | "back" | "up" | "down" | "punch" | "kick" | "launch" | "grab" | "block" | "special" | "run" | "taunt")[]; b?: ("fwd" | "back" | "up" | "down" | "punch" | "kick" | "launch" | "grab" | "block" | "special" | "run" | "taunt")[]; s: number; ghost?: boolean }[];
  /** The left fighter starts holding this weapon. */
  weapon?: "bat" | "pan" | "nunchucks" | "chicken" | "chair" | "banana" | "cone" | "umbrella" | "rake";
  /** The left fighter starts with a full chi meter. */
  chi?: boolean;
  /** Show the hit words (WHACK!, CLANG! …) that are on screen. */
  words?: boolean;
  /** A small number badge in the corner. */
  tag?: string;
  /** Draw the left fighter's ragdoll: the engine's joints and the sticks between them. */
  skeleton?: boolean;
  label?: string;
};
export type RuckusDiagram = {
  kind: "ruckus";
  stage?: "dusk" | "street" | "garden" | "moon";
  panels: RuckusPanel[];
  cols?: number;
  maxWidth?: number;
};

/** Seesaw (Ice Floes): one picture per moment. `tilt` −1…1 (+ = right end down); riders stand `at` 0…1 out along their half, `air` lifts
 *  them (0…1); `arc` draws the launch from that side; `slam` an arrow down at the one in the air; `fish` are treats (0…1 of the panel). */
export type SeesawDiagram = {
  kind: "seesaw";
  panels: {
    tilt: number;
    riders: { p: 0 | 1; side: "l" | "r"; at?: number; air?: number }[];
    arc?: { side: "l" | "r"; h: number; to?: number };
    slam?: boolean;
    fish?: { x: number; y: number }[];
    /** A short label in the corner (numbers, a step: "1", "2"). */
    label?: string;
  }[];
  maxWidth?: number;
};

/** Two Truths and a Lie: three case-file cards (the statements, in the page's language). `lie` stamps that card LIE and the
 *  others TRUE (with `words` [lie, truth] in the page's language); `picked` rings a guesser's pick; null lie = before the reveal. */
/** Escape room puzzles in the Clockmaker look (green, brass, parchment). `view`:
 *  split: two rooms, each room's clue pointing at the other room's lock, the hatch between (`labels` = the room names,
 *         `words` = [clue, lock, hatch]); dials: combination dials with optional symbols above (`marks`) and `digits`;
 *  clock: a clock face at `time` "8:20"; arrows: a row of directions (`seq` "NEESW"); lamps: lamps lit/dark over levers (`seq` "UDU");
 *  order: circles big to small with a number in each (`digits`). */
export type EscapeDiagram = {
  kind: "escape";
  view: "split" | "dials" | "clock" | "arrows" | "lamps" | "order";
  labels?: [string, string];
  words?: string[];
  marks?: string[];
  digits?: string;
  time?: string;
  seq?: string;
  title?: string;
  maxWidth?: number;
};

export type TwoTruthsDiagram = {
  kind: "twotruths";
  lines: [string, string, string];
  lie?: number | null;
  picked?: number | null;
  words?: [string, string];
  /** A short label above the cards ("Mia's statements"). */
  title?: string;
  maxWidth?: number;
};

/** Duet Rhythm: the two mirrored highways (notes at `f` 0 top … 1 the pad line, held pads, tags) or the timing window (`view: "timing"`,
 *  with the four judgement words and the labels in the page's language). */
export type DuetDiagram = {
  kind: "duet";
  view?: "highways" | "timing";
  notes?: { p: 0 | 1; lane: 0 | 1 | 2; f: number; duet?: boolean }[];
  held?: [0 | 1, number][];
  keys?: boolean;
  tags?: { p: 0 | 1; lane: number; f: number; text: string; gold?: boolean }[];
  words?: [string, string, string, string];
  line?: string;
  early?: string;
  late?: string;
  maxWidth?: number;
};

export type RooftopDiagram = {
  kind: "rooftop";
  /** Metres of roof shown, running up the page (default 40). */
  len?: number;
  /** A corner at the top: the road turns this way. */
  turn?: "L" | "R";
  /** With a corner: shade this many metres of the run-up, where a swipe counts as the turn. */
  window?: number;
  /** What's on the roof: d = metres up from the bottom, lane −1 / 0 / 1 (gaps span the roof; len for gaps/patches). */
  things?: { k: "low" | "high" | "net" | "block" | "gap" | "plank" | "zip" | "box" | "coin" | "crumbs" | "ice" | "goo"; lane?: -1 | 0 | 1; d: number; len?: number }[];
  runners?: { lane: number; d: number; tone?: "you" | "mate" | "rival"; jump?: boolean; slide?: boolean; label?: string }[];
  /** The way to run: [lane (may be in between), d] points, drawn dashed lime. */
  path?: [number, number][];
  arrows?: { from: [number, number]; to: [number, number]; tone?: "you" | "mate" | "rival" }[];
  /** The pigeon flock at this d (drawn across the roof). */
  flock?: number;
  tags?: { lane: number; d: number; text: string }[];
  maxWidth?: number;
};

export type DriftDiagram = {
  kind: "drift";
  circuit: "midnight" | "sakura";
  view?: "map" | "bend";
  marks?: { s: number; label: string }[];
  apex?: number;
  before?: number;
  after?: number;
  line?: [number, number][];
  cars?: { at: number; side: number; slip: number; tone?: "you" | "rival" | "ghost"; smoke?: boolean; vectors?: boolean }[];
  tags?: { at: number; side: number; text: string }[];
  maxWidth?: number;
};

export type TableTennisDiagram = {
  kind: "tabletennis";
  view?: "3d" | "side";
  /** Your paddle: x across (cm, 0 = middle), z forward / back (default just behind your end). */
  you?: { x: number; z?: number };
  /** The rival's paddle x; null hides it. */
  rival?: number | null;
  /** Shots from your paddle: u = where it meets the paddle (−1 … 1, + = right), top = topspin (+) / backspin (−), curve = sidespin. Labels show in the side view. */
  shots?: { u: number; top?: number; curve?: number; color?: "lime" | "pink" | "cyan" | "orange"; label?: string }[];
  /** Five shots from the left edge to the right edge of your paddle, coloured safe (lime) to risky (orange). */
  zones?: boolean;
  /** A shot coming in from the rival (their u and spin), to show the bounce on your side. */
  incoming?: { x: number; u: number; top?: number; meet?: boolean };
  /** A dashed ring where your paddle should meet the ball. */
  ghost?: { x: number; z: number };
  maxWidth?: number;
};

/**
 * Ping Pong table from above, in the game's units (300 wide, 400 long; you at the bottom, Hops at the top).
 * A `shot` is traced with the game's engine from your paddle to Hops' end: the dotted path, a lime dot at
 * each rail bounce and a lime ring where it arrives.
 */
export type PingPongDiagram = {
  kind: "pingpong";
  /** Paddle centres (default the middle). `hop: null` hides Hops' paddle. */
  you?: number;
  hop?: number | null;
  /** The ball leaving your paddle where it meets it at u (−1 left edge … 1 right edge), with a sideways swipe (units/s) for spin. */
  shot?: { u: number; swipe?: number; rally?: number };
  /** false: no ring where the shot arrives. */
  land?: boolean;
  /** Arrows from your paddle showing the angle each part gives the ball. */
  zones?: boolean;
  /** A dashed lime paddle where yours should be ("Teach me"). */
  ghost?: number;
  ball?: [number, number];
  /** Show only this slice of the table (game units, y). */
  from?: number;
  to?: number;
  maxWidth?: number;
};

type Pt = [number, number];
/**
 * Space Rocks sky, in the game's own 1000 × 1000 world units (x right, y down), which wraps
 * at every edge. Draw the whole sky or a `window` of it.
 */
export type SpaceRocksDiagram = {
  kind: "spacerocks";
  /** Part of the sky to show: [x, y, width, height]. Default: all of it. */
  window?: [number, number, number, number];
  /** Hops' ship: where it is and which way it points, in degrees (0 = right, −90 = up). */
  ship?: { at: Pt; heading: number; thrust?: boolean };
  /** Rocks by size (3 big, 2 medium, 1 small). `v` draws a motion arrow to `at + v`; `ring` circles it; `label` is drawn beside it (numbers only, e.g. points). */
  rocks?: { at: Pt; size: 1 | 2 | 3; v?: Pt; ring?: "lime" | "orange"; label?: string }[];
  saucer?: { at: Pt; small?: boolean };
  /** Shots in flight. */
  shots?: Pt[];
  /** Dashed lime lines, e.g. from the ship to where a shot meets a rock. */
  lines?: [Pt, Pt][];
  /** Arrows, e.g. the ship drifting or a path through an edge. */
  arrows?: { from: Pt; to: Pt; color?: "lime" | "orange" | "cream" }[];
  /** Dashed border: the edges wrap around. */
  wrap?: boolean;
};

/**
 * Whack-a-Mole field with the game's own hole layout: 6 holes (Easy, 2 rows of 3) or 9 (3 × 3),
 * numbered row by row from the back (0 = back left).
 */
export type WhackAMoleDiagram = {
  kind: "whackamole";
  holes: 6 | 9;
  /** What is up: a mole, a golden mole or the turtle. `low` = sinking (about to hide). `label` is a number badge (e.g. the order to hit). */
  up?: { hole: number; kind: "mole" | "gold" | "turtle"; low?: boolean; ring?: "lime" | "orange"; label?: string }[];
  /** Arrows from hole to hole (the mallet's path). */
  arrows?: [number, number][];
  /** A dashed circle in the middle: where to rest your finger. */
  rest?: boolean;
};

/**
 * Dino Run shore, side view, in the game's own units: x to the right (the dino stands at x 62),
 * heights measured up from the ground. Jump arcs use the game's real jump physics.
 */
export type DinoRunDiagram = {
  kind: "dinorun";
  /** Part of the shore to show: [left x, right x]. Default 0–560. */
  window?: [number, number];
  /** The dino: its left edge (default 62), the height of its feet, its pose. */
  dino?: { x?: number; h?: number; pose?: "run" | "duck" | "air" };
  /** Faded copies of the dino, e.g. along a jump. */
  ghosts?: { x: number; h: number; pose?: "run" | "duck" | "air" }[];
  /** Obstacles (the game's sizes are the defaults). `y` is a dragonfly's height above the ground. */
  obstacles?: {
    kind: "reed" | "rock" | "log" | "fly";
    x: number;
    w?: number;
    h?: number;
    y?: number;
    /** Reeds in the cluster (1–3). */
    n?: number;
    ring?: "lime" | "orange";
  }[];
  /** Jump arcs: taking off with the dino's left edge at x, at speed v (units a tick), holding the jump `hold` ticks (0 = a tap). */
  jumps?: { x: number; v: number; hold?: number; color?: "lime" | "orange" }[];
  berries?: { x: number; y: number }[];
  /** Arrows between [x, height] points. */
  arrows?: { from: [number, number]; to: [number, number]; color?: "lime" | "orange" | "cream" }[];
  /** Short labels (numbers or symbols only, e.g. "1"), at [x, height]. */
  labels?: { x: number; h: number; text: string }[];
  night?: boolean;
};

/**
 * River Crossing, one row per crossing. Counts are [chickens, foxes, corn]. A row shows who stands on each bank
 * and, when the boat is about to sail, `load` and `dir` (the way it goes). The last row has no `dir`.
 * `start` and `safe` are the bank names (translated); `ring` marks a row (lime = good, orange = a loss).
 */
export type CrossingDiagram = {
  kind: "crossing";
  start: string;
  safe: string;
  rows: { l: number[]; r: number[]; load: number[]; dir?: "r" | "l"; ring?: "lime" | "orange" }[];
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | {
      type: "diagram";
      diagram: DiagramSpec;
      /** Text alternative read by screen readers (what the picture shows). */
      alt: string;
      /** Visible caption under the picture. */
      caption: string;
    }
  /** Several small diagrams side by side (they wrap on phones). */
  | {
      type: "diagrams";
      items: { diagram: DiagramSpec; alt: string; caption: string }[];
    };

export type Section = { heading: string; blocks: Block[] };

export type Article = {
  slug: string;
  /** Game id from src/lib/games.ts. */
  game: string;
  /** H1. */
  title: string;
  /** <title>, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 155 characters or fewer. */
  description: string;
  /** ISO dates (YYYY-MM-DD). */
  published: string;
  updated: string;
  /** Two or three sentences straight under the H1: the snippet / AI-answer target. */
  answer: string;
  sections: Section[];
  faq: [string, string][];
  related: string[];
  /**
   * Source only: the English page is not published (no route, sitemap or listing), only its translations. For guides one
   * market searches for but English doesn't (the 900-searches rule): Koi-Koi's 花札 ルール and 役一覧.
   */
  noEn?: true;
};

/**
 * A translation of an English guide, in `src/content/articles/<locale>/<english-slug>.ts`.
 * Same shape as `Article`, with `slug` localized and `source` naming the English article.
 * `game` must match the English article; `related` lists ENGLISH slugs (the site links
 * each one to its translation when there is one).
 */
export type TranslatedArticle = Article & {
  /** Slug of the English article this translates (also its file name). */
  source: string;
};

/**
 * This or That: two answer cards with the game's own pictures (public/tot/<pic>.svg).
 * `a` and `b` are the two cards; `chips` are small labels under each card (who picked it),
 * `tag` the "A" / "B" corner letters, `or` the word in the middle. Text fields are translated.
 */
export type ThisOrThatDiagram = {
  kind: "thisorthat";
  a: { pic: string; text: string };
  b: { pic: string; text: string };
  /** Labels under card A and card B, e.g. ["You", "Partner"]. */
  chips?: [string[], string[]];
  /** Ring the card(s) in lime: "a", "b" or both. */
  ring?: ("a" | "b")[];
  or?: string;
  note?: string;
};

/**
 * Pyramid Solitaire. `rows[r]` has r + 1 cards ("Qs", "10h"…), "" for a card already removed.
 * Covered cards are dimmed automatically. Stock is drawn face down (number of cards), waste face up.
 */
export type PyramidDiagram = {
  kind: "pyramid";
  rows: string[][];
  stock?: number;
  waste?: string;
  /** Labels under the stock and the waste. */
  labels?: [string, string];
  /** Cards to ring in lime / orange. */
  ring?: string[];
  warn?: string[];
  /** Dashed lime lines joining two cards that make 13. */
  pairs?: [string, string][];
  note?: string;
  maxWidth?: number;
};

/** Word Scramble letter tiles. `slots` is the answer row ("_" = empty), drawn under the tiles. */
export type LettersDiagram = {
  kind: "letters";
  tiles: string;
  slots?: string;
  /** Slots drawn as the solved colour (the word is right). */
  solved?: boolean;
  /** Tile indexes to light up (a letter pair or ending to spot). */
  highlight?: number[];
  /** Tile indexes already used (faded). */
  used?: number[];
  /** Theme shown above the tiles. */
  theme?: string;
  /** "fridge" = Word Scramble's magnets on a mint fridge door, "ladder" = Word Ladder's ivory tiles and gold; none = the plain look (Hangman). */
  look?: "fridge" | "ladder";
  maxWidth?: number;
};

/** Word Groups board ("Corkboard"): solved groups as highlighter strips (level 1–4 yellow, green, blue, pink), then the index cards left, four a row. */
export type GroupsDiagram = {
  kind: "groups";
  words: string[];
  solved?: { name: string; level: 1 | 2 | 3 | 4; words: string[] }[];
  /** Words picked (yellow tape). */
  picked?: string[];
  /** Words outlined red (a red herring). */
  warn?: string[];
  /** Mistakes made so far (draws the four red pushpins). */
  mistakes?: number;
  maxWidth?: number;
};

/** Dice (Farkle): one row per roll. `keep` rings scoring dice lime, `dim` fades dice that don't count. */
export type DiceDiagram = {
  kind: "dice";
  rows: {
    dice: number[];
    keep?: number[];
    dim?: number[];
    /** Short text left of the dice, e.g. "Roll 1". */
    label?: string;
    /** Points on the right, e.g. "+150" or "Farkle!". */
    pts?: string;
    /** Draw the points in orange (a Farkle). */
    farkle?: boolean;
  }[];
  maxWidth?: number;
};

/**
 * Okey tiles. Each row is a rack or a set of example tiles: "r5" red 5, "y12" yellow 12, "b1" blue 1,
 * "k13" black 13, "J" a false joker, "" a gap. Tiles are named "row,index" for ring / warn / wild.
 */
export type OkeyDiagram = {
  kind: "okey";
  rows: {
    tiles: string[];
    /** Text left of the row. */
    label?: string;
    /** Text at the right end of the row (e.g. "✓"). */
    note?: string;
    /** Lime bars under finished sets: [first index, last index]. */
    sets?: [number, number][];
  }[];
  /** The face-up indicator, drawn above with an arrow to the okey. */
  indicator?: string;
  okey?: string;
  ring?: string[];
  warn?: string[];
  /** Tiles that are the okey (wild), ringed gold. */
  wild?: string[];
  maxWidth?: number;
};

/**
 * Chinese Checkers star. Holes are "q,r" in the game's axial coordinates (x = q + r/2, y = r·√3/2;
 * the bottom camp has r > 4, the top camp r < -4). Colours 0–5 are the game's marble colours
 * (0 pink, 1 lime, 2 yellow, 3 blue, 4 violet, 5 white).
 */
export type StarDiagram = {
  kind: "star";
  /** Fill whole starting triangles: camp 0 bottom, 1 bottom-left, 2 top-left, 3 top, 4 top-right, 5 bottom-right. */
  camps?: { camp: number; color: number }[];
  /** Tint a triangle in a player's colour (their target, say). */
  tint?: { camp: number; color: number }[];
  /** Extra marbles "q,r:colour". */
  marbles?: string[];
  /** Holes to empty. */
  empty?: string[];
  /** A move: the marble's hole, then each landing hole (dashed line, lime ring on the last). */
  path?: string[];
  /** Lime dots on holes (where a marble can go). */
  dots?: string[];
  /** Orange rings (a blocking marble). */
  ring?: string[];
  maxWidth?: number;
};

/**
 * Backgammon from your side: points numbered as you see them (1–6 your home board, bottom right).
 * `you` and `opp` give checkers per point, both in YOUR numbering. Your checkers are green, Hops' brown.
 */
export type BackgammonDiagram = {
  kind: "backgammon";
  you?: Record<number, number>;
  opp?: Record<number, number>;
  /** Checkers on the bar: [yours, theirs]. */
  bar?: [number, number];
  /** Points tinted lime / orange. */
  ring?: number[];
  warn?: number[];
  /** Moves from point to point (0 = bear off). */
  arrows?: [number, number][];
  /** Dice shown on the right half. */
  dice?: number[];
  maxWidth?: number;
};
