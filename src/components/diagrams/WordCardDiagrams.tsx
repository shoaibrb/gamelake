import type { BackgammonDiagram, DiceDiagram, GroupsDiagram, LettersDiagram, OkeyDiagram, PyramidDiagram, StarDiagram } from "@/content/articles/types";
import { Card } from "./HeartsDiagram";
import { Arrow, C, Svg } from "./Diagram";

/*
 * Diagrams for the card and word guides that have no board of their own elsewhere:
 * Pyramid Solitaire (the seven-row pyramid, stock and waste), Word Scramble (letter tiles and the
 * answer slots) and Word Groups (the 4×4 board with solved groups as coloured bars).
 */

const PW = 38;
const PH = 54;

/** Pyramid: cards row by row (row r has r + 1 cards); "" is a removed card. Covered cards are dimmed. */
export function Pyramid({ d, alt }: { d: PyramidDiagram; alt: string }) {
  const rows = d.rows;
  const n = rows.length;
  const gx = 4;
  const stepY = 30;
  const W = 360;
  const top = 14;
  const pyrH = top + (n - 1) * stepY + PH;
  const hasPiles = d.stock !== undefined || d.waste !== undefined;
  const H = pyrH + (hasPiles ? PH + (d.labels ? 44 : 30) : 12) + (d.note ? 22 : 0);
  const cx = W / 2;
  const pos = new Map<string, { x: number; y: number }>();
  const covered = (r: number, i: number) =>
    r + 1 < n && (Boolean(rows[r + 1][i]) || Boolean(rows[r + 1][i + 1]));
  const ringOf = (c: string) => (d.ring?.includes(c) ? "lime" : d.warn?.includes(c) ? "orange" : undefined);
  const cards: React.ReactNode[] = [];
  rows.forEach((row, r) => {
    const rowW = (r + 1) * PW + r * gx;
    row.forEach((code, i) => {
      const x = cx - rowW / 2 + i * (PW + gx);
      const y = top + r * stepY;
      if (!code) {
        cards.push(
          <rect key={`e${r}.${i}`} x={x} y={y} width={PW} height={PH} rx={5} fill="none" stroke={C.line} strokeWidth={1.5} strokeDasharray="4 4" />,
        );
        return;
      }
      pos.set(code, { x, y });
      const dim = covered(r, i) && !ringOf(code);
      cards.push(
        <g key={code}>
          <Card x={x} y={y} code={code} ring={ringOf(code)} w={PW} h={PH} />
          {/* dimmed with a solid shade, so the cards underneath don't show through */}
          {dim && <rect x={x} y={y} width={PW} height={PH} rx={5} fill={C.deep} opacity={0.45} />}
        </g>,
      );
    });
  });
  const py = pyrH + 18;
  const sx = cx - PW - 26;
  const wx = cx + 26;
  if (d.waste) pos.set(d.waste, { x: wx, y: py });
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect width={W} height={H} rx={14} fill="#2a4d78" />
      {cards}
      {hasPiles && (
        <g>
          {d.stock !== undefined &&
            (d.stock > 0 ? (
              Array.from({ length: Math.min(3, d.stock) }, (_, k) => (
                <g key={k}>
                  <rect x={sx - k * 2} y={py - k * 2} width={PW} height={PH} rx={5} fill="#2b6e5a" stroke="#d8c58f" strokeWidth={1.2} />
                  <circle cx={sx - k * 2 + PW / 2} cy={py - k * 2 + PH / 2} r={9} fill="none" stroke="#d8c58f" strokeWidth={1.4} opacity={0.8} />
                </g>
              ))
            ) : (
              <rect x={sx} y={py} width={PW} height={PH} rx={5} fill="none" stroke={C.line} strokeWidth={1.5} strokeDasharray="4 4" />
            ))}
          {d.waste ? (
            <Card x={wx} y={py} code={d.waste} ring={ringOf(d.waste)} w={PW} h={PH} />
          ) : (
            <rect x={wx} y={py} width={PW} height={PH} rx={5} fill="none" stroke={C.line} strokeWidth={1.5} strokeDasharray="4 4" />
          )}
          {d.labels && (
            <>
              <text x={sx + PW / 2} y={py + PH + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.muted}>
                {d.labels[0]}
              </text>
              <text x={wx + PW / 2} y={py + PH + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.muted}>
                {d.labels[1]}
              </text>
            </>
          )}
        </g>
      )}
      {(d.pairs ?? []).map(([a, b], k) => {
        const p = pos.get(a);
        const q = pos.get(b);
        if (!p || !q) return null;
        return (
          <line
            key={k}
            x1={p.x + PW / 2}
            y1={p.y + PH / 2}
            x2={q.x + PW / 2}
            y2={q.y + PH / 2}
            stroke={C.lime}
            strokeWidth={3}
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
        );
      })}
      {d.note && (
        <text x={cx} y={H - 10} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.text}>
          {d.note}
        </text>
      )}
    </Svg>
  );
}

/** Letter tiles looks: "fridge" (Word Scramble's magnets on a mint fridge door), "ladder" (Word Ladder's ivory tiles on
 *  walnut, gold for the letters to spot, sage for the answer), none = the plain look (Hangman, the Christmas page). */
const LETTER_LOOKS = {
  // literal colours (C's values): this table is built when the module loads, and Diagram.tsx imports this file
  plain: { bg: "#2a4d78", ink: "#14303a", tile: "#f7efd9", edge: "#a8956a", hi: "#c8f53b", hiEdge: "#5f8400", slot: "#2fc8c0", done: "#c8f53b", slotInk: "#0a1f2b", muted: "#9db7bf", empty: "#0a1f2b", line: "#1e4456" },
  fridge: { bg: "#bfe3d4", ink: "#2b2b2b", tile: "#fffaf0", edge: "#c9bfa8", hi: "#ffd84d", hiEdge: "#c9a21c", slot: "#4a8fe0", done: "#4caf62", slotInk: "#ffffff", muted: "#3f6b5c", empty: "#ffffff", line: "#8fbfae" },
  ladder: { bg: "#3b2516", ink: "#2f2418", tile: "#f3ead6", edge: "#b9a37a", hi: "#e0b85a", hiEdge: "#8f6a1f", slot: "#7f9a6a", done: "#7f9a6a", slotInk: "#fbf6ea", muted: "#d8c39a", empty: "#2a1a0f", line: "#8f6a1f" },
};

/** Word Scramble: the shuffled letter tiles, and the answer slots below (filled, part-filled or empty). */
export function Letters({ d, alt }: { d: LettersDiagram; alt: string }) {
  const L = LETTER_LOOKS[d.look ?? "plain"];
  const tiles = [...d.tiles];
  const slots = d.slots !== undefined ? [...d.slots] : null;
  const n = Math.max(tiles.length, slots?.length ?? 0);
  const S = n > 8 ? 34 : 40;
  const g = 6;
  const pad = 14;
  const W = Math.max(300, pad * 2 + n * S + (n - 1) * g);
  const rowW = (k: number) => k * S + (k - 1) * g;
  const themeH = d.theme ? 26 : 0;
  const H = pad + themeH + S + (slots ? 22 + S : 0) + pad;
  const x0 = (k: number) => (W - rowW(k)) / 2;
  const ty = pad + themeH;
  const sy = ty + S + 22;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect width={W} height={H} rx={14} fill={L.bg} />
      {d.theme && (
        <text x={W / 2} y={pad + 12} textAnchor="middle" fontSize={13} fontWeight={800} fill={L.muted}>
          {d.theme}
        </text>
      )}
      {tiles.map((ch, i) => {
        const x = x0(tiles.length) + i * (S + g);
        const hi = d.highlight?.includes(i);
        const used = d.used?.includes(i);
        return (
          <g key={`t${i}`} opacity={used ? 0.3 : 1}>
            <rect x={x} y={ty + 3} width={S} height={S} rx={8} fill={hi ? L.hiEdge : L.edge} />
            <rect x={x} y={ty} width={S} height={S} rx={8} fill={hi ? L.hi : L.tile} />
            <text x={x + S / 2} y={ty + S / 2 + 8} textAnchor="middle" fontSize={S * 0.55} fontWeight={800} fill={L.ink}>
              {ch}
            </text>
          </g>
        );
      })}
      {slots && (
        <>
          <Arrow x1={W / 2} y1={ty + S + 4} x2={W / 2} y2={sy - 3} color={L.muted} width={2.5} />
          {slots.map((ch, i) => {
            const x = x0(slots.length) + i * (S + g);
            const filled = ch !== "_";
            return (
              <g key={`s${i}`}>
                <rect
                  x={x}
                  y={sy}
                  width={S}
                  height={S}
                  rx={8}
                  fill={filled ? (d.solved ? L.done : L.slot) : L.empty}
                  fillOpacity={filled ? 1 : 0.5}
                  stroke={filled ? "none" : L.line}
                  strokeWidth={2}
                  strokeDasharray={filled || d.look !== "ladder" ? undefined : "5 4"}
                />
                {filled && (
                  <text x={x + S / 2} y={sy + S / 2 + 8} textAnchor="middle" fontSize={S * 0.55} fontWeight={800} fill={L.slotInk}>
                    {ch}
                  </text>
                )}
              </g>
            );
          })}
        </>
      )}
    </Svg>
  );
}

/** Word Groups' corkboard (21 Nov 2026): yellow, green, blue, pink highlighter strips by level. */
const LEVEL_COLORS = ["#ffe066", "#a6e396", "#9ad6ff", "#ffa8d6"];

/** Word Groups: solved groups as strips pinned on top, then the index cards still on the board, four per row, on cork. */
export function Groups({ d, alt }: { d: GroupsDiagram; alt: string }) {
  const solved = d.solved ?? [];
  const words = d.words;
  const rows = Math.ceil(words.length / 4);
  const W = 400;
  const pad = 14;
  const g = 7;
  const cw = (W - pad * 2 - g * 3) / 4;
  const ch = 44;
  const barH = 50;
  const H = pad * 2 + solved.length * (barH + g) + rows * (ch + g) - (rows ? g : 0) + (d.mistakes !== undefined ? 30 : 0);
  const longest = Math.max(...words.map((w) => w.length), 1);
  const fs = longest > 9 ? 12 : longest > 7 ? 14 : 16;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 440}>
      <rect width={W} height={H} rx={14} fill="#7a5233" />
      <rect x={5} y={5} width={W - 10} height={H - 10} rx={10} fill="#c9935e" />
      {Array.from({ length: 60 }, (_, k) => (
        <circle key={`c${k}`} cx={10 + ((k * 97) % (W - 20))} cy={10 + ((k * 53) % (H - 20))} r={1.3 + (k % 3) * 0.5} fill="#9c6a3c" opacity={0.45} />
      ))}
      {solved.map((s, k) => {
        const y = pad + k * (barH + g);
        return (
          <g key={`b${k}`}>
            <rect x={pad} y={y + 2} width={W - pad * 2} height={barH} rx={4} fill="#000" opacity={0.15} />
            <rect x={pad} y={y} width={W - pad * 2} height={barH} rx={4} fill={LEVEL_COLORS[(s.level - 1) % 4]} />
            <circle cx={pad + 10} cy={y + 10} r={4.5} fill="#d9342b" />
            <circle cx={W - pad - 10} cy={y + 10} r={4.5} fill="#d9342b" />
            <text x={W / 2} y={y + 21} textAnchor="middle" fontSize={14} fontWeight={800} fill="#2b2620">
              {s.name}
            </text>
            <text x={W / 2} y={y + 39} textAnchor="middle" fontSize={12} fontWeight={600} fill="#2b2620" opacity={0.85}>
              {s.words.join(", ")}
            </text>
          </g>
        );
      })}
      {words.map((w, i) => {
        const x = pad + (i % 4) * (cw + g);
        const y = pad + solved.length * (barH + g) + Math.floor(i / 4) * (ch + g);
        const picked = d.picked?.includes(w);
        const warn = d.warn?.includes(w);
        // shrink long or wide words (AKKORDEON, SCHILDKRÖTE) so they stay inside the card
        const wfs = Math.min(fs, Math.floor((cw - 10) / (w.length * 0.72)));
        return (
          <g key={`w${i}`}>
            <rect x={x + 1} y={y + (picked ? 4 : 2)} width={cw} height={ch} rx={3} fill="#000" opacity={picked ? 0.25 : 0.15} />
            <rect x={x} y={y} width={cw} height={ch} rx={3} fill="#fffdf6" stroke={warn ? "#d9342b" : "none"} strokeWidth={3} />
            <line x1={x + 4} y1={y + 12} x2={x + cw - 4} y2={y + 12} stroke="#e98a8a" strokeWidth={1} opacity={0.7} />
            {picked ? (
              <rect x={x + cw / 2 - 16} y={y - 5} width={32} height={11} fill="#ffe066" opacity={0.85} transform={`rotate(-4 ${x + cw / 2} ${y})`} />
            ) : (
              <circle cx={x + cw / 2} cy={y + 5} r={3.4} fill="#c9a27a" />
            )}
            <text x={x + cw / 2} y={y + ch / 2 + 4 + wfs * 0.36} textAnchor="middle" fontSize={wfs} fontWeight={800} fill="#2b2620">
              {w}
            </text>
          </g>
        );
      })}
      {d.mistakes !== undefined && (
        <g>
          {Array.from({ length: 4 }, (_, k) => {
            const x = W / 2 - 42 + k * 28;
            const y = H - pad - 8;
            const left = k < 4 - d.mistakes!;
            return left ? (
              <g key={k}>
                <circle cx={x + 1} cy={y + 2} r={8} fill="#000" opacity={0.2} />
                <circle cx={x} cy={y} r={8} fill="#d9342b" />
                <circle cx={x - 2.5} cy={y - 2.5} r={2.4} fill="#fff" opacity={0.5} />
              </g>
            ) : (
              <circle key={k} cx={x} cy={y} r={2.2} fill="#5a3a22" opacity={0.7} />
            );
          })}
        </g>
      )}
    </Svg>
  );
}

const PIPS: Record<number, [number, number][]> = {
  1: [[0.5, 0.5]],
  2: [[0.27, 0.27], [0.73, 0.73]],
  3: [[0.27, 0.27], [0.5, 0.5], [0.73, 0.73]],
  4: [[0.27, 0.27], [0.73, 0.27], [0.27, 0.73], [0.73, 0.73]],
  5: [[0.27, 0.27], [0.73, 0.27], [0.5, 0.5], [0.27, 0.73], [0.73, 0.73]],
  6: [[0.27, 0.25], [0.73, 0.25], [0.27, 0.5], [0.73, 0.5], [0.27, 0.75], [0.73, 0.75]],
};

/** Farkle-style dice on the saloon's plank table (21 Nov 2026): one row per roll, scoring dice ringed amber, dead dice
 *  dimmed, a label and points per row. */
export function Dice({ d, alt }: { d: DiceDiagram; alt: string }) {
  const S = 40;
  const g = 9;
  const pad = 14;
  const labelW = d.rows.some((r) => r.label) ? 108 : 0;
  const ptsW = d.rows.some((r) => r.pts) ? Math.max(74, ...d.rows.map((r) => (r.pts ?? "").length * 9.5 + 14)) : 0;
  const maxDice = Math.max(...d.rows.map((r) => r.dice.length), 1);
  const W = Math.max(300, pad * 2 + labelW + maxDice * S + (maxDice - 1) * g + ptsW);
  const rowH = S + 16;
  const H = pad * 2 + d.rows.length * rowH - 16;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 440}>
      <defs>
        <linearGradient id="dice-plank" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b4326" />
          <stop offset="0.5" stopColor="#734a2a" />
          <stop offset="1" stopColor="#66401f" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} rx={14} fill="url(#dice-plank)" />
      {Array.from({ length: Math.floor(W / 70) }, (_, k) => (
        <rect key={k} x={(k + 1) * 70} y={0} width={2} height={H} fill="#2e1a0c" opacity={0.45} />
      ))}
      {d.rows.map((row, r) => {
        const y = pad + r * rowH;
        return (
          <g key={r}>
            {row.label && (
              <text x={pad} y={y + S / 2 + 5} fontSize={13} fontWeight={800} fill="#f0c890">
                {row.label}
              </text>
            )}
            {row.dice.map((f, i) => {
              const x = pad + labelW + i * (S + g);
              const keep = row.keep?.includes(i);
              const dead = row.dim?.includes(i);
              return (
                <g key={i} opacity={dead ? 0.4 : 1}>
                  {keep && <rect x={x - 4} y={y - 4} width={S + 8} height={S + 8} rx={11} fill="none" stroke="#f0a84a" strokeWidth={3.2} />}
                  <rect x={x} y={y + 3} width={S} height={S} rx={8} fill="#b9a47e" />
                  <rect x={x} y={y} width={S} height={S} rx={8} fill="#f6ecd8" />
                  {(PIPS[f] ?? []).map(([px, py], k) => (
                    <circle key={k} cx={x + px * S} cy={y + py * S} r={S * 0.085} fill={f === 1 ? "#a8321e" : "#2a1a0e"} />
                  ))}
                </g>
              );
            })}
            {row.pts && (
              <text x={W - pad} y={y + S / 2 + 6} textAnchor="end" fontSize={16} fontWeight={800} fill={row.farkle ? "#ff8a6a" : "#f6be6a"}>
                {row.pts}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

const OKEY_COL: Record<string, string> = { r: "#d9412e", y: "#d98a00", b: "#1f6fd1", k: "#14303a" };

function OkeyTile({ x, y, code, w, h, ring }: { x: number; y: number; code: string; w: number; h: number; ring?: "lime" | "orange" | "gold" }) {
  const joker = code === "J";
  const c = joker ? "k" : code[0];
  const n = joker ? "" : code.slice(1);
  const col = OKEY_COL[c] ?? C.ink;
  const mx = x + w / 2;
  const my = y + h * 0.72;
  const m = w * 0.13;
  return (
    <g>
      {ring && (
        <rect x={x - 3.5} y={y - 3.5} width={w + 7} height={h + 7} rx={8} fill="none" stroke={ring === "lime" ? C.lime : ring === "gold" ? "#f2b400" : C.orange} strokeWidth={3} />
      )}
      <rect x={x} y={y + 3} width={w} height={h} rx={6} fill="#c9b88f" />
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#fffdf6" />
      {joker ? (
        <path
          d={`M${mx} ${y + h * 0.22} l${w * 0.09} ${h * 0.17} l${w * 0.19} ${h * 0.02} l-${w * 0.14} ${h * 0.13} l${w * 0.05} ${h * 0.2} l-${w * 0.19} -${h * 0.1} l-${w * 0.19} ${h * 0.1} l${w * 0.05} -${h * 0.2} l-${w * 0.14} -${h * 0.13} l${w * 0.19} -${h * 0.02}z`}
          fill="#2f9c55"
        />
      ) : (
        <>
          <text x={mx} y={y + h * 0.45} textAnchor="middle" fontSize={h * 0.4} fontWeight={800} fill={col} letterSpacing={n.length > 1 ? -1 : 0}>
            {n}
          </text>
          {c === "r" && <circle cx={mx} cy={my} r={m} fill={col} />}
          {c === "y" && <path d={`M${mx} ${my - m * 1.1} L${mx + m * 1.1} ${my + m * 0.9} L${mx - m * 1.1} ${my + m * 0.9}Z`} fill={col} />}
          {c === "b" && <rect x={mx - m * 0.9} y={my - m * 0.9} width={m * 1.8} height={m * 1.8} fill={col} />}
          {c === "k" && <path d={`M${mx} ${my - m * 1.2} L${mx + m} ${my} L${mx} ${my + m * 1.2} L${mx - m} ${my}Z`} fill={col} />}
        </>
      )}
    </g>
  );
}

/**
 * Okey tiles: rows of tiles (a rack, or example sets), each tile "r5" "y12" "b1" "k13" (red, yellow,
 * blue, black) or "J" (a false joker); "" leaves a gap. Optional indicator and okey shown above the rows.
 */
export function Okey({ d, alt, t }: { d: OkeyDiagram; alt: string; t: { indicator: string; okey: string } }) {
  const w = 30;
  const h = 42;
  const g = 4;
  const pad = 14;
  const labelW = d.rows.some((r) => r.label) ? 96 : 0;
  const maxN = Math.max(...d.rows.map((r) => r.tiles.length), 1);
  const noteW = Math.max(0, ...d.rows.map((r) => (r.note ? r.note.length * 7.6 + 14 : 0)));
  const W = Math.max(300, pad * 2 + labelW + maxN * w + (maxN - 1) * g + noteW);
  const head = d.indicator ? h + 30 : 0;
  const rowH = h + 18 + (d.rows.some((r) => r.sets) ? 14 : 0);
  const H = pad * 2 + head + d.rows.length * rowH - 12;
  const ringOf = (r: number, i: number) =>
    d.ring?.includes(`${r},${i}`) ? "lime" : d.warn?.includes(`${r},${i}`) ? "orange" : d.wild?.includes(`${r},${i}`) ? "gold" : undefined;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 460}>
      <rect width={W} height={H} rx={14} fill={C.deep} />
      {d.indicator && (
        <g>
          <OkeyTile x={W / 2 - w - 40} y={pad} code={d.indicator} w={w} h={h} />
          <text x={W / 2 - w / 2 - 40} y={pad + h + 18} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.muted}>
            {t.indicator}
          </text>
          <Arrow x1={W / 2 - 34} y1={pad + h / 2} x2={W / 2 + 26} y2={pad + h / 2} color={C.muted} width={2.5} />
          {d.okey && (
            <>
              <OkeyTile x={W / 2 + 34} y={pad} code={d.okey} w={w} h={h} ring="gold" />
              <text x={W / 2 + 34 + w / 2} y={pad + h + 18} textAnchor="middle" fontSize={11} fontWeight={800} fill="#f2b400">
                {t.okey}
              </text>
            </>
          )}
        </g>
      )}
      {d.rows.map((row, r) => {
        const y = pad + head + r * rowH;
        const x0 = pad + labelW;
        return (
          <g key={r}>
            {row.label && (
              <text x={pad} y={y + h / 2 + 5} fontSize={12.5} fontWeight={800} fill={C.muted}>
                {row.label}
              </text>
            )}
            {row.tiles.map((code, i) =>
              code ? <OkeyTile key={i} x={x0 + i * (w + g)} y={y} code={code} w={w} h={h} ring={ringOf(r, i)} /> : null,
            )}
            {(row.sets ?? []).map(([a, b], k) => (
              <rect key={`s${k}`} x={x0 + a * (w + g)} y={y + h + 9} width={(b - a + 1) * w + (b - a) * g} height={4} rx={2} fill={C.lime} />
            ))}
            {row.note && (
              <text x={x0 + maxN * (w + g) + 8} y={y + h / 2 + 5} fontSize={13} fontWeight={800} fill={C.lime}>
                {row.note}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/** The game's glass colours ("Birch & Glass"): you red, Hops blue, then amber, emerald, violet, pearl. */
const STAR_COLS = ["#e0503f", "#3f7ee0", "#f0b42a", "#2f9e64", "#8a5ad6", "#ece6da"];
const STAR_DARK = ["#9e1d16", "#173f8c", "#a86f06", "#17603a", "#4f2a92", "#9c9384"];
/** Camps clockwise from the bottom, as in the game: 0 bottom … 3 top … 5 bottom-right. */
const campOf = (q: number, r: number) => {
  const s = -q - r;
  return r > 4 ? 0 : q < -4 ? 1 : s > 4 ? 2 : r < -4 ? 3 : q > 4 ? 4 : s < -4 ? 5 : -1;
};
const STAR_HOLES: [number, number][] = (() => {
  const h: [number, number][] = [];
  for (let r = -8; r <= 8; r++)
    for (let q = -8; q <= 8; q++) {
      const s = -q - r;
      if (s < -8 || s > 8) continue;
      if ((q <= 4 && r <= 4 && s <= 4) || (q >= -4 && r >= -4 && s >= -4)) h.push([q, r]);
    }
  return h;
})();

/**
 * Chinese Checkers star. Holes are "q,r" (axial: x = q + r/2, y = r·√3/2; the bottom camp has r > 4).
 * `camps` fills whole starting triangles; `marbles` adds "q,r:colour", `empty` clears holes;
 * `path` draws a step or jump chain from its first hole; `dots` are lime target dots.
 */
export function Star({ d, alt }: { d: StarDiagram; alt: string }) {
  const k = 22;
  const W = 400;
  const H = 400;
  const cx = W / 2;
  const cy = H / 2;
  const X = (q: number, r: number) => cx + (q + r / 2) * k;
  const Y = (q: number, r: number) => cy + r * 0.866 * k;
  const key = (q: number, r: number) => `${q},${r}`;
  const at = new Map<string, number>();
  for (const { camp, color } of d.camps ?? [])
    for (const [q, r] of STAR_HOLES) if (campOf(q, r) === camp) at.set(key(q, r), color);
  for (const m of d.marbles ?? []) {
    const [pos, c] = m.split(":");
    at.set(pos, Number(c));
  }
  for (const e of d.empty ?? []) at.delete(e);
  const pt = (s: string) => {
    const [q, r] = s.split(",").map(Number);
    return { x: X(q, r), y: Y(q, r) };
  };
  const tipsAx: [number, number][] = [[-4, 8], [-8, 4], [-4, -4], [4, -8], [8, -4], [4, 4]];
  const tri = (a: [number, number], b: [number, number], c: [number, number]) =>
    `${X(...a)},${Y(...a)} ${X(...b)},${Y(...b)} ${X(...c)},${Y(...c)}`;
  const path = d.path ?? [];
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect width={W} height={H} rx={14} fill="#2a4d78" />
      {[0, 1].map((o) => (
        <polygon
          key={o}
          points={tri(tipsAx[o], tipsAx[o + 2], tipsAx[(o + 4) % 6])}
          fill="#e8cc98"
          stroke="#e8cc98"
          strokeWidth={30}
          strokeLinejoin="round"
        />
      ))}
      {(d.tint ?? []).map(({ camp, color }) => {
        const t = tipsAx[camp];
        const far = STAR_HOLES.filter(([q, r]) => campOf(q, r) === camp && Math.max(Math.abs(q - t[0]), Math.abs(r - t[1]), Math.abs(q + r - t[0] - t[1])) === 3);
        far.sort((a, b) => X(...a) - X(...b) || Y(...a) - Y(...b));
        return (
          <polygon key={`t${camp}`} points={tri(t, far[0], far[far.length - 1])} fill={STAR_COLS[color]} stroke={STAR_COLS[color]} strokeWidth={14} strokeLinejoin="round" opacity={0.28} />
        );
      })}
      {STAR_HOLES.map(([q, r]) => (
        <circle key={`h${q},${r}`} cx={X(q, r)} cy={Y(q, r)} r={5.2} fill="#8d6a3e" />
      ))}
      {path.length > 1 &&
        path.slice(1).map((p, i) => {
          const a = pt(path[i]);
          const b = pt(p);
          return <line key={`p${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#3a2410" strokeWidth={2.4} strokeDasharray="4 4" strokeLinecap="round" />;
        })}
      {[...at].map(([pos, c]) => {
        const { x, y } = pt(pos);
        return (
          <g key={`m${pos}`}>
            <circle cx={x} cy={y + 1.6} r={8.4} fill={STAR_DARK[c]} />
            <circle cx={x} cy={y} r={8.4} fill={STAR_COLS[c]} />
            <ellipse cx={x - 2.6} cy={y - 3} rx={3} ry={1.9} fill="#fff" opacity={0.65} />
          </g>
        );
      })}
      {path.slice(1).map((p, i) => {
        const { x, y } = pt(p);
        return i === path.length - 2 ? (
          <g key={`e${i}`}>
            <circle cx={x} cy={y} r={11} fill="none" stroke="#2a4d78" strokeWidth={5.5} />
            <circle cx={x} cy={y} r={11} fill="none" stroke={C.lime} strokeWidth={3} />
          </g>
        ) : (
          <circle key={`e${i}`} cx={x} cy={y} r={3.4} fill={C.lime} stroke="#2a4d78" strokeWidth={1.2} />
        );
      })}
      {(d.dots ?? []).map((p) => {
        const { x, y } = pt(p);
        return <circle key={`d${p}`} cx={x} cy={y} r={4} fill={C.lime} />;
      })}
      {(d.ring ?? []).map((p) => {
        const { x, y } = pt(p);
        return <circle key={`r${p}`} cx={x} cy={y} r={11.5} fill="none" stroke={C.orange} strokeWidth={3} />;
      })}
    </Svg>
  );
}

/**
 * Backgammon board from your side, as in the game: points 1–6 (your home) bottom right, 7–12 bottom left,
 * 13–18 top left, 19–24 top right; the bar in the middle. Checkers by point in YOUR numbering.
 */
export function Backgammon({ d, alt }: { d: BackgammonDiagram; alt: string }) {
  const W = 420;
  const H = 300;
  const m = 12;
  const bar = 22;
  const pw = (W - 2 * m - bar) / 12;
  const ph = 112;
  const R = Math.min(pw / 2 - 1.5, 13);
  const colX = (p: number) => {
    // 1–6 bottom right (right to left), 7–12 bottom left, 13–18 top left (left to right), 19–24 top right
    const i = p <= 12 ? 12 - p : p - 13; // 0..11 from the left
    return m + i * pw + (i >= 6 ? bar : 0);
  };
  const top = (p: number) => p >= 13;
  const ring = new Set(d.ring ?? []);
  const warn = new Set(d.warn ?? []);
  const checkers: React.ReactNode[] = [];
  const stack = (p: number, n: number, mine: boolean) => {
    const x = colX(p) + pw / 2;
    const show = Math.min(n, 5);
    for (let k = 0; k < show; k++) {
      const y = top(p) ? m + R + 1 + k * (2 * R + 1) : H - m - R - 1 - k * (2 * R + 1);
      checkers.push(
        <g key={`${mine ? "y" : "o"}${p}-${k}`}>
          <circle cx={x} cy={y + 1.5} r={R} fill={mine ? "#2f7d1f" : "#3b1f0c"} />
          <circle cx={x} cy={y} r={R} fill={mine ? "#7ed957" : "#8a4b22"} />
          <circle cx={x} cy={y} r={R * 0.62} fill="none" stroke={mine ? "#b8f08f" : "#b57643"} strokeWidth={1.4} />
          {k === show - 1 && n > 5 && (
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill={mine ? "#0a1f2b" : "#fff"}>
              {n}
            </text>
          )}
        </g>,
      );
    }
  };
  for (const [p, n] of Object.entries(d.you ?? {})) stack(Number(p), n, true);
  for (const [p, n] of Object.entries(d.opp ?? {})) stack(Number(p), n, false);
  const center = (p: number) => ({ x: colX(p) + pw / 2, y: top(p) ? m + ph * 0.55 : H - m - ph * 0.55 });
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 460}>
      <rect width={W} height={H} rx={12} fill="#7d4b24" />
      <rect x={m - 4} y={m - 4} width={W - 2 * m + 8} height={H - 2 * m + 8} rx={6} fill="#1d5470" />
      <rect x={m + 6 * pw} y={m - 4} width={bar} height={H - 2 * m + 8} fill="#5f3518" />
      {Array.from({ length: 24 }, (_, i) => i + 1).map((p) => {
        const x0 = colX(p);
        const isTop = top(p);
        const base = isTop ? m : H - m;
        const tip = isTop ? m + ph : H - m - ph;
        const light = p % 2 === 0;
        return (
          <g key={`pt${p}`}>
            <path
              d={`M${x0 + 1} ${base} L${x0 + pw / 2} ${tip} L${x0 + pw - 1} ${base}Z`}
              fill={ring.has(p) ? C.lime : warn.has(p) ? C.orange : light ? "#f1d7a6" : "#e2694a"}
              opacity={ring.has(p) || warn.has(p) ? 0.85 : 1}
            />
            <text x={x0 + pw / 2} y={isTop ? m + ph + 14 : H - m - ph - 6} textAnchor="middle" fontSize={10} fontWeight={700} fill="#cfe3e8">
              {p}
            </text>
          </g>
        );
      })}
      {checkers}
      {(d.bar ?? [0, 0]).map((n, s) =>
        n > 0 ? (
          <g key={`bar${s}`}>
            <circle cx={m + 6 * pw + bar / 2} cy={H / 2 + (s === 0 ? 20 : -20)} r={R - 1} fill={s === 0 ? "#7ed957" : "#8a4b22"} stroke="#0a1f2b" strokeWidth={1} />
            {n > 1 && (
              <text x={m + 6 * pw + bar / 2} y={H / 2 + (s === 0 ? 24 : -16)} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0a1f2b">
                {n}
              </text>
            )}
          </g>
        ) : null,
      )}
      {(d.arrows ?? []).map(([a, b], k) => {
        const p = center(a);
        const q = b === 0 ? { x: W - 2, y: H - m - 20 } : center(b);
        return <Arrow key={`a${k}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} color={C.lime} width={3} />;
      })}
      {d.dice && (
        <g>
          {d.dice.map((f, i) => {
            const s = 24;
            const x = m + 9 * pw + bar + (i - d.dice!.length / 2) * (s + 6) + 3;
            const y = H / 2 - s / 2;
            return (
              <g key={`d${i}`}>
                <rect x={x} y={y} width={s} height={s} rx={5} fill="#fffdf6" stroke="#b9b2a0" />
                {(PIPS[f] ?? []).map(([px, py], j) => (
                  <circle key={j} cx={x + px * s} cy={y + py * s} r={2.2} fill="#14303a" />
                ))}
              </g>
            );
          })}
        </g>
      )}
    </Svg>
  );
}
