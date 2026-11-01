import type { WhackAMoleDiagram } from "@/content/articles/types";
import { layout } from "@/games/whackamole/draw";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Whack-a-Mole field for the guides: the game's own hole layout (the meadow part of the
 * 1000 × 1000 world), with moles, golden moles and the turtle drawn in the game's colours.
 */

const TOP = 200;

function Creature({
  kind,
  low,
}: {
  kind: "mole" | "gold" | "turtle";
  low?: boolean;
}) {
  const dy = low ? 70 : 0;
  if (kind === "turtle")
    return (
      <g transform={`translate(0 ${dy})`}>
        <path d="M-96 30 V-40 C-96 -150 96 -150 96 -40 V30Z" fill="#4FB35C" />
        <path
          d="M-30 -104 l30 -18 30 18 0 30 -30 18 -30 -18Z M-90 -36 l30 -18 26 18 0 30 M90 -36 l-30 -18 -26 18 0 30"
          fill="none"
          stroke="#2F8040"
          strokeWidth="7"
        />
        <rect x="-100" y="-14" width="200" height="22" rx="11" fill="#E8D27A" />
        <ellipse cx="0" cy="-12" rx="46" ry="40" fill="#A6E07A" />
        <path
          d="M-27 -20 q10 9 20 0 M7 -20 q10 9 20 0"
          stroke="#1b1b1b"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M-40 -38 Q-6 -96 52 -78 Q34 -60 40 -36Z" fill="#5B8CFF" />
        <rect x="-44" y="-46" width="88" height="14" rx="7" fill="#fff" />
        <circle cx="54" cy="-78" r="11" fill="#fff" />
      </g>
    );
  const gold = kind === "gold";
  const body = gold ? "#FFC52E" : "#8E5B3B";
  const shade = gold ? "#E39A12" : "#6B402A";
  const face = gold ? "#FFF1BA" : "#F3CDA4";
  return (
    <g transform={`translate(0 ${dy}) scale(1.12)`}>
      <path d="M-66 40 V-96 C-66 -190 66 -190 66 -96 V40Z" fill={body} />
      <path
        d="M36 40 V-96 C36 -140 26 -165 12 -176 C50 -168 66 -135 66 -96 V40Z"
        fill={shade}
      />
      <ellipse cx="0" cy="-72" rx="44" ry="38" fill={face} />
      <circle cx="-24" cy="-113" r="11" fill="#1b1b1b" />
      <circle cx="24" cy="-113" r="11" fill="#1b1b1b" />
      <circle cx="-20" cy="-118" r="4" fill="#fff" />
      <circle cx="28" cy="-118" r="4" fill="#fff" />
      <ellipse cx="0" cy="-90" rx="16" ry="11" fill="#FF7AA8" />
      <rect x="-11" y="-76" width="10" height="14" rx="3" fill="#fff" />
      <rect x="1" y="-76" width="10" height="14" rx="3" fill="#fff" />
      {gold && (
        <path
          d="M-30 -158 L-34 -194 L-16 -176 L0 -202 L16 -176 L34 -194 L30 -158Z"
          fill="#FFF3B0"
          stroke="#C98600"
          strokeWidth="4"
        />
      )}
    </g>
  );
}

export function WhackAMole({ d, alt }: { d: WhackAMoleDiagram; alt: string }) {
  const holes = layout(d.holes === 6 ? "easy" : "medium");
  const up = new Map((d.up ?? []).map((u) => [u.hole, u]));
  // clip ids unique per diagram (several can share a page)
  let h0 = 7;
  for (const ch of JSON.stringify(d)) h0 = (h0 * 31 + ch.charCodeAt(0)) >>> 0;
  const at = (i: number) => ({
    x: holes[i].x,
    y: holes[i].y - 70 * holes[i].s,
  });
  return (
    <Svg alt={alt} viewBox={`0 ${TOP} 1000 ${1000 - TOP}`} maxWidth={440}>
      <defs>
        <linearGradient
          id={`wm-g-${h0.toString(36)}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0" stopColor="#9BE36A" />
          <stop offset="1" stopColor="#5EBE47" />
        </linearGradient>
      </defs>
      <rect
        x="0"
        y={TOP}
        width="1000"
        height={1000 - TOP}
        rx="44"
        fill={`url(#wm-g-${h0.toString(36)})`}
      />
      {holes.map((h, i) => {
        const u = up.get(i);
        const id = `wm-${h0.toString(36)}-${i}`;
        return (
          <g key={i} transform={`translate(${h.x} ${h.y}) scale(${h.s})`}>
            {u?.ring && (
              <ellipse
                cx="0"
                cy="-40"
                rx="165"
                ry="160"
                fill="none"
                stroke={u.ring === "lime" ? C.lime : C.orange}
                strokeWidth="12"
                strokeDasharray={u.ring === "orange" ? "26 16" : undefined}
              />
            )}
            <ellipse cx="0" cy="6" rx="146" ry="62" fill="#A2683C" />
            <ellipse cx="0" cy="-2" rx="140" ry="56" fill="#B97B48" />
            <ellipse cx="0" cy="0" rx="116" ry="42" fill="#2A170C" />
            {u && (
              <>
                <clipPath id={id}>
                  <path d="M-200 -320 H200 V0 A116 42 0 0 1 -116 0 H-200Z" />
                </clipPath>
                <g clipPath={`url(#${id})`}>
                  <Creature kind={u.kind} low={u.low} />
                </g>
              </>
            )}
            <path
              d="M-140 -2 A140 56 0 0 0 140 -2 L116 0 A116 42 0 0 1 -116 0Z"
              fill="#B97B48"
            />
            {u?.label && (
              <g transform={`translate(${h.x < 400 ? -118 : 118} -150)`}>
                <circle r="44" fill={C.ink} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={C.lime}
                  fontSize="50"
                  fontWeight="800"
                >
                  {u.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {d.rest && (
        <circle
          cx="500"
          cy={d.holes === 6 ? 655 : 545}
          r="78"
          fill="rgba(200,245,59,0.45)"
          stroke={C.ink}
          strokeWidth="6"
          strokeDasharray="16 12"
        />
      )}
      {(d.arrows ?? []).map(([a, b], k) => {
        const p = at(a);
        const q = at(b);
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const len = Math.hypot(dx, dy) || 1;
        const cut = 120;
        return (
          <Arrow
            key={k}
            x1={p.x + (dx / len) * cut}
            y1={p.y + (dy / len) * cut}
            x2={q.x - (dx / len) * cut}
            y2={q.y - (dy / len) * cut}
            color={C.ink}
            width={13}
          />
        );
      })}
    </Svg>
  );
}
