import type { DiceDiagram, GroupsDiagram, LettersDiagram, PyramidDiagram } from "@/content/articles/types";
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
        <g key={code} opacity={dim ? 0.55 : 1}>
          <Card x={x} y={y} code={code} ring={ringOf(code)} w={PW} h={PH} />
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
      <rect width={W} height={H} rx={14} fill={C.deep} />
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

/** Word Scramble: the shuffled letter tiles, and the answer slots below (filled, part-filled or empty). */
export function Letters({ d, alt }: { d: LettersDiagram; alt: string }) {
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
      <rect width={W} height={H} rx={14} fill={C.deep} />
      {d.theme && (
        <text x={W / 2} y={pad + 12} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.muted}>
          {d.theme}
        </text>
      )}
      {tiles.map((ch, i) => {
        const x = x0(tiles.length) + i * (S + g);
        const lime = d.highlight?.includes(i);
        const used = d.used?.includes(i);
        return (
          <g key={`t${i}`} opacity={used ? 0.3 : 1}>
            <rect x={x} y={ty + 3} width={S} height={S} rx={8} fill={lime ? "#5f8400" : "#a8956a"} />
            <rect x={x} y={ty} width={S} height={S} rx={8} fill={lime ? C.lime : "#f7efd9"} />
            <text x={x + S / 2} y={ty + S / 2 + 8} textAnchor="middle" fontSize={S * 0.55} fontWeight={800} fill="#14303a">
              {ch}
            </text>
          </g>
        );
      })}
      {slots && (
        <>
          <Arrow x1={W / 2} y1={ty + S + 4} x2={W / 2} y2={sy - 3} color={C.muted} width={2.5} />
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
                  fill={filled ? (d.solved ? C.lime : "#2fc8c0") : C.ink}
                  fillOpacity={filled ? 1 : 0.5}
                  stroke={filled ? "none" : C.line}
                  strokeWidth={2}
                />
                {filled && (
                  <text x={x + S / 2} y={sy + S / 2 + 8} textAnchor="middle" fontSize={S * 0.55} fontWeight={800} fill="#0a1f2b">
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

const LEVEL_COLORS = ["#c8f53b", "#1fd1c1", "#ff8a57", "#a08cff"];

/** Word Groups: solved groups as coloured bars on top, then the words still on the board, four per row. */
export function Groups({ d, alt }: { d: GroupsDiagram; alt: string }) {
  const solved = d.solved ?? [];
  const words = d.words;
  const rows = Math.ceil(words.length / 4);
  const W = 400;
  const pad = 12;
  const g = 7;
  const cw = (W - pad * 2 - g * 3) / 4;
  const ch = 44;
  const barH = 50;
  const H = pad * 2 + solved.length * (barH + g) + rows * (ch + g) - (rows ? g : 0) + (d.mistakes !== undefined ? 30 : 0);
  const longest = Math.max(...words.map((w) => w.length), 1);
  const fs = longest > 9 ? 12 : longest > 7 ? 14 : 16;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 440}>
      <rect width={W} height={H} rx={14} fill={C.deep} />
      {solved.map((s, k) => {
        const y = pad + k * (barH + g);
        return (
          <g key={`b${k}`}>
            <rect x={pad} y={y} width={W - pad * 2} height={barH} rx={10} fill={LEVEL_COLORS[(s.level - 1) % 4]} />
            <text x={W / 2} y={y + 21} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0a1f2b">
              {s.name}
            </text>
            <text x={W / 2} y={y + 39} textAnchor="middle" fontSize={12} fontWeight={600} fill="#0a1f2b" opacity={0.8}>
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
        return (
          <g key={`w${i}`}>
            <rect x={x} y={y + 3} width={cw} height={ch} rx={9} fill={picked ? "#5f8400" : "#a8956a"} />
            <rect x={x} y={y} width={cw} height={ch} rx={9} fill={picked ? C.lime : "#f7efd9"} stroke={warn ? C.orange : "none"} strokeWidth={3} />
            <text x={x + cw / 2} y={y + ch / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={800} fill="#14303a">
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
            return (
              <ellipse key={k} cx={x} cy={y} rx={10} ry={7} fill={left ? C.padLight : C.line} opacity={left ? 1 : 0.6} />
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

/** Farkle-style dice: one row per roll, scoring dice ringed lime, dead dice dimmed, a label and points per row. */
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
      <rect width={W} height={H} rx={14} fill={C.deep} />
      {d.rows.map((row, r) => {
        const y = pad + r * rowH;
        return (
          <g key={r}>
            {row.label && (
              <text x={pad} y={y + S / 2 + 5} fontSize={13} fontWeight={800} fill={C.muted}>
                {row.label}
              </text>
            )}
            {row.dice.map((f, i) => {
              const x = pad + labelW + i * (S + g);
              const keep = row.keep?.includes(i);
              const dead = row.dim?.includes(i);
              return (
                <g key={i} opacity={dead ? 0.4 : 1}>
                  {keep && <rect x={x - 4} y={y - 4} width={S + 8} height={S + 8} rx={11} fill="none" stroke={C.lime} strokeWidth={3.2} />}
                  <rect x={x} y={y + 3} width={S} height={S} rx={8} fill="#b9b2a0" />
                  <rect x={x} y={y} width={S} height={S} rx={8} fill="#fffdf6" />
                  {(PIPS[f] ?? []).map(([px, py], k) => (
                    <circle key={k} cx={x + px * S} cy={y + py * S} r={S * 0.085} fill={f === 1 ? "#d9412e" : "#14303a"} />
                  ))}
                </g>
              );
            })}
            {row.pts && (
              <text x={W - pad} y={y + S / 2 + 6} textAnchor="end" fontSize={16} fontWeight={800} fill={row.farkle ? C.orange : C.lime}>
                {row.pts}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}
