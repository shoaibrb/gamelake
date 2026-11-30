"use client";

/**
 * Mancala's board drawn as the approved "Village Rain on the mat" canvas draws it (30 Nov 2026): a carved warm-wood board with
 * a brass inlay, dark bowls, glass stones in amber, sea-glass teal and pearl, a cream count tag by every pit. Computers lay it
 * across (their store left, yours right); phones stand it upright (their store on top, yours at the bottom, your pits down the
 * right side under your thumb). Before you sow, the path lights up pit by pit with numbers and the landing pit says what
 * happens ("Free turn", "Takes 4").
 *
 * Everything here is in DISPLAY order: index 0–5 your pits, 6 your store, 7–12 theirs, 13 theirs (Mancala.tsx turns the real
 * board round for the seat that plays side 1). The pits are buttons drawn in SVG.
 */

import { memo, type KeyboardEvent, type ReactNode } from "react";

export type Orient = "h" | "v";
export type Preview = { src: number; path: number[]; label: string | null };
const BRASS = "#f0b44a";
const STONE_GRAD: [string, string, string][] = [
  ["#ffd78a", "#e9a23b", "#9a5a12"],
  ["#b8f0e8", "#3fa9a1", "#1d5f5a"],
  ["#ffffff", "#efe4d0", "#a8977a"],
];

type Geo = {
  W: number;
  H: number;
  u: number;
  R: number;
  pits: Record<number, [number, number]>;
  /** each store: centre and radii */
  stores: Record<6 | 13, { x: number; y: number; rx: number; ry: number }>;
  tag: (i: number) => [number, number];
  storeTag: (i: 6 | 13) => [number, number];
  stepAt: (i: number) => [number, number];
};

/** The canvas's numbers: the across board is 780 × 296 there, the upright one 272 × 468; both are scaled up here. */
function geo(o: Orient): Geo {
  if (o === "h") {
    const W = 1000;
    const u = W / 780;
    const H = Math.round(W * 0.38);
    const pad = W * 0.03;
    const sw = W * 0.1;
    const gap = (W - 2 * pad - 2 * sw) / 6;
    const R = Math.min(gap * 0.4, H * 0.17);
    const pits: Geo["pits"] = {};
    for (let k = 0; k < 6; k++) {
      const x = pad + sw + gap * (k + 0.5);
      pits[k] = [x, H * 0.7];
      pits[12 - k] = [x, H * 0.3];
    }
    return {
      W,
      H,
      u,
      R,
      pits,
      stores: {
        13: { x: pad + sw / 2, y: H / 2, rx: sw * 0.4, ry: H * 0.38 },
        6: { x: W - pad - sw / 2, y: H / 2, rx: sw * 0.4, ry: H * 0.38 },
      },
      tag: (i) => [pits[i][0], pits[i][1] + (i < 6 ? R + 6 * u : -R - 6 * u)],
      storeTag: (i) => [i === 6 ? W - pad - sw / 2 : pad + sw / 2, H * 0.77],
      stepAt: (i) => (i === 6 || i === 13 ? [i === 6 ? W - pad - sw / 2 : pad + sw / 2, H / 2 - 52 * u] : [pits[i][0] + R * 0.62, pits[i][1] - R * 0.62]),
    };
  }
  const W = 400;
  const u = W / 272;
  const H = Math.round(W * 1.72);
  const st = H * 0.11;
  const gap = (H - 2 * st - 24 * u) / 6;
  const R = Math.min(gap * 0.42, W * 0.19);
  const pits: Geo["pits"] = {};
  for (let k = 0; k < 6; k++) {
    const y = st + 12 * u + gap * (k + 0.5);
    pits[k] = [W * 0.7, y];
    pits[12 - k] = [W * 0.3, y];
  }
  return {
    W,
    H,
    u,
    R,
    pits,
    stores: {
      13: { x: W / 2, y: st * 0.66, rx: W * 0.3, ry: st * 0.46 },
      6: { x: W / 2, y: H - st * 0.66, rx: W * 0.3, ry: st * 0.46 },
    },
    tag: (i) => [pits[i][0] + (i < 6 ? R + 4 * u : -R - 4 * u), pits[i][1] + R * 0.7],
    storeTag: (i) => [W / 2 + W * 0.2, i === 6 ? H - st * 0.66 : st * 0.66],
    stepAt: (i) => (i === 6 || i === 13 ? [W / 2 - W * 0.2, i === 6 ? H - st * 0.66 : st * 0.66] : [pits[i][0] - R * 0.7, pits[i][1] - R * 0.55]),
  };
}
const GEO = { h: geo("h"), v: geo("v") };
export const boardRatio = (o: Orient) => GEO[o].W / GEO[o].H;

/** Stone k's place in a bowl of radii rx × ry: a sunflower spiral, so the stones sit in the same spots every time. */
function stoneAt(k: number, shown: number, cx: number, cy: number, rx: number, ry: number, size: number, seed: number) {
  const a = k * 2.39996 + seed;
  const f = shown > 1 ? Math.sqrt((k + 0.5) / shown) : 0;
  return [cx + (rx - size * 0.95) * f * Math.cos(a), cy + (ry - size * 0.95) * f * Math.sin(a)];
}

function Stones({ n, cx, cy, rx, ry, size, seed, uid, drop, cap }: { n: number; cx: number; cy: number; rx: number; ry: number; size: number; seed: number; uid: string; drop: number | null; cap: number }) {
  const shown = Math.min(n, cap);
  const out: ReactNode[] = [];
  for (let k = 0; k < shown; k++) {
    const [x, y] = stoneAt(k, shown, cx, cy, rx, ry, size, seed);
    const c = (k + seed) % 3;
    const fresh = drop !== null && k === shown - 1;
    out.push(
      <g key={fresh ? `d${drop}` : k} className={fresh ? "mcDrop" : undefined}>
        <circle cx={x} cy={y + size * 0.25} r={size * 0.95} fill="#1a0800" opacity={0.35} />
        <circle cx={x} cy={y} r={size} fill={`url(#${uid}s${c})`} />
        <ellipse cx={x - size * 0.32} cy={y - size * 0.38} rx={size * 0.36} ry={size * 0.2} fill="#fff" opacity={0.7} transform={`rotate(-30 ${x - size * 0.32} ${y - size * 0.38})`} />
      </g>,
    );
  }
  return <>{out}</>;
}

function Tag({ x, y, n, u, hi, big }: { x: number; y: number; n: number | string; u: number; hi?: boolean; big?: boolean }) {
  const w = (big ? 40 : 26) * u;
  const h = (big ? 28 : 22) * u;
  return (
    <g className="mcTag" transform={`translate(${x} ${y})`} aria-hidden="true">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={hi ? BRASS : "#fbeedc"} stroke="#3e1e0a" strokeWidth={1.5 * u} />
      <text y={(big ? 6 : 5) * u} textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight={800} fontSize={(big ? 17 : 14) * u} fill="#3e1e0a">
        {n}
      </text>
    </g>
  );
}

export type BoardProps = {
  orient: Orient;
  /** 14 counts in display order */
  b: number[];
  uid: string;
  legal?: Set<number>;
  /** the pit last played (a brass ring) */
  last?: number | null;
  /** glowing pits and stores: a capture, the sweep, the winning store */
  hot?: Set<number>;
  preview?: Preview | null;
  /** the newest stone in this pit drops in */
  drop?: { at: number; key: number } | null;
  /** stones still in the hand, over this pit */
  hand?: { at: number; n: number } | null;
  /** Hops' hint: a second pit to point at (the stones you'd take) */
  mark?: number | null;
  labels?: (i: number) => string;
  onPit?: (i: number) => void;
  onHover?: (i: number | null) => void;
  /** 2 = the opening position everyone knows: every pit lit (the start screens) */
  dim?: boolean;
};

/** The carved board. */
export const MancalaBoard = memo(function MancalaBoard(p: BoardProps) {
  const g = GEO[p.orient];
  const { W, H, u, R, uid } = { ...g, uid: p.uid };
  const h = p.orient === "h";
  const legal = p.legal ?? new Set<number>();
  const hot = p.hot ?? new Set<number>();
  const rad = h ? H * 0.46 : W * 0.46;
  const keyOn = (i: number) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      p.onPit?.(i);
    }
  };
  const pv = p.preview;
  const steps = pv ? pv.path.map((i, k) => ({ i, k: k + 1 })) : [];
  // a long sowing laps the board: each pit keeps its last number
  const lastAt = new Map<number, number>();
  steps.forEach((x) => lastAt.set(x.i, x.k));
  const shownSteps = steps.filter((x) => lastAt.get(x.i) === x.k);
  const ring = (cx: number, cy: number, rx: number, ry: number, on: boolean, lit: boolean) =>
    on ? (
      <>
        <ellipse cx={cx} cy={cy} rx={rx + 9 * u} ry={ry + 9 * u} fill="none" stroke={BRASS} strokeWidth={6 * u} opacity={0.2} />
        <ellipse cx={cx} cy={cy} rx={rx + 4 * u} ry={ry + 4 * u} fill="none" stroke={BRASS} strokeWidth={3.5 * u} />
      </>
    ) : lit ? (
      <ellipse cx={cx} cy={cy} rx={rx + 3 * u} ry={ry + 3 * u} fill="none" stroke="#fff6d6" strokeWidth={2.4 * u} opacity={0.85} />
    ) : null;
  const bowl = (cx: number, cy: number, rx: number, ry: number) => (
    <>
      <ellipse cx={cx} cy={cy + 1.5 * u} rx={rx} ry={ry} fill="rgba(255,210,150,.4)" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}bowl)`} />
      <ellipse cx={cx} cy={cy + ry * 0.18} rx={rx * 0.92} ry={ry * 0.8} fill="none" stroke="rgba(20,6,0,.55)" strokeWidth={rx * 0.16} opacity={0.5} />
    </>
  );
  const pad = 14 * u;
  return (
    <svg
      className="mcBoard"
      viewBox={`${-pad} ${-pad} ${W + 2 * pad} ${H + 2 * pad + 12 * u}`}
      preserveAspectRatio="xMidYMid meet"
      data-dim={p.dim || undefined}
      onPointerLeave={() => p.onHover?.(null)}
    >
      <defs>
        {STONE_GRAD.map(([a, b, c], i) => (
          <radialGradient key={i} id={`${uid}s${i}`} cx=".38" cy=".32" r=".75">
            <stop offset="0" stopColor={a} />
            <stop offset=".55" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </radialGradient>
        ))}
        <radialGradient id={`${uid}bowl`} cx=".5" cy=".38" r=".7">
          <stop offset="0" stopColor="#3a1c08" />
          <stop offset="1" stopColor="#6a3a18" />
        </radialGradient>
        <linearGradient id={`${uid}wood`} x1="0" y1="0" x2={h ? 0 : 1} y2={h ? 1 : 0}>
          <stop offset="0" stopColor="#b06d34" />
          <stop offset=".45" stopColor="#8e4f22" />
          <stop offset="1" stopColor="#5e3214" />
        </linearGradient>
        <pattern id={`${uid}g`} width={80 * u} height={9 * u} patternUnits="userSpaceOnUse" patternTransform={h ? undefined : "rotate(90)"}>
          <path d={`M0 ${4 * u} Q${20 * u} ${2 * u} ${40 * u} ${5 * u} T${80 * u} ${4 * u}`} stroke="rgba(60,28,8,.22)" strokeWidth={1.2 * u} fill="none" />
        </pattern>
      </defs>
      {/* the board's thickness, then its top */}
      <rect x={h ? 0 : 10 * u} y={h ? 12 * u : 0} width={W} height={H} rx={rad} fill="#2e1406" />
      <rect x={0} y={0} width={W} height={H} rx={rad} fill={`url(#${uid}wood)`} />
      <rect x={0} y={0} width={W} height={H} rx={rad} fill={`url(#${uid}g)`} />
      <rect x={7 * u} y={7 * u} width={W - 14 * u} height={H - 14 * u} rx={rad - 3 * u} fill="none" stroke={BRASS} strokeWidth={1.5 * u} opacity={0.55} />
      <rect x={0} y={0} width={W} height={H} rx={rad} fill="none" stroke="#3e1e0a" strokeWidth={3 * u} />
      {h ? (
        <line x1={g.pits[0][0] - R} y1={H / 2} x2={g.pits[5][0] + R} y2={H / 2} stroke="rgba(90,52,20,.45)" strokeWidth={1.5 * u} strokeDasharray={`${3 * u} ${6 * u}`} />
      ) : (
        <line x1={W / 2} y1={g.pits[12][1] - R} x2={W / 2} y2={g.pits[7][1] + R} stroke="rgba(90,52,20,.45)" strokeWidth={1.5 * u} strokeDasharray={`${3 * u} ${6 * u}`} />
      )}
      {/* stores */}
      {([13, 6] as const).map((i) => {
        const s = g.stores[i];
        const [tx, ty] = g.storeTag(i);
        return (
          <g key={i} role="img" aria-label={p.labels?.(i)}>
            {ring(s.x, s.y, s.rx, s.ry, hot.has(i), false)}
            {bowl(s.x, s.y, s.rx, s.ry)}
            <Stones
              n={p.b[i]}
              cx={h ? s.x : s.x - W * 0.07}
              cy={h ? s.y - 10 * u : s.y}
              rx={h ? s.rx * 0.82 : s.rx * 0.62}
              ry={h ? s.ry * 0.62 : s.ry * 0.72}
              size={(h ? 10 : 8) * u}
              seed={i}
              uid={uid}
              drop={p.drop?.at === i ? p.drop.key : null}
              cap={48}
            />
            <Tag x={tx} y={ty} n={p.b[i]} u={u} big />
          </g>
        );
      })}
      {/* pits */}
      {Object.entries(g.pits).map(([k, [x, y]]) => {
        const i = Number(k);
        const can = legal.has(i);
        const on = p.last === i || hot.has(i) || p.mark === i;
        return (
          <g
            key={i}
            className="mcPit"
            role="button"
            tabIndex={can ? 0 : -1}
            aria-label={p.labels?.(i)}
            aria-disabled={!can || undefined}
            data-can={can || undefined}
            onClick={() => p.onPit?.(i)}
            onKeyDown={keyOn(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && p.onHover?.(i)}
          >
            {ring(x, y, R, R * (h ? 0.86 : 0.9), on, can)}
            {bowl(x, y, R, R * (h ? 0.86 : 0.9))}
            <Stones n={p.b[i]} cx={x} cy={y - (h ? 2 : 1) * u} rx={R * 0.82} ry={R * 0.76} size={Math.min(R * 0.36, (h ? 15 : 11) * u)} seed={i} uid={uid} drop={p.drop?.at === i ? p.drop.key : null} cap={18} />
            {/* the whole bowl and its tag answer the tap */}
            <ellipse cx={x} cy={y} rx={R + 8 * u} ry={R + 8 * u} fill="transparent" />
          </g>
        );
      })}
      {Object.keys(g.pits).map((k) => {
        const i = Number(k);
        const [x, y] = g.tag(i);
        return <Tag key={i} x={x} y={y} n={p.b[i]} u={u} />;
      })}
      {/* the sowing path */}
      {pv && (
        <g className="mcPath" aria-hidden="true">
          {(() => {
            const [sx, sy] = g.pits[pv.src];
            const pts = shownSteps.map((x) => g.stepAt(x.i));
            return (
              <>
                <ellipse cx={sx} cy={sy} rx={R + 5 * u} ry={R * (h ? 0.86 : 0.9) + 5 * u} fill="none" stroke={BRASS} strokeWidth={3 * u} strokeDasharray={`${6 * u} ${4 * u}`} />
                {steps.length <= 13 && (
                  <path
                    d={`M${sx} ${sy} ${steps.map((x) => g.stepAt(x.i)).map(([a, b2]) => `L${a.toFixed(0)} ${b2.toFixed(0)}`).join(" ")}`}
                    fill="none"
                    stroke="#fff6d6"
                    strokeWidth={2.5 * u}
                    strokeDasharray={`${2 * u} ${6 * u}`}
                    strokeLinecap="round"
                    opacity={0.8}
                  />
                )}
                {shownSteps.map((x, j) => {
                  const [a, b2] = pts[j];
                  const land = x.k === steps.length;
                  return (
                    <g key={x.i} transform={`translate(${a} ${b2})`}>
                      <circle r={11 * u} fill={land ? BRASS : "#fff6d6"} stroke="#3e1e0a" strokeWidth={1.5 * u} />
                      <text y={4.5 * u} textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight={800} fontSize={12.5 * u} fill="#3e1e0a">
                        {x.k}
                      </text>
                    </g>
                  );
                })}
                {pv.label &&
                  steps.length > 0 &&
                  (() => {
                    const [lx0, ly0] = g.stepAt(steps[steps.length - 1].i);
                    const w = (pv.label.length * 8 + 26) * u;
                    // keep the bubble on the board
                    const lx = Math.max(w / 2, Math.min(W - w / 2, h ? lx0 : lx0 - 40 * u));
                    const ly = h ? ly0 - 10 * u : ly0 - 6 * u;
                    return (
                      <g>
                        <rect x={lx - w / 2} y={ly - 34 * u} width={w} height={28 * u} rx={14 * u} fill={BRASS} stroke="#3e1e0a" strokeWidth={1.5 * u} />
                        <text x={lx} y={ly - 15 * u} textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight={800} fontSize={13.5 * u} fill="#2a1206">
                          {pv.label}
                        </text>
                      </g>
                    );
                  })()}
              </>
            );
          })()}
        </g>
      )}
      {p.hand && (
        <g className="mcHand" aria-hidden="true" transform={`translate(${(p.hand.at in g.pits ? g.pits[p.hand.at][0] : g.stores[p.hand.at as 6 | 13].x)} ${(p.hand.at in g.pits ? g.pits[p.hand.at][1] - R - 18 * u : g.stores[p.hand.at as 6 | 13].y - g.stores[p.hand.at as 6 | 13].ry * 0.5)})`}>
          <circle r={16 * u} fill="#2a1206" stroke={BRASS} strokeWidth={2 * u} />
          <text y={5.5 * u} textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight={800} fontSize={15 * u} fill="#fbeedc">
            {p.hand.n}
          </text>
        </g>
      )}
    </svg>
  );
});
