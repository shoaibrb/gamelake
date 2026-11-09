import ClipperLib from "clipper-lib";
import type { LakeGolfDiagram } from "@/content/articles/types";
import { LILY_LAKE } from "@/games/minigolf/lake/course";
import { SAIL_OFF, LOG_LEN, LOG_R, ANG, BALL_R, CUP_R, POST_R, POW, millAt, moverAt, roll, type Hole } from "@/games/minigolf/lake/engine";
import { C, Svg } from "./Diagram";

const S = 24; // px per course unit
const RAIL = 0.38;
const K = 1000;

type Pt = { X: number; Y: number };

function offsets(h: Hole, d: (w: number) => number, only?: (k: string) => boolean): Pt[][] {
  const all: Pt[][] = [];
  for (const pc of h.pieces) {
    if (only && !only(pc.kind ?? "felt")) continue;
    const co = new ClipperLib.ClipperOffset(2, 0.01 * K);
    co.AddPath(
      pc.pts.map(([x, y]) => ({ X: Math.round(x * K), Y: Math.round(y * K) })),
      ClipperLib.JoinType.jtRound,
      ClipperLib.EndType.etOpenRound,
    );
    const out = new ClipperLib.Paths();
    co.Execute(out, d(pc.w ?? 3.2) * K);
    all.push(...out);
  }
  const c = new ClipperLib.Clipper();
  c.AddPaths(all, ClipperLib.PolyType.ptSubject, true);
  const res = new ClipperLib.Paths();
  c.Execute(ClipperLib.ClipType.ctUnion, res, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return res;
}

/**
 * A hole of the 3D Lake Course seen from above, drawn from the game's own course data (rails, greens,
 * bridges, mills, logs). Putts are rolled with the game's engine, so a line drawn here is where the
 * ball goes in the game.
 */
export function LakeGolf({ d, alt }: { d: LakeGolfDiagram; alt: string }) {
  const h = LILY_LAKE[d.hole - 1];
  const tick = d.tick ?? 0;
  const [y0, y1] = d.crop ? [h.tee.y + d.crop[0], h.tee.y + d.crop[1]] : [h.minY - RAIL - 0.6, h.maxY + RAIL + 0.6];
  const x0 = h.minX - RAIL - 0.8;
  const x1 = h.maxX + RAIL + 0.8;
  const W = (x1 - x0) * S;
  const H = (y1 - y0) * S;
  const X = (x: number) => (x - x0) * S;
  const Y = (y: number) => (y1 - y) * S;
  const pathOf = (polys: Pt[][]) => polys.map((p) => "M" + p.map((q) => `${X(q.X / K).toFixed(1)},${Y(q.Y / K).toFixed(1)}`).join("L") + "Z").join("");
  const outer = pathOf(offsets(h, (w) => w / 2 + RAIL));
  const felt = pathOf(offsets(h, (w) => w / 2, (k) => k === "felt"));
  const bridge = pathOf(offsets(h, (w) => w / 2, (k) => k === "bridge"));
  const ice = pathOf(offsets(h, (w) => w / 2, (k) => k === "ice"));
  const green = pathOf(offsets(h, (w) => w / 2));
  const tone = (t?: string) => (t === "bad" ? C.orange : t === "plain" ? C.text : C.lime);
  const shots = (d.shots ?? []).map((sh) => {
    const fx = h.tee.x + (sh.from?.[0] ?? 0);
    const fy = h.tee.y + (sh.from?.[1] ?? 0);
    const a = Math.round(((((sh.angle % 360) + 360) % 360) / 360) * ANG) % ANG;
    const r = roll(h, fx, fy, { a, p: Math.max(1, Math.round((sh.power / 100) * POW)), t: sh.tick ?? tick }, true, true);
    return { r, fx, fy, tone: sh.tone };
  });
  return (
    <Svg alt={alt} viewBox={`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`} maxWidth={d.maxWidth ?? Math.min(420, Math.round(W * 1.15))}>
      <defs>
        <pattern id={`lg-water-${d.hole}`} width="48" height="24" patternUnits="userSpaceOnUse">
          <rect width="48" height="24" fill="#2bb3d6" />
          <path d="M6 12q6-4 12 0" stroke="#ffffff" strokeOpacity=".3" strokeWidth="2" fill="none" strokeLinecap="round" />
        </pattern>
        <pattern id={`lg-felt-${d.hole}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#5fd04f" />
          <rect width="24" height="12" fill="#69d959" />
        </pattern>
        <clipPath id={`lg-in-${d.hole}`}>
          <path d={green} />
        </clipPath>
        <pattern id={`lg-plank-${d.hole}`} width="24" height="10" patternUnits="userSpaceOnUse">
          <rect width="24" height="10" fill="#c98a4f" />
          <rect y="8.5" width="24" height="1.5" fill="#9a6232" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#lg-water-${d.hole})`} rx="14" />
      <path d={outer} fill="#fff1d6" stroke="#d9a46b" strokeWidth="2" />
      {bridge && <path d={bridge} fill={`url(#lg-plank-${d.hole})`} />}
      {ice && <path d={ice} fill="#8fd3e6" />}
      <path d={felt} fill={`url(#lg-felt-${d.hole})`} />
      {/* slopes: chevrons pointing uphill */}
      {h.segs
        .filter((s) => s.ha !== s.hb)
        .map((s, i) => {
          const up = s.hb > s.ha ? 1 : -1;
          const cx = (s.ax + s.bx) / 2;
          const cy = (s.ay + s.by) / 2;
          const ang = (Math.atan2(-s.uy * up, s.ux * up) * 180) / Math.PI;
          return (
            <g key={`sl${i}`} transform={`translate(${X(cx)},${Y(cy)}) rotate(${ang})`} opacity=".55">
              {[-14, 0, 14].map((o) => (
                <path key={o} d={`M${o - 5},-8 L${o + 4},0 L${o - 5},8`} stroke="#2f8f3a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              ))}
            </g>
          );
        })}
      <g clipPath={`url(#lg-in-${d.hole})`}>
        {(h.sand ?? []).map((c, i) => (
          <circle key={`s${i}`} cx={X(c.x)} cy={Y(c.y)} r={c.r * S} fill="#f3d899" />
        ))}
        {(h.ponds ?? []).map((c, i) => (
          <circle key={`p${i}`} cx={X(c.x)} cy={Y(c.y)} r={c.r * S} fill="#2fb6da" stroke="#c9b48a" strokeWidth="3" />
        ))}
      </g>
      {h.padsC.map((p, i) => (
        <g key={`pd${i}`} transform={`translate(${X(p.x)},${Y(p.y)}) rotate(${(Math.atan2(-p.uy, p.ux) * 180) / Math.PI})`}>
          <circle r={p.r * S} fill="#ffb020" />
          <path d="M-8,-8 L2,0 L-8,8 M2,-8 L12,0 L2,8" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {(h.boxes ?? []).map((q, i) => (
        <g key={`b${i}`} transform={`translate(${X(q.x)},${Y(q.y)})`}>
          <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#ff9a3d" stroke="#fff" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">
            ?
          </text>
        </g>
      ))}
      {h.tubesC.map((tb, i) => {
        // the two hollow logs as the physics has them: the way in beyond its opening at a, the way out behind b
        const log = (px: number, py: number, dx: number, dy: number, key: string) => {
          const cx = px + dx * (LOG_LEN / 2 + 0.02);
          const cy = py + dy * (LOG_LEN / 2 + 0.02);
          const nx = -dy,
            ny = dx;
          const pts = [
            [LOG_LEN / 2, LOG_R],
            [LOG_LEN / 2, -LOG_R],
            [-LOG_LEN / 2, -LOG_R],
            [-LOG_LEN / 2, LOG_R],
          ].map(([u, n]) => `${X(cx + dx * u + nx * n).toFixed(1)},${Y(cy + dy * u + ny * n).toFixed(1)}`);
          const o1 = `${X(px + nx * LOG_R * 0.8).toFixed(1)},${Y(py + ny * LOG_R * 0.8).toFixed(1)}`;
          const o2 = `${X(px - nx * LOG_R * 0.8).toFixed(1)},${Y(py - ny * LOG_R * 0.8).toFixed(1)}`;
          return (
            <g key={key}>
              <polygon points={pts.join(" ")} fill="#9a6232" stroke="#5c3818" strokeWidth="2" strokeLinejoin="round" />
              <polyline points={`${o1} ${o2}`} stroke="#2a190d" strokeWidth="5" strokeLinecap="round" />
            </g>
          );
        };
        return (
          <g key={`t${i}`}>
            <path d={`M${X(tb.a.x)},${Y(tb.a.y)} Q${X((tb.a.x + tb.b.x) / 2)},${Y(Math.max(tb.a.y, tb.b.y) + 2)} ${X(tb.b.x)},${Y(tb.b.y)}`} stroke="#9a6232" strokeWidth="2" strokeDasharray="2 6" fill="none" strokeLinecap="round" opacity=".8" />
            {log(tb.a.x, tb.a.y, tb.vx, tb.vy, "in")}
            {log(tb.b.x, tb.b.y, -tb.ux, -tb.uy, "out")}
          </g>
        );
      })}
      {h.millsC.map((m, i) => {
        const nx = -m.uy;
        const ny = m.ux;
        const off = m.gap / 2 + m.side / 2;
        const block = millAt(m, tick).block;
        const rect = (cx: number, cy: number, hu: number, hn: number, fill: string, key: string) => {
          const pts = [
            [hu, hn],
            [hu, -hn],
            [-hu, -hn],
            [-hu, hn],
          ].map(([u, n]) => `${X(cx + m.ux * u + nx * n).toFixed(1)},${Y(cy + m.uy * u + ny * n).toFixed(1)}`);
          return <polygon key={key} points={pts.join(" ")} fill={fill} stroke="#9e3a35" strokeWidth="2" strokeLinejoin="round" />;
        };
        return (
          <g key={`m${i}`}>
            {rect(m.x + nx * off, m.y + ny * off, 0.55, m.side / 2, "#e8414f", "a")}
            {rect(m.x - nx * off, m.y - ny * off, 0.55, m.side / 2, "#e8414f", "b")}
            {block ? rect(m.x - m.ux * SAIL_OFF, m.y - m.uy * SAIL_OFF, 0.06, m.gap / 2, "#ffffff", "c") : null}
          </g>
        );
      })}
      {(h.movers ?? []).map((mv, i) => {
        const p = moverAt(mv, tick);
        return <rect key={`mv${i}`} x={X(p.x - mv.hx)} y={Y(p.y + mv.hy)} width={mv.hx * 2 * S} height={mv.hy * 2 * S} rx={mv.hy * S} fill="#9a6232" stroke="#5c3818" strokeWidth="2" />;
      })}
      {(h.posts ?? []).map((p, i) => (
        <g key={`po${i}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={POST_R * S} fill="#e8414f" />
          <circle cx={X(p.x)} cy={Y(p.y)} r={POST_R * S * 0.55} fill="#fff" />
        </g>
      ))}
      <rect x={X(h.tee.x) - 13} y={Y(h.tee.y) - 10} width="26" height="20" rx="3" fill="#3fa83a" />
      <circle cx={X(h.cup.x)} cy={Y(h.cup.y)} r={CUP_R * S} fill="#0f2a1d" />
      <line x1={X(h.cup.x)} y1={Y(h.cup.y)} x2={X(h.cup.x)} y2={Y(h.cup.y) - 34} stroke="#fff" strokeWidth="2.5" />
      <path d={`M${X(h.cup.x)},${Y(h.cup.y) - 34} l18,6 l-18,6z`} fill="#ff4f5e" />
      {shots.map(({ r, fx, fy, tone: tn }, i) => {
        const path = r.path!;
        const n = path.length / 2;
        // one line per stretch on the green: a jump through a hollow log starts a new line (the arc shows it)
        const parts: string[][] = [[]];
        let lx = path[0],
          ly = path[1];
        for (let k = 0; k < n; k++) {
          const x = path[k * 2],
            y = path[k * 2 + 1];
          if (Math.hypot(x - lx, y - ly) > 0.8) parts.push([]);
          lx = x;
          ly = y;
          if (k % 4 === 0 || k === n - 1) parts[parts.length - 1].push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
        }
        parts[parts.length - 1].push(`${X(r.x).toFixed(1)},${Y(r.y).toFixed(1)}`);
        const col = tone(tn);
        return (
          <g key={`sh${i}`}>
            {parts.map((pts, j) => (
              <g key={j}>
                <polyline points={pts.join(" ")} fill="none" stroke={C.ink} strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
                <polyline points={pts.join(" ")} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
              </g>
            ))}
            {r.result !== "cup" && <circle cx={X(r.x)} cy={Y(r.y)} r={BALL_R * S + 6} fill="none" stroke={col} strokeWidth="3" />}
            <circle cx={X(fx)} cy={Y(fy)} r={BALL_R * S + 1} fill="#fff" stroke={C.ink} strokeOpacity=".4" strokeWidth="1.5" />
          </g>
        );
      })}
    </Svg>
  );
}
