import type { HeartsDiagram } from "@/content/articles/types";
import { TokenArt } from "@/games/ludo/Board";
import { SUIT_PATHS } from "@/games/cards/suits";
import { Arrow, C, Svg } from "./Diagram";

/*
 * A Hearts table from above, laid out like the game: you at the bottom, Hops on the left, Pip at the top
 * and Shelly on the right. Shows a trick in the middle (who led, who takes it), your hand along the
 * bottom, cards to pass or play (lime) or to fear (orange), and the points each player has taken.
 * Cards are written "Qs", "10h", "Ac", "2d".
 */
const W = 360;
const CW = 44;
const CH = 62;
const SUIT_INDEX: Record<string, number> = { s: 0, h: 1, d: 2, c: 3 };
const RED = "#d9412e";
const NAVY = "#1a2f5e";

function parse(code: string) {
  const suit = SUIT_INDEX[code.slice(-1)];
  if (suit === undefined) throw new Error(`Bad card ${code}`);
  return { rank: code.slice(0, -1), suit };
}

export function Card({
  x,
  y,
  code,
  ring,
  w = CW,
  h = CH,
}: {
  x: number;
  y: number;
  code: string;
  ring?: "lime" | "orange";
  w?: number;
  h?: number;
}) {
  const { rank, suit } = parse(code);
  const color = suit === 1 || suit === 2 ? RED : NAVY;
  const k = w / CW;
  return (
    <g>
      {ring && (
        <rect
          x={x - 4}
          y={y - 4}
          width={w + 8}
          height={h + 8}
          rx={8}
          fill="none"
          stroke={ring === "lime" ? C.lime : C.orange}
          strokeWidth={3.2}
        />
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={5}
        fill="#fffdf6"
        stroke="#c9b88f"
        strokeWidth={1}
      />
      <text
        x={x + 4 * k}
        y={y + 15 * k}
        fontSize={14 * k}
        fontWeight={800}
        fill={color}
        letterSpacing={rank === "10" ? -1 : 0}
      >
        {rank}
      </text>
      <path
        d={SUIT_PATHS[suit]}
        transform={`translate(${x + w - 15 * k} ${y + 4 * k}) scale(${0.11 * k})`}
        fill={color}
      />
      <path
        d={SUIT_PATHS[suit]}
        transform={`translate(${x + w / 2 - 11 * k} ${y + h - 30 * k}) scale(${0.22 * k})`}
        fill={color}
      />
    </g>
  );
}

const SEAT_CHAR = [0, 1, 2, 3];
/** Spades seats: you, Pip, Hops, Shelly (the Spades game's own faces). */
const SPADES_CHAR = [0, 2, 1, 3];
/** Belote seats by position: you, Shelly (left), Hops (across), Pip (right). */
const BELOTE_CHAR = [0, 3, 1, 2];

export function Hearts({
  d,
  alt,
  you,
}: {
  d: HeartsDiagram;
  alt: string;
  you: string;
}) {
  const hand = d.hand ?? [];
  const hasHand = hand.length > 0;
  const tableH = 236;
  const H = hasHand ? tableH + 92 : tableH;
  const cx = W / 2;
  const cy = 122;
  const names =
    d.seats === "spades" ? [you, "Pip", "Hops", "Shelly"] : d.seats === "belote" ? [you, "Shelly", "Hops", "Pip"] : [you, "Hops", "Pip", "Shelly"];
  const ringOf = (c: string) =>
    d.ring?.includes(c) ? "lime" : d.warn?.includes(c) ? "orange" : undefined;
  // where each seat's name sits, and where its card lands in the trick
  const seat = [
    { x: cx, y: tableH - 14 },
    { x: 40, y: cy },
    { x: cx, y: 22 },
    { x: W - 40, y: cy },
  ];
  const spot = [
    { x: cx - CW / 2, y: cy + 4 },
    { x: cx - CW * 1.35, y: cy - CH / 2 - 4 },
    { x: cx - CW / 2, y: cy - CH - 10 },
    { x: cx + CW * 0.35, y: cy - CH / 2 - 4 },
  ];
  const step = hasHand
    ? Math.min(34, (W - 24 - CW) / Math.max(1, hand.length - 1))
    : 0;
  const hx0 = (W - (CW + step * (hand.length - 1))) / 2;
  const hy = tableH + 16;
  const passTo = d.pass ? { left: 1, right: 3, across: 2 }[d.pass] : null;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H}`} maxWidth={d.maxWidth ?? 420}>
      <rect width={W} height={H} rx={14} fill={C.deep} />
      <ellipse cx={cx} cy={cy + 8} rx={150} ry={92} fill="#0e5a47" />
      <ellipse cx={cx} cy={cy} rx={150} ry={92} fill="#1d7a55" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={134}
        ry={78}
        fill="none"
        stroke="#2e9468"
        strokeWidth={2}
        opacity={0.8}
      />
      {/* the players */}
      {seat.map((p, i) => {
        const win = d.winner === i;
        const tag = d.tags ? d.tags[i] : d.points ? String(d.points[i]) : "";
        const label = tag ? `${names[i]} · ${tag}` : names[i];
        const wl = label.length * 7.4 + (i === 0 ? 14 : 34);
        // keep the label inside the picture (side seats with a long tag would run off the edge)
        const px = Math.min(Math.max(p.x, wl / 2 + 4), W - wl / 2 - 4);
        const chars = d.seats === "spades" ? SPADES_CHAR : d.seats === "belote" ? BELOTE_CHAR : SEAT_CHAR;
        return (
          <g key={i}>
            <rect
              x={px - wl / 2}
              y={p.y - 12}
              width={wl}
              height={24}
              rx={12}
              fill={win ? C.lime : C.ink}
              opacity={win ? 1 : 0.85}
            />
            {i !== 0 && (
              <svg
                x={px - wl / 2 + 3}
                y={p.y - 10}
                width={20}
                height={20}
                viewBox="-20 -20 40 40"
                overflow="visible"
              >
                <TokenArt char={chars[i]} />
              </svg>
            )}
            <text
              x={px + (i === 0 ? 0 : 11)}
              y={p.y + 4.5}
              textAnchor="middle"
              fontSize={13}
              fontWeight={800}
              fill={win ? C.ink : C.text}
            >
              {label}
            </text>
          </g>
        );
      })}
      {/* the trick */}
      {(d.trick ?? ["", "", "", ""]).map((code, i) =>
        code ? (
          <g key={`t${i}`}>
            <Card x={spot[i].x} y={spot[i].y} code={code} ring={ringOf(code)} />
            {d.lead === i && (
              <circle
                cx={spot[i].x + CW / 2}
                cy={spot[i].y + CH + 7}
                r={4}
                fill={C.lime}
              />
            )}
          </g>
        ) : null,
      )}
      {d.winner !== undefined &&
        d.winner !== null &&
        (d.trick ?? []).some(Boolean) && (
          <Arrow
            x1={
              cx + (d.winner === 1 ? -CW * 1.5 : d.winner === 3 ? CW * 1.5 : 0)
            }
            y1={cy + (d.winner === 0 ? CH + 14 : d.winner === 2 ? -CH - 14 : 0)}
            x2={
              seat[d.winner].x +
              (d.winner === 1 ? 26 : d.winner === 3 ? -26 : 0)
            }
            y2={
              seat[d.winner].y +
              (d.winner === 0 ? -16 : d.winner === 2 ? 16 : 0)
            }
            color={C.lime}
            width={3}
          />
        )}
      {/* your hand */}
      {hand.map((code, i) => (
        <Card
          key={`h${i}`}
          x={hx0 + i * step}
          y={hy}
          code={code}
          ring={ringOf(code)}
        />
      ))}
      {passTo !== null && hasHand && (
        <Arrow
          x1={cx + (passTo === 1 ? -40 : passTo === 3 ? 40 : 0)}
          y1={tableH - 34}
          x2={passTo === 2 ? cx : seat[passTo].x + (passTo === 1 ? 30 : -30)}
          y2={passTo === 2 ? cy - 40 : cy + 18}
          color={C.lime}
          width={4}
        />
      )}
    </Svg>
  );
}
