import type { GolfDiagram } from "@/content/articles/types";
import {
  ANG,
  BALL_R,
  COLS,
  CUP_R,
  K,
  LOG_R,
  POST_R,
  POW,
  dcos,
  dsin,
  level,
  logEnds,
  millAngle,
  roll,
} from "@/games/minigolf/engine";
import { C, Svg } from "./Diagram";

const SURF = ["#7fd15a", "#d9a466", "#c9c2b2"];
const SURF_ALT = ["#74c650", "#cf9a5b", "#bdb5a4"];
const S = 40; // px per tile

/**
 * A Mini Golf hole from the game itself (same map, same physics). Putts are rolled with the game's
 * engine, so a bank shot drawn here is exactly where the ball goes in the game.
 */
export function Golf({ d, alt }: { d: GolfDiagram; alt: string }) {
  const lv = level(d.hole);
  const [r0, r1] = d.rows ?? [0, 11];
  const tick = d.tick ?? 0;
  const h = r1 - r0 + 1;
  const tone = (t?: string) =>
    t === "bad" ? C.orange : t === "plain" ? C.text : C.lime;
  const tiles: React.ReactNode[] = [];
  for (let r = r0; r <= r1; r++)
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      const k = lv.kind[i];
      const x = c * S;
      const y = (r - r0) * S;
      if (k === K.Water) continue;
      if (k === K.Wall) {
        tiles.push(
          <rect
            key={i}
            x={x + 1}
            y={y + 1}
            width={S - 2}
            height={S - 2}
            rx={7}
            fill="#8d9ea4"
            stroke="#4f5d63"
            strokeWidth={2}
          />,
        );
        continue;
      }
      const fill =
        k === K.Sand ? "#f2d690" : (r % 2 ? SURF_ALT : SURF)[lv.surf[i]];
      tiles.push(
        <rect
          key={i}
          x={x}
          y={y}
          width={S + 0.5}
          height={S + 0.5}
          fill={fill}
        />,
      );
      const sl = lv.slope[i];
      if (sl) {
        const rot = [0, -90, 0, 90, 180][sl];
        tiles.push(
          <g
            key={`s${i}`}
            transform={`translate(${x + S / 2} ${y + S / 2}) rotate(${rot})`}
            opacity={0.7}
          >
            <path
              d="M-9 -8 L1 0 L-9 8 M2 -8 L12 0 L2 8"
              fill="none"
              stroke="#ffffff"
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>,
        );
      }
    }
  const Y = (y: number) => (y - r0) * S;
  const shots = (d.shots ?? []).map((s, n) => {
    const from = s.from ? { x: s.from[0], y: s.from[1] } : lv.tee;
    const a = Math.round((((s.angle % 360) + 360) % 360) * (ANG / 360)) % ANG;
    const p = Math.max(1, Math.min(POW, Math.round((s.power / 100) * POW)));
    const r = roll(lv, from.x, from.y, { a, p, t: s.tick ?? tick }, true);
    const path = r.path!;
    let dpath = "";
    for (let k = 0; k * 2 + 1 < path.length; k += 3)
      dpath += `${k ? "L" : "M"}${(path[k * 2] * S).toFixed(1)} ${Y(path[k * 2 + 1]).toFixed(1)}`;
    dpath += `L${(r.x * S).toFixed(1)} ${Y(r.y).toFixed(1)}`;
    return { n, d: dpath, from, end: r, col: tone(s.tone) };
  });
  return (
    <Svg
      alt={alt}
      viewBox={`-6 -6 ${COLS * S + 12} ${h * S + 12}`}
      maxWidth={360}
    >
      <rect
        x={-6}
        y={-6}
        width={COLS * S + 12}
        height={h * S + 12}
        rx={14}
        fill={C.deep}
      />
      {tiles}
      {/* cup and flag */}
      {lv.cup.y >= r0 && lv.cup.y <= r1 + 1 && (
        <g>
          <circle
            cx={lv.cup.x * S}
            cy={Y(lv.cup.y)}
            r={(CUP_R + 0.05) * S}
            fill="#eef6ee"
            opacity={0.7}
          />
          <circle
            cx={lv.cup.x * S}
            cy={Y(lv.cup.y)}
            r={CUP_R * S}
            fill="#0d2a24"
          />
          <path
            d={`M${lv.cup.x * S} ${Y(lv.cup.y)} V${Y(lv.cup.y) - 36}`}
            stroke={C.text}
            strokeWidth={2.5}
          />
          <path
            d={`M${lv.cup.x * S} ${Y(lv.cup.y) - 36} L${lv.cup.x * S + 20} ${Y(lv.cup.y) - 30} L${lv.cup.x * S} ${Y(lv.cup.y) - 23}Z`}
            fill={C.lime}
          />
        </g>
      )}
      {lv.posts.map((p, i) => (
        <circle
          key={i}
          cx={p.x * S}
          cy={Y(p.y)}
          r={POST_R * S}
          fill="#ff7aa8"
          stroke="#c2275f"
          strokeWidth={2}
        />
      ))}
      {lv.logs.map((l, i) => {
        const e = logEnds(l, tick);
        return (
          <path
            key={i}
            d={`M${e.ax * S} ${Y(e.ay)} L${e.bx * S} ${Y(e.by)}`}
            stroke="#a8692f"
            strokeWidth={LOG_R * 2 * S}
            strokeLinecap="round"
          />
        );
      })}
      {lv.mills.map((m, i) => {
        const { a } = millAngle(m, tick);
        return (
          <g key={i}>
            {Array.from({ length: m.arms }, (_, k) => {
              const t = a + (k * Math.PI * 2) / m.arms;
              return (
                <path
                  key={k}
                  d={`M${m.x * S} ${Y(m.y)} L${(m.x + dcos(t) * m.len) * S} ${Y(m.y + dsin(t) * m.len)}`}
                  stroke={C.cream}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={m.x * S} cy={Y(m.y)} r={9} fill={C.orange} />
          </g>
        );
      })}
      {(d.lines ?? []).map((l, i) => (
        <path
          key={i}
          d={l.pts
            .map(([x, y], k) => `${k ? "L" : "M"}${x * S} ${Y(y)}`)
            .join("")}
          fill="none"
          stroke={tone(l.tone)}
          strokeWidth={2.5}
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      ))}
      {shots.map((s) => (
        <g key={s.n}>
          <path
            d={s.d}
            fill="none"
            stroke={C.ink}
            strokeOpacity={0.35}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={s.d}
            fill="none"
            stroke={s.col}
            strokeWidth={3.5}
            strokeDasharray="2 8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {s.end.result === "water" && (
            <circle
              cx={s.end.x * S}
              cy={Y(s.end.y)}
              r={10}
              fill="none"
              stroke={C.orange}
              strokeWidth={3}
            />
          )}
          {s.end.result === "stop" && (
            <circle
              cx={s.end.x * S}
              cy={Y(s.end.y)}
              r={BALL_R * S}
              fill="#ffffff"
              opacity={0.6}
            />
          )}
        </g>
      ))}
      {(d.marks ?? []).map((m, i) => (
        <circle
          key={i}
          cx={m.at[0] * S}
          cy={Y(m.at[1])}
          r={13}
          fill="none"
          stroke={tone(m.tone)}
          strokeWidth={3}
        />
      ))}
      {/* the ball where each putt starts (the tee if none is given) */}
      {(shots.length ? shots.map((s) => s.from) : [lv.tee]).map((p, i) => (
        <g key={`b${i}`}>
          <ellipse
            cx={p.x * S + 1.5}
            cy={Y(p.y) + 3}
            rx={BALL_R * S}
            ry={BALL_R * S * 0.8}
            fill="#03161d"
            opacity={0.35}
          />
          <circle
            cx={p.x * S}
            cy={Y(p.y)}
            r={BALL_R * S}
            fill="#ffffff"
            stroke="#c9d1cc"
            strokeWidth={1}
          />
        </g>
      ))}
    </Svg>
  );
}
