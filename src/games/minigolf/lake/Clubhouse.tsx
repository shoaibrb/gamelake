"use client";
/**
 * The clubhouse, shown over the 3D view before a round: pick a course, then play. Each card shows one of the course's
 * own holes seen from above (drawn from the engine's pieces, so it is the real hole), its name, what it's like and its par.
 * Picking a card switches the course behind the overlay at once, so its view and music come in before you play.
 */
import { useMemo } from "react";
import ClipperLib from "clipper-lib";
import { COURSE_ICON, COURSE_IDS, COURSES, courseNames, type CourseId } from "./courses";
import { chasmCuts, clip, pieceOutline, S, type Poly } from "./outline";
import { CUP_R, POST_R, type Hole } from "./engine";
import type { LakeStrings } from "./strings";
import s from "./lake.module.css";

/** The hole on each card: one that shows what the course is about. */
const SHOW: Record<CourseId, number> = { lily: 13, neon: 10, canyon: 1, frost: 6 };

const LOOK: Record<CourseId, { bg: string; rail: string; edge: string; felt: string; ice: string; cut: string; dot: string }> = {
  lily: { bg: "linear-gradient(140deg,#8fe3f5 0%,#1f8fc0 100%)", rail: "#fff1d6", edge: "#d9a46b", felt: "#5fd04f", ice: "#8fd3e6", cut: "#2bb3d6", dot: "#2f8f3a" },
  neon: { bg: "linear-gradient(140deg,#2a1757 0%,#07081c 75%)", rail: "#25e6ff", edge: "#25e6ff", felt: "#1b2a5e", ice: "#3a5aa8", cut: "#07081c", dot: "#ff3db8" },
  canyon: { bg: "linear-gradient(140deg,#f0a066 0%,#9c3f22 100%)", rail: "#f0d2ab", edge: "#9c4426", felt: "#79ad4f", ice: "#8fd3e6", cut: "#5a2414", dot: "#a94a2a" },
  frost: { bg: "linear-gradient(140deg,#f2f7fc 0%,#7f97b2 100%)", rail: "#ffffff", edge: "#566476", felt: "#dceaf6", ice: "#9fd8ee", cut: "#3c4858", dot: "#2f7fb8" },
};

const RAIL = 0.38;

function union(h: Hole, grow: number, only?: (k: string) => boolean, pieces = h.pieces): Poly[] {
  const all: Poly[] = [];
  for (const pc of pieces) {
    if (only && !only(pc.kind ?? "felt")) continue;
    all.push(...pieceOutline(pc, (pc.w ?? 3.2) / 2 + grow));
  }
  const c = new ClipperLib.Clipper();
  c.AddPaths(all, ClipperLib.PolyType.ptSubject, true);
  const res = new ClipperLib.Paths();
  c.Execute(ClipperLib.ClipType.ctUnion, res, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return res;
}

type Thumb = { tiers: { rail: string; felt: string; shade: number }[]; rail: string; felt: string; ice: string; cuts: string; boxes: { d: string; k: string }[]; bars: { d: string; k: string }[]; marks: { x: number; y: number; r: number; k: string }[]; cup: [number, number]; tee: [number, number]; k: number };

/** The hole turned on its side (tee on the left), fitted into a 160 × 100 box. */
function thumb(h: Hole): Thumb {
  const x0 = h.minY - RAIL;
  const w = h.maxY - h.minY + 2 * RAIL;
  const hgt = h.maxX - h.minX + 2 * RAIL;
  const k = Math.min(148 / w, 88 / hgt);
  const ox = (160 - w * k) / 2;
  const oy = (100 - hgt * k) / 2;
  const top = h.maxX + RAIL;
  // the tee is at the low end of y on every course: it goes on the left
  const at = (x: number, y: number): [number, number] => [ox + (y - x0) * k, oy + (top - x) * k];
  const path = (ps: Poly[]) =>
    ps
      .map(
        (p) =>
          "M" +
          p
            .map((q) => {
              const [a, b] = at(q.X / S, q.Y / S);
              return `${a.toFixed(1)} ${b.toFixed(1)}`;
            })
            .join("L") +
          "Z",
      )
      .join("");
  const cutPolys = chasmCuts(h);
  const cuts = cutPolys.length ? path(clip(cutPolys, union(h, RAIL), ClipperLib.ClipType.ctIntersection).map((e) => e.outer)) : "";
  const marks: Thumb["marks"] = [];
  const add = (x: number, y: number, r: number, kind: string) => {
    const [a, b] = at(x, y);
    marks.push({ x: a, y: b, r: r * k, k: kind });
  };
  // boxes on the field (half sizes along / across `deg`), and bars (spinners, mill sails, sliding tracks)
  const boxes: Thumb["boxes"] = [];
  const box = (x: number, y: number, hx: number, hy: number, deg: number, kind: string) => {
    const a = (deg * Math.PI) / 180;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const pts = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([u, n]) => at(x + ux * u - uy * n, y + uy * u + ux * n));
    boxes.push({ d: "M" + pts.map(([p, q]) => `${p.toFixed(1)} ${q.toFixed(1)}`).join("L") + "Z", k: kind });
  };
  for (const g of h.gravel ?? []) box(g.x, g.y, g.hx, g.hy, g.deg ?? 0, "gravel");
  for (const g of h.ice ?? []) box(g.x, g.y, g.hx, g.hy, g.deg ?? 0, "ice");
  for (const j of h.jumps ?? []) box(j.x, j.y, j.hx, j.hy, j.deg, "jump");
  for (const b of h.blocks ?? []) box(b.x, b.y, b.hx, b.hy, b.deg ?? 0, "block");
  const bars: Thumb["bars"] = [];
  const bar = (ax: number, ay: number, bx: number, by: number, kind: string) => {
    const [p, q] = at(ax, ay);
    const [r, t] = at(bx, by);
    bars.push({ d: `M${p.toFixed(1)} ${q.toFixed(1)}L${r.toFixed(1)} ${t.toFixed(1)}`, k: kind });
  };
  for (const m of h.movers ?? []) bar(m.a.x, m.a.y, m.b.x, m.b.y, "track");
  for (const sp of h.spinners ?? []) bar(sp.x - sp.len, sp.y, sp.x + sp.len, sp.y, "spin");
  for (const m of h.mills ?? []) {
    const a = (m.deg * Math.PI) / 180;
    bar(m.x - Math.cos(a) * m.span, m.y - Math.sin(a) * m.span, m.x + Math.cos(a) * m.span, m.y + Math.sin(a) * m.span, "mill");
  }
  for (const c of h.sand ?? []) add(c.x, c.y, c.r, "sand");
  for (const c of h.ponds ?? []) add(c.x, c.y, c.r, "pond");
  for (const r of h.rocks ?? []) add(r.x, r.y, r.r, "rock");
  for (const p of h.posts ?? []) add(p.x, p.y, POST_R, "post");
  for (const p of h.pads ?? []) add(p.x, p.y, p.r, "pad");
  for (const m of h.mills ?? []) add(m.x, m.y, 0.5, "mill");
  for (const sp of h.spinners ?? []) add(sp.x, sp.y, 0.35, "hub");
  for (const b of h.boxes ?? []) add(b.x, b.y, 0.45, "box");
  // levels: each height drawn on its own, lowest first, higher ones lighter with a shadow under them
  const tiers: Thumb["tiers"] = [];
  if (h.levels) {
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
    const lo = groups[0].z;
    const span = groups[groups.length - 1].z - lo || 1;
    for (const g of groups) tiers.push({ rail: path(union(h, RAIL, undefined, g.pcs)), felt: path(union(h, 0, undefined, g.pcs)), shade: 0.3 * ((g.z - lo) / span) });
  }
  return {
    tiers,
    rail: path(union(h, RAIL)),
    felt: path(union(h, 0, (q) => q !== "ice")),
    ice: path(union(h, 0, (q) => q === "ice")),
    cuts,
    boxes,
    bars,
    marks,
    cup: at(h.cup.x, h.cup.y),
    tee: at(h.tee.x, h.tee.y),
    k,
  };
}

let thumbs: Record<CourseId, Thumb> | null = null;
const allThumbs = () => (thumbs ??= Object.fromEntries(COURSE_IDS.map((id) => [id, thumb(COURSES[id].holes[SHOW[id]])])) as Record<CourseId, Thumb>);

const BOX: Record<string, { fill: string; stroke?: string }> = {
  gravel: { fill: "#b9a58a" },
  ice: { fill: "#a9e3f5", stroke: "#ffffff" },
  jump: { fill: "#e0a35c", stroke: "#7a4a22" },
  block: { fill: "#6a4fd8", stroke: "#25e6ff" },
};
const BAR: Record<string, { stroke: string; w: number; dash?: string }> = {
  track: { stroke: "rgba(60,40,20,.55)", w: 1.6, dash: "2 2" },
  spin: { stroke: "#ff3db8", w: 2.2 },
  mill: { stroke: "#ffffff", w: 1.8 },
};

const MARK: Record<string, { fill: string; stroke?: string; o?: number }> = {
  sand: { fill: "#f3d899" },
  pond: { fill: "#2bb3d6" },
  rock: { fill: "#8a7a6a", stroke: "rgba(0,0,0,.25)" },
  post: { fill: "#ffffff", stroke: "rgba(0,0,0,.35)" },
  pad: { fill: "#ffd23c", stroke: "#ff8a1f" },
  jump: { fill: "#c98a4f", stroke: "#7a4a22" },
  mill: { fill: "#ff6b5c", stroke: "#ffffff" },
  hub: { fill: "#ffffff", stroke: "#ff3db8" },
  box: { fill: "#b56cff", stroke: "#ffffff" },
};

export function Clubhouse({ lt, course, onCourse, onPlay }: { lt: LakeStrings; course: CourseId; onCourse: (c: CourseId) => void; onPlay: () => void }) {
  const th = useMemo(allThumbs, []);
  const t = lt.club;
  return (
    <div className={s.club} onPointerDown={(e) => e.stopPropagation()} onWheel={(e) => e.stopPropagation()}>
      <div className={s.cInner}>
        <h3 className={s.cHead}>{t.head}</h3>
        <div className={s.cCourses} role="radiogroup" aria-label={t.head}>
          {COURSE_IDS.map((id) => {
            const g = th[id];
            const L = LOOK[id];
            const par = COURSES[id].holes.reduce((a, h) => a + h.par, 0);
            const name = courseNames(lt, id).course;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={id === course}
                className={`${s.cCourse} ${id === course ? s.cOn : ""}`}
                onClick={() => id !== course && onCourse(id)}
              >
                <span className={s.cThumb} style={{ background: L.bg }} aria-hidden="true">
                  <svg viewBox="0 0 160 100">
                    {g.tiers.length ? (
                      g.tiers.map((tr, i) => (
                        <g key={i}>
                          <path d={tr.rail} fill="#000000" opacity=".25" transform="translate(1.6,2.2)" />
                          <path d={tr.rail} fill={L.rail} stroke={L.edge} strokeWidth="0.8" />
                          <path d={tr.felt} fill={L.felt} />
                          <path d={tr.felt} fill="#ffffff" opacity={tr.shade} />
                        </g>
                      ))
                    ) : (
                      <>
                        <path d={g.rail} fill={L.rail} stroke={L.edge} strokeWidth={id === "neon" ? 1.2 : 0.8} />
                        <path d={g.felt} fill={L.felt} />
                      </>
                    )}
                    {g.ice && <path d={g.ice} fill={L.ice} />}
                    {g.cuts && <path d={g.cuts} fill={L.cut} />}
                    {g.boxes.map((b, i) => (
                      <path key={`b${i}`} d={b.d} fill={BOX[b.k].fill} stroke={BOX[b.k].stroke} strokeWidth={BOX[b.k].stroke ? 0.6 : 0} />
                    ))}
                    {g.bars.map((b, i) => (
                      <path key={`l${i}`} d={b.d} stroke={BAR[b.k].stroke} strokeWidth={BAR[b.k].w} strokeDasharray={BAR[b.k].dash} strokeLinecap="round" />
                    ))}
                    {g.marks.map((m, i) => {
                      const st = MARK[m.k];
                      return (
                        <circle
                          key={i}
                          cx={m.x.toFixed(1)}
                          cy={m.y.toFixed(1)}
                          r={Math.max(m.k === "post" ? 1 : 1.4, m.r).toFixed(1)}
                          fill={m.k === "rock" && id === "frost" ? "#2f6b4a" : st.fill}
                          stroke={st.stroke}
                          strokeWidth={st.stroke ? 0.6 : 0}
                          opacity={st.o}
                        />
                      );
                    })}
                    <circle cx={g.tee[0]} cy={g.tee[1]} r={Math.max(1.6, 0.18 * g.k * 1.6)} fill="#ffffff" stroke="rgba(0,0,0,.35)" strokeWidth="0.5" />
                    <circle cx={g.cup[0]} cy={g.cup[1]} r={Math.max(1.8, CUP_R * g.k)} fill="#10202a" />
                    <path d={`M${g.cup[0]} ${g.cup[1]}V${g.cup[1] - 11}l7 2.6-7 2.6`} stroke="#10202a" strokeWidth="0.9" fill="#ff4d4d" strokeLinejoin="round" />
                  </svg>
                </span>
                <b>
                  {COURSE_ICON[id]} {name}
                </b>
                <small>{t.tags[id]}</small>
                <small className={s.cPar}>{t.par.replace("{n}", String(COURSES[id].holes.length)).replace("{p}", String(par))}</small>
              </button>
            );
          })}
        </div>
        <button type="button" className={s.cPlay} onClick={onPlay}>
          {t.play}
          <small>{t.hint}</small>
        </button>
      </div>
    </div>
  );
}
