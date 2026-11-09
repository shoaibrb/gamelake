import type { MapQuizDiagram } from "@/content/articles/types";
import type { ReactNode } from "react";
import world from "@/games/mapquiz/data/lite/world.json";
import europe from "@/games/mapquiz/data/lite/europe.json";
import africa from "@/games/mapquiz/data/lite/africa.json";
import asia from "@/games/mapquiz/data/lite/asia.json";
import middleEast from "@/games/mapquiz/data/lite/middle-east.json";
import northAmerica from "@/games/mapquiz/data/lite/north-america.json";
import centralAmerica from "@/games/mapquiz/data/lite/central-america.json";
import southAmerica from "@/games/mapquiz/data/lite/south-america.json";
import oceania from "@/games/mapquiz/data/lite/oceania.json";

type Lite = { w: number; h: number; countries: Record<string, { d: string; x: number; y: number; r?: number }>; land: string[] };
const MAPS: Record<MapQuizDiagram["region"], Lite> = {
  world,
  europe,
  africa,
  asia,
  "middle-east": middleEast,
  "north-america": northAmerica,
  "central-america": centralAmerica,
  "south-america": southAmerica,
  oceania,
} as Record<MapQuizDiagram["region"], Lite>;
const C = { lime: "#c8f53b", muted: "#9db7bf" };
const FILL = { lime: C.lime, teal: "#1fd1c1", orange: "#ff9a3c" };
/* same frame as the other diagrams (kept here: importing ./Diagram from this file would be a circular import) */
function Svg({ alt, viewBox, maxWidth, children }: { alt: string; viewBox: string; maxWidth: number; children: ReactNode }) {
  return (
    <svg role="img" aria-label={alt} viewBox={viewBox} style={{ width: "100%", maxWidth, height: "auto", display: "block", margin: "0 auto" }}>
      {children}
    </svg>
  );
}

/* A Map Quiz region map in the guides: the same outlines the game uses (a lighter copy), with marked countries
   lit up and labelled. Server-rendered, so only the map in the picture ends up in the page. */
export function MapQuiz({ d, alt }: { d: MapQuizDiagram; alt: string }) {
  const m = MAPS[d.region];
  const [cx, cy, cw, ch] = d.crop ?? [0, 0, 1, 1];
  const vx = cx * m.w, vy = cy * m.h, vw = cw * m.w, vh = ch * m.h;
  const k = vw / 520; // map units per drawn pixel (diagram ~520 px wide)
  const marks = new Map(d.marks.map((x) => [x.code, x]));
  const noteH = d.note ? 30 * k : 0;
  return (
    <Svg alt={alt} viewBox={`${vx} ${vy} ${vw} ${vh + noteH}`} maxWidth={560}>
      <rect x={vx} y={vy} width={vw} height={vh + noteH} rx={16 * k} fill="#0b2530" />
      {/* the base map is a cached picture (public/maps, built with the game's maps); only marked countries are drawn here */}
      <image href={`/maps/${d.region}.svg`} x={0} y={0} width={m.w} height={m.h} preserveAspectRatio="none" />
      {d.marks.map((mk) => {
        const c = m.countries[mk.code];
        return c?.d ? <path key={`f${mk.code}`} d={c.d} fill={FILL[mk.color ?? "lime"]} stroke="#0b2530" strokeWidth={0.9 * k} strokeLinejoin="round" /> : null;
      })}
      {d.marks.map((mk) => {
        const c = m.countries[mk.code];
        if (!c) return null;
        return (
          <g key={mk.code}>
            {(mk.ring || c.r) && (
              <circle cx={c.x} cy={c.y} r={(mk.ring ? 16 : 6) * k} fill={c.r ? FILL[mk.color ?? "lime"] : "none"} fillOpacity={c.r ? 0.5 : 0} stroke={C.lime} strokeWidth={2.2 * k} />
            )}
            {mk.label && (
              <text
                x={c.x}
                y={c.y + (c.r || mk.ring ? -(mk.ring ? 22 : 12) * k : 0)}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={12.5 * k}
                fontWeight={800}
                fill="#f4f1e8"
                stroke="rgba(8,26,33,0.85)"
                strokeWidth={3 * k}
                paintOrder="stroke"
              >
                {mk.label}
              </text>
            )}
          </g>
        );
      })}
      {d.note && (
        <text x={vx + vw / 2} y={vy + vh + noteH * 0.62} textAnchor="middle" fontSize={12 * k} fontWeight={600} fill={C.muted}>
          {d.note}
        </text>
      )}
    </Svg>
  );
}
