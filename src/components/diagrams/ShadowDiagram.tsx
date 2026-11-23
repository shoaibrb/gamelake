import type { ShadowDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Shadow Tag's guide pictures in the game's own look (Chalk Schoolyard): a patch of grey asphalt with a chalk drawing, trees seen
 * from above with their shade, sun motes, players as shirts with a cap, and every player's shadow falling away from the sun
 * (the same lengths as the game: long at the ends of the day, short at noon, longer for bigger players). Your own shadow has a
 * dashed chalk edge, a tag ring fills round a player being held, and a little sun on its arc shows the hour.
 */
const LOOKS = ["#ff5d73", "#3d7bff", "#ffcf33", "#8a6cff", "#22c4a0", "#ff8f3d", "#e85fd0", "#5fc8ff"];

const kOf = (p: number) => 0.9 + 3.1 * Math.pow(1 - Math.sin(p * Math.PI), 1.5);

/** A shadow capsule path from (x, y) along angle `a` for length `L`, half-width `w`. */
function capsule(x: number, y: number, a: number, L: number, w: number) {
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const nx = -dy * w;
  const ny = dx * w;
  const ex = x + dx * L;
  const ey = y + dy * L;
  return `M${x + nx} ${y + ny} L${ex + nx} ${ey + ny} A${w} ${w} 0 0 0 ${ex - nx} ${ey - ny} L${x - nx} ${y - ny} A${w} ${w} 0 0 0 ${x + nx} ${y + ny} Z`;
}

export function Shadows({ d, alt }: { d: ShadowDiagram; alt: string }) {
  const w = d.w ?? 400;
  const h = d.h ?? 240;
  const uid = `sh${w}x${h}${d.kids.length}${d.kids[0]?.x ?? 0}${Math.round(d.sun * 100)}`;
  const ang = Math.PI + d.sun * Math.PI;
  const k = d.night ? 0 : kOf(d.sun);
  const specks: [number, number, number][] = [];
  let s = 7 + w + h;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < Math.round((w * h) / 260); i++) specks.push([rnd() * w, rnd() * h, rnd()]);
  const sx = w - 96 + d.sun * 72;
  const sy = 30 - Math.sin(d.sun * Math.PI) * 18;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(640, w * 1.5)}>
      <defs>
        <clipPath id={`${uid}c`}>
          <rect width={w} height={h} rx={14} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}c)`}>
        <rect width={w} height={h} fill="#545a64" />
        {specks.map(([x, y, v], i) => (
          <rect key={i} x={x} y={y} width={1.6} height={1.6} fill={v < 0.5 ? "#666c77" : "#474c55"} />
        ))}
        {d.chalk && (
          <g fill="none" strokeWidth={4} strokeOpacity={0.55}>
            <circle cx={d.chalk[0]} cy={d.chalk[1]} r={46} stroke="#ffe066" />
            <circle cx={d.chalk[0]} cy={d.chalk[1]} r={28} stroke="#78c8ff" />
            <circle cx={d.chalk[0]} cy={d.chalk[1]} r={9} fill="#ff82a0" fillOpacity={0.5} stroke="none" />
          </g>
        )}
        <g fill="#080a16" fillOpacity={d.night ? 0 : 0.5}>
          {(d.trees ?? []).map(([x, y, r], i) => {
            const off = r * Math.min(1.2, k * 0.3);
            return <circle key={`t${i}`} cx={x + Math.cos(ang) * off} cy={y + Math.sin(ang) * off} r={r * 1.08} />;
          })}
          {k > 0 && d.kids.map((c, i) => <path key={`s${i}`} d={capsule(c.x, c.y, ang, c.r * k * (1 + c.r / 30), c.r * 1.2)} />)}
        </g>
        {k > 0 &&
          d.kids
            .filter((c) => c.you)
            .map((c, i) => (
              <path key={i} d={capsule(c.x, c.y, ang, c.r * k * (1 + c.r / 30), c.r * 1.2)} fill="none" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={1.6} strokeDasharray="5 4" />
            ))}
        {(d.motes ?? []).map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={7} fill="#ffe26e" fillOpacity={0.35} />
            <path d={`M${x} ${y - 5} L${x + 1.6} ${y - 1.6} L${x + 5} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 5} L${x - 1.6} ${y + 1.6} L${x - 5} ${y} L${x - 1.6} ${y - 1.6} Z`} fill="#fff6c8" />
          </g>
        ))}
        {d.kids.map((c, i) => {
          const col = LOOKS[c.look % LOOKS.length];
          const fa = c.face ?? 0;
          return (
            <g key={i} opacity={c.dim ? 0.5 : 1}>
              <circle cx={c.x} cy={c.y} r={c.r} fill={col} stroke="#ffffff" strokeWidth={c.you ? 3 : 2} />
              <ellipse cx={c.x + Math.cos(fa) * c.r * 0.45} cy={c.y + Math.sin(fa) * c.r * 0.45} rx={c.r * 0.34} ry={c.r * 0.22} transform={`rotate(${(fa * 180) / Math.PI} ${c.x + Math.cos(fa) * c.r * 0.45} ${c.y + Math.sin(fa) * c.r * 0.45})`} fill="#ffffff" fillOpacity={0.9} />
              <circle cx={c.x} cy={c.y} r={c.r * 0.52} fill="#000" fillOpacity={0.24} />
              {c.held !== undefined && (
                <>
                  <circle cx={c.x} cy={c.y} r={c.r + 6} fill="none" stroke="rgba(20,20,32,0.45)" strokeWidth={4} />
                  <path
                    d={`M${c.x} ${c.y - c.r - 6} A${c.r + 6} ${c.r + 6} 0 ${c.held > 0.5 ? 1 : 0} 1 ${c.x + Math.sin(c.held * Math.PI * 2) * (c.r + 6)} ${c.y - Math.cos(c.held * Math.PI * 2) * (c.r + 6)}`}
                    fill="none"
                    stroke={c.you ? "#ff4d5e" : "#ffe066"}
                    strokeWidth={3.4}
                    strokeLinecap="round"
                  />
                </>
              )}
              {c.label && (
                <g>
                  <rect x={c.x - c.label.length * 3.1 - 8} y={c.y - c.r - 24} width={c.label.length * 6.2 + 16} height={16} rx={8} fill={c.you ? "#ffe066" : "rgba(14,16,28,0.75)"} />
                  <text x={c.x} y={c.y - c.r - 12.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={c.you ? "#141420" : "#ffffff"}>
                    {c.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {(d.trees ?? []).map(([x, y, r], i) => (
          <g key={i} opacity={0.94}>
            <circle cx={x} cy={y} r={r} fill="#2f7a3e" />
            {[0, 1, 2, 3, 4, 5].map((q) => (
              <circle key={q} cx={x + Math.cos(q * 1.05 + i) * r * 0.42} cy={y + Math.sin(q * 1.05 + i) * r * 0.42} r={r * 0.44} fill={q % 2 ? "#86d26c" : "#3f9e4a"} />
            ))}
          </g>
        ))}
        {(d.arrows ?? []).map(([a, b], i) => {
          const an = Math.atan2(b[1] - a[1], b[0] - a[0]);
          const hx = b[0] - Math.cos(an) * 9;
          const hy = b[1] - Math.sin(an) * 9;
          return (
            <g key={i} stroke="#ffe066" strokeWidth="2" fill="#ffe066" strokeLinecap="round">
              <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} strokeDasharray="4 5" />
              <polygon points={`${b[0]},${b[1]} ${hx - Math.sin(an) * 5},${hy + Math.cos(an) * 5} ${hx + Math.sin(an) * 5},${hy - Math.cos(an) * 5}`} stroke="none" />
            </g>
          );
        })}
        {d.night && <rect width={w} height={h} fill="#10163a" fillOpacity={0.5} />}
        <g>
          <rect x={w - 108} y={8} width={96} height={34} rx={10} fill="rgba(20,20,32,0.72)" />
          <path d={`M${w - 100} 38 Q ${w - 60} -4 ${w - 20} 38`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={1.4} strokeDasharray="2 4" />
          {d.night ? (
            <circle cx={w - 60} cy={22} r={5.5} fill="#dfe6ff" />
          ) : (
            <circle cx={sx} cy={sy + 6} r={6} fill={d.sun < 0.2 ? "#ffd58a" : d.sun > 0.8 ? "#ff8a3d" : "#fff3b0"} stroke="#fff" strokeWidth={1.4} />
          )}
        </g>
      </g>
    </Svg>
  );
}
