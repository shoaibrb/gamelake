import type { FireflyDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Firefly Choir's guide pictures in the game's own look (Moon Garden): a navy night garden with faint moonflowers and a moon
 * haze, glowing fireflies with white hearts, choirs swarming round their lead, dotted song rings, fireflies on their way and the
 * beat meter of eight dots.
 */
const GLOWS = ["#ffd98a", "#9fe8ff", "#f5b3e6", "#c7b8ff", "#a6f0c8", "#ffb98a", "#dff59a", "#f2f0ff"];

/** A stable scatter for followers (golden angle), so a picture never changes between builds. */
function followers(x: number, y: number, n: number) {
  const out: [number, number][] = [];
  const spread = 1 + Math.min(1.4, n / 60);
  for (let i = 0; i < n; i++) {
    const r = 8 + 4.2 * Math.sqrt(i) * spread;
    const a = i * 2.39996;
    out.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9]);
  }
  return out;
}

export function Fireflies({ d, alt }: { d: FireflyDiagram; alt: string }) {
  const w = d.w ?? 400;
  const h = d.h ?? 240;
  const uid = `ff${w}x${h}${d.choirs.length}${d.choirs[0]?.x ?? 0}`;
  // moonflowers and grass marks at fixed spots
  const flowers: [number, number, number][] = [];
  let s = 11 + w + h;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < Math.round((w * h) / 5200); i++) flowers.push([rnd() * w, rnd() * h, 2 + rnd() * 2.4]);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(640, w * 1.5)}>
      <defs>
        <linearGradient id={`${uid}a`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#0b1026" />
          <stop offset="0.6" stopColor="#10173a" />
          <stop offset="1" stopColor="#171640" />
        </linearGradient>
        <radialGradient id={`${uid}m`} cx="0.9" cy="0.04" r="0.8">
          <stop offset="0" stopColor="#cfd8ff" stopOpacity="0.22" />
          <stop offset="0.4" stopColor="#8f9ce0" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        {GLOWS.map((c, i) => (
          <radialGradient key={i} id={`${uid}g${i}`}>
            <stop offset="0" stopColor="#fffdf0" />
            <stop offset="0.14" stopColor="#fff6dc" />
            <stop offset="0.3" stopColor={c} />
            <stop offset="0.6" stopColor={c} stopOpacity="0.3" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      <rect width={w} height={h} rx={14} fill={`url(#${uid}a)`} />
      {flowers.map(([x, y, r], i) => (
        <g key={i} opacity={0.32} fill="#e9ecff">
          {[0, 1, 2, 3, 4].map((k) => (
            <ellipse key={k} cx={x + Math.cos(k * 1.2566) * r * 0.7} cy={y + Math.sin(k * 1.2566) * r * 0.7} rx={r * 0.55} ry={r * 0.32} transform={`rotate(${k * 72} ${x + Math.cos(k * 1.2566) * r * 0.7} ${y + Math.sin(k * 1.2566) * r * 0.7})`} />
          ))}
        </g>
      ))}
      <rect width={w} height={h} rx={14} fill={`url(#${uid}m)`} />
      {(d.wild ?? []).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={7} fill={`url(#${uid}g7)`} opacity={0.85} />
      ))}
      {d.choirs.map((c, i) => (
        <g key={i} opacity={c.dim ? 0.55 : 1}>
          {c.ring && (
            <>
              <circle cx={c.x} cy={c.y} r={c.ring} fill={GLOWS[c.glow]} fillOpacity={0.06} stroke={GLOWS[c.glow]} strokeWidth={2} strokeOpacity={0.75} />
              {c.perfect && <circle cx={c.x} cy={c.y} r={c.ring * 0.84} fill="none" stroke={GLOWS[c.glow]} strokeWidth={1.4} strokeOpacity={0.4} />}
            </>
          )}
          {followers(c.x, c.y, c.n).map(([fx, fy], k) => (
            <circle key={k} cx={fx} cy={fy} r={5.5} fill={`url(#${uid}g${c.glow})`} />
          ))}
          <circle cx={c.x} cy={c.y} r={14} fill={`url(#${uid}g${c.glow})`} />
          {c.label && (
            <g>
              <rect
                x={c.x - c.label.length * 3.1 - 8}
                y={c.y - 22 - 6 * Math.sqrt(c.n) * (1 + Math.min(1.4, c.n / 60)) * 0.7 - 16}
                width={c.label.length * 6.2 + 16}
                height={16}
                rx={8}
                fill={c.label === "You" ? "rgba(255,217,138,0.2)" : "rgba(14,18,44,0.7)"}
                stroke={c.label === "You" ? "#ffd98a" : "rgba(220,228,255,0.25)"}
                strokeWidth={0.8}
              />
              <text x={c.x} y={c.y - 22 - 6 * Math.sqrt(c.n) * (1 + Math.min(1.4, c.n / 60)) * 0.7 - 4.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={c.label === "You" ? "#fff1d0" : "#e6e9ff"}>
                {c.label}
              </text>
            </g>
          )}
        </g>
      ))}
      {(d.arrows ?? []).map(([a, b], i) => {
        const an = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const hx = b[0] - Math.cos(an) * 9;
        const hy = b[1] - Math.sin(an) * 9;
        return (
          <g key={i} stroke="#fff1d0" strokeWidth="1.6" fill="#fff1d0" strokeLinecap="round" opacity={0.85}>
            <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} strokeDasharray="3 6" />
            <polygon points={`${b[0]},${b[1]} ${hx - Math.sin(an) * 4.5},${hy + Math.cos(an) * 4.5} ${hx + Math.sin(an) * 4.5},${hy - Math.cos(an) * 4.5}`} stroke="none" />
          </g>
        );
      })}
      {d.beats && (
        <g transform={`translate(${w / 2 - 92} ${h - 30})`}>
          <rect x={0} y={0} width={184} height={22} rx={11} fill="rgba(20,26,58,0.7)" stroke="rgba(220,228,255,0.2)" strokeWidth={0.8} />
          {d.beats.sung.map((on, i) => {
            const now = i === d.beats!.now;
            const off = i === d.beats!.off;
            return (
              <circle
                key={i}
                cx={20 + i * 20.6}
                cy={11}
                r={now ? 6.5 : 4}
                fill={off ? "#6b7398" : now ? "#fff1d0" : on ? "#ffd98a" : "rgba(220,228,255,0.25)"}
                stroke={now ? "#ffd98a" : "none"}
                strokeWidth={now ? 2 : 0}
              />
            );
          })}
        </g>
      )}
    </Svg>
  );
}
