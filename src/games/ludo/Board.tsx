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

/** Token colours by character: you (or player 1), Hop the frog, Pip the duck, Shelly the turtle. */
export const COLORS = ["#FF5E7E", "#B6EE2E", "#FFC93C", "#3FB2F5"];
const DARK = ["#B8264A", "#4E8A12", "#B9820C", "#14709F"];
const MUTED = "#3A6C79";
const CARD = "#F6F1E3";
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

/** A round lily pad with its little notch, centred on (cx, cy). */
function Pad({
  cx,
  cy,
  r,
  fill,
  edge,
  notch,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  edge: string;
  notch: number;
}) {
  const a1 = notch - 0.32;
  const a2 = notch + 0.32;
  const f = (n: number) => n.toFixed(3);
  const d = `M${f(cx)},${f(cy)} L${f(cx + Math.cos(a2) * r)},${f(cy + Math.sin(a2) * r)} A${r},${r} 0 1 1 ${f(cx + Math.cos(a1) * r)},${f(cy + Math.sin(a1) * r)} Z`;
  return (
    <>
      <path d={d} fill={fill} stroke={edge} strokeWidth={0.05} opacity={0.55} />
      <path
        d={`M${cx},${cy} L${cx - Math.cos(notch) * r * 0.75},${cy - Math.sin(notch) * r * 0.75}`}
        stroke={edge}
        strokeWidth={0.04}
        opacity={0.35}
      />
    </>
  );
}

/** The Ludo board: classic layout (coloured yards, white track, coloured home lanes) with light lake touches. */
export const Board = memo(function Board({ players }: { players: Player[] }) {
  const bySeat: (number | null)[] = [null, null, null, null];
  players.forEach((p) => (bySeat[p.seat] = p.char));
  const col = (seat: number) =>
    bySeat[seat] === null ? MUTED : COLORS[bySeat[seat] as number];
  const dark = (seat: number) =>
    bySeat[seat] === null ? "#24505C" : DARK[bySeat[seat] as number];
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
      {/* the board: a classic Ludo layout on cream card, framed in lake teal */}
      <rect x="0" y="0" width="15" height="15" rx="0.6" fill="#0E6278" />
      <rect
        x="0.12"
        y="0.12"
        width="14.76"
        height="14.76"
        rx="0.5"
        fill={CARD}
      />
      {/* bases: a coloured yard with a white courtyard and four token spots */}
      {BASE_CORNER.map(([bc, br], seat) => (
        <g key={`b${seat}`}>
          <rect
            x={bc + 0.12}
            y={br + 0.12}
            width={5.76}
            height={5.76}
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
                {/* a faint lily pad under each spot: the only lake touch inside the board */}
                <Pad
                  cx={cx}
                  cy={cy}
                  r={0.5}
                  fill={col(seat)}
                  edge={dark(seat)}
                  notch={0.6 + k * 1.7}
                />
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
      {/* centre: four triangles meeting at a lotus */}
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
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <ellipse
          key={k}
          cx={7.5}
          cy={7.1}
          rx={0.16}
          ry={0.42}
          fill="#FFB3C7"
          stroke="#E0708F"
          strokeWidth={0.03}
          transform={`rotate(${k * 60} 7.5 7.5)`}
        />
      ))}
      <circle cx={7.5} cy={7.5} r={0.17} fill="#FFD84A" />
    </svg>
  );
});

/** A round toy token with a little face: a star (you), Hop's frog eyes, Pip's beak, Shelly's shell. */
export const TokenArt = memo(function TokenArt({ char }: { char: number }) {
  const c = COLORS[char];
  const d = DARK[char];
  return (
    <svg
      viewBox="-20 -20 40 40"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <ellipse cx="0" cy="13" rx="14" ry="5" fill="rgba(0,20,30,.4)" />
      <circle cx="0" cy="2" r="15" fill={d} />
      <circle cx="0" cy="-1" r="15" fill={c} stroke="#fff" strokeWidth="2.6" />
      <ellipse cx="-5" cy="-8" rx="6" ry="3" fill="#fff" opacity=".45" />
      {char === 0 && <path d={STAR_PATH(0, 0, 8)} fill="#fff" />}
      {char === 1 && (
        <>
          <circle cx="-5.5" cy="-3.5" r="4.2" fill="#fff" />
          <circle cx="5.5" cy="-3.5" r="4.2" fill="#fff" />
          <circle cx="-5" cy="-3" r="2.1" fill="#0A1F2B" />
          <circle cx="6" cy="-3" r="2.1" fill="#0A1F2B" />
          <path
            d="M-6 5 Q0 10 6 5"
            stroke="#0A1F2B"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
      {char === 2 && (
        <>
          <circle cx="-5" cy="-4" r="2.2" fill="#0A1F2B" />
          <circle cx="5" cy="-4" r="2.2" fill="#0A1F2B" />
          <ellipse
            cx="0"
            cy="4"
            rx="6.5"
            ry="3.4"
            fill="#FF8A2C"
            stroke="#B9500C"
            strokeWidth="1"
          />
        </>
      )}
      {char === 3 && (
        <>
          <polygon
            points="0,-7 6,-3.5 6,3.5 0,7 -6,3.5 -6,-3.5"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M0 -7 V-14 M6 -3.5 L12 -7 M6 3.5 L12 7 M0 7 V13 M-6 3.5 L-12 7 M-6 -3.5 L-12 -7"
            stroke="#fff"
            strokeWidth="1.6"
            opacity=".7"
          />
        </>
      )}
    </svg>
  );
});
