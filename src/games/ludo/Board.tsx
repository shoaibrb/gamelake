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
const PAD = "#5FA772";
const PAD_EDGE = "#2F6E4A";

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
      <path d={d} fill={fill} stroke={edge} strokeWidth={0.05} />
      <path
        d={`M${cx},${cy} L${cx - Math.cos(notch) * r * 0.75},${cy - Math.sin(notch) * r * 0.75}`}
        stroke={edge}
        strokeWidth={0.04}
        opacity={0.6}
      />
    </>
  );
}

/** The painted Ludo lake: four coloured ponds, a lily-pad loop, home lanes and the centre flower. */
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
      <defs>
        <radialGradient id="ludo-water" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#2A9BB3" />
          <stop offset="60%" stopColor="#167A92" />
          <stop offset="100%" stopColor="#0C5468" />
        </radialGradient>
        <radialGradient id="ludo-pond" cx="40%" cy="35%" r="80%">
          <stop offset="0%" stopColor="#5FD8F0" />
          <stop offset="100%" stopColor="#1A7189" />
        </radialGradient>
      </defs>
      <rect
        x="0"
        y="0"
        width="15"
        height="15"
        rx="0.7"
        fill="url(#ludo-water)"
      />
      {/* ponds (bases) */}
      {BASE_CORNER.map(([bc, br], seat) => (
        <g key={`b${seat}`}>
          <rect
            x={bc + 0.12}
            y={br + 0.12}
            width={5.76}
            height={5.76}
            rx={1}
            fill={col(seat)}
            stroke={dark(seat)}
            strokeWidth={0.12}
          />
          <rect
            x={bc + 0.75}
            y={br + 0.75}
            width={4.5}
            height={4.5}
            rx={1.6}
            fill="url(#ludo-pond)"
            stroke={dark(seat)}
            strokeWidth={0.1}
          />
          <ellipse
            cx={bc + 2.2}
            cy={br + 1.5}
            rx={0.9}
            ry={0.18}
            fill="#fff"
            opacity={0.25}
          />
          {[0, 1, 2, 3].map((k) => (
            <Pad
              key={k}
              cx={bc + (k % 2 ? 4.1 : 1.9)}
              cy={br + (k < 2 ? 1.9 : 4.1)}
              r={0.78}
              fill={PAD}
              edge={PAD_EDGE}
              notch={0.6 + k * 1.7}
            />
          ))}
        </g>
      ))}
      {/* the shared loop */}
      {Array.from({ length: LOOP }, (_, i) => {
        const [cx0, cy0] = loopCell(i);
        const cx = cx0 + 0.5;
        const cy = cy0 + 0.5;
        const seat = startSeat.get(i);
        return (
          <g key={`l${i}`}>
            <Pad
              cx={cx}
              cy={cy}
              r={0.45}
              fill={seat !== undefined ? col(seat) : PAD}
              edge={seat !== undefined ? dark(seat) : PAD_EDGE}
              notch={(i * 2.3) % 6.28}
            />
            {stars.has(i) && (
              <path
                d={STAR_PATH(cx, cy, 0.3)}
                fill="#FFF6D8"
                stroke="#B9820C"
                strokeWidth={0.04}
              />
            )}
            {seat !== undefined && (
              <circle
                cx={cx}
                cy={cy}
                r={0.2}
                fill="none"
                stroke="#fff"
                strokeWidth={0.07}
              />
            )}
          </g>
        );
      })}
      {/* home lanes */}
      {[0, 1, 2, 3].map((seat) =>
        laneCells(seat).map(([c, r], k) => (
          <Pad
            key={`h${seat}${k}`}
            cx={c + 0.5}
            cy={r + 0.5}
            r={0.45}
            fill={col(seat)}
            edge={dark(seat)}
            notch={k * 1.9 + seat}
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
