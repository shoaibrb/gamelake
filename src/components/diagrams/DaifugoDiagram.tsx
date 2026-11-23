import type { DaifugoDiagram } from "@/content/articles/types";
import { Svg } from "./Diagram";

/* Daifugō cards on the game's night-izakaya counter: cream cards with the rank and suit, the Joker in violet, pink glow on `ring`. */
const RANKS = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"];
const SUITS = ["♠", "♥", "♦", "♣"];
const CW = 44;
const CH = 62;
const GAP = 8;
const PAD = 14;

export function DaifugoCards({ d, alt }: { d: DaifugoDiagram; alt: string }) {
  const textW = (t: string) => [...t].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e80 ? 14 : 7.6), 0);
  const lab = d.labels?.some(Boolean) ? Math.ceil(Math.max(...d.labels.map((l) => textW(l ?? "")))) + 14 : 0;
  const cols = Math.max(...d.rows.map((r) => r.length), 1);
  const w = PAD * 2 + lab + cols * CW + (cols - 1) * GAP;
  const h = PAD * 2 + d.rows.length * CH + (d.rows.length - 1) * GAP;
  const ring = new Set(d.ring ?? []);
  return (
    <Svg alt={alt} viewBox={`0 0 ${w} ${h}`} maxWidth={Math.min(560, w * 1.2)}>
      <defs>
        <linearGradient id="dfBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#170b14" />
          <stop offset="1" stopColor="#2b160b" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} rx={10} fill="url(#dfBg)" stroke="#ff5c8a" strokeOpacity={0.45} />
      {d.rows.map((row, r) => {
        const y = PAD + r * (CH + GAP);
        return (
          <g key={r}>
            {lab > 0 && d.labels?.[r] && (
              <text x={PAD} y={y + CH / 2 + 5} fill="#f4e9ff" fontSize={14}>
                {d.labels[r]}
              </text>
            )}
            {row.map((id, c) => {
              const x = PAD + lab + c * (CW + GAP);
              const joker = id === 52;
              const su = id % 4;
              const red = !joker && (su === 1 || su === 2);
              const ink = joker ? "#7a3db8" : red ? "#c8283a" : "#1d1d22";
              return (
                <g key={c} transform={`translate(${x} ${y})`}>
                  {ring.has(id) && <rect x={-3} y={-3} width={CW + 6} height={CH + 6} rx={8} fill="none" stroke="#ff5c8a" strokeWidth={2.5} />}
                  <rect width={CW} height={CH} rx={5} fill="#fbf8f1" />
                  {joker ? (
                    <>
                      <text x={CW / 2} y={24} textAnchor="middle" fontSize={9} fontWeight={800} fill={ink}>
                        JOKER
                      </text>
                      <text x={CW / 2} y={48} textAnchor="middle" fontSize={20} fill={ink}>
                        ★
                      </text>
                    </>
                  ) : (
                    <>
                      <text x={5} y={15} fontSize={13} fontWeight={800} fill={ink}>
                        {RANKS[Math.floor(id / 4)]}
                      </text>
                      <text x={5} y={28} fontSize={11} fill={ink}>
                        {SUITS[su]}
                      </text>
                      <text x={CW - 5} y={CH - 7} textAnchor="end" fontSize={22} fill={ink}>
                        {SUITS[su]}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </Svg>
  );
}
