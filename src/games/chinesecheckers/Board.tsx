import { memo } from "react";
import { CAMP, CAMP_HOLES, HOLES, holeXY, neighbours } from "./engine";

/**
 * "Birch & Glass" (Shoaib approved the "Board games part 2" canvas, 21 Nov 2026): a turned birch star with drilled holes,
 * each camp tinted in the colour of the player who starts there, and glass marbles that each carry a small symbol, so
 * colours never have to be told apart by colour alone.
 */

/** Glass colours by character: you (ruby), Hops (cobalt), Pip (amber), Shelly (emerald), Finn (violet), Lily (pearl). */
export const COLORS = ["#e0503f", "#3f7ee0", "#f0b42a", "#2f9e64", "#8a5ad6", "#ece6da"];
const DARK = ["#9e1d16", "#173f8c", "#a86f06", "#17603a", "#4f2a92", "#9c9384"];
const LIGHT = ["#ffb2a6", "#b6d2ff", "#ffe3a0", "#a8e6c4", "#d8c4ff", "#ffffff"];
const SYM = ["#FFFFFF", "#FFFFFF", "#3a2410", "#FFFFFF", "#FFFFFF", "#3a2410"];

/** The board's box in hole units: x from -BW/2 to BW/2, y from -BH/2 to BH/2. */
export const BW = 13.8;
export const BH = 15.4;

/** Hole positions for each of the six turns of the board (online, your own camp is always at the bottom). */
const XY: [number, number][][] = [0, 1, 2, 3, 4, 5].map((rot) => {
  const a = (-rot * Math.PI) / 3;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return Array.from({ length: HOLES }, (_, h) => {
    const [x, y] = holeXY(h);
    return [x * c - y * s, x * s + y * c] as [number, number];
  });
});
export const xyOf = (h: number, rot: number) => XY[rot][h];
/** As a share of the board box (0–1), for absolutely placed things. */
export const pctOf = (h: number, rot: number): [number, number] => {
  const [x, y] = XY[rot][h];
  return [(x + BW / 2) / BW, (y + BH / 2) / BH];
};

/** Where each camp's name tag sits, by the camp's place on screen (0 bottom, clockwise). */
export const TAG_SLOTS: [number, number][] = [
  [2.45, 6.45],
  [-5.25, 6],
  [-5.25, -6],
  [-2.45, -6.45],
  [5.25, -6],
  [5.25, 6],
];

/** The nearest hole to a point in board units, if it's close enough to count as a tap on it. */
export function holeNear(x: number, y: number, rot: number, reach = 0.62): number {
  let best = -1;
  let bd = reach * reach;
  const pts = XY[rot];
  for (let h = 0; h < HOLES; h++) {
    const dx = pts[h][0] - x;
    const dy = pts[h][1] - y;
    const d = dx * dx + dy * dy;
    if (d < bd) {
      bd = d;
      best = h;
    }
  }
  return best;
}

const f = (n: number) => n.toFixed(3);

/** Corners of a camp's triangle (tip and the two ends of its widest row). */
function campCorners(c: number, rot: number): [number, number][] {
  const hs = CAMP_HOLES[c];
  const tip = hs[0];
  const wide = hs.slice(6);
  // the two holes of the widest row farthest apart
  let a = wide[0];
  let b = wide[0];
  let bd = -1;
  for (const p of wide)
    for (const q of wide) {
      const [x1, y1] = XY[rot][p];
      const [x2, y2] = XY[rot][q];
      const d = (x1 - x2) ** 2 + (y1 - y2) ** 2;
      if (d > bd) {
        bd = d;
        a = p;
        b = q;
      }
    }
  return [XY[rot][tip], XY[rot][a], XY[rot][b]];
}

/** The two big triangles whose union is the star, in board units. */
function bigTriangles(rot: number): [number, number][][] {
  const tips = [0, 1, 2, 3, 4, 5].map((c) => XY[rot][CAMP_HOLES[c][0]]);
  return [
    [tips[0], tips[2], tips[4]],
    [tips[1], tips[3], tips[5]],
  ];
}

const poly = (pts: [number, number][]) => pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

/** The painted board: star, camp tints, the lattice of lines between holes, and the holes. */
export const BoardArt = memo(function BoardArt({
  rot,
  owners,
}: {
  rot: number;
  /** Character whose marbles start in each camp, or -1 for an empty camp. */
  owners: number[];
}) {
  const tris = bigTriangles(rot);
  let lattice = "";
  for (let h = 0; h < HOLES; h++)
    for (const n of neighbours(h))
      if (n > h) {
        const [x1, y1] = XY[rot][h];
        const [x2, y2] = XY[rot][n];
        lattice += `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
      }
  return (
    <svg
      viewBox={`${-BW / 2} ${-BH / 2} ${BW} ${BH}`}
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="gl-cc-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dfb6" />
          <stop offset="1" stopColor="#d9b680" />
        </linearGradient>
        <radialGradient id="gl-cc-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* soft shadow and the dark rim under the star */}
      {tris.map((t, i) => (
        <polygon
          key={`s${i}`}
          points={poly(t.map(([x, y]) => [x, y + 0.42]))}
          fill="#1a2a40"
          stroke="#1a2a40"
          strokeWidth={1.6}
          strokeLinejoin="round"
          opacity={0.45}
        />
      ))}
      {tris.map((t, i) => (
        <polygon key={`r${i}`} points={poly(t)} fill="#a9824d" stroke="#a9824d" strokeWidth={1.6} strokeLinejoin="round" />
      ))}
      {tris.map((t, i) => (
        <polygon
          key={`f${i}`}
          points={poly(t)}
          fill="url(#gl-cc-face)"
          stroke="url(#gl-cc-face)"
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
      ))}
      <circle cx={0} cy={0} r={4.6} fill="url(#gl-cc-glow)" />
      {/* each camp, tinted in the colour of whoever starts there */}
      {[0, 1, 2, 3, 4, 5].map((c) => {
        const who = owners[c];
        const pts = campCorners(c, rot);
        return (
          <polygon
            key={`c${c}`}
            points={poly(pts)}
            fill={who >= 0 ? COLORS[who] : "#c9a46e"}
            stroke={who >= 0 ? COLORS[who] : "#c9a46e"}
            strokeWidth={0.95}
            strokeLinejoin="round"
            opacity={who >= 0 ? 0.3 : 0.45}
          />
        );
      })}
      <path d={lattice} stroke="#8d6a3e" strokeWidth={0.04} opacity={0.28} strokeLinecap="round" />
      {Array.from({ length: HOLES }, (_, h) => {
        const [x, y] = XY[rot][h];
        const c = CAMP[h];
        const who = c >= 0 ? owners[c] : -1;
        return (
          <g key={h}>
            <circle cx={f(x)} cy={f(y + 0.05)} r={0.31} fill={who >= 0 ? LIGHT[who] : "#fff2d4"} opacity={0.5} />
            <circle cx={f(x)} cy={f(y)} r={0.27} fill="#8d6a3e" />
            <circle cx={f(x)} cy={f(y + 0.05)} r={0.2} fill="#5e4426" opacity={0.7} />
          </g>
        );
      })}
    </svg>
  );
});

const STAR = (() => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? 3.6 : 8.4;
    pts.push(`${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr + 0.8).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
})();

/** Each character's symbol on its marbles: star, Hops' eyes, beak triangle, Shelly's snail spiral, fish diamond, wing cross. */
function Glyph({ char }: { char: number }) {
  const fill = SYM[char];
  switch (char) {
    case 0:
      return <path d={STAR} fill={fill} />;
    case 1:
      return (
        <>
          <circle cx={-4.6} cy={0} r={3.4} fill={fill} />
          <circle cx={4.6} cy={0} r={3.4} fill={fill} />
        </>
      );
    case 2:
      return <polygon points="0,-7 7.6,6 -7.6,6" fill={fill} strokeLinejoin="round" stroke={fill} strokeWidth={1.4} />;
    case 3:
      return <path d="M0.6 0.4 A1.2 1.2 0 1 1 -0.8 -1 A2.6 2.6 0 1 1 2.6 1.6 A4.2 4.2 0 1 1 -4.6 -2.2 A5.8 5.8 0 1 1 5.6 3.4" fill="none" stroke={fill} strokeWidth={2.4} strokeLinecap="round" />;
    case 4:
      return <polygon points="0,-8.4 6.6,0 0,8.4 -6.6,0" fill={fill} />;
    default:
      return <path d="M-2.4,-8.2h4.8v5.8h5.8v4.8h-5.8v5.8h-4.8v-5.8h-5.8v-4.8h5.8z" fill={fill} />;
  }
}

/** A glossy marble with its player's symbol. */
export const MarbleArt = memo(function MarbleArt({ char }: { char: number }) {
  const id = `gl-cc-m${char}`;
  return (
    <svg viewBox="-20 -20 40 40" width="100%" height="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id={id} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor={LIGHT[char]} />
          <stop offset="0.42" stopColor={COLORS[char]} />
          <stop offset="1" stopColor={DARK[char]} />
        </radialGradient>
      </defs>
      <ellipse cx={1.5} cy={15.5} rx={14} ry={4.6} fill="#3a2410" opacity={0.38} />
      <circle r={16.5} fill={`url(#${id})`} />
      <circle r={16.5} fill="none" stroke={DARK[char]} strokeWidth={1} opacity={0.6} />
      <g opacity={0.92}>
        <Glyph char={char} />
      </g>
      <path d="M-11 4 Q-2 -6 11 -2" stroke="#fff" strokeOpacity={0.28} strokeWidth={1.8} fill="none" />
      <ellipse cx={-6.5} cy={-9} rx={6.4} ry={3.4} fill="#fff" opacity={0.7} transform="rotate(-32 -6.5 -9)" />
      <circle cx={8} cy={8.5} r={1.6} fill="#fff" opacity={0.35} />
    </svg>
  );
});
