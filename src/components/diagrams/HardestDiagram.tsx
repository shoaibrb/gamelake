import type { HardestDiagram } from "@/content/articles/types";
import type { ReactNode } from "react";
import { buildLevel, orbAt, HALF, ORB_R, WALL, START, CHECK, FINISH, type Mover } from "@/games/hardest/engine";
import { LEVELS } from "@/games/hardest/levels";
import { Svg } from "./Diagram";

/*
 * The Hardest Game's levels drawn from the game's own data (levels.ts + engine.ts), seen from the top like the game:
 * navy steel walls with cyan lips, metal floor plates, green pads, the gold finish, blue orbs (their dashed routes with
 * `paths`), gold coins, the red cube and red ghost cubes for fails. Orbs stand where they are at step `at`.
 */
const T = 26;
const CYAN = "#4fd1ff";
const RED = "#ff4d5e";
const GOLD = "#ffd27a";

export function Hardest({ d, alt }: { d: HardestDiagram; alt: string }) {
  const def = LEVELS.find((l) => l.id === d.level) ?? LEVELS[0];
  const lv = buildLevel(def);
  const [x0, y0, x1, y1] = d.crop ?? [0, 0, lv.w - 1, lv.h - 1];
  const w = (x1 - x0 + 1) * T;
  const h = (y1 - y0 + 1) * T;
  const X = (x: number) => (x - x0) * T;
  const Y = (y: number) => (y - y0) * T;
  const uid = `hg${def.id}${x0}${y0}${x1}${y1}`;
  const tiles: ReactNode[] = [];
  const lips: string[] = [];
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const k = lv.grid[y * lv.w + x];
      if (k === WALL) {
        // a cyan lip on every side that meets the floor
        const open = (tx: number, ty: number) => tx >= 0 && ty >= 0 && tx < lv.w && ty < lv.h && lv.grid[ty * lv.w + tx] !== WALL;
        if (open(x, y - 1)) lips.push(`M${X(x)} ${Y(y)}h${T}`);
        if (open(x, y + 1)) lips.push(`M${X(x)} ${Y(y + 1)}h${T}`);
        if (open(x - 1, y)) lips.push(`M${X(x)} ${Y(y)}v${T}`);
        if (open(x + 1, y)) lips.push(`M${X(x + 1)} ${Y(y)}v${T}`);
        continue;
      }
      const odd = (x + y) % 2 === 1;
      const fill = k === START || k === CHECK ? (odd ? "#1f9e63" : "#24ad6d") : k === FINISH ? (odd ? "#d9a933" : "#e6b840") : odd ? "#3a4b66" : "#41536f";
      tiles.push(<rect key={`${x},${y}`} x={X(x)} y={Y(y)} width={T} height={T} fill={fill} />);
    }
  const at = d.at ?? 0;
  const route = (m: Mover) => {
    if (m.k === "line") return <path d={`M${X(m.a[0])} ${Y(m.a[1])}L${X(m.b[0])} ${Y(m.b[1])}`} />;
    if (m.k === "orbit") return <circle cx={X(m.c[0])} cy={Y(m.c[1])} r={m.r * T} />;
    return <path d={`M${m.pts.map((p) => `${X(p[0])} ${Y(p[1])}`).join("L")}Z`} />;
  };
  // one dashed route per distinct path (the orbs of a ring or loop share one)
  const seen = new Set<string>();
  const routes = (d.paths ? def.orbs : []).filter((m) => {
    const key = m.k === "orbit" ? `o${m.c}${m.r}` : m.k === "line" ? `l${m.a}${m.b}` : `p${m.pts.join(";")}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const cube = (x: number, y: number, ghost: boolean, key: string) => {
    const s = HALF * 2 * T * 1.12;
    return ghost ? (
      <rect key={key} x={X(x) - s / 2} y={Y(y) - s / 2} width={s} height={s} rx={4} fill="none" stroke={RED} strokeWidth={2} strokeDasharray="4 3" opacity={0.85} />
    ) : (
      <g key={key}>
        <rect x={X(x) - s / 2} y={Y(y) - s / 2} width={s} height={s} rx={5} fill={RED} stroke="#7d1522" strokeWidth={2} />
        <rect x={X(x) - s / 2 + 3} y={Y(y) - s / 2 + 3} width={s - 6} height={s * 0.3} rx={3} fill="#ff8a96" opacity={0.7} />
        <circle cx={X(x) + s * 0.12} cy={Y(y) - s * 0.05} r={2.4} fill="#fff" />
        <circle cx={X(x) + s * 0.32} cy={Y(y) - s * 0.05} r={2.4} fill="#fff" />
        <circle cx={X(x) + s * 0.15} cy={Y(y) - s * 0.05} r={1.2} fill="#14060a" />
        <circle cx={X(x) + s * 0.35} cy={Y(y) - s * 0.05} r={1.2} fill="#14060a" />
      </g>
    );
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(720, w * 1.25)}>
      <defs>
        <radialGradient id={`${uid}o`} cx="0.35" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#e6f6ff" />
          <stop offset="0.35" stopColor="#5fb8ff" />
          <stop offset="1" stopColor="#1546c8" />
        </radialGradient>
        <pattern id={`${uid}w`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="#0c1730" />
          <rect width="2" height="10" fill="#13234a" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${uid}w)`} />
      {tiles}
      <path d={lips.join("")} stroke={CYAN} strokeWidth={2.5} strokeLinecap="round" opacity={0.9} />
      <g fill="none" stroke="#9fd8ff" strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="5 5">
        {routes.map((m, i) => (
          <g key={i}>{route(m)}</g>
        ))}
      </g>
      {(d.route ?? []).length > 1 && (
        <path
          d={`M${d.route!.map((p) => `${X(p[0])} ${Y(p[1])}`).join("L")}`}
          fill="none"
          stroke={RED}
          strokeWidth={2.4}
          strokeDasharray="7 5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.85}
        />
      )}
      {def.coins.map((c, i) => (
        <g key={`c${i}`}>
          <circle cx={X(c[0])} cy={Y(c[1])} r={T * 0.27} fill={GOLD} stroke="#a8741a" strokeWidth={2} />
          <circle cx={X(c[0]) - 2} cy={Y(c[1]) - 2} r={T * 0.08} fill="#fff6d8" />
        </g>
      ))}
      {(d.marks ?? []).map((p, i) => cube(p[0], p[1], true, `m${i}`))}
      {def.orbs.map((m, i) => {
        const [ox, oy] = orbAt(m, at);
        if (ox < x0 - 1 || ox > x1 + 2 || oy < y0 - 1 || oy > y1 + 2) return null;
        return <circle key={`o${i}`} cx={X(ox)} cy={Y(oy)} r={ORB_R * T * 1.45} fill={`url(#${uid}o)`} stroke="#0b2a7a" strokeWidth={1.5} />;
      })}
      {(d.rings ?? []).map((p, i) => (
        <circle key={`r${i}`} cx={X(p[0])} cy={Y(p[1])} r={T * 0.62} fill="none" stroke={GOLD} strokeWidth={2.5} />
      ))}
      {d.player && cube(d.player[0], d.player[1], false, "p")}
      {(d.labels ?? []).map((l, i) => (
        <text
          key={`t${i}`}
          x={X(l.x)}
          y={Y(l.y)}
          textAnchor="middle"
          fontSize={13}
          fontWeight={700}
          fill="#fff"
          stroke="#070c18"
          strokeWidth={4}
          paintOrder="stroke"
        >
          {l.text}
        </text>
      ))}
    </Svg>
  );
}
