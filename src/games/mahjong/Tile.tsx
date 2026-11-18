/**
 * Tile faces in the "Porcelain & Peony" look (Shoaib approved the mockup, 18 Nov 2026): the classic set painted
 * like blue-and-white porcelain. Three suits of nine (characters, circles, bamboo), four winds, three dragons,
 * four flowers and four seasons. Every numbered tile also carries a small 1–9 in its corner, so players who
 * don't read the Chinese numerals can still match by eye.
 */

const BLUE = "#2f4f8f";
const DEEP = "#1f3567";
const RED = "#b8322f";
const GREEN = "#3c7a55";
const IVORY = "#fffdf6";

const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
const WINDS = ["北", "東", "南", "西"];
const WIND_LETTERS = ["N", "E", "S", "W"];
const SERIF = `"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK SC", "Noto Serif SC", "Songti SC", SimSun, serif`;

function Index({ n }: { n: number | string }) {
  return (
    <text x="5" y="10" fontSize="7.5" fontWeight="700" fill={BLUE} opacity="0.7" fontFamily="system-ui, sans-serif">
      {n}
    </text>
  );
}

/** 萬 suit: the numeral in blue over a red 萬. */
function Characters({ n }: { n: number }) {
  return (
    <g fontFamily={SERIF} textAnchor="middle">
      <text x="21" y="24" fontSize="17" fontWeight="700" fill={BLUE}>
        {NUMERALS[n - 1]}
      </text>
      <text x="20" y="45" fontSize="17" fontWeight="700" fill={RED}>
        萬
      </text>
    </g>
  );
}

const DOTS: Record<number, [number, number, number][]> = {
  1: [[20, 27, 12]],
  2: [[20, 15, 7], [20, 38, 7]],
  3: [[11, 13, 5.6], [20, 26, 5.6], [29, 39, 5.6]],
  4: [[12, 16, 6.2], [28, 16, 6.2], [12, 37, 6.2], [28, 37, 6.2]],
  5: [[11, 13, 5.4], [29, 13, 5.4], [20, 26, 5.4], [11, 39, 5.4], [29, 39, 5.4]],
  6: [[12, 13, 5.4], [28, 13, 5.4], [12, 26, 5.4], [28, 26, 5.4], [12, 39, 5.4], [28, 39, 5.4]],
  7: [[10, 9, 4.3], [20, 15, 4.3], [30, 21, 4.3], [12, 32, 4.6], [28, 32, 4.6], [12, 43, 4.6], [28, 43, 4.6]],
  8: [[12, 10, 4.7], [28, 10, 4.7], [12, 21, 4.7], [28, 21, 4.7], [12, 32, 4.7], [28, 32, 4.7], [12, 43, 4.7], [28, 43, 4.7]],
  9: [[10, 13, 4.6], [20, 13, 4.6], [30, 13, 4.6], [10, 26, 4.6], [20, 26, 4.6], [30, 26, 4.6], [10, 39, 4.6], [20, 39, 4.6], [30, 39, 4.6]],
};

/** 筒 suit: blue rings with an ivory band and a red or blue heart. */
function Circles({ n }: { n: number }) {
  return (
    <g>
      {DOTS[n].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={BLUE} />
          <circle cx={x} cy={y} r={r * 0.66} fill={IVORY} />
          <circle cx={x} cy={y} r={r * 0.38} fill={n === 1 || (n > 4 && i % 2 === 0) ? RED : DEEP} />
          {n === 1 && <circle cx={x} cy={y} r={r * 0.86} fill="none" stroke={IVORY} strokeWidth="0.8" strokeDasharray="1.6 1.6" />}
        </g>
      ))}
    </g>
  );
}

const STICKS: Record<number, { at: [number, number][]; h: number; w?: number }> = {
  2: { at: [[20, 15], [20, 38]], h: 17 },
  3: { at: [[20, 15], [12, 38], [28, 38]], h: 17 },
  4: { at: [[13, 15], [27, 15], [13, 38], [27, 38]], h: 17 },
  5: { at: [[11, 15], [29, 15], [20, 26], [11, 38], [29, 38]], h: 15 },
  6: { at: [[11, 15], [20, 15], [29, 15], [11, 38], [20, 38], [29, 38]], h: 17 },
  7: { at: [[20, 9], [11, 26], [20, 26], [29, 26], [11, 42], [20, 42], [29, 42]], h: 12 },
  8: { at: [[9, 15], [16.3, 15], [23.7, 15], [31, 15], [9, 38], [16.3, 38], [23.7, 38], [31, 38]], h: 17, w: 4 },
  9: { at: [[11, 10], [20, 10], [29, 10], [11, 26], [20, 26], [29, 26], [11, 42], [20, 42], [29, 42]], h: 12 },
};

function Stick({ x, y, h, w = 4.6, red }: { x: number; y: number; h: number; w?: number; red?: boolean }) {
  const c = red ? RED : GREEN;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={w / 2} fill={c} />
      <path d={`M${x - w / 2} ${y}H${x + w / 2}`} stroke={IVORY} strokeWidth="0.9" />
      <path d={`M${x} ${y - h / 2 + 1.5}V${y - 1}M${x} ${y + 1}V${y + h / 2 - 1.5}`} stroke={IVORY} strokeWidth="0.6" opacity="0.55" />
    </g>
  );
}

/** 索 suit: green bamboo sticks (the middle ones red, as on old sets); the 1 is a stem with leaves. */
function Bamboo({ n }: { n: number }) {
  if (n === 1)
    return (
      <g>
        <Stick x={20} y={28} h={36} w={5.4} />
        <path d="M20 16C27 10 33 10 36 12C31 16 25 17 20 16Z M20 30C13 25 7 25 4 27C9 31 15 32 20 30Z" fill={GREEN} />
        <path d="M20 16C26 13 30 12 34 12M20 30C14 27 10 27 6 27" stroke={IVORY} strokeWidth="0.6" fill="none" opacity="0.6" />
      </g>
    );
  const s = STICKS[n];
  const mid = (i: number) => (n === 5 && i === 2) || (n === 7 && i === 0) || (n === 9 && i % 3 === 1);
  return (
    <g>
      {s.at.map(([x, y], i) => (
        <Stick key={i} x={x} y={y} h={s.h} w={s.w} red={mid(i)} />
      ))}
    </g>
  );
}

function Wind({ dir }: { dir: number }) {
  return (
    <g>
      <text x="6.5" y="10" fontSize="7.5" fontWeight="700" fill={BLUE} opacity="0.7" fontFamily="system-ui, sans-serif">
        {WIND_LETTERS[dir]}
      </text>
      <text x="20" y="36" textAnchor="middle" fontSize="24" fontWeight="700" fill={DEEP} fontFamily={SERIF}>
        {WINDS[dir]}
      </text>
    </g>
  );
}

/** Dragons: red 中, green 發, and the white dragon as a blue porcelain frame. */
function Dragon({ i }: { i: number }) {
  if (i === 2)
    return (
      <g fill="none" stroke={BLUE}>
        <rect x="8" y="9" width="24" height="34" rx="3" strokeWidth="2.4" />
        <rect x="12" y="13" width="16" height="26" rx="1.5" strokeWidth="1" strokeDasharray="2.5 2" />
      </g>
    );
  return (
    <text x="20" y="35" textAnchor="middle" fontSize="23" fontWeight="700" fill={i === 0 ? RED : GREEN} fontFamily={SERIF}>
      {i === 0 ? "中" : "發"}
    </text>
  );
}

/** Flowers in colour (peony, plum, orchid, chrysanthemum): any flower matches any flower. */
function Flower({ i }: { i: number }) {
  const [petal, edge, heart] = [
    ["#f2a9bf", "#c76a88", "#f3d27a"],
    ["#fbd3dc", "#d98aa0", "#c4a656"],
    ["#cdbbee", "#8d74c4", "#f8ecc4"],
    ["#f3cf85", "#c4932f", "#8a4f2a"],
  ][i];
  const n = [6, 5, 5, 12][i];
  const r = i === 3 ? 6.2 : 6;
  return (
    <g>
      <path d="M20 44C20 38 19 33 20 28M20 38C15 35 11 36 9 39C13 41 17 40 20 38Z M20 35C25 32 29 33 31 36C27 38 23 37 20 35Z" fill={GREEN} stroke={GREEN} strokeWidth="1" />
      {Array.from({ length: n }, (_, k) => {
        const a = (k / n) * Math.PI * 2 + i;
        return (
          <ellipse
            key={k}
            cx={20 + Math.cos(a) * r}
            cy={20 + Math.sin(a) * r}
            rx={i === 3 ? 2.6 : 5.4}
            ry={i === 3 ? 5.2 : 4.6}
            transform={`rotate(${(a * 180) / Math.PI + 90} ${20 + Math.cos(a) * r} ${20 + Math.sin(a) * r})`}
            fill={petal}
            stroke={edge}
            strokeWidth="0.7"
          />
        );
      })}
      <circle cx="20" cy="20" r="3.2" fill={heart} />
    </g>
  );
}

/** Seasons in blue on white, like painted porcelain: any season matches any season. */
function Season({ i }: { i: number }) {
  return (
    <g transform="translate(4 8) scale(1.33)" stroke={BLUE} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {i === 0 && (
        <>
          <path d="M12 21V11" />
          <path d="M12 12C7 12 5 8 5 6C9 6 12 8 12 12ZM12 14C17 14 19 10 19 8C15 8 12 10 12 14Z" fill={BLUE} fillOpacity="0.18" />
        </>
      )}
      {i === 1 && (
        <>
          <circle cx="12" cy="12" r="5" fill={BLUE} fillOpacity="0.18" />
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d="M12 2.5V4.8" transform={`rotate(${k * 45} 12 12)`} />
          ))}
        </>
      )}
      {i === 2 && (
        <>
          <path d="M12 3C17 6 20 10 19 15C18 19 14 21 12 21C10 21 6 19 5 15C4 10 7 6 12 3Z" fill={BLUE} fillOpacity="0.18" />
          <path d="M12 6V21M12 11L16 8M12 15L8 12" />
        </>
      )}
      {i === 3 &&
        [0, 60, 120].map((r) => (
          <path key={r} d="M12 3V21M12 6L9.5 4M12 6L14.5 4M12 18L9.5 20M12 18L14.5 20" transform={`rotate(${r} 12 12)`} />
        ))}
    </g>
  );
}

/** The face of a tile of kind `k`, drawn in a 40 x 52 box. */
export function TileFace({ k }: { k: number }) {
  let body;
  if (k < 27) {
    const suit = Math.floor(k / 9);
    const n = (k % 9) + 1;
    body = (
      <>
        {suit === 0 ? <Characters n={n} /> : suit === 1 ? <Circles n={n} /> : <Bamboo n={n} />}
        <Index n={n} />
      </>
    );
  } else if (k < 31) body = <Wind dir={k - 27} />;
  else if (k < 34) body = <Dragon i={k - 31} />;
  else if (k < 38) body = <Flower i={k - 34} />;
  else body = <Season i={k - 38} />;
  return (
    <svg viewBox="0 0 40 52" width="100%" height="100%" aria-hidden="true">
      {body}
    </svg>
  );
}

const SUIT_NAMES = ["Characters", "Circles", "Bamboo"];
const OTHER = ["North wind", "East wind", "South wind", "West wind", "Red dragon", "Green dragon", "White dragon", "Peony", "Plum", "Orchid", "Chrysanthemum", "Spring", "Summer", "Autumn", "Winter"];
export const tileName = (k: number) => (k < 27 ? `${SUIT_NAMES[Math.floor(k / 9)]} ${(k % 9) + 1}` : OTHER[k - 27]);
