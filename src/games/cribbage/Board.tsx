"use client";

import { memo, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { SponsorBoardMark } from "../shared/SponsorMark";
import s from "./cribbage.module.css";

/** One player's track on the board: its two pegs (holes 0–121, -1 = the second start hole) and colour. */
export type Track = { pegs: [number, number]; color: string; label: string };

/**
 * A cribbage board in the lake look: three streets of 40 holes in groups of five, each street with a lane
 * per player, running out, back and out again to the finish hole at 121. Two pegs per player leap past
 * each other: the back peg jumps ahead of the front one by the points just scored, so you can always see
 * how many that was. Skunk lines mark 61 and 91. A sponsor's logo sits faintly in the middle.
 */
export const CribBoard = memo(function CribBoard({
  width: W,
  height: H,
  top,
  bottom,
  classic,
  locale,
  label,
}: {
  width: number;
  height: number;
  /** The lane drawn on the upper side of each street (the other player). */
  top: Track;
  /** The lane drawn on the lower side (you). */
  bottom: Track;
  classic: boolean;
  locale: Locale;
  label: string;
}) {
  const g = boardGeo(W, H);
  const tracks: [Track, number][] = [
    [top, -g.lane],
    [bottom, g.lane],
  ];
  const holes: { x: number; y: number }[] = [];
  for (const [, lane] of tracks) for (let n = 1; n <= 120; n++) holes.push(g.hole(n, lane));
  const ends = [g.xOf(0) - g.step * 0.9, g.xOf(39) + g.step * 0.9];
  return (
    <div className={`${s.board} ${classic ? s.boardClassic : ""}`} style={{ width: W, height: H }} role="img" aria-label={`${label}. ${top.label}. ${bottom.label}.`}>
      <SponsorBoardMark locale={locale} size={0.5} opacity={0.16} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={s.boardSvg}>
        <defs>
          <linearGradient id="cb-street" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={classic ? "#a8743f" : "rgba(143,232,255,.16)"} />
            <stop offset="1" stopColor={classic ? "#8a5a2b" : "rgba(31,209,193,.08)"} />
          </linearGradient>
        </defs>
        {/* the turns between streets: right side after 40, left side after 80 */}
        <path
          d={`M ${ends[1]} ${g.cy[0]} A ${(g.cy[1] - g.cy[0]) / 2} ${(g.cy[1] - g.cy[0]) / 2} 0 0 1 ${ends[1]} ${g.cy[1]}`}
          className={s.turnArc}
          strokeWidth={g.lane * 2 + g.step * 1.2}
        />
        <path
          d={`M ${ends[0]} ${g.cy[1]} A ${(g.cy[2] - g.cy[1]) / 2} ${(g.cy[2] - g.cy[1]) / 2} 0 0 0 ${ends[0]} ${g.cy[2]}`}
          className={s.turnArc}
          strokeWidth={g.lane * 2 + g.step * 1.2}
        />
        {g.cy.map((cy, k) => (
          <g key={k}>
            <rect
              x={ends[0]}
              y={cy - g.lane - g.step * 0.6}
              width={ends[1] - ends[0]}
              height={g.lane * 2 + g.step * 1.2}
              rx={g.step * 0.6 + g.lane}
              fill="url(#cb-street)"
              className={s.street}
            />
            {tracks.map(([t, lane], i) => (
              <line key={i} x1={ends[0] + g.step * 0.4} x2={ends[1] - g.step * 0.4} y1={cy + lane} y2={cy + lane} stroke={t.color} strokeOpacity={classic ? 0.35 : 0.22} strokeWidth={g.hr * 2.6} strokeLinecap="round" />
            ))}
          </g>
        ))}
        {/* skunk lines: under 61 and under 91 at the end is a skunk and a double skunk */}
        {[61, 91].map((n) => {
          const a = g.hole(n, 0);
          const b = g.hole(n - 1, 0);
          const x = (a.x + b.x) / 2;
          return (
            <g key={n} className={s.skunk}>
              <line x1={x} x2={x} y1={a.y - g.lane - g.step * 0.55} y2={a.y + g.lane + g.step * 0.55} strokeWidth={Math.max(1, g.step * 0.14)} strokeDasharray={`${g.step * 0.3} ${g.step * 0.22}`} />
              <text x={x} y={a.y + 0.5} fontSize={Math.max(6.5, g.step * 0.8)} textAnchor="middle" dominantBaseline="middle">
                S
              </text>
            </g>
          );
        })}
        {/* street numbers at every tenth hole (where there is room) */}
        {g.step >= 10 &&
          Array.from({ length: 12 }, (_, k) => (k + 1) * 10).map((n) => {
            const p = g.hole(n, 0);
            return (
              <text key={n} x={p.x} y={p.y - g.lane - g.step * 0.95} className={s.holeNum} fontSize={g.step * 0.62} textAnchor="middle">
                {n}
              </text>
            );
          })}
        {holes.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={g.hr} className={s.hole} />
        ))}
        {/* start holes and the finish */}
        {tracks.map(([, lane], i) => [-1, 0].map((n) => <circle key={`${i}${n}`} {...xy(g.hole(n, lane))} r={g.hr} className={s.hole} />))}
        <g className={s.finish} transform={`translate(${g.hole(121, 0).x} ${g.hole(121, 0).y})`}>
          <circle r={g.pr * 1.9} className={s.finishPad} />
          <circle r={g.hr * 1.4} className={s.hole} />
        </g>
        {/* the pegs */}
        {tracks.map(([t, lane], i) =>
          t.pegs.map((n, k) => {
            const p = g.hole(n, n >= 121 ? 0 : lane);
            return (
              <g key={`${i}-${k}`} className={s.peg} style={{ transform: `translate(${p.x}px, ${p.y}px)` } as CSSProperties}>
                <g key={n} className={s.pegHop}>
                  <circle r={g.pr} cy={g.pr * 0.25} fill="rgba(0,15,25,.45)" />
                  <circle r={g.pr} fill={t.color} stroke="rgba(6,30,40,.85)" strokeWidth={Math.max(0.8, g.pr * 0.22)} />
                  <circle r={g.pr * 0.38} cx={-g.pr * 0.3} cy={-g.pr * 0.32} fill="#fff" opacity={0.55} />
                </g>
              </g>
            );
          }),
        )}
      </svg>
    </div>
  );
});

const xy = (p: { x: number; y: number }) => ({ cx: p.x, cy: p.y });

/** Where every hole is, for a board `W` × `H` px. */
export function boardGeo(W: number, H: number) {
  const padL = Math.max(26, W * 0.07);
  const padR = Math.max(22, W * 0.055);
  // 40 holes and seven gaps between the groups of five
  const units = 39 + 7 * 0.7;
  const step = (W - padL - padR) / units;
  const m = Math.max(6, H * 0.06);
  const band = (H - 2 * m) / 3;
  const cy = [0, 1, 2].map((k) => m + band * (k + 0.5));
  const lane = Math.min(band * 0.2, Math.max(3.5, step * 0.62));
  const hr = Math.max(1.25, step * 0.17);
  const pr = Math.max(3.4, Math.min(step * 0.55, band * 0.2));
  const xOf = (i: number) => padL + (i + Math.floor(i / 5) * 0.7) * step;
  const hole = (n: number, laneY: number) => {
    if (n >= 121) return { x: W - padR * 0.45, y: cy[2] };
    if (n <= 0) return { x: xOf(0) - step * (n === 0 ? 1.7 : 2.9), y: cy[0] + laneY };
    const k = Math.floor((n - 1) / 40);
    const i = (n - 1) % 40;
    return { x: xOf(k % 2 === 0 ? i : 39 - i), y: cy[k] + laneY };
  };
  return { step, cy, lane, hr, pr, xOf, hole };
}
