import { memo } from "react";
import { geo } from "./engine";
import s from "./dotsandboxes.module.css";

/**
 * The lake grid: glowing pebble dots on dark water, faint guides where lines can go, lines that snap in
 * the colour of whoever drew them, and claimed boxes filled with that player's colour and their little
 * badge (so colours never have to be told apart by colour alone).
 */

/** Colours by character: you, Hops, Pip, Shelly. */
export const COLORS = ["#FF5E7E", "#B6EE2E", "#FFC93C", "#3FB2F5"];
const DARK = ["#A81E44", "#3F7A0C", "#A9710A", "#0F5F8C"];
const LIGHT = ["#FFD0DA", "#F0FFC4", "#FFF3C8", "#CDEEFF"];
const SYM = ["#FFFFFF", "#14303A", "#14303A", "#FFFFFF"];

const STAR = (() => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? 3.6 : 8.4;
    pts.push(`${(Math.cos(a) * rr).toFixed(2)},${(Math.sin(a) * rr + 0.8).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
})();

/** Each character's symbol: star, Hops' eyes, beak triangle, Shelly's snail spiral (drawn in a ±9 box). */
function Glyph({ char }: { char: number }) {
  const fill = SYM[char % 4];
  switch (char % 4) {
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
    default:
      return <path d="M0.6 0.4 A1.2 1.2 0 1 1 -0.8 -1 A2.6 2.6 0 1 1 2.6 1.6 A4.2 4.2 0 1 1 -4.6 -2.2 A5.8 5.8 0 1 1 5.6 3.4" fill="none" stroke={fill} strokeWidth={2.4} strokeLinecap="round" />;
  }
}

/** A player's round badge (bars, setup, end of the board). */
export const Face = memo(function Face({ char }: { char: number }) {
  const c = char % 4;
  const id = `gl-db-f${c}`;
  return (
    <svg viewBox="-20 -20 40 40" width="100%" height="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id={id} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor={LIGHT[c]} />
          <stop offset="0.42" stopColor={COLORS[c]} />
          <stop offset="1" stopColor={DARK[c]} />
        </radialGradient>
      </defs>
      <ellipse cx={1.5} cy={15.5} rx={14} ry={4.6} fill="#011016" opacity={0.42} />
      <circle r={16.5} fill={`url(#${id})`} />
      <g opacity={0.92}>
        <Glyph char={c} />
      </g>
      <ellipse cx={-6.5} cy={-9} rx={6.4} ry={3.4} fill="#fff" opacity={0.55} transform="rotate(-32 -6.5 -9)" />
    </svg>
  );
});

/** Line width and dot size in box units, by grid size (bigger boxes get relatively thinner lines). */
const SW: Record<number, number> = { 3: 0.085, 5: 0.11, 7: 0.13 };
const DOT: Record<number, number> = { 3: 0.075, 5: 0.095, 7: 0.115 };

export const Board = memo(function Board({
  n,
  lines,
  boxes,
  charOf,
  trail,
  hint,
  preview,
  previewChar,
  kb,
  live,
}: {
  n: number;
  lines: number[];
  boxes: number[];
  /** Character (colour and badge) of each player. */
  charOf: (pi: number) => number;
  /** Lines drawn in the last turn, highlighted. */
  trail: number[];
  /** Teach me's line. */
  hint: number | null;
  /** The line under the finger or mouse. */
  preview: number | null;
  previewChar: number;
  /** Keyboard cursor. */
  kb: number | null;
  /** The player at this screen may draw now: guides show a little brighter. */
  live: boolean;
}) {
  const g = geo(n);
  const sw = SW[n] ?? 0.11;
  const dot = DOT[n] ?? 0.1;
  const seg = (l: number) => ({ x1: g.ends[4 * l], y1: g.ends[4 * l + 1], x2: g.ends[4 * l + 2], y2: g.ends[4 * l + 3] });
  const trailSet = new Set(trail);
  const dots: [number, number][] = [];
  for (let y = 0; y <= n; y++) for (let x = 0; x <= n; x++) dots.push([x, y]);
  return (
    <svg className={s.svg} viewBox={`-0.5 -0.5 ${n + 1} ${n + 1}`} aria-hidden="true">
      <defs>
        <radialGradient id="gl-db-pebble" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#D8F7EE" />
          <stop offset="1" stopColor="#7FC9C0" />
        </radialGradient>
        <radialGradient id="gl-db-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#C8F53B" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C8F53B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* claimed boxes */}
      {boxes.map((o, b) => {
        if (o < 0) return null;
        const c = charOf(o);
        const x = b % n;
        const y = Math.floor(b / n);
        return (
          <g key={`b${b}`} className={s.box} style={{ transformOrigin: `${x + 0.5}px ${y + 0.5}px` }}>
            <rect x={x + 0.07} y={y + 0.07} width={0.86} height={0.86} rx={0.12} fill={COLORS[c % 4]} opacity={0.42} />
            <rect x={x + 0.07} y={y + 0.07} width={0.86} height={0.86} rx={0.12} fill="none" stroke={COLORS[c % 4]} strokeWidth={0.03} opacity={0.6} />
            <g transform={`translate(${x + 0.5} ${y + 0.5}) scale(${n === 3 ? 0.0105 : 0.0125})`}>
              <circle r={16.5} fill={DARK[c % 4]} opacity={0.85} />
              <circle r={14.5} fill={COLORS[c % 4]} />
              <Glyph char={c} />
            </g>
          </g>
        );
      })}
      {/* where lines can still go */}
      <g className={live ? s.guidesLive : s.guides}>
        {lines.map((o, l) => (o === -1 ? <line key={`g${l}`} {...seg(l)} /> : null))}
      </g>
      {hint !== null && lines[hint] === -1 && <line className={s.hintLine} {...seg(hint)} strokeWidth={sw * 1.15} />}
      {preview !== null && lines[preview] === -1 && (
        <line className={s.preview} {...seg(preview)} stroke={COLORS[previewChar % 4]} strokeWidth={sw} />
      )}
      {kb !== null && lines[kb] === -1 && <line className={s.kbLine} {...seg(kb)} strokeWidth={sw * 0.8} />}
      {/* the last turn's lines glow */}
      {trail.map((l) =>
        lines[l] >= 0 ? <line key={`t${l}`} className={s.trail} {...seg(l)} strokeWidth={sw * 2.6} stroke={COLORS[charOf(lines[l]) % 4]} /> : null,
      )}
      {lines.map((o, l) =>
        o >= 0 ? (
          <line
            key={`l${l}`}
            className={`${s.line} ${trailSet.has(l) ? s.lineLast : ""}`}
            {...seg(l)}
            pathLength={1}
            stroke={COLORS[charOf(o) % 4]}
            strokeWidth={sw}
          />
        ) : null,
      )}
      {dots.map(([x, y]) => (
        <g key={`d${x}-${y}`}>
          <circle cx={x} cy={y} r={dot * 2.4} fill="url(#gl-db-glow)" />
          <circle cx={x} cy={y + dot * 0.25} r={dot} fill="#03161D" opacity={0.5} />
          <circle cx={x} cy={y} r={dot} fill="url(#gl-db-pebble)" />
        </g>
      ))}
    </svg>
  );
});
