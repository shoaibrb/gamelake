import type { SpaceRocksDiagram } from "@/content/articles/types";
import { ROCK_R, SAUCER_R, SHIP_R, WORLD } from "@/games/spacerocks/engine";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Space Rocks diagrams: the night sky in world units (1000 × 1000), with Hops' lily-pad ship,
 * rocks in the game's colours, shots, saucers, aim lines and motion arrows.
 */

type Pt = [number, number];

/** Rock colours by size, as in the game: face, shade, highlight. */
const ROCK: Record<number, [string, string, string]> = {
  3: ["#9C8FC4", "#6D5F9C", "#C2B8E6"],
  2: ["#B49A86", "#7F6656", "#D8C2AF"],
  1: ["#E2B866", "#A97F2C", "#F7DA98"],
};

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
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${heading})`}>
      {thrust && (
        <>
          <path
            d={`M${-R * 0.75} ${-R * 0.42} Q${-R * 2.4} 0 ${-R * 0.75} ${R * 0.42}Z`}
            fill="#FFB52E"
          />
          <path
            d={`M${-R * 0.75} ${-R * 0.24} Q${-R * 1.7} 0 ${-R * 0.75} ${R * 0.24}Z`}
            fill={C.lime}
          />
        </>
      )}
      <circle r={R} cy={R * 0.12} fill="#3E9A3A" />
      <path
        d={`M0 0 L${-R * Math.cos(0.35)} ${-R * Math.sin(0.35)} A${R} ${R} 0 1 1 ${-R * Math.cos(0.35)} ${R * Math.sin(0.35)}Z`}
        fill="#6FC653"
      />
      <path
        d={`M${R * 1.45} 0 L${R * 0.82} ${-R * 0.3} L${R * 0.82} ${R * 0.3}Z`}
        fill="#FFF8EA"
      />
      <ellipse cx={-R * 0.08} rx={R * 0.5} ry={R * 0.42} fill="#8BD86A" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={R * 0.34} cy={s * R * 0.24} r={R * 0.14} fill="#fff" />
          <circle cx={R * 0.39} cy={s * R * 0.24} r={R * 0.07} fill="#06151e" />
        </g>
      ))}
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
          <stop offset="0" stopColor="#0c1838" />
          <stop offset="0.6" stopColor="#17305c" />
          <stop offset="1" stopColor="#1a4a6a" />
        </linearGradient>
      </defs>
      <rect
        x={wx}
        y={wy}
        width={ww}
        height={wh}
        rx={Math.min(ww, wh) * 0.04}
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
              fill="#FFF8EA"
              opacity={0.6}
            />
          ))}
      {d.wrap && (
        <rect
          x={wx + 6}
          y={wy + 6}
          width={ww - 12}
          height={wh - 12}
          rx={Math.min(ww, wh) * 0.035}
          fill="none"
          stroke={C.ripple}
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
          stroke={C.lime}
          strokeWidth={6}
          strokeDasharray="10 14"
          strokeLinecap="round"
        />
      ))}
      {(d.rocks ?? []).map((r, i) => {
        const R = ROCK_R[r.size];
        const [face, dark, light] = ROCK[r.size];
        return (
          <g key={i}>
            {(
              <>
                <path
                  d={rockPath(
                    r.at[0] + R * 0.06,
                    r.at[1] + R * 0.12,
                    R,
                    i + r.size,
                    true,
                  )}
                  fill={dark}
                />
                <path
                  d={rockPath(r.at[0], r.at[1], R, i + r.size, true)}
                  fill={face}
                />
                <ellipse
                  cx={r.at[0] - R * 0.28}
                  cy={r.at[1] - R * 0.36}
                  rx={R * 0.5}
                  ry={R * 0.3}
                  fill={light}
                  opacity={0.55}
                />
                <circle
                  cx={r.at[0] + R * 0.25}
                  cy={r.at[1] + R * 0.2}
                  r={R * 0.2}
                  fill={dark}
                  opacity={0.55}
                />
              </>
            )}
            {r.ring && (
              <circle
                cx={r.at[0]}
                cy={r.at[1]}
                r={R + 16}
                fill="none"
                stroke={r.ring === "lime" ? C.lime : C.orange}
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
          return (
            <g transform={`translate(${x} ${y})`}>
              <path
                d={`M${-R * 0.55} ${-R * 0.25} A${R * 0.55} ${R * 0.55} 0 0 1 ${R * 0.55} ${-R * 0.25}Z`}
                fill="#8FE8FF"
              />
              <ellipse
                cy={R * 0.12}
                rx={R * 1.15}
                ry={R * 0.42}
                fill={d.saucer.small ? "#C2275F" : "#5A2DB0"}
              />
              <ellipse
                rx={R * 1.15}
                ry={R * 0.4}
                fill={d.saucer.small ? "#FF7AA8" : "#A673FF"}
              />
              {[-2, -1, 0, 1, 2].map((k) => (
                <circle
                  key={k}
                  cx={k * R * 0.42}
                  cy={R * 0.05}
                  r={R * 0.09}
                  fill="#FFE36B"
                />
              ))}
            </g>
          );
        })()}
      {(d.shots ?? []).map(([x, y], i) =>
        (
          <circle key={i} cx={x} cy={y} r={9} fill={C.lime} />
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
                  : C.lime}
          width={8}
        />
      ))}
    </Svg>
  );
}
