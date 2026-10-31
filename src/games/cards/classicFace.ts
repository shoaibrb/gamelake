/**
 * "Classic look" card faces: white cards with crisp red/black suits, corner indices,
 * the traditional pip layouts for 2–10 and our own simple court cards (a framed big
 * letter under a crown). Drawn as one SVG string in a 100 × 140 box, so the board
 * (inline SVG) and the win cascade (pre-rendered canvas bitmaps) look exactly alike.
 */
import { RANKS, isRed, rankOf, suitOf, type Card } from "./cards";
import { SUIT_PATHS } from "./suits";

export const CLASSIC_RED = "#c8102e";
export const CLASSIC_BLACK = "#141414";
const FONT = "Georgia,'Times New Roman',Times,serif";

/** A suit symbol of size `size` centred on (cx, cy), optionally turned upside down. */
function pip(suit: number, cx: number, cy: number, size: number, flip = false) {
  const k = size / 100;
  const x = cx - size / 2;
  const y = cy - size / 2;
  const rot = flip ? ` rotate(180 50 50)` : "";
  return `<path transform="translate(${r(x)} ${r(y)}) scale(${r(k)})${rot}" d="${SUIT_PATHS[suit]}"/>`;
}
const r = (n: number) => Math.round(n * 100) / 100;

/* Pip positions for 2–10: columns (L/C/R) and rows as 0…1 between the top and bottom pip rows. */
const L = 30;
const C = 50;
const R = 70;
const TOP = 45;
const BOT = 109;
const LAYOUTS: Record<number, [number, number][]> = {
  2: [[C, 0], [C, 1]],
  3: [[C, 0], [C, 0.5], [C, 1]],
  4: [[L, 0], [R, 0], [L, 1], [R, 1]],
  5: [[L, 0], [R, 0], [C, 0.5], [L, 1], [R, 1]],
  6: [[L, 0], [R, 0], [L, 0.5], [R, 0.5], [L, 1], [R, 1]],
  7: [[L, 0], [R, 0], [C, 0.25], [L, 0.5], [R, 0.5], [L, 1], [R, 1]],
  8: [[L, 0], [R, 0], [C, 0.25], [L, 0.5], [R, 0.5], [C, 0.75], [L, 1], [R, 1]],
  9: [[L, 0], [R, 0], [L, 1 / 3], [R, 1 / 3], [C, 0.5], [L, 2 / 3], [R, 2 / 3], [L, 1], [R, 1]],
  10: [[L, 0], [R, 0], [C, 1 / 6], [L, 1 / 3], [R, 1 / 3], [L, 2 / 3], [R, 2 / 3], [C, 5 / 6], [L, 1], [R, 1]],
};

/* Our own court motifs, drawn in the 100-unit box: a king's crown, a queen's tiara, a jack's cap. */
const CROWN: Record<number, string> = {
  13: "M33 60 L31 46 L40 53 L50 42 L60 53 L69 46 L67 60 Z",
  12: "M34 60 C34 54 36 50 38 47 C41 52 44 52 46 46 C48 44 52 44 54 46 C56 52 59 52 62 47 C64 50 66 54 66 60 Z",
  11: "M35 60 C35 52 41 46 50 46 C56 46 61 49 64 53 L70 49 L67 60 Z",
};
const JEWELS: Record<number, [number, number][]> = {
  13: [[31, 46], [50, 42], [69, 46]],
  12: [[38, 47], [50, 44], [62, 47]],
  11: [[70, 49]],
};

function index(rank: string, suit: number, big: boolean) {
  // big index (top-left): rank on the left, suit on the right of the top strip — the part you
  // still see when cards overlap in a column. Small index (bottom-right, upside down): rank over suit.
  const ten = rank === "10";
  if (big) {
    return (
      `<text x="6" y="31" font-size="33" ${ten ? 'textLength="37" lengthAdjust="spacingAndGlyphs" ' : ""}>${rank}</text>` +
      pip(suit, 85, 19, 19)
    );
  }
  return (
    `<g transform="rotate(180 50 70)"><text x="5" y="17" font-size="16" ${ten ? 'textLength="16" lengthAdjust="spacingAndGlyphs" ' : ""}>${rank}</text>` +
    pip(suit, 10.5, 25.5, 9) +
    `</g>`
  );
}

function body(c: Card) {
  const rank = rankOf(c);
  const suit = suitOf(c);
  if (rank === 1) {
    const size = suit === 0 ? 50 : 42;
    return pip(suit, 50, 78, size) + (suit === 0 ? `<circle cx="50" cy="78" r="31" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/>` : "");
  }
  if (rank <= 10) {
    return LAYOUTS[rank].map(([x, t]) => pip(suit, x, TOP + (BOT - TOP) * t, 17, t > 0.5)).join("");
  }
  const letter = RANKS[rank - 1];
  const tint = isRed(c) ? "#fbe9e3" : "#e8eef8";
  const accent = isRed(c) ? "#1d4ea1" : CLASSIC_RED;
  return (
    `<rect x="22" y="38" width="56" height="79" rx="4" fill="${tint}" stroke="currentColor" stroke-width="1.4"/>` +
    `<rect x="25" y="41" width="50" height="73" rx="2.5" fill="none" stroke="${accent}" stroke-width=".8" opacity=".7"/>` +
    `<path d="${CROWN[rank]}" fill="#e2b13c" stroke="#7a5a12" stroke-width="1.1" stroke-linejoin="round"/>` +
    JEWELS[rank].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="${accent}" stroke="#7a5a12" stroke-width=".6"/>`).join("") +
    `<text x="50" y="94" font-size="34" text-anchor="middle">${letter}</text>` +
    pip(suit, 50, 105, 13)
  );
}

/**
 * The SVG for a face-up card. `standalone` adds the white card, border and pixel size,
 * for drawing it into a bitmap; on the board the card's own box gives the white and border.
 */
export function classicFaceSvg(c: Card, standalone?: { w: number; h: number }) {
  const color = isRed(c) ? CLASSIC_RED : CLASSIC_BLACK;
  const rank = RANKS[rankOf(c) - 1];
  const suit = suitOf(c);
  const head = standalone
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${standalone.w}" height="${standalone.h}" viewBox="0 0 100 140" preserveAspectRatio="none">` +
      `<rect x=".6" y=".6" width="98.8" height="138.8" rx="7" fill="#fff" stroke="#9a9a9a" stroke-width="1.2"/>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">`;
  return (
    head +
    `<g fill="${color}" color="${color}" font-family="${FONT}" font-weight="700">` +
    index(rank, suit, true) +
    body(c) +
    index(rank, suit, false) +
    `</g></svg>`
  );
}
