import type { DashDiagram, HuddleDiagram } from "@/content/articles/types";
import type { ReactNode } from "react";
import { Svg } from "./Diagram";

/*
 * Guide pictures for two co-op games, each in its own look:
 * - Three-Legged Dash "Sports Day": white sticker cards with navy ink, the step track's red TIE and white OUT squares, the grass lanes.
 * - Huddle Up "Clay Sunset": peach sky, terracotta ground with a grass cap, clay friends, wooden crates, the gold key and the door.
 */
const NAVY = "#1f2a44";
const GOOD = "#5fb84a";
const OFF = "#f5a623";
const RED = "#e8453c";
const GOLD = "#ffd23f";

/** Three-Legged Dash: the step track (`beats`) or a hurdle coming up in a lane (`hurdle`). */
export function Dash({ d, alt }: { d: DashDiagram; alt: string }) {
  return d.view === "hurdle" ? <DashHurdle d={d} alt={alt} /> : <DashBeats d={d} alt={alt} />;
}

function DashBeats({ d, alt }: { d: DashDiagram; alt: string }) {
  const p1 = d.p1 ?? "";
  const p2 = d.p2 ?? "";
  const n = Math.max(p1.length, p2.length, 1);
  const S = 46;
  const L = 54;
  const top = d.words ? 34 : 16;
  const w = L + n * S + 16;
  const notes = d.notes ?? [];
  const h = top + 2 * S + (notes.length ? 34 : 6) + 12;
  const mark = (ch: string, x: number, y: number, key: string) => {
    if (ch === "g" || ch === "a") return <circle key={key} cx={x} cy={y} r={9} fill={ch === "g" ? GOOD : OFF} stroke="#fff" strokeWidth={2.5} />;
    if (ch === "m")
      return (
        <g key={key} stroke="#9aa3b2" strokeWidth={3.5} strokeLinecap="round">
          <line x1={x - 7} y1={y - 7} x2={x + 7} y2={y + 7} />
          <line x1={x + 7} y1={y - 7} x2={x - 7} y2={y + 7} />
        </g>
      );
    return null;
  };
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(520, w * 1.6)}>
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={16} fill="#fff" stroke={NAVY} strokeWidth={3} />
      {d.words &&
        Array.from({ length: n }, (_, k) => (
          <text key={`w${k}`} x={L + k * S + S / 2} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={k % 2 ? "#7a8296" : RED}>
            {k % 2 ? d.words![1] : d.words![0]}
          </text>
        ))}
      {[p1, p2].map((row, r) => (
        <g key={r}>
          <text x={L - 14} y={top + r * S + S / 2 + 5} textAnchor="end" fontSize={14} fontWeight={800} fill={NAVY}>
            {`P${r + 1}`}
          </text>
          {Array.from({ length: n }, (_, k) => {
            const x = L + k * S + 5;
            const y = top + r * S + 5;
            const tie = k % 2 === 0;
            return (
              <g key={k}>
                <rect x={x} y={y} width={S - 10} height={S - 10} rx={9} fill={tie ? RED : "#fff"} stroke={tie ? "#b8302a" : "rgba(31,42,68,0.35)"} strokeWidth={2} />
                {mark(row[k] ?? "-", x + (S - 10) / 2, y + (S - 10) / 2, `m${k}`)}
              </g>
            );
          })}
        </g>
      ))}
      {d.now !== undefined && (
        <rect x={L + d.now * S + 1} y={top - 2} width={S - 2} height={2 * S + 4} rx={11} fill="none" stroke={GOLD} strokeWidth={4} />
      )}
      {notes.map((t, k) =>
        t ? (
          <text key={`n${k}`} x={L + k * S + S / 2} y={top + 2 * S + 24} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={NAVY}>
            {t}
          </text>
        ) : null,
      )}
    </Svg>
  );
}

/** One runner pair as two paper stickers side by side (team blue). */
function Pair({ x, y, s = 1, air = 0 }: { x: number; y: number; s?: number; air?: number }) {
  const body = (dx: number, shirt: string, skin: string) => (
    <g transform={`translate(${x + dx * s} ${y - air})`}>
      <rect x={-9 * s} y={-38 * s} width={18 * s} height={24 * s} rx={6 * s} fill={shirt} stroke="#fff" strokeWidth={3} />
      <circle cx={0} cy={-48 * s} r={9 * s} fill={skin} stroke="#fff" strokeWidth={3} />
      <rect x={-7 * s} y={-15 * s} width={6 * s} height={15 * s} rx={3 * s} fill={NAVY} />
      <rect x={1 * s} y={-15 * s} width={6 * s} height={15 * s} rx={3 * s} fill={NAVY} />
    </g>
  );
  return (
    <g>
      <ellipse cx={x + 4 * s} cy={y + 2} rx={22 * s} ry={4 * s} fill="rgba(0,0,0,0.15)" />
      {body(-6, "#2f8fd0", "#c98b62")}
      {body(8, "#3fa7e8", "#f2c4a0")}
      <rect x={x - 2 * s} y={y - air - 9 * s} width={8 * s} height={4 * s} rx={2} fill={RED} />
    </g>
  );
}

function DashHurdle({ d, alt }: { d: DashDiagram; alt: string }) {
  // fixed ids: every hurdle picture has the same size, so two on a page clip the same way
  const clip = "dashHurdleClip";
  const w = 600;
  const h = 190;
  const ground = 150;
  const hx = 470;
  const metre = 70;
  const zoneFrom = hx - metre * 3.2;
  const pairX = hx - metre * (d.at ?? 3);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={600}>
      <defs>
        <clipPath id={clip}>
          <rect x={3} y={3} width={w - 6} height={h - 6} rx={16} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect x={0} y={0} width={w} height={h} fill="#8fd0f5" />
        <rect x={0} y={96} width={w} height={h} fill="#62bb52" />
        <rect x={0} y={96} width={w} height={8} fill="#4aa64a" />
        {[118, 150, 178].map((y) => (
          <line key={y} x1={0} y1={y} x2={w} y2={y} stroke="#fff" strokeWidth={3} opacity={0.9} />
        ))}
        {d.zone && <rect x={zoneFrom} y={104} width={hx - zoneFrom} height={h - 104} fill={GOLD} opacity={0.32} />}
        {d.zone && (
          <text x={(zoneFrom + hx) / 2} y={170} textAnchor="middle" fontSize={14} fontWeight={800} fill={NAVY}>
            {d.zone}
          </text>
        )}
        {d.arc && (
          <path
            d={`M ${hx - metre * 0.7} ${ground} Q ${hx} ${ground - 120} ${hx + metre * 0.7} ${ground}`}
            fill="none"
            stroke={NAVY}
            strokeWidth={3}
            strokeDasharray="7 7"
          />
        )}
        {d.arc && d.arcLabel && (
          <text x={hx} y={ground - 70} textAnchor="middle" fontSize={13} fontWeight={800} fill={NAVY}>
            {d.arcLabel}
          </text>
        )}
        <g>
          <rect x={hx - 26} y={ground - 40} width={6} height={42} fill={NAVY} />
          <rect x={hx + 20} y={ground - 40} width={6} height={42} fill={NAVY} />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={hx - 28 + k * 11} y={ground - 46} width={11} height={10} fill={k % 2 ? "#fff" : RED} stroke="#fff" strokeWidth={1} />
          ))}
        </g>
        <Pair x={pairX} y={ground + 4} s={1.3} />
        {d.pairLabel && (
          <text x={pairX + 4} y={ground - 82} textAnchor="middle" fontSize={13} fontWeight={800} fill={NAVY}>
            {d.pairLabel}
          </text>
        )}
      </g>
      <rect x={3} y={3} width={w - 6} height={h - 6} rx={16} fill="none" stroke={NAVY} strokeWidth={3} />
    </Svg>
  );
}

const FRIEND = ["#ff6b6b", "#5cc8ff", "#ffb84d", "#7ddc7a", "#b48cff", "#ff8fd0", "#4fd1c5", "#ffd84d"];
const INK = "#4a2230";

/** Huddle Up: a small piece of a level (one character per tile, see HuddleDiagram). */
export function Huddle({ d, alt }: { d: HuddleDiagram; alt: string }) {
  const T = 30;
  const rows = d.rows;
  const cols = Math.max(...rows.map((r) => r.length));
  const w = cols * T;
  const h = rows.length * T;
  // ids carry the size: pictures sharing an id also share the same clip (the gradient is in box units anyway)
  const uid = `${w}x${h}`;
  const at = (x: number, y: number) => rows[y]?.[x] ?? ".";
  const solid = (ch: string) => ch === "#" || ch === "1";
  const tiles: ReactNode[] = [];
  const things: ReactNode[] = [];
  rows.forEach((row, y) =>
    row.split("").forEach((ch, x) => {
      const X = x * T;
      const Y = y * T;
      const k = `${x},${y}`;
      if (ch === "#") {
        const cap = !solid(at(x, y - 1));
        tiles.push(<rect key={k} x={X} y={Y} width={T + 0.5} height={T + 0.5} fill={cap ? "#d27450" : "#b9573a"} />);
        if (cap) tiles.push(<rect key={`${k}g`} x={X} y={Y} width={T + 0.5} height={7} rx={3} fill="#7cb84a" />);
      } else if (ch === "1") {
        tiles.push(<rect key={k} x={X} y={Y} width={T + 0.5} height={T + 0.5} fill="#b9573a" />);
        tiles.push(<rect key={`${k}p`} x={X + 2} y={Y} width={T - 4} height={8} rx={3} fill="#e2543a" stroke={INK} strokeWidth={1.5} />);
      } else if (ch === "!") {
        // one bar per run of gate tiles (drawn from the top tile of the run)
        if (at(x, y - 1) !== "!") {
          let n = 1;
          while (at(x, y + n) === "!") n++;
          things.push(<rect key={k} x={X + 7} y={Y + 1} width={T - 14} height={n * T - 1} rx={5} fill="#e2543a" stroke={INK} strokeWidth={2.5} />);
        }
      } else if (ch === "^") {
        things.push(
          <path key={k} d={`M ${X} ${Y + T} L ${X + T / 4} ${Y + T / 2} L ${X + T / 2} ${Y + T} L ${X + (3 * T) / 4} ${Y + T / 2} L ${X + T} ${Y + T} Z`} fill="#fff4e6" stroke={INK} strokeWidth={2} strokeLinejoin="round" />,
        );
      } else if (ch === "K") {
        things.push(
          <g key={k} transform={`translate(${X + T / 2} ${Y + T / 2})`}>
            <circle cx={-5} cy={0} r={6} fill="none" stroke="#e8a92a" strokeWidth={4} />
            <rect x={0} y={-2} width={13} height={4} rx={2} fill="#e8a92a" />
            <rect x={8} y={1} width={3} height={5} fill="#e8a92a" />
          </g>,
        );
      } else if (ch === "D") {
        // an arched wooden door, two tiles wide and tall, standing on this tile's floor
        const arch = (inset: number) => {
          const x0 = X + inset;
          const x1 = X + 2 * T - inset;
          const r = (x1 - x0) / 2;
          const y1 = Y + T;
          const yTop = Y - T + inset;
          return `M ${x0} ${y1} L ${x0} ${yTop + r} A ${r} ${r} 0 0 1 ${x1} ${yTop + r} L ${x1} ${y1} Z`;
        };
        things.push(
          <g key={k}>
            <path d={arch(1)} fill="#8a4a3a" stroke={INK} strokeWidth={3} />
            <path d={arch(7)} fill={d.open ? "#ffd27a" : "#5a2a3a"} />
            {!d.open && <circle cx={X + T * 1.45} cy={Y + T * 0.35} r={3} fill="#ffcc4a" />}
          </g>,
        );
      } else if (ch >= "a" && ch <= "h") {
        const i = ch.charCodeAt(0) - 97;
        const c = FRIEND[i];
        const r = T * 0.4;
        const cx = X + T / 2;
        const cy = Y + T - r;
        things.push(
          <g key={k}>
            <circle cx={cx} cy={cy} r={r} fill={c} stroke={INK} strokeWidth={2} />
            <circle cx={cx - 4} cy={cy - 2} r={2} fill={INK} />
            <circle cx={cx + 4} cy={cy - 2} r={2} fill={INK} />
            <path d={`M ${cx - 4} ${cy + 4} Q ${cx} ${cy + 7} ${cx + 4} ${cy + 4}`} fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
          </g>,
        );
      }
    }),
  );
  (d.crates ?? []).forEach((c, i) => {
    things.push(
      <g key={`c${i}`}>
        <rect x={c.x * T + 1} y={c.y * T + 1} width={c.w * T - 2} height={c.h * T - 2} rx={5} fill="#d98a5a" stroke={INK} strokeWidth={2.5} />
        <line x1={c.x * T + 5} y1={c.y * T + 5} x2={(c.x + c.w) * T - 5} y2={(c.y + c.h) * T - 5} stroke="#b9673f" strokeWidth={3} />
        <line x1={(c.x + c.w) * T - 5} y1={c.y * T + 5} x2={c.x * T + 5} y2={(c.y + c.h) * T - 5} stroke="#b9673f" strokeWidth={3} />
        {c.label && (
          <g>
            <rect x={(c.x + c.w / 2) * T - 20} y={(c.y + c.h / 2) * T - 11} width={40} height={22} rx={11} fill={INK} />
            <text x={(c.x + c.w / 2) * T} y={(c.y + c.h / 2) * T + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff4e6">
              {c.label}
            </text>
          </g>
        )}
      </g>,
    );
  });
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(600, w * 1.25)}>
      <defs>
        <linearGradient id={`huSky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2b8" />
          <stop offset=".55" stopColor="#ffb08a" />
          <stop offset="1" stopColor="#ff8a7a" />
        </linearGradient>
        <clipPath id={`huClip${uid}`}>
          <rect x={0} y={0} width={w} height={h} rx={14} />
        </clipPath>
      </defs>
      <g clipPath={`url(#huClip${uid})`}>
        <rect x={0} y={0} width={w} height={h} fill={`url(#huSky${uid})`} />
        {tiles}
        {things}
        {(d.arrows ?? []).map(([a, b], i) => {
          const x1 = (a[0] + 0.5) * T;
          const y1 = (a[1] + 0.5) * T;
          const x2 = (b[0] + 0.5) * T;
          const y2 = (b[1] + 0.5) * T;
          const ang = Math.atan2(y2 - y1, x2 - x1);
          const hx = (t: number) => x2 - 10 * Math.cos(ang + t);
          const hy = (t: number) => y2 - 10 * Math.sin(ang + t);
          return (
            <g key={`a${i}`} stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none">
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="6 6" />
              <path d={`M ${hx(0.5)} ${hy(0.5)} L ${x2} ${y2} L ${hx(-0.5)} ${hy(-0.5)}`} />
            </g>
          );
        })}
      </g>
      <rect x={1.5} y={1.5} width={w - 3} height={h - 3} rx={13} fill="none" stroke={INK} strokeWidth={3} />
    </Svg>
  );
}
