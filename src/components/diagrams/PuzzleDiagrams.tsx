import type { FruitMergeDiagram, StarBattleDiagram, TangramDiagram, WordHiveDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/*
 * Guide diagrams for the four daily puzzles, each in its game's own look:
 * Star Battle (Moonlit Chapel glass), Tangram (Paper Craft), Word Hive (honey on night), Fruit Merge (Picnic Crate).
 * The numbers match the games (Tangram piece shapes, Fruit Merge sizes and colours), so a picture always plays true.
 */

const at = (rc: string) => rc.split(",").map(Number) as [number, number];

/* ---------------- Star Battle ---------------- */

const GLASS: [string, string][] = [
  ["#ef6a80", "#b02a45"],
  ["#6aa3f0", "#2d5fb0"],
  ["#f2c25a", "#b98314"],
  ["#5fd09f", "#22895e"],
  ["#a888ec", "#6440b4"],
  ["#f29464", "#bd5326"],
  ["#5cd2e0", "#1d93a3"],
  ["#ea78bd", "#a8337c"],
  ["#c9d86a", "#7f9227"],
  ["#8fb2c9", "#3f6680"],
];

function starPath(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

export function StarBattle({ d, alt }: { d: StarBattleDiagram; alt: string }) {
  const n = d.rows.length;
  const S = 40, P = 14;
  const w = P * 2 + n * S;
  const reg = (r: number, c: number) => d.rows[r]?.[c] ?? "";
  const ri = (ch: string) => (ch.charCodeAt(0) - 97 + 10) % 10;
  const dim = (ch: string) => !!d.focus && !d.focus.includes(ch);
  const lit = new Set(d.lines ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${w}`} maxWidth={Math.min(400, w * 1.15)}>
      <defs>
        {GLASS.map(([a, b], i) => (
          <linearGradient key={i} id={`sbG${i}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <radialGradient id="sbStar" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".5" stopColor="#f2c25a" />
          <stop offset="1" stopColor="#c48a12" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={w} height={w} rx={10} fill="#0b0d14" />
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => (
          <rect
            key={`${r},${c}`}
            x={P + c * S}
            y={P + r * S}
            width={S}
            height={S}
            fill={`url(#sbG${ri(ch)})`}
            opacity={dim(ch) ? 0.25 : lit.size && !lit.has(`r${r}`) && !lit.has(`c${c}`) ? 0.45 : 0.92}
          />
        )),
      )}
      {/* thin lead between cells, thick lead between regions */}
      {d.rows.map((row, r) =>
        row.split("").map((ch, c) => {
          const x = P + c * S, y = P + r * S;
          return (
            <g key={`l${r},${c}`}>
              {c < n - 1 && <line x1={x + S} y1={y} x2={x + S} y2={y + S} stroke="#0b0d14" strokeLinecap="square" strokeWidth={reg(r, c + 1) !== ch ? 4 : 1} opacity={reg(r, c + 1) !== ch ? 1 : 0.5} />}
              {r < n - 1 && <line x1={x} y1={y + S} x2={x + S} y2={y + S} stroke="#0b0d14" strokeLinecap="square" strokeWidth={reg(r + 1, c) !== ch ? 4 : 1} opacity={reg(r + 1, c) !== ch ? 1 : 0.5} />}
            </g>
          );
        }),
      )}
      <rect x={P} y={P} width={n * S} height={n * S} fill="none" stroke="#0b0d14" strokeWidth={4} />
      {(d.dots ?? []).map((rc) => {
        const [r, c] = at(rc);
        return <circle key={`d${rc}`} cx={P + c * S + S / 2} cy={P + r * S + S / 2} r={4} fill="#0b0d14" opacity={0.75} />;
      })}
      {(d.stars ?? []).map((rc) => {
        const [r, c] = at(rc);
        const cx = P + c * S + S / 2, cy = P + r * S + S / 2;
        return (
          <g key={`s${rc}`}>
            <circle cx={cx} cy={cy} r={15} fill="#f2c25a" opacity={0.25} />
            <path d={starPath(cx, cy, 14)} fill="url(#sbStar)" stroke="#6b4a08" strokeWidth={1.2} strokeLinejoin="round" />
          </g>
        );
      })}
      {(d.ring ?? []).map((rc) => {
        const [r, c] = at(rc);
        return (
          <rect key={`r${rc}`} x={P + c * S + 4} y={P + r * S + 4} width={S - 8} height={S - 8} rx={7} fill="none" stroke="#fff3c4" strokeWidth={2.6} strokeDasharray="5 4" />
        );
      })}
    </Svg>
  );
}

/* ---------------- Tangram ---------------- */

const H = Math.SQRT1_2;
type Pt = [number, number];
const SHAPES: Pt[][] = [
  [[0, 0], [2, 0], [0, 2]],
  [[0, 0], [2, 0], [0, 2]],
  [[0, 0], [2 * H, 0], [0, 2 * H]],
  [[0, 0], [1, 0], [0, 1]],
  [[0, 0], [1, 0], [0, 1]],
  [[0, 0], [1, 0], [1, 1], [0, 1]],
  [[0, 0], [1, 0], [2, 1], [1, 1]],
];
/** Same paper colours as the game (bigA, bigB, mid, smA, smB, square, parallelogram). */
const PAPER = ["#ef6f50", "#f2b134", "#3a8fd6", "#8a5cc2", "#e85a8f", "#3cae84", "#ffcf3f"];

export function tangramPoly([id, rot, flip, x, y]: [number, number, number, number, number]): Pt[] {
  const a = (rot * Math.PI) / 4, ca = Math.cos(a), sa = Math.sin(a);
  let pts = SHAPES[id];
  if (flip) pts = pts.map(([px, py]) => [-px, py] as Pt).reverse();
  return pts.map(([px, py]) => [px * ca - py * sa + x, px * sa + py * ca + y] as Pt);
}

export function Tangram({ d, alt }: { d: TangramDiagram; alt: string }) {
  const polys = d.places.map((p) => ({ id: p[0], pts: tangramPoly(p) }));
  const all = polys.flatMap((p) => p.pts);
  const minX = Math.min(...all.map((p) => p[0])), maxX = Math.max(...all.map((p) => p[0]));
  const minY = Math.min(...all.map((p) => p[1])), maxY = Math.max(...all.map((p) => p[1]));
  const U = 52, P = 18;
  const w = (maxX - minX) * U + P * 2, h = (maxY - minY) * U + P * 2;
  const pt = ([x, y]: Pt) => `${((x - minX) * U + P).toFixed(1)},${((y - minY) * U + P).toFixed(1)}`;
  const show = d.show ?? "pieces";
  return (
    <Svg alt={alt} viewBox={`0 0 ${w.toFixed(0)} ${h.toFixed(0)}`} maxWidth={Math.min(360, w * 1.05)}>
      <rect x={0} y={0} width={w} height={h} rx={10} fill="#e9d9bd" />
      {show !== "pieces" &&
        polys.map((p, i) => (
          <polygon key={`o${i}`} points={p.pts.map(pt).join(" ")} fill="#9c8462" stroke="#9c8462" strokeWidth={1.4} strokeLinejoin="round" />
        ))}
      {show === "seams" &&
        polys.map((p, i) => (
          <polygon key={`s${i}`} points={p.pts.map(pt).join(" ")} fill="none" stroke="#e9d9bd" strokeWidth={1.6} strokeDasharray="4 4" strokeLinejoin="round" opacity={0.85} />
        ))}
      {show === "pieces" &&
        polys.map((p, i) => (
          <g key={`p${i}`} opacity={d.focus && !d.focus.includes(p.id) ? 0.3 : 1}>
            <polygon points={p.pts.map(pt).join(" ")} transform="translate(1.5 3)" fill="#503714" opacity={0.22} />
            <polygon points={p.pts.map(pt).join(" ")} fill={PAPER[p.id]} stroke="#f7efe1" strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        ))}
    </Svg>
  );
}

/* ---------------- Word Hive ---------------- */

const hexPts = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export function WordHive({ d, alt }: { d: WordHiveDiagram; alt: string }) {
  const letters = Array.from(d.letters);
  const word = d.word ? Array.from(d.word) : null;
  const R = 34, D = R * 1.76, C = 120;
  const spots = [[C, C], ...Array.from({ length: 6 }, (_, k) => [C + D * Math.cos(Math.PI / 2 + (Math.PI / 3) * k), C + D * Math.sin(Math.PI / 2 + (Math.PI / 3) * k)])];
  const used = new Set(word ?? []);
  const h = word ? 290 : 240;
  return (
    <Svg alt={alt} viewBox={`0 0 240 ${h}`} maxWidth={300}>
      <defs>
        <radialGradient id="whdGold" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffd45a" />
          <stop offset="1" stopColor="#e09400" />
        </radialGradient>
        <radialGradient id="whdCream" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#f6e2b0" />
        </radialGradient>
        <radialGradient id="whdNight" cx="0.5" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#2a2116" />
          <stop offset="1" stopColor="#141210" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={240} height={h} rx={12} fill="url(#whdNight)" />
      {letters.map((ch, k) => {
        const [x, y] = spots[k] ?? [C, C];
        const off = word && !used.has(ch);
        return (
          <g key={k} opacity={off ? 0.35 : 1}>
            <polygon points={hexPts(x, y, R * 0.95)} fill={k === 0 ? "url(#whdGold)" : "url(#whdCream)"} stroke={word && used.has(ch) ? "#ffc93c" : "none"} strokeWidth={2.5} />
            <text x={x} y={y + 9} textAnchor="middle" fontSize={26} fontWeight={700} fontFamily="Fraunces, Georgia, serif" fill="#3b2606">
              {ch}
            </text>
          </g>
        );
      })}
      {word && (
        <text x={120} y={272} textAnchor="middle" fontSize={24} fontWeight={700} letterSpacing={3} fontFamily="Fraunces, Georgia, serif" fill={d.pangram ? "#ffc93c" : "#fff1cf"}>
          {word.map((ch, i) => (
            <tspan key={i} fill={ch === letters[0] ? "#ffc93c" : undefined}>
              {ch}
            </tspan>
          ))}
          {d.pangram ? " ★" : ""}
        </text>
      )}
    </Svg>
  );
}

/* ---------------- Fruit Merge ---------------- */

const RADIUS = [3.6, 4.8, 6.2, 7.0, 8.8, 10.6, 12.2, 13.8, 16.0, 18.4, 21.5];
const FRUIT: [string, string][] = [
  ["#ff5a6a", "#b3122a"],
  ["#ff6a5c", "#c81e30"],
  ["#b585ef", "#5b2a98"],
  ["#fff27a", "#e3b512"],
  ["#ffb24a", "#e2700c"],
  ["#ff7466", "#c3221f"],
  ["#e3f07a", "#9fb52a"],
  ["#ffd0b5", "#f0866a"],
  ["#ffe06a", "#e0a313"],
  ["#d8f39a", "#83bd4a"],
  ["#6ccf5e", "#2c7f2a"],
];
const STEM = new Set([0, 3, 4, 5, 6, 7]);

function Fruit({ k, x, y, r, face = true }: { k: number; x: number; y: number; r: number; face?: boolean }) {
  const e = Math.max(0.35, r * 0.075);
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
      <circle cx={0} cy={r * 0.08} r={r} fill="rgba(60,30,10,0.18)" />
      <circle cx={0} cy={0} r={r} fill={`url(#fmF${k})`} />
      {k === 10 &&
        [-0.55, 0, 0.55].map((o) => (
          <path key={o} d={`M${o * r} ${-r * 0.97}Q${o * r * 1.3} 0 ${o * r} ${r * 0.97}`} stroke="rgba(29,94,34,0.6)" strokeWidth={r * 0.13} fill="none" />
        ))}
      {k === 7 && <path d={`M0 ${-r * 0.9}Q${-r * 0.25} 0 0 ${r * 0.85}`} stroke="rgba(228,116,106,0.5)" strokeWidth={r * 0.05} fill="none" />}
      <circle cx={0} cy={0} r={r} fill="url(#fmShade)" />
      <ellipse cx={-r * 0.38} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="rgba(255,255,255,0.6)" transform={`rotate(-25 ${-r * 0.38} ${-r * 0.42})`} />
      {k === 8 && <path d={`M${-r * 0.3} ${-r * 0.92}L${-r * 0.15} ${-r * 1.35}L0 ${-r}L${r * 0.15} ${-r * 1.35}L${r * 0.3} ${-r * 0.92}Z`} fill="#3e9a3a" />}
      {k === 1 && <path d={`M${-r * 0.5} ${-r * 0.8}L${-r * 0.25} ${-r * 0.55}L0 ${-r * 0.85}L${r * 0.25} ${-r * 0.55}L${r * 0.5} ${-r * 0.8}L${r * 0.3} ${-r}L${-r * 0.3} ${-r}Z`} fill="#4caf3a" />}
      {STEM.has(k) && (
        <>
          <path d={`M0 ${-r * 0.92}Q${r * 0.05} ${-r * 1.27} ${r * 0.25} ${-r * 1.37}`} stroke="#6b4423" strokeWidth={Math.max(0.5, r * 0.09)} strokeLinecap="round" fill="none" />
          <path d={`M${r * 0.12} ${-r * 1.15}Q${r * 0.52} ${-r * 1.4} ${r * 0.72} ${-r * 1.15}Q${r * 0.42} ${-r * 0.9} ${r * 0.12} ${-r * 1.15}Z`} fill="#56a83b" />
        </>
      )}
      {face && r >= 6 && (
        <>
          {[-0.28, 0.28].map((sx) => (
            <circle key={sx} cx={sx * r} cy={r * 0.02} r={e} fill="#2b1a10" />
          ))}
          <path d={`M${-r * 0.12} ${r * 0.2}Q0 ${r * 0.32} ${r * 0.12} ${r * 0.2}`} stroke="#2b1a10" strokeWidth={Math.max(0.3, r * 0.05)} strokeLinecap="round" fill="none" />
        </>
      )}
    </g>
  );
}

function FruitDefs() {
  return (
    <defs>
      {FRUIT.map(([a, b], k) => (
        <radialGradient key={k} id={`fmF${k}`} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      ))}
      <radialGradient id="fmShade" cx=".5" cy=".5" r=".5">
        <stop offset=".7" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={0.18} />
      </radialGradient>
      <pattern id="fmCloth" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#fffaf1" />
        <rect width="8" height="16" fill="rgba(214,62,62,0.16)" />
        <rect width="16" height="8" fill="rgba(214,62,62,0.16)" />
      </pattern>
    </defs>
  );
}

export function FruitMerge({ d, alt }: { d: FruitMergeDiagram; alt: string }) {
  if (d.view === "chain") {
    const from = d.from ?? 0, to = d.to ?? 10;
    const ks = Array.from({ length: to - from + 1 }, (_, i) => from + i);
    const S = 2.1; // px per game unit
    const gap = 12;
    let x = 14;
    const spots = ks.map((k) => {
      const r = RADIUS[k] * S;
      const cx = x + r;
      x += r * 2 + gap;
      return { k, cx, r };
    });
    const w = x - gap + 14;
    const hMax = RADIUS[to] * S * 2 + 40;
    const base = hMax - 16;
    return (
      <Svg alt={alt} viewBox={`0 0 ${w.toFixed(0)} ${hMax.toFixed(0)}`} maxWidth={Math.min(720, w)}>
        <FruitDefs />
        <rect x={0} y={0} width={w} height={hMax} rx={12} fill="url(#fmCloth)" />
        {spots.map((s, i) => (
          <g key={s.k}>
            <Fruit k={s.k} x={s.cx} y={base - s.r} r={s.r} />
            {i < spots.length - 1 && <path d={`M${s.cx + s.r + 3} ${base - 8}l${gap - 6} 0`} stroke="#a0623a" strokeWidth={2} strokeLinecap="round" />}
            <text x={s.cx} y={hMax - 3} textAnchor="middle" fontSize={11} fontWeight={800} fill="#6e3416">
              {s.k + 1}
            </text>
          </g>
        ))}
      </Svg>
    );
  }
  const S = 2.6, P = 14;
  const w = 100 * S + P * 2, h = 132 * S + P * 2;
  const X = (gx: number) => P + gx * S, Y = (gy: number) => P + gy * S;
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={320}>
      <FruitDefs />
      <rect x={0} y={0} width={w} height={h} rx={14} fill="#8f5426" />
      <rect x={P - 6} y={P - 6} width={100 * S + 12} height={132 * S + 12} rx={8} fill="#d69a58" />
      <rect x={P} y={P} width={100 * S} height={132 * S} rx={4} fill="url(#fmCloth)" />
      <line x1={X(0)} y1={Y(22)} x2={X(100)} y2={Y(22)} stroke="#d6423a" strokeWidth={2} strokeDasharray="6 5" opacity={0.7} />
      {d.drop && (
        <>
          <line x1={X(d.drop[1])} y1={Y(11)} x2={X(d.drop[1])} y2={Y(132)} stroke="#a0623a" strokeWidth={1.6} strokeDasharray="3 5" opacity={0.7} />
          <Fruit k={d.drop[0]} x={X(d.drop[1])} y={Y(11)} r={RADIUS[d.drop[0]] * S} />
        </>
      )}
      {(d.fruits ?? []).map(([k, fx, fy], i) => (
        <Fruit key={i} k={k} x={X(fx)} y={Y(fy)} r={RADIUS[k] * S} />
      ))}
      {(d.ring ?? []).map((i) => {
        const f = d.fruits?.[i];
        if (!f) return null;
        return <circle key={`r${i}`} cx={X(f[1])} cy={Y(f[2])} r={RADIUS[f[0]] * S + 5} fill="none" stroke="#d6423a" strokeWidth={3} strokeDasharray="6 4" />;
      })}
    </Svg>
  );
}
