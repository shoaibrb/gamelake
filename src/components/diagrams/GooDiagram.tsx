import type { GooDiagram } from "@/content/articles/types";
import type { ReactNode } from "react";
import { Svg } from "./Diagram";

/*
 * Goo Squad's guide pictures in the game's own look: a green cutting mat with its grid, each squad's land as glossy goo (the
 * cells melted together by a goo filter), lines as slime ribbons with a light edge, blobs with eyes. `stripes` marks the
 * striped "you'd claim this" preview in the drawing squad's colour.
 */
const TEAM = ["#ef5aa0", "#22b3cc", "#e8a618", "#9a74f0", "#4fae2e", "#ec6d2c", "#2f72e0", "#b6b0cc"];
const T = 22;

export function Goo({ d, alt }: { d: GooDiagram; alt: string }) {
  const rows = d.rows;
  const cols = Math.max(...rows.map((r) => r.length));
  const w = cols * T;
  const h = rows.length * T;
  const uid = `goo${w}x${h}${rows.join("").length}`;
  const land = new Map<number, ReactNode[]>();
  rows.forEach((row, y) =>
    row.split("").forEach((ch, x) => {
      if (ch < "0" || ch > "7") return;
      const t = Number(ch);
      const list = land.get(t) ?? [];
      land.set(t, list);
      list.push(<rect key={`${x},${y}`} x={x * T - 1} y={y * T - 1} width={T + 2} height={T + 2} />);
    }),
  );
  const stripe: ReactNode[] = [];
  (d.stripes ?? []).forEach((row, y) =>
    row.split("").forEach((ch, x) => {
      if (ch === "x") stripe.push(<rect key={`${x},${y}`} x={x * T} y={y * T} width={T} height={T} fill={`url(#${uid}s)`} />);
    }),
  );
  const sc = TEAM[d.stripeTeam ?? 0];
  const pt = (p: [number, number]) => `${(p[0] + 0.5) * T},${(p[1] + 0.5) * T}`;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(640, w * 1.4)}>
      <defs>
        <filter id={`${uid}g`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={T * 0.28} result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="m" />
          <feGaussianBlur in="m" stdDeviation="2.4" result="s" />
          <feSpecularLighting in="s" surfaceScale="4" specularConstant="0.9" specularExponent="22" lightingColor="#ffffff" result="l">
            <fePointLight x={-w * 0.3} y={-h * 0.4} z={h * 1.2} />
          </feSpecularLighting>
          <feComposite in="l" in2="m" operator="in" result="li" />
          <feComposite in="m" in2="li" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" />
        </filter>
        <pattern id={`${uid}s`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="12" height="12" fill={sc} opacity="0.22" />
          <rect width="5" height="12" fill={sc} opacity="0.45" />
        </pattern>
        <pattern id={`${uid}m`} width={T} height={T} patternUnits="userSpaceOnUse">
          <path d={`M ${T} 0 L 0 0 0 ${T}`} fill="none" stroke="#9fdcc2" strokeOpacity="0.22" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={w} height={h} rx={14} fill="#2b6655" />
      <rect width={w} height={h} rx={14} fill={`url(#${uid}m)`} />
      {stripe}
      {[...land.entries()].map(([t, cells]) => (
        <g key={t} fill={TEAM[t]} filter={`url(#${uid}g)`}>
          {cells}
        </g>
      ))}
      {(d.lines ?? []).map((l, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points={l.pts.map(pt).join(" ")} stroke="rgba(0,25,18,.35)" strokeWidth={T * 0.78} transform="translate(2 3)" />
          <polyline points={l.pts.map(pt).join(" ")} stroke={TEAM[l.team]} strokeWidth={T * 0.72} />
          <polyline points={l.pts.map(pt).join(" ")} stroke="#fff" strokeOpacity="0.45" strokeWidth={T * 0.16} transform="translate(-2 -2)" />
        </g>
      ))}
      {(d.blobs ?? []).map((b, i) => {
        const cx = (b.x + 0.5) * T;
        const cy = (b.y + 0.5) * T;
        const r = T * 0.62;
        return (
          <g key={i} opacity={b.ghost ? 0.45 : 1}>
            <ellipse cx={cx + 2} cy={cy + 4} rx={r} ry={r * 0.8} fill="rgba(0,25,18,.4)" />
            <circle cx={cx} cy={cy} r={r} fill={TEAM[b.team]} stroke="#fff" strokeOpacity="0.5" strokeWidth={1.5} />
            <ellipse cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.32} ry={r * 0.17} fill="#fff" opacity="0.75" />
            <circle cx={cx - r * 0.3} cy={cy + r * 0.05} r={r * 0.2} fill="#fff" />
            <circle cx={cx + r * 0.3} cy={cy + r * 0.05} r={r * 0.2} fill="#fff" />
            <circle cx={cx - r * 0.25} cy={cy + r * 0.08} r={r * 0.11} fill="#1d1d2b" />
            <circle cx={cx + r * 0.35} cy={cy + r * 0.08} r={r * 0.11} fill="#1d1d2b" />
            {b.ghost && <circle cx={cx} cy={cy} r={r * 1.5} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="2 5" strokeLinecap="round" />}
            {b.label && (
              <g>
                <rect x={cx - b.label.length * 3.6 - 8} y={cy + r + 3} width={b.label.length * 7.2 + 16} height={17} rx={8.5} fill="#fff" />
                <text x={cx} y={cy + r + 15.5} textAnchor="middle" fontSize={11} fontWeight={800} fill={TEAM[b.team]}>
                  {b.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </Svg>
  );
}
