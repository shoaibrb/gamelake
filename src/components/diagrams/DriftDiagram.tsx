import type { DriftDiagram } from "@/content/articles/types";
import { CIRCUITS, KERB, buildTrack, type Track } from "@/games/drift/track";
import { Svg } from "./Diagram";

/*
 * Drift Racing's circuits from above, for the guides. Built from the same centre line, widths, kerbs, walls
 * and puddle/ice patches the game drives on (`track.ts`), drawn the same way round as the Garage's circuit
 * cards. "map" shows a whole circuit with numbered marks; "bend" zooms into one corner with a dotted line
 * and cars placed on the real road (position, side and slip angle come from the guide's spec).
 */
const LOOK = {
  midnight: { bg: "#0B0F24", run: "#151A33", road: "#2C3150", wall: "#FF3EC8", slick: "#3EE6FF" },
  sakura: { bg: "#E9F2E4", run: "#B9D4A8", road: "#5A5F6E", wall: "#FF6FA8", slick: "#3EE6FF" },
  dune: { bg: "#3A1F14", run: "#D9A55E", road: "#5B4636", wall: "#E2552E", slick: "#3EE6FF" },
  frost: { bg: "#DCE8F4", run: "#F5FAFF", road: "#5C6676", wall: "#4C8DFF", slick: "#9FE7FF" },
} as const;
const LIME = "#C8F53B";
const TONE = { you: "#FF2D6F", rival: "#3EF0FF", ghost: "#FFFFFF" } as const;

const tracks: Record<string, Track> = {};
const trackOf = (id: keyof typeof CIRCUITS) => (tracks[id] ??= buildTrack(CIRCUITS[id]));

const P = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** Sample at distance s along the lap (wraps). */
function at(T: Track, s: number) {
  const n = T.S.length;
  return T.S[((Math.round(s) % n) + n) % n];
}

/** Smoothed curvature sign at s: +1 when the bend turns towards the sample's normal. */
function bendSign(T: Track, s: number) {
  let k = 0;
  for (let d = -15; d <= 15; d++) k += at(T, s + d).k;
  return k >= 0 ? 1 : -1;
}

function Car({ x, y, hx, hy, k, tone, smoke }: { x: number; y: number; hx: number; hy: number; k: number; tone: keyof typeof TONE; smoke?: boolean }) {
  const ang = (Math.atan2(hy, hx) * 180) / Math.PI;
  // drawn a little larger than life so the car's angle reads at guide size
  const L = 4.6 * k * 1.6;
  const W = 2.1 * k * 1.6;
  const col = TONE[tone];
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`}>
      {smoke &&
        [0, 1, 2].map((i) => (
          <circle key={i} cx={-L * (0.75 + i * 0.45)} cy={(i - 1) * W * 0.35} r={W * (0.55 + i * 0.25)} fill="#fff" opacity={0.28 - i * 0.07} />
        ))}
      {tone === "ghost" ? (
        <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={W * 0.3} fill="none" stroke={col} strokeWidth={1.4} strokeDasharray="3 2" opacity={0.85} />
      ) : (
        <>
          <rect x={-L / 2 - 0.6} y={-W / 2 - 0.6} width={L + 1.2} height={W + 1.2} rx={W * 0.34} fill="#000" opacity={0.35} />
          <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={W * 0.3} fill={col} stroke="#fff" strokeWidth={1.2} />
          <rect x={L * 0.02} y={-W * 0.36} width={L * 0.2} height={W * 0.72} rx={W * 0.12} fill="#10142A" opacity={0.85} />
          <rect x={-L * 0.34} y={-W * 0.33} width={L * 0.14} height={W * 0.66} rx={W * 0.1} fill="#10142A" opacity={0.7} />
          <circle cx={L / 2 - W * 0.12} cy={-W * 0.32} r={W * 0.11} fill="#FFF6C8" />
          <circle cx={L / 2 - W * 0.12} cy={W * 0.32} r={W * 0.11} fill="#FFF6C8" />
        </>
      )}
    </g>
  );
}

function CircuitMap({ d, alt }: { d: DriftDiagram; alt: string }) {
  const T = trackOf(d.circuit);
  const look = LOOK[d.circuit];
  const xs = T.S.map((p) => p.x);
  const zs = T.S.map((p) => p.z);
  const x0 = Math.min(...xs);
  const z0 = Math.min(...zs);
  const w = Math.max(...xs) - x0;
  const h = Math.max(...zs) - z0;
  const pad = 80;
  const k = 420 / Math.max(w, h);
  const X = (x: number) => pad + (x - x0) * k;
  const Y = (z: number) => pad + (z - z0) * k;
  const W = w * k + pad * 2;
  const H = h * k + pad * 2;
  const cx = X(x0 + w / 2);
  const cy = Y(z0 + h / 2);
  const line = T.S.filter((_, i) => i % 3 === 0).map((p) => [X(p.x), Y(p.z)] as [number, number]);
  const s0 = T.S[0];
  return (
    <Svg alt={alt} viewBox={`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`} maxWidth={d.maxWidth ?? 420}>
      <rect x={0} y={0} width={W} height={H} rx={14} fill={look.bg} />
      <polygon points={P(line)} fill="none" stroke={look.wall} strokeWidth={(T.wall * 2 + 2) * k} strokeLinejoin="round" opacity={0.35} />
      <polygon points={P(line)} fill="none" stroke={look.run} strokeWidth={T.wall * 2 * k} strokeLinejoin="round" />
      <polygon points={P(line)} fill="none" stroke={look.road} strokeWidth={Math.max(5, T.hw * 2 * k)} strokeLinejoin="round" />
      {T.def.patches.map((p, i) => {
        const pts: [number, number][] = [];
        for (let s = p.s0; s <= p.s1; s += 2) {
          const q = at(T, s);
          pts.push([X(q.x + q.nx * ((p.o0 + p.o1) / 2)), Y(q.z + q.nz * ((p.o0 + p.o1) / 2))]);
        }
        return <polyline key={i} points={P(pts)} fill="none" stroke={look.slick} strokeWidth={Math.max(4, (p.o1 - p.o0) * k)} strokeLinecap="round" opacity={0.85} />;
      })}
      <line
        x1={X(s0.x + s0.nx * T.hw)}
        y1={Y(s0.z + s0.nz * T.hw)}
        x2={X(s0.x - s0.nx * T.hw)}
        y2={Y(s0.z - s0.nz * T.hw)}
        stroke="#fff"
        strokeWidth={3}
        strokeDasharray="2 2"
      />
      {(d.marks ?? []).map((m, i) => {
        const q = at(T, m.s);
        const px = X(q.x);
        const py = Y(q.z);
        // push the label away from the middle of the map
        let ox = px - cx;
        let oy = py - cy;
        const l = Math.hypot(ox, oy) || 1;
        ox /= l;
        oy /= l;
        const tx = px + ox * 22;
        const ty = py + oy * 22;
        return (
          <g key={i}>
            <circle cx={px} cy={py} r={9} fill={LIME} stroke="#0B0F24" strokeWidth={2} />
            <text x={px} y={py + 4} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0B0F24">
              {i + 1}
            </text>
            <text
              x={tx}
              y={ty + 4}
              textAnchor={ox > 0.35 ? "start" : ox < -0.35 ? "end" : "middle"}
              fontSize={12}
              fontWeight={800}
              fill={d.circuit === "midnight" || d.circuit === "dune" ? "#fff" : "#1B2033"}
              stroke={d.circuit === "midnight" || d.circuit === "dune" ? "#0B0F24" : "#fff"}
              strokeWidth={3}
              paintOrder="stroke"
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

function Bend({ d, alt }: { d: DriftDiagram; alt: string }) {
  const T = trackOf(d.circuit);
  const look = LOOK[d.circuit];
  const apex = d.apex ?? 0;
  const before = d.before ?? 60;
  const after = d.after ?? 60;
  const sign = bendSign(T, apex);
  /** World point at metres `a` from the apex, `off` metres to the inside of the bend. */
  const pt = (a: number, off: number) => {
    const q = at(T, apex + a);
    return { x: q.x + q.nx * off * sign, z: q.z + q.nz * off * sign, q };
  };
  const pts: { x: number; z: number }[] = [];
  for (let a = -before; a <= after; a += 2) for (const o of [-T.wall, T.wall]) pts.push(pt(a, o));
  const x0 = Math.min(...pts.map((p) => p.x)) - 4;
  const z0 = Math.min(...pts.map((p) => p.z)) - 4;
  const w = Math.max(...pts.map((p) => p.x)) - x0 + 4;
  const h = Math.max(...pts.map((p) => p.z)) - z0 + 4;
  const k = 440 / Math.max(w, h);
  const X = (x: number) => (x - x0) * k;
  const Y = (z: number) => (z - z0) * k;
  const W = w * k;
  const H = h * k;
  const strip = (o0: number, o1: number) => {
    const a: [number, number][] = [];
    const b: [number, number][] = [];
    for (let s = -before; s <= after; s += 2) {
      const p = pt(s, o0);
      const q = pt(s, o1);
      a.push([X(p.x), Y(p.z)]);
      b.unshift([X(q.x), Y(q.z)]);
    }
    return P([...a, ...b]);
  };
  const edge = (o: number) => {
    const a: [number, number][] = [];
    for (let s = -before; s <= after; s += 2) {
      const p = pt(s, o);
      a.push([X(p.x), Y(p.z)]);
    }
    return P(a);
  };
  const hw = T.hw;
  // the dotted line: Catmull-Rom through the guide's points
  let path: [number, number][] = [];
  const L = d.line ?? [];
  if (L.length > 1) {
    const ctrl = L.map(([a, side]) => pt(a, side * hw));
    for (let i = 0; i < ctrl.length - 1; i++) {
      const p0 = ctrl[Math.max(0, i - 1)];
      const p1 = ctrl[i];
      const p2 = ctrl[i + 1];
      const p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
      for (let t = 0; t < 1; t += 0.1) {
        const t2 = t * t;
        const t3 = t2 * t;
        const f = (a: number, b: number, c: number, e: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - e) * t2 + (-a + 3 * b - 3 * c + e) * t3);
        path.push([X(f(p0.x, p1.x, p2.x, p3.x)), Y(f(p0.z, p1.z, p2.z, p3.z))]);
      }
    }
    const last = ctrl[ctrl.length - 1];
    path.push([X(last.x), Y(last.z)]);
  } else path = [];
  const dark = d.circuit === "midnight" || d.circuit === "dune";
  return (
    <Svg alt={alt} viewBox={`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`} maxWidth={d.maxWidth ?? 440}>
      <rect x={0} y={0} width={W} height={H} rx={14} fill={look.bg} />
      <polygon points={strip(-T.wall, T.wall)} fill={look.run} />
      <polygon points={strip(-hw - KERB, hw + KERB)} fill="#fff" />
      <polyline points={edge(hw + KERB / 2)} fill="none" stroke="#E2263F" strokeWidth={KERB * k} strokeDasharray={`${(3 * k).toFixed(1)} ${(3 * k).toFixed(1)}`} />
      <polyline points={edge(-hw - KERB / 2)} fill="none" stroke="#E2263F" strokeWidth={KERB * k} strokeDasharray={`${(3 * k).toFixed(1)} ${(3 * k).toFixed(1)}`} />
      <polygon points={strip(-hw, hw)} fill={look.road} />
      <polyline points={edge(0)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={0.35 * k} strokeDasharray={`${(4 * k).toFixed(1)} ${(5 * k).toFixed(1)}`} />
      {T.def.patches.map((p, i) => {
        const a: [number, number][] = [];
        const b: [number, number][] = [];
        for (let s = p.s0; s <= p.s1; s += 2) {
          const rel = s - apex;
          if (rel < -before || rel > after) continue;
          const q = at(T, s);
          a.push([X(q.x + q.nx * p.o0), Y(q.z + q.nz * p.o0)]);
          b.unshift([X(q.x + q.nx * p.o1), Y(q.z + q.nz * p.o1)]);
        }
        return a.length > 1 ? <polygon key={i} points={P([...a, ...b])} fill={look.slick} opacity={0.45} /> : null;
      })}
      <polyline points={edge(T.wall)} fill="none" stroke={look.wall} strokeWidth={0.9 * k} />
      <polyline points={edge(-T.wall)} fill="none" stroke={look.wall} strokeWidth={0.9 * k} />
      {path.length > 1 && (
        <>
          <polyline points={P(path)} fill="none" stroke={LIME} strokeWidth={2.4 * k} opacity={0.18} strokeLinecap="round" />
          <polyline points={P(path)} fill="none" stroke={LIME} strokeWidth={0.7 * k} strokeDasharray={`${(0.8 * k).toFixed(1)} ${(1.6 * k).toFixed(1)}`} strokeLinecap="round" />
        </>
      )}
      {(d.cars ?? []).map((c, i) => {
        const p = pt(c.at, c.side * hw);
        // direction of travel here, then turned towards the inside of the bend by the slip angle
        const tx = p.q.tx;
        const tz = p.q.tz;
        const ix = p.q.nx * sign;
        const iz = p.q.nz * sign;
        const r = (c.slip * Math.PI) / 180;
        const hx = tx * Math.cos(r) + ix * Math.sin(r);
        const hz = tz * Math.cos(r) + iz * Math.sin(r);
        const cx = X(p.x);
        const cy = Y(p.z);
        const len = 13 * k;
        return (
          <g key={i}>
            {c.vectors && (
              <>
                <line x1={cx} y1={cy} x2={cx + tx * len} y2={cy + tz * len} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 5" />
                <circle cx={cx + tx * len} cy={cy + tz * len} r={4} fill="#fff" />
                <line x1={cx} y1={cy} x2={cx + hx * len} y2={cy + hz * len} stroke={LIME} strokeWidth={3} />
                <circle cx={cx + hx * len} cy={cy + hz * len} r={4} fill={LIME} />
              </>
            )}
            <Car x={cx} y={cy} hx={hx} hy={hz} k={k} tone={c.tone ?? "you"} smoke={c.smoke} />
          </g>
        );
      })}
      {(d.tags ?? []).map((g, i) => {
        const p = pt(g.at, g.side * hw);
        // keep the words inside the picture
        const half = g.text.length * 3.8;
        let x = X(p.x);
        let anchor: "middle" | "start" | "end" = "middle";
        if (x + half > W - 8) {
          x = W - 8;
          anchor = "end";
        } else if (x - half < 8) {
          x = 8;
          anchor = "start";
        }
        const y = Math.min(H - 10, Math.max(18, Y(p.z)));
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor={anchor}
            fontSize={13}
            fontWeight={800}
            fill={dark ? "#fff" : "#1B2033"}
            stroke={dark ? "#0B0F24" : "#fff"}
            strokeWidth={3.5}
            paintOrder="stroke"
          >
            {g.text}
          </text>
        );
      })}
    </Svg>
  );
}

export function Drift({ d, alt }: { d: DriftDiagram; alt: string }) {
  return d.view === "bend" ? <Bend d={d} alt={alt} /> : <CircuitMap d={d} alt={alt} />;
}

