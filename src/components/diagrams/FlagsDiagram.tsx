import type { FlagsDiagram } from "@/content/articles/types";
import { C, Svg } from "./Diagram";

/* A row of flags on the lake-blue card used by the guides, each with a short label; one can wear a lime ring.
   Flags are the site's own files in /public/flags (ISO codes). */
const FW = 96;
const FH = 72;

export function Flags({ d, alt }: { d: FlagsDiagram; alt: string }) {
  const n = d.flags.length;
  const gap = 18;
  const rowW = n * FW + (n - 1) * gap;
  const W = Math.max(360, rowW + 48);
  const x0 = (W - rowW) / 2;
  const y0 = 24;
  const H = y0 + FH + 40 + (d.note ? 26 : 0);
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={W}>
      <rect width={W} height={H} rx={18} fill="#123d4c" />
      <rect x={3} y={3} width={W - 6} height={H - 6} rx={15} fill="none" stroke="#ffffff" strokeOpacity={0.1} strokeWidth={2} />
      {d.flags.map((f, i) => {
        const x = x0 + i * (FW + gap);
        return (
          <g key={i}>
            <rect x={x + 1} y={y0 + 3} width={FW} height={FH} rx={6} fill="#061e28" />
            <image href={`/flags/${f.code}.svg`} x={x} y={y0} width={FW} height={FH} preserveAspectRatio="xMidYMid slice" />
            <rect x={x} y={y0} width={FW} height={FH} rx={4} fill="none" stroke="#000" strokeOpacity={0.15} />
            {f.ring && <rect x={x - 4} y={y0 - 4} width={FW + 8} height={FH + 8} rx={8} fill="none" stroke={C.lime} strokeWidth={3.2} />}
            {f.label && (
              <text x={x + FW / 2} y={y0 + FH + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.text}>
                {f.label}
              </text>
            )}
          </g>
        );
      })}
      {d.note && (
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
          {d.note}
        </text>
      )}
    </Svg>
  );
}
