/**
 * Strategy guides (/guides/<slug>/): long-form articles written as typed data
 * and rendered by `ArticleView`. English only for now.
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
 * Checkers board, 8 strings of 8 characters, top row first (Hop / wood at the top,
 * you / green at the bottom): "g" green man, "G" green king, "w" wood man, "W" wood king,
 * "." empty. Squares are 0-based "r,c" from the top left; pieces stand on squares where
 * r + c is odd (the water squares).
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

export type DiagramSpec =
  | TttDiagram
  | ChessDiagram
  | SolitaireDiagram
  | MinesDiagram
  | SudokuDiagram
  | Connect4Diagram
  | CheckersDiagram
  | BubbleDiagram
  | BlocksDiagram
  | JigsawDiagram;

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
};
