import type { TarotDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/* French Tarot cards on the game's green baize: the real 1898 card faces (public/tarot/m), rows of engine card ids with an
   optional label; `ring` cards glow gold. Ids as in tarot/engine.ts: suit × 14 + rank − 1, trumps 56–76, the Excuse 77. */
const CW = 50;
const CH = 90;
const GAP = 8;
const PAD = 14;
const SUIT_KEY = ["s", "h", "d", "c"];
const key = (c: number) => {
  if (c === 77) return "tx";
  if (c >= 56) return `t${c - 55}`;
  const r = (c % 14) + 1;
  return SUIT_KEY[Math.floor(c / 14)] + (r <= 10 ? String(r) : ["J", "C", "Q", "K"][r - 11]);
};

export function TarotCards({ d, alt }: { d: TarotDiagram; alt: string }) {
  const textW = (t: string) => [...t].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e80 ? 14 : 7.4), 0);
  const lab = d.labels?.some(Boolean) ? Math.ceil(Math.max(...d.labels.map((l) => textW(l ?? "")))) + 14 : 0;
  const cols = Math.max(...d.rows.map((r) => r.length), 1);
  const w = PAD * 2 + lab + cols * CW + (cols - 1) * GAP;
  const h = PAD * 2 + d.rows.length * CH + (d.rows.length - 1) * GAP;
  const ring = new Set(d.ring ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(600, w * 1.25)}>
      <defs>
        <radialGradient id="trFelt" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor="#1d5a43" />
          <stop offset="0.55" stopColor="#123f30" />
          <stop offset="1" stopColor="#0b2a20" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} rx={10} fill="url(#trFelt)" stroke="#c8a25a" strokeOpacity={0.7} strokeWidth={1.5} />
      {d.rows.map((row, r) => {
        const y = PAD + r * (CH + GAP);
        return (
          <g key={r}>
            {lab > 0 && d.labels?.[r] && (
              <text x={PAD} y={y + CH / 2 + 5} fill="#f4ecd8" fontSize={14}>
                {d.labels[r]}
              </text>
            )}
            {row.map((c, i) => {
              const x = PAD + lab + i * (CW + GAP);
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  {ring.has(c) && <rect x={-3} y={-3} width={CW + 6} height={CH + 6} rx={6} fill="none" stroke="#e9cf8e" strokeWidth={2.5} />}
                  <image href={`/tarot/m/${key(c)}.webp`} width={CW} height={CH} preserveAspectRatio="xMidYMid slice" />
                </g>
              );
            })}
          </g>
        );
      })}
    </Svg>
  );
}
