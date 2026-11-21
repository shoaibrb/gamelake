import type { SpaceRocksDiagram } from "@/content/articles/types";
import { ROCK_R, SAUCER_R, SHIP_R, WORLD } from "@/games/spacerocks/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Space Rocks diagrams: deep space in world units (1000 × 1000), with the neon vector ship,
 * glowing outline rocks in the game's colours, shots, saucers, aim lines and motion arrows.
 */

type Pt = [number, number];

const MAGENTA = "#ff4fd8";
const CYAN = "#38f2ff";
const LIME = "#a6ff4f";
const GOLD = "#ffd36e";

/** Rock colours by size, as in the game: big magenta, medium cyan, small gold. */
const ROCK: Record<number, string> = { 3: MAGENTA, 2: CYAN, 1: GOLD };

const glow = (c: string) => ({ filter: `drop-shadow(0 0 7px ${c})` });

/** A lumpy outline, the same every render for the same rock. */
function rockPath(
  cx: number,
  cy: number,
  R: number,
  seed: number,
  smooth: boolean,
) {
  let s = seed * 977 + 13;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const n = 11;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.8 + rnd() * 0.28;
    return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k];
  });
  if (!smooth)
    return `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L")}Z`;
  const mid = (i: number) => [
    (pts[i % n][0] + pts[(i + 1) % n][0]) / 2,
    (pts[i % n][1] + pts[(i + 1) % n][1]) / 2,
  ];
  let d = `M${mid(0)[0].toFixed(1)} ${mid(0)[1].toFixed(1)}`;
  for (let i = 1; i <= n; i++)
    d += ` Q${pts[i % n][0].toFixed(1)} ${pts[i % n][1].toFixed(1)} ${mid(i)[0].toFixed(1)} ${mid(i)[1].toFixed(1)}`;
  return d + "Z";
}

function Ship({
  at,
  heading,
  thrust,
}: {
  at: Pt;
  heading: number;
  thrust?: boolean;
}) {
  const R = SHIP_R * 1.45;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${heading})`} style={glow(LIME)}>
      {thrust && (
        <path
          d={`M${-R * 0.62} ${-R * 0.3} L${-R * 2} 0 L${-R * 0.62} ${R * 0.3}`}
          fill="none"
          stroke={GOLD}
          strokeWidth={7}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      <path
        d={`M${R * 1.3} 0 L${-R * 0.9} ${-R * 0.78} L${-R * 0.5} 0 L${-R * 0.9} ${R * 0.78}Z`}
        fill="rgba(166, 255, 79, 0.14)"
        stroke={LIME}
        strokeWidth={8}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function SpaceRocks({ d, alt }: { d: SpaceRocksDiagram; alt: string }) {
  const [wx, wy, ww, wh] = d.window ?? [0, 0, WORLD, WORLD];
  const stars = Array.from({ length: 60 }, (_, i) => {
    const x = (i * 379 + 47) % WORLD;
    const y = (i * 613 + 211) % WORLD;
    return { x, y, r: 1.5 + ((i * 7) % 5) * 0.6 };
  });
  return (
    <Svg
      alt={alt}
      viewBox={`${wx} ${wy} ${ww} ${wh}`}
      maxWidth={Math.min(480, Math.round((ww / wh) * 420))}
    >
      <defs>
        <linearGradient id="sr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05060f" />
          <stop offset="1" stopColor="#0b1030" />
        </linearGradient>
      </defs>
      <rect
        x={wx}
        y={wy}
        width={ww}
        height={wh}
        rx={0}
        fill={"url(#sr-sky)"}
      />
      {stars
          .filter(
            (s) => s.x >= wx && s.x <= wx + ww && s.y >= wy && s.y <= wy + wh,
          )
          .map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#dceeff"
              opacity={0.5}
            />
          ))}
      {d.wrap && (
        <rect
          x={wx + 6}
          y={wy + 6}
          width={ww - 12}
          height={wh - 12}
          rx={0}
          fill="none"
          stroke={CYAN}
          strokeWidth={5}
          strokeDasharray="22 16"
          opacity={0.7}
        />
      )}
      {(d.lines ?? []).map(([a, b], i) => (
        <line
          key={i}
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke={LIME}
          strokeWidth={6}
          strokeDasharray="10 14"
          strokeLinecap="round"
        />
      ))}
      {(d.rocks ?? []).map((r, i) => {
        const R = ROCK_R[r.size];
        const face = ROCK[r.size];
        return (
          <g key={i}>
            <g style={glow(face)}>
              <path
                d={rockPath(r.at[0], r.at[1], R, i + r.size, true)}
                fill={face}
                fillOpacity={0.1}
                stroke={face}
                strokeWidth={Math.max(6, R * 0.09)}
                strokeLinejoin="round"
              />
            </g>
            <path
              d={rockPath(r.at[0], r.at[1], R * 0.6, i + r.size + 3, false)}
              fill="none"
              stroke={face}
              strokeWidth={3}
              opacity={0.45}
            />
            {r.ring && (
              <circle
                cx={r.at[0]}
                cy={r.at[1]}
                r={R + 16}
                fill="none"
                stroke={r.ring === "lime" ? LIME : C.orange}
                strokeWidth={6}
                strokeDasharray="16 12"
              />
            )}
            {r.v && (
              <Arrow
                x1={r.at[0]}
                y1={r.at[1]}
                x2={r.at[0] + r.v[0]}
                y2={r.at[1] + r.v[1]}
                color={C.cream}
                width={7}
              />
            )}
            {r.label && (
              <text
                x={r.at[0]}
                y={r.at[1] + R + 44}
                textAnchor="middle"
                fontSize={40}
                fontWeight={800}
                fill={C.text}
              >
                {r.label}
              </text>
            )}
          </g>
        );
      })}
      {d.saucer &&
        (() => {
          const [x, y] = d.saucer.at;
          const R = SAUCER_R[d.saucer.small ? "small" : "big"];
          const col = d.saucer.small ? MAGENTA : GOLD;
          return (
            <g transform={`translate(${x} ${y})`} style={glow(col)} fill="none" stroke={col} strokeWidth={6} strokeLinejoin="round">
              <path d={`M${-R * 0.5} ${-R * 0.2} A${R * 0.5} ${R * 0.5} 0 0 1 ${R * 0.5} ${-R * 0.2}`} />
              <path
                d={`M${-R * 1.15} ${R * 0.05} L${-R * 0.55} ${-R * 0.2} L${R * 0.55} ${-R * 0.2} L${R * 1.15} ${R * 0.05} L${R * 0.55} ${R * 0.38} L${-R * 0.55} ${R * 0.38}Z`}
                fill={col}
                fillOpacity={0.12}
              />
              {[-2, -1, 0, 1, 2].map((k) => (
                <circle key={k} cx={k * R * 0.4} cy={R * 0.09} r={R * 0.06} fill="#fff" stroke="none" />
              ))}
            </g>
          );
        })()}
      {(d.shots ?? []).map(([x, y], i) =>
        (
          <circle key={i} cx={x} cy={y} r={9} fill="#fff" style={glow(LIME)} />
        ),
      )}
      {d.ship && (
        <Ship
          at={d.ship.at}
          heading={d.ship.heading}
          thrust={d.ship.thrust}
        />
      )}
      {(d.arrows ?? []).map((a, i) => (
        <Arrow
          key={i}
          x1={a.from[0]}
          y1={a.from[1]}
          x2={a.to[0]}
          y2={a.to[1]}
          color={
            a.color === "orange"
                ? C.orange
                : a.color === "cream"
                  ? C.cream
                  : LIME}
          width={8}
        />
      ))}
    </Svg>
  );
}
