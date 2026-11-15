import ClipperLib from "clipper-lib";
import type { LakeGolfDiagram } from "@/content/articles/types";
import { COURSES } from "@/games/minigolf/lake/courses";
import { LILY_LAKE } from "@/games/minigolf/lake/course";
import { chasmCuts, clip, pieceOutline, type Poly } from "@/games/minigolf/lake/outline";
import {
  SAIL_OFF,
  LOG_LEN,
  LOG_R,
  ANG,
  BALL_R,
  CUP_R,
  POST_R,
  POW,
  SPIN_HW,
  HUB_R,
  dirDeg,
  millAt,
  moverAt,
  roll,
  spinAt,
  topAt,
  type Hole,
} from "@/games/minigolf/lake/engine";
import { C, Svg } from "./Diagram";

const S = 24; // px per course unit
const RAIL = 0.38;
const K = 1000;

type Pt = { X: number; Y: number };

function offsets(h: Hole, d: (w: number) => number, only?: (k: string) => boolean): Pt[][] {
  const all: Poly[] = [];
  for (const pc of h.pieces) {
    if (only && !only(pc.kind ?? "felt")) continue;
    all.push(...pieceOutline(pc, d(pc.w ?? 3.2)));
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
  const course = d.course ?? "lily";
  const frost = course === "frost";
  const garden = course === "garden";
  const neon = course === "neon";
  // the big-field courses share the banded surround (rock, snow cliffs, hedge) and their own pieces
  const canyon = course === "canyon" || frost || garden || neon;
  // "lily" in the guides is still Lily Lake's old 18 holes; "garden" is Hedgerow Park (course id "lily" in the game)
  const h = (course === "lily" ? LILY_LAKE : COURSES[garden ? "lily" : course].holes)[d.hole - 1];
  const id = `${course}-${d.hole}`;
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
  // levels: the flat pieces grouped by height, and each ramp on its own, drawn from the lowest up
  const levels = h.levels
    ? (() => {
        const groups: { z: number; pcs: typeof h.pieces }[] = [];
        for (const pc of h.pieces) {
          const zs = pc.pts.map((q) => q[2] ?? 0);
          const flat = zs.every((z) => z === zs[0]);
          const z = flat ? zs[0] : Math.max(...zs) - 0.01;
          const g = flat ? groups.find((q) => q.z === z) : undefined;
          if (g) g.pcs.push(pc);
          else groups.push({ z, pcs: [pc] });
        }
        groups.sort((a, b) => a.z - b.z);
        const zs = groups.map((g) => g.z);
        const lo = Math.min(...zs);
        const span = Math.max(...zs) - lo || 1;
        const sub = (pcs: typeof h.pieces) => ({ ...h, pieces: pcs }) as Hole;
        return groups.map((g) => ({
          outer: pathOf(offsets(sub(g.pcs), (w) => w / 2 + RAIL)),
          inner: pathOf(offsets(sub(g.pcs), (w) => w / 2)),
          shade: 0.22 * ((g.z - lo) / span),
        }));
      })()
    : null;
  // a chasm cuts the green and its rail: draw it over both (only where the course is)
  const cutPolys = chasmCuts(h);
  const cuts = cutPolys.length
    ? pathOf(clip(cutPolys, offsets(h, (w) => w / 2 + RAIL), ClipperLib.ClipType.ctIntersection).map((e) => e.outer))
    : "";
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
        {canyon ? (
          <pattern id={`lg-water-${id}`} width="96" height="40" patternUnits="userSpaceOnUse">
            <rect width="96" height="40" fill={neon ? "#0d0726" : garden ? "#2f6b2c" : frost ? "#6b7c8f" : "#b5532f"} />
            <rect y="8" width="96" height="9" fill={neon ? "#160d38" : garden ? "#3a7d35" : frost ? "#7d8ea1" : "#c4623a"} />
            <rect y="27" width="96" height="6" fill={neon ? "#241452" : garden ? "#285e26" : frost ? "#eef4fb" : "#a94a2a"} />
          </pattern>
        ) : (
          <pattern id={`lg-water-${id}`} width="48" height="24" patternUnits="userSpaceOnUse">
            <rect width="48" height="24" fill="#2bb3d6" />
            <path d="M6 12q6-4 12 0" stroke="#ffffff" strokeOpacity=".3" strokeWidth="2" fill="none" strokeLinecap="round" />
          </pattern>
        )}
        <pattern id={`lg-felt-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={frost ? "#e6f0f9" : neon ? "#2a1a5e" : garden ? "#5fc94c" : canyon ? "#79ad4f" : "#5fd04f"} />
          <rect width="12" height="24" fill={frost ? "#d6e5f2" : neon ? "#32216c" : garden ? "#6cd65a" : canyon ? "#86ba5a" : "#69d959"} />
        </pattern>
        <clipPath id={`lg-in-${id}`}>
          <path d={green} />
        </clipPath>
        <pattern id={`lg-plank-${id}`} width="24" height="10" patternUnits="userSpaceOnUse">
          <rect width="24" height="10" fill="#c98a4f" />
          <rect y="8.5" width="24" height="1.5" fill="#9a6232" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#lg-water-${id})`} rx="14" />
      {levels ? (
        // a hole with levels: lowest first, each level with a shadow under it, its rail and its turf (higher is lighter)
        levels.map((lv, i) => (
          <g key={`lv${i}`}>
            <path d={lv.outer} fill="#2b0f08" opacity=".28" transform="translate(5,7)" />
            <path d={lv.outer} fill={frost ? "#f7fbff" : canyon ? "#f0d2ab" : "#fff1d6"} stroke={frost ? "#566476" : canyon ? "#9c4426" : "#d9a46b"} strokeWidth="2" />
            <path d={lv.inner} fill={`url(#lg-felt-${id})`} />
            <path d={lv.inner} fill="#ffffff" opacity={lv.shade} />
          </g>
        ))
      ) : (
        <>
          <path d={outer} fill={frost ? "#f7fbff" : canyon ? "#f0d2ab" : "#fff1d6"} stroke={frost ? "#566476" : canyon ? "#9c4426" : "#d9a46b"} strokeWidth="2" />
          {bridge && <path d={bridge} fill={`url(#lg-plank-${id})`} />}
          {ice && <path d={ice} fill="#8fd3e6" />}
          <path d={felt} fill={`url(#lg-felt-${id})`} />
        </>
      )}
      {(h.drops ?? []).map((d, i) => (
        <line key={`dr${i}`} x1={X(d.a.x)} y1={Y(d.a.y)} x2={X(d.b.x)} y2={Y(d.b.y)} stroke="#2b0f08" strokeWidth="5" strokeDasharray="5 6" strokeLinecap="round" />
      ))}
      <defs>
        <pattern id="lg-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#c2a27a" />
          <circle cx="6" cy="6" r="1.2" fill="#5c4430" />
        </pattern>
      </defs>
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
      <g clipPath={`url(#lg-in-${id})`}>
        {(h.sand ?? []).map((c, i) => (
          <circle key={`s${i}`} cx={X(c.x)} cy={Y(c.y)} r={c.r * S} fill={garden ? "#e86fa8" : neon ? "#8a3bd6" : frost ? "#ffffff" : "#f3d899"} />
        ))}
        {(h.ponds ?? []).map((c, i) => (
          <circle key={`p${i}`} cx={X(c.x)} cy={Y(c.y)} r={c.r * S} fill="#2fb6da" stroke="#c9b48a" strokeWidth="3" />
        ))}
      </g>
      {/* Canyon Mesas: gravel, chasms (no rail) with their bridges, jump ramps */}
      <g clipPath={`url(#lg-in-${id})`}>
        {(h.ice ?? []).map((g, i) => (
          <g key={`ic${i}`} transform={`translate(${X(g.x)},${Y(g.y)}) rotate(${-(g.deg ?? 0)})`}>
            <rect x={-g.hx * S} y={-g.hy * S} width={g.hx * 2 * S} height={g.hy * 2 * S} rx="4" fill="#9fd6f2" />
            <path d={`M${-g.hx * S * 0.6},${-g.hy * S * 0.3} l${g.hx * S * 0.5},${-g.hy * S * 0.3} M${g.hx * S * 0.05},${g.hy * S * 0.4} l${g.hx * S * 0.45},${-g.hy * S * 0.3}`} stroke="#ffffff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {(h.gravel ?? []).map((g, i) => (
          <g key={`gv${i}`} transform={`translate(${X(g.x)},${Y(g.y)}) rotate(${-(g.deg ?? 0)})`}>
            <rect x={-g.hx * S} y={-g.hy * S} width={g.hx * 2 * S} height={g.hy * 2 * S} fill="#8a6a48" />
            <rect x={-g.hx * S} y={-g.hy * S} width={g.hx * 2 * S} height={g.hy * 2 * S} fill="url(#lg-dots)" opacity=".55" />
          </g>
        ))}
      </g>
      {cuts && <path d={cuts} fill="#2b0f08" stroke="#5a2412" strokeWidth="2" />}
      {(h.chasms ?? []).flatMap((ch, i) => {
        const [ux, uy] = dirDeg(ch.deg ?? 0);
        return (ch.bridges ?? []).map((b, j) => (
          <g key={`br${i}-${j}`} transform={`translate(${X(ch.x + ux * b.at)},${Y(ch.y + uy * b.at)}) rotate(${-(ch.deg ?? 0)})`}>
            <rect x={(-b.w / 2) * S} y={-(ch.hy + 0.25) * S} width={b.w * S} height={(ch.hy * 2 + 0.5) * S} fill={`url(#lg-plank-${id})`} />
          </g>
        ));
      })}
      {(h.jumps ?? []).map((j, i) => (
        <g key={`j${i}`} transform={`translate(${X(j.x)},${Y(j.y)}) rotate(${-j.deg})`}>
          <rect x={-j.hx * S} y={-j.hy * S} width={j.hx * 2 * S} height={j.hy * 2 * S} rx="3" fill="#c98a4f" stroke="#7a5530" strokeWidth="2" />
          <rect x={j.hx * S - 4} y={-j.hy * S} width="4" height={j.hy * 2 * S} fill="#c8f53b" />
          <path d={`M${-j.hx * S * 0.5},-8 L${-j.hx * S * 0.5 + 9},0 L${-j.hx * S * 0.5},8 M${j.hx * S * 0.1},-8 L${j.hx * S * 0.1 + 9},0 L${j.hx * S * 0.1},8`} stroke="#c8f53b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {h.padsC.map((p, i) => (
        <g key={`pd${i}`} transform={`translate(${X(p.x)},${Y(p.y)}) rotate(${(Math.atan2(-p.uy, p.ux) * 180) / Math.PI})`}>
          <circle r={p.r * S} fill="#ffb020" />
          <path d="M-10,-8 L0,0 L-10,8 M0,-8 L10,0 L0,8" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
        if (mv.skin === "weed" || mv.skin === "boulder" || mv.skin === "snowball")
          return <circle key={`mv${i}`} cx={X(p.x)} cy={Y(p.y)} r={Math.max(mv.hx, mv.hy) * S} fill={mv.skin === "weed" ? "#d8b47a" : mv.skin === "snowball" ? "#f7fbff" : "#9a4a2c"} stroke={mv.skin === "weed" ? "#8a6232" : mv.skin === "snowball" ? "#7a9cc0" : "#5a2412"} strokeWidth="2" strokeDasharray={mv.skin === "weed" ? "3 3" : undefined} />;
        if (mv.skin === "cart" || mv.skin === "sled")
          return (
            <g key={`mv${i}`}>
              <line x1={X(Math.min(mv.a.x, mv.b.x) - mv.hx)} y1={Y(p.y)} x2={X(Math.max(mv.a.x, mv.b.x) + mv.hx)} y2={Y(p.y)} stroke="#5a5f66" strokeWidth={mv.hy * 2 * S} strokeOpacity=".25" />
              <rect x={X(p.x - mv.hx)} y={Y(p.y + mv.hy)} width={mv.hx * 2 * S} height={mv.hy * 2 * S} rx="3" fill="#7a5530" stroke="#3b2414" strokeWidth="2" />
              <rect x={X(p.x - mv.hx * 0.6)} y={Y(p.y + mv.hy * 0.55)} width={mv.hx * 1.2 * S} height={mv.hy * 1.1 * S} rx="4" fill={mv.skin === "sled" ? "#d9483b" : "#d9b25a"} />
            </g>
          );
        return <rect key={`mv${i}`} x={X(p.x - mv.hx)} y={Y(p.y + mv.hy)} width={mv.hx * 2 * S} height={mv.hy * 2 * S} rx={mv.hy * S} fill="#9a6232" stroke="#5c3818" strokeWidth="2" />;
      })}
      {(h.blocks ?? []).map((bk, i) => (
        <rect key={`bk${i}`} transform={`translate(${X(bk.x)},${Y(bk.y)}) rotate(${-(bk.deg ?? 0)})`} x={-bk.hx * S} y={-bk.hy * S} width={bk.hx * 2 * S} height={bk.hy * 2 * S} rx="3" fill={garden ? "#2f8a31" : neon ? "#ff3fb4" : frost ? "#f4f8fc" : canyon ? "#c96a3e" : "#fff1d6"} stroke={garden ? "#1f5e22" : neon ? "#2be4ff" : frost ? "#9fb8cf" : canyon ? "#7a3018" : "#d9a46b"} strokeWidth="2" />
      ))}
      {(h.spinners ?? []).map((sp, i) => {
        const a0 = spinAt(sp, tick);
        const arms = sp.arms ?? 2;
        return (
          <g key={`sp${i}`}>
            {Array.from({ length: arms }, (_, k) => {
              const a = a0 + (k * Math.PI * 2) / arms;
              return <line key={k} x1={X(sp.x)} y1={Y(sp.y)} x2={X(sp.x + Math.cos(a) * sp.len)} y2={Y(sp.y + Math.sin(a) * sp.len)} stroke={frost ? "#7cc8f0" : canyon ? "#8a5a2b" : "#e8414f"} strokeWidth={SPIN_HW * 2 * S + 2} strokeLinecap="round" />;
            })}
            <circle cx={X(sp.x)} cy={Y(sp.y)} r={HUB_R * S} fill={canyon ? "#4a3f38" : "#fff"} />
          </g>
        );
      })}
      {(h.rocks ?? []).map((rk, i) =>
        rk.skin === "pine" ? (
          <g key={`rk${i}`} transform={`translate(${X(rk.x)},${Y(rk.y)})`}>
            <circle cx="4" cy="5" r={rk.r * S * 1.9} fill="#1f3a52" opacity=".25" />
            <polygon points={Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2; const rr = (k % 2 ? 0.62 : 1) * rk.r * S * 1.9; return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }).join(" ")} fill="#2f6a4f" stroke="#1f4a36" strokeWidth="2" />
            <circle r={rk.r * S * 0.6} fill="#f4f9ff" />
          </g>
        ) : rk.skin === "snowman" ? (
          <g key={`rk${i}`} transform={`translate(${X(rk.x)},${Y(rk.y)})`}>
            <circle r={rk.r * S} fill="#f7fbff" stroke="#9fb4c8" strokeWidth="2" />
            <circle r={rk.r * S * 0.6} fill="#ffffff" stroke="#9fb4c8" strokeWidth="1.5" />
            <path d={`M0,0 l${rk.r * S * 0.7},0`} stroke="#ff8a2c" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : rk.cactus ? (
          <g key={`rk${i}`} transform={`translate(${X(rk.x)},${Y(rk.y)})`}>
            <rect x={-rk.r * S * 2.2} y={-3} width={rk.r * S * 4.4} height="6" rx="3" fill="#3f7d3a" />
            <circle r={rk.r * S} fill="#3f7d3a" stroke="#285524" strokeWidth="2" />
            <circle r={rk.r * S * 0.35} fill="#6aa65e" />
          </g>
        ) : (
          <g key={`rk${i}`}>
            <circle cx={X(rk.x) + 4} cy={Y(rk.y) + 5} r={rk.r * S} fill="#2b0f08" opacity=".35" />
            <circle cx={X(rk.x)} cy={Y(rk.y)} r={rk.r * S} fill={frost ? "#a8dcf5" : "#c96a3e"} stroke={frost ? "#3c86b8" : "#7a3018"} strokeWidth="2" />
            <circle cx={X(rk.x)} cy={Y(rk.y)} r={rk.r * S * 0.62} fill={frost ? "#e6f6ff" : "#d98a55"} />
          </g>
        ),
      )}
      {(h.posts ?? []).map((p, i) => (
        <g key={`po${i}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={POST_R * S} fill={frost ? "#f4f8ff" : canyon ? "#d4572b" : "#e8414f"} />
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
        // a flight off a jump is its own stretch, drawn with long dashes
        const flights = r.events.filter((e) => e.e === "jump").map((e) => [e.k, e.k + (e.i ?? 0)]);
        // levels: in the air whenever the ball is above the ground under it
        const inAir = (k: number) => (r.pz ? r.pz[k] - topAt(h, path[k * 2], path[k * 2 + 1]) > 0.08 : flights.some(([a, b]) => k >= a && k < b));
        const air: boolean[] = [false];
        for (let k = 0; k < n; k++) {
          const x = path[k * 2],
            y = path[k * 2 + 1];
          const flying = inAir(k);
          if (Math.hypot(x - lx, y - ly) > 0.8) {
            parts.push([]);
            air.push(flying);
          } else if (flying !== air[air.length - 1]) {
            parts[parts.length - 1].push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
            parts.push([]);
            air.push(flying);
          }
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
                <polyline points={pts.join(" ")} fill="none" stroke={C.ink} strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={air[j] ? "10 8" : "1 9"} />
                <polyline points={pts.join(" ")} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={air[j] ? "10 8" : "1 9"} />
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
