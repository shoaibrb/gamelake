import { memo } from "react";
import {
  BASE_CORNER,
  LOOP,
  START,
  STARS,
  laneCells,
  loopCell,
  type Player,
} from "./engine";

/** Token colours by character: you (or player 1), Hops the turtle, Pip the duck, Shelly the snail. */
export const COLORS = ["#E2483C", "#3C9A5A", "#ECB32E", "#3A74C8"];
const DARK = ["#A8302A", "#26703E", "#B5820F", "#244F94"];
const MUTED = "#D6CCB6";
const CARD = "#F6ECD6";
const LINE = "#B9B09A";

const STAR_PATH = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.45 : r;
    pts.push(
      `${(cx + Math.cos(a) * rr).toFixed(3)},${(cy + Math.sin(a) * rr).toFixed(3)}`,
    );
  }
  return `M${pts.join("L")}Z`;
};

/** The Ludo board: classic layout (coloured yards, white track, coloured home lanes) in the approved "Garden Party" colours. */
export const Board = memo(function Board({ players }: { players: Player[] }) {
  const bySeat: (number | null)[] = [null, null, null, null];
  players.forEach((p) => (bySeat[p.seat] = p.char));
  const col = (seat: number) =>
    bySeat[seat] === null ? MUTED : COLORS[bySeat[seat] as number];
  const dark = (seat: number) =>
    bySeat[seat] === null ? "#B5AA92" : DARK[bySeat[seat] as number];
  const startSeat = new Map(START.map((a, seat) => [a, seat]));
  const stars = new Set(STARS);
  return (
    <svg
      viewBox="0 0 15 15"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {/* the board card; its frame is the board box's own border, so every square sits inside it */}
      <rect x="0" y="0" width="15" height="15" rx="0.45" fill={CARD} />
      {/* bases: a coloured yard with a white courtyard and four token spots */}
      {BASE_CORNER.map(([bc, br], seat) => (
        <g key={`b${seat}`}>
          <rect
            x={bc + 0.03}
            y={br + 0.03}
            width={5.94}
            height={5.94}
            rx={0.45}
            fill={col(seat)}
            stroke={dark(seat)}
            strokeWidth={0.08}
          />
          <rect
            x={bc + 0.9}
            y={br + 0.9}
            width={4.2}
            height={4.2}
            rx={0.6}
            fill="#FFFFFF"
            stroke={dark(seat)}
            strokeWidth={0.06}
          />
          {[0, 1, 2, 3].map((k) => {
            const cx = bc + (k % 2 ? 4.1 : 1.9);
            const cy = br + (k < 2 ? 1.9 : 4.1);
            return (
              <g key={k}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={0.62}
                  fill={col(seat)}
                  opacity={0.28}
                />
                <circle cx={cx} cy={cy} r={0.46} fill="none" stroke={dark(seat)} strokeWidth={0.05} opacity={0.45} />
              </g>
            );
          })}
        </g>
      ))}
      {/* the shared loop: plain white squares with clear borders */}
      {Array.from({ length: LOOP }, (_, i) => {
        const [c, r] = loopCell(i);
        const seat = startSeat.get(i);
        return (
          <g key={`l${i}`}>
            <rect
              x={c + 0.03}
              y={r + 0.03}
              width={0.94}
              height={0.94}
              rx={0.08}
              fill={seat !== undefined ? col(seat) : "#FFFFFF"}
              stroke={seat !== undefined ? dark(seat) : LINE}
              strokeWidth={0.05}
            />
            {stars.has(i) && (
              <path
                d={STAR_PATH(c + 0.5, r + 0.5, 0.34)}
                fill="none"
                stroke="#8C8470"
                strokeWidth={0.07}
                strokeLinejoin="round"
              />
            )}
            {seat !== undefined && (
              <path
                d={STAR_PATH(c + 0.5, r + 0.5, 0.32)}
                fill="#FFFFFF"
                opacity={0.9}
              />
            )}
          </g>
        );
      })}
      {/* home lanes: a straight coloured run into the centre */}
      {[0, 1, 2, 3].map((seat) =>
        laneCells(seat).map(([c, r], k) => (
          <rect
            key={`h${seat}${k}`}
            x={c + 0.03}
            y={r + 0.03}
            width={0.94}
            height={0.94}
            rx={0.08}
            fill={col(seat)}
            stroke={dark(seat)}
            strokeWidth={0.05}
          />
        )),
      )}
      {/* centre: four triangles meeting in the middle */}
      <polygon
        points="6,9 9,9 7.5,7.5"
        fill={col(0)}
        stroke={dark(0)}
        strokeWidth={0.06}
      />
      <polygon
        points="6,6 6,9 7.5,7.5"
        fill={col(1)}
        stroke={dark(1)}
        strokeWidth={0.06}
      />
      <polygon
        points="6,6 9,6 7.5,7.5"
        fill={col(2)}
        stroke={dark(2)}
        strokeWidth={0.06}
      />
      <polygon
        points="9,6 9,9 7.5,7.5"
        fill={col(3)}
        stroke={dark(3)}
        strokeWidth={0.06}
      />
      <circle cx={7.5} cy={7.5} r={0.42} fill="#FFFFFF" stroke="#B5AA92" strokeWidth={0.05} />
      <path d={STAR_PATH(7.5, 7.5, 0.3)} fill="#ECB32E" />
    </svg>
  );
});

/** A flat token that sits inside a square (approved 21 Nov 2026): soft shadow, white rim, coloured disc, a ring and a star. */
export const TokenArt = memo(function TokenArt({ char }: { char: number }) {
  const c = COLORS[char];
  const d = DARK[char];
  return (
    <svg viewBox="-20 -20 40 40" width="100%" height="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <circle cx="0" cy="3" r="15" fill="#000" opacity=".22" />
      <circle cx="0" cy="0" r="15" fill="#fff" />
      <circle cx="0" cy="0" r="12" fill={c} />
      <circle cx="0" cy="0" r="8.4" fill="none" stroke={d} strokeWidth="1.5" />
      <path d={STAR_PATH(0, 0, 5.1)} fill="#fff" opacity=".92" />
      <circle cx="0" cy="0" r="15" fill="none" stroke={d} strokeWidth="1.2" opacity=".6" />
    </svg>
  );
});
