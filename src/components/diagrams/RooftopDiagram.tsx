import type { RooftopDiagram } from "@/content/articles/types";
import { CORNER, LANE_W, ROOF_W } from "@/games/rooftoprush/engine";
import { Svg } from "./Diagram";

/*
 * Rooftop Scramble from above, for the guides: one roof running up the page in the game's dusk colours, with its
 * three lanes (LANE_W apart, ROOF_W wide, the same numbers the engine uses), the low walls along its edges, and the
 * things on it: barriers to jump, bars and washing lines to slide under, crates to step round, gaps with planks or
 * ziplines, power-up boxes and coins. A corner at the top turns the road left or right, with the stretch where a
 * swipe counts as the turn shaded lime. Runners are drawn as seen from above (your lime hoodie, a rival, your Duos
 * teammate), the pigeon flock comes in from the bottom, and a dashed line shows the way to run.
 */
const LOOK = {
  sky: "#1a1433",
  street: "#120e24",
  roof: "#3b4050",
  tar: "#343846",
  lane: "#596071",
  wall: "#9aa0ad",
  you: "#c8f53b",
  mate: "#5bc8ff",
  rival: "#ff6b2c",
  bird: "#c9ced6",
  gold: "#f2c230",
  text: "#f4f1ff",
  warn: "#ffcf3a",
};
const KX = 30; // px per metre across the roof
const KD = 8; // px per metre along it (squashed, so a long roof fits)
const W = 330;
const CX = W / 2;
const HALF = (ROOF_W / 2) * KX;

export function Rooftop({ d, alt }: { d: RooftopDiagram; alt: string }) {
  const len = d.len ?? 40;
  const top = d.turn ? CORNER * KD + 34 : 22;
  const H = top + len * KD + (d.flock !== undefined ? 46 : 22);
  /** Screen y of a point d metres up the roof (0 = bottom of the picture). */
  const Y = (m: number) => top + (len - m) * KD;
  const X = (lane: number) => CX + lane * LANE_W * KX;
  const laneW = LANE_W * KX * 0.86;
  const things = d.things ?? [];
  const tone = (t?: string) => (t === "mate" ? LOOK.mate : t === "rival" ? LOOK.rival : LOOK.you);
  const cornerTop = top - CORNER * KD;
  const sg = d.turn === "R" ? 1 : -1;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect x={0} y={0} width={W} height={H} rx={14} fill={LOOK.sky} />
      <rect x={0} y={top + len * KD} width={W} height={H - top - len * KD} fill={LOOK.street} />
      {/* the roof and its lanes */}
      <rect x={CX - HALF} y={top} width={HALF * 2} height={len * KD} fill={LOOK.roof} />
      {d.turn && (
        <>
          {/* the corner square and the next roof heading off to the side */}
          <rect x={CX - HALF} y={cornerTop} width={HALF * 2} height={CORNER * KD} fill={LOOK.tar} />
          <rect x={sg > 0 ? CX + HALF : 0} y={cornerTop} width={sg > 0 ? W - CX - HALF : CX - HALF} height={CORNER * KD} fill={LOOK.roof} />
          {[-1, 1].map((k) => (
            <line key={k} x1={sg > 0 ? CX + HALF : 0} x2={sg > 0 ? W : CX - HALF} y1={cornerTop + (CORNER / 2 + k * LANE_W / 2) * KD} y2={cornerTop + (CORNER / 2 + k * LANE_W / 2) * KD} stroke={LOOK.lane} strokeWidth={1.5} strokeDasharray="6 6" />
          ))}
          {/* the wall you hit if you don't turn */}
          <rect x={CX - HALF} y={cornerTop - 5} width={HALF * 2} height={5} fill={LOOK.wall} />
          <rect x={sg > 0 ? CX - HALF - 5 : CX + HALF} y={cornerTop - 5} width={5} height={CORNER * KD + 5} fill={LOOK.wall} />
          <path d={`M ${CX + sg * HALF * 0.15} ${cornerTop + CORNER * KD * 0.5} h ${sg * HALF * 0.9}`} stroke={LOOK.warn} strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d={`M ${CX + sg * HALF * 1.05} ${cornerTop + CORNER * KD * 0.5} l ${-sg * 12} -9 v 18 z`} fill={LOOK.warn} />
        </>
      )}
      {d.window !== undefined && d.turn && <rect x={CX - HALF} y={Y(len)} width={HALF * 2} height={Math.min(len, d.window) * KD} fill={LOOK.you} opacity={0.14} />}
      {[-0.5, 0.5].map((k) => (
        <line key={k} x1={CX + k * LANE_W * KX} x2={CX + k * LANE_W * KX} y1={top} y2={top + len * KD} stroke={LOOK.lane} strokeWidth={1.5} strokeDasharray="6 6" />
      ))}
      {/* the low walls along both edges */}
      <rect x={CX - HALF - 5} y={top} width={5} height={len * KD} fill={LOOK.wall} />
      <rect x={CX + HALF} y={top} width={5} height={len * KD} fill={LOOK.wall} />
      {d.turn && <rect x={sg > 0 ? CX + HALF : CX - HALF - 5} y={top} width={5} height={len * KD} fill={LOOK.wall} />}

      {things.map((t, i) => {
        const y = Y(t.d), x = X(t.lane ?? 0);
        switch (t.k) {
          case "gap": {
            const h = (t.len ?? 4) * KD;
            return (
              <g key={i}>
                <rect x={CX - HALF - 5} y={y - h} width={HALF * 2 + 10} height={h} fill={LOOK.street} />
                <rect x={CX - HALF - 5} y={y - h} width={HALF * 2 + 10} height={3} fill="#000" opacity={0.4} />
              </g>
            );
          }
          case "plank": {
            const h = (t.len ?? 4) * KD;
            return <rect key={i} x={x - laneW * 0.32} y={y - h - 3} width={laneW * 0.64} height={h + 6} rx={2} fill="#a8774a" stroke="#6e4a2a" strokeWidth={1.5} />;
          }
          case "zip": {
            const h = (t.len ?? 4) * KD;
            return (
              <g key={i}>
                <line x1={x} x2={x} y1={y + 6} y2={y - h - 6} stroke="#d9dde4" strokeWidth={2} />
                <circle cx={x} cy={y + 6} r={4} fill="#d9dde4" />
                <circle cx={x} cy={y - h - 6} r={4} fill="#d9dde4" />
              </g>
            );
          }
          case "low":
            return <rect key={i} x={x - laneW / 2} y={y - 4} width={laneW} height={8} rx={2} fill="url(#rtStripe)" stroke="#fff" strokeWidth={1} />;
          case "high":
            return (
              <g key={i}>
                <rect x={x - laneW / 2} y={y - 3} width={laneW} height={6} rx={3} fill={LOOK.warn} />
                <circle cx={x - laneW / 2} cy={y} r={4} fill="#6d7280" />
                <circle cx={x + laneW / 2} cy={y} r={4} fill="#6d7280" />
              </g>
            );
          case "net":
            return (
              <g key={i}>
                <line x1={x - laneW / 2} x2={x + laneW / 2} y1={y} y2={y} stroke="#e8e8e8" strokeWidth={1.5} />
                {[-0.35, -0.1, 0.15, 0.36].map((k, j) => (
                  <rect key={j} x={x + k * laneW - 6} y={y - 1} width={12} height={9} rx={1.5} fill={["#ff7aa8", "#5bc8ff", "#ffd166", "#ffffff"][j]} />
                ))}
              </g>
            );
          case "block":
            return (
              <g key={i}>
                <rect x={x - laneW * 0.42} y={y - 12} width={laneW * 0.84} height={16} rx={2} fill="#7d8494" stroke="#2a2d38" strokeWidth={1.5} />
                <path d={`M ${x - laneW * 0.42} ${y - 12} l ${laneW * 0.84} 16 M ${x + laneW * 0.42} ${y - 12} l ${-laneW * 0.84} 16`} stroke="#5c6271" strokeWidth={1.2} />
              </g>
            );
          case "box":
            return (
              <g key={i}>
                <rect x={x - 10} y={y - 10} width={20} height={20} rx={4} fill={LOOK.warn} stroke="#7a5200" strokeWidth={1.5} />
                <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={900} fill="#3a2a00">?</text>
              </g>
            );
          case "coin":
            return <circle key={i} cx={x} cy={y} r={4.5} fill={LOOK.gold} stroke="#8a6a00" strokeWidth={1} />;
          case "crumbs":
          case "ice":
          case "goo": {
            const h = (t.len ?? 3) * KD;
            const c = t.k === "crumbs" ? "#d9a35f" : t.k === "ice" ? "#bfefff" : "#5ed12f";
            return <rect key={i} x={x - laneW / 2} y={y - h} width={laneW} height={h} rx={6} fill={c} opacity={0.75} />;
          }
          default:
            return null;
        }
      })}

      {d.path && d.path.length > 1 && (
        <polyline points={d.path.map(([l, m]) => `${X(l).toFixed(1)},${Y(m).toFixed(1)}`).join(" ")} fill="none" stroke={LOOK.you} strokeWidth={3} strokeDasharray="7 6" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {(d.arrows ?? []).map((a, i) => {
        const x1 = X(a.from[0]), y1 = Y(a.from[1]), x2 = X(a.to[0]), y2 = Y(a.to[1]);
        const ang = Math.atan2(y2 - y1, x2 - x1), c = tone(a.tone);
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2 - Math.cos(ang) * 9} y2={y2 - Math.sin(ang) * 9} stroke={c} strokeWidth={4} strokeLinecap="round" />
            <path d={`M ${x2} ${y2} L ${x2 - Math.cos(ang - 0.5) * 13} ${y2 - Math.sin(ang - 0.5) * 13} L ${x2 - Math.cos(ang + 0.5) * 13} ${y2 - Math.sin(ang + 0.5) * 13} Z`} fill={c} />
          </g>
        );
      })}
      {(d.runners ?? []).map((r, i) => {
        const x = X(r.lane), y = Y(r.d), c = tone(r.tone);
        return (
          <g key={i}>
            {r.jump && <ellipse cx={x + 4} cy={y + 9} rx={9} ry={5} fill="#000" opacity={0.35} />}
            {r.slide ? (
              <rect x={x - 7} y={y - 12} width={14} height={26} rx={7} fill={c} stroke="#111" strokeWidth={1.5} />
            ) : (
              <>
                <circle cx={x} cy={y - (r.jump ? 6 : 0)} r={r.jump ? 10 : 9} fill={c} stroke="#111" strokeWidth={1.5} />
                <path d={`M ${x - 5} ${y - (r.jump ? 6 : 0) - 9} L ${x} ${y - (r.jump ? 6 : 0) - 16} L ${x + 5} ${y - (r.jump ? 6 : 0) - 9} Z`} fill={c} stroke="#111" strokeWidth={1} />
              </>
            )}
            {r.label && (
              <text x={x} y={y + 24} textAnchor="middle" fontSize={11} fontWeight={800} fill={c}>{r.label}</text>
            )}
          </g>
        );
      })}
      {d.flock !== undefined && (
        <g>
          {Array.from({ length: 9 }, (_, k) => {
            const bx = CX - HALF + 14 + k * ((HALF * 2 - 28) / 8), by = Y(d.flock!) + 8 + (k % 2) * 7;
            return <path key={k} d={`M ${bx - 8} ${by} q 4 -6 8 0 q 4 -6 8 0`} stroke={LOOK.bird} strokeWidth={2.4} fill="none" strokeLinecap="round" />;
          })}
        </g>
      )}
      {(d.tags ?? []).map((t, i) => {
        const x = Math.max(56, Math.min(W - 56, X(t.lane))), y = Y(t.d), w = Math.min(W - 8, t.text.length * 6.4 + 16);
        return (
          <g key={i}>
            <rect x={x - w / 2} y={y - 10} width={w} height={20} rx={10} fill="#0d0a1c" opacity={0.85} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={LOOK.text}>{t.text}</text>
          </g>
        );
      })}
      <defs>
        <pattern id="rtStripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="#ffffff" />
          <rect width="5" height="10" fill="#ff6b2c" />
        </pattern>
      </defs>
    </Svg>
  );
}
