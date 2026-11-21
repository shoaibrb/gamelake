/**
 * The card pictures of the three looks (Shoaib approved the puzzle canvas, 21 Nov 2026): each look has 18 pictures,
 * drawn into a 100×100 box in flat colours with one darker shade and a soft highlight. The same picture id means the
 * same slot in every look, so a board (and the Daily, and an online table) is the same game whatever look you wear;
 * names live in strings.ts (`pics[look]`). Plain SVG markup, so the same drawings serve the game, its cover and guides.
 *  - zellige: things from a tiled bazaar (everyone)
 *  - cosmic: a space postcard set (a reward)
 *  - island: an island explorer's finds (a reward)
 */
export type MemLook = "zellige" | "cosmic" | "island";
export const MEM_LOOKS: MemLook[] = ["zellige", "cosmic", "island"];
export const isMemLook = (v: unknown): v is MemLook => v === "zellige" || v === "cosmic" || v === "island";

const INK = "#2a2230";
const sh = (cx = 50, cy = 90, rx = 28) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4.5" fill="${INK}" opacity=".13"/>`;
const ln = (d: string, c = INK, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shine = (x: number, y: number, rx: number, ry: number, rot = -30) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".35" transform="rotate(${rot} ${x} ${y})"/>`;
const eye = (x: number, y: number, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
const star5 = (cx: number, cy: number, R: number, r: number) => {
  const p: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const q = k % 2 ? r : R;
    p.push(`${(cx + Math.cos(a) * q).toFixed(1)},${(cy + Math.sin(a) * q).toFixed(1)}`);
  }
  return p.join(" ");
};

/* ---------------- Zellige: the bazaar ---------------- */
const ZELLIGE: string[] = [
  // 0 lantern
  sh(50, 92, 20) +
    ln("M50 6 V14", "#8a5a1a", 3) +
    `<path d="M40 14 H60 L57 22 H43Z" fill="#b87a22"/>` +
    `<path d="M32 24 H68 L64 74 H36Z" fill="#e2a83a"/>` +
    `<path d="M38 28 H62 L59 70 H41Z" fill="#ffe7a1"/>` +
    `<path d="M50 28 V70 M40 49 H60" stroke="#e2a83a" stroke-width="2.4"/>` +
    `<circle cx="50" cy="49" r="9" fill="#ffd36e" opacity=".55"/>` +
    `<path d="M36 74 H64 L60 84 H40Z" fill="#b87a22"/>` +
    shine(42, 38, 3, 9, 0),
  // 1 teapot
  sh(50, 90, 30) +
    `<path d="M74 52 C86 44 92 36 90 30 C86 32 82 40 74 46Z" fill="#c7b38a"/>` +
    ln("M24 46 C12 46 12 66 26 66", "#c7b38a", 6) +
    `<path d="M22 58 C22 42 34 36 50 36 C66 36 78 42 78 58 C78 76 66 86 50 86 C34 86 22 76 22 58Z" fill="#dcc79a"/>` +
    `<path d="M28 60 H72" stroke="#3f8f85" stroke-width="5"/>` +
    `<path d="M34 36 C36 26 64 26 66 36Z" fill="#c7b38a"/>` +
    `<circle cx="50" cy="24" r="5" fill="#3f8f85"/>` +
    shine(36, 50, 4, 9, 20),
  // 2 tea glass
  sh(50, 90, 18) +
    `<path d="M34 30 H66 L61 84 H39Z" fill="#fff" opacity=".75"/>` +
    `<path d="M36 44 H64 L61 82 H39Z" fill="#c2662d"/>` +
    `<path d="M36 44 H64 L63 52 H37Z" fill="#e08a4a"/>` +
    `<path d="M33 28 H67 L66 33 H34Z" fill="#d9a54c"/>` +
    `<path d="M50 44 C46 36 54 32 52 24 C58 30 56 38 52 44Z" fill="#5aa35a"/>` +
    shine(41, 60, 2.5, 12, 0),
  // 3 fig
  sh(50, 90, 24) +
    `<path d="M50 18 C46 30 24 40 28 64 C31 82 69 82 72 64 C76 40 54 30 50 18Z" fill="#7a3b6b"/>` +
    `<path d="M50 18 C48 30 34 42 36 62 C38 74 50 78 50 78Z" fill="#8f4a80"/>` +
    ln("M50 18 C50 12 54 8 58 8", "#4d7d3a", 3.4) +
    `<path d="M54 12 C62 6 72 10 70 16 C64 18 58 16 54 12Z" fill="#5aa35a"/>` +
    shine(40, 44, 4, 10, -10),
  // 4 pomegranate
  sh(50, 90, 26) +
    `<circle cx="50" cy="58" r="28" fill="#b8302a"/>` +
    `<circle cx="50" cy="58" r="28" fill="#d8443a" clip-path="inset(0 50% 0 0)"/>` +
    `<path d="M40 30 L43 22 L47 28 L50 20 L53 28 L57 22 L60 30Z" fill="#8c2420"/>` +
    `<circle cx="42" cy="58" r="3" fill="#ffb3a7"/><circle cx="52" cy="66" r="3" fill="#ffb3a7"/><circle cx="58" cy="54" r="3" fill="#ffb3a7"/>` +
    shine(38, 46, 5, 9, -30),
  // 5 orange
  sh(50, 90, 26) +
    `<circle cx="50" cy="58" r="27" fill="#ee8a22"/>` +
    `<circle cx="50" cy="58" r="27" fill="none" stroke="#d9741a" stroke-width="2" stroke-dasharray="1 4"/>` +
    ln("M50 31 V24", "#6b4a20", 3) +
    `<path d="M50 26 C58 16 70 18 72 24 C64 30 56 30 50 26Z" fill="#4f9a48"/>` +
    shine(40, 46, 5, 9),
  // 6 olives
  sh(50, 88, 30) +
    ln("M18 30 C40 34 62 46 84 70", "#7a5a2a", 3.4) +
    `<path d="M30 32 C34 22 46 20 48 26 C42 32 36 34 30 32Z" fill="#6f9a4a"/>` +
    `<path d="M58 48 C64 40 76 42 76 48 C70 52 64 52 58 48Z" fill="#6f9a4a"/>` +
    `<path d="M40 40 C34 46 34 56 40 58 C44 52 44 44 40 40Z" fill="#6f9a4a"/>` +
    `<ellipse cx="44" cy="64" rx="9" ry="12" fill="#3f5a2a"/>` +
    `<ellipse cx="66" cy="70" rx="9" ry="12" fill="#5a7a32"/>` +
    shine(41, 59, 2.5, 4) +
    shine(63, 65, 2.5, 4),
  // 7 mint
  sh(50, 90, 20) +
    ln("M50 88 V24", "#3f7a3a", 3.4) +
    `<path d="M50 30 C38 18 28 26 30 34 C38 38 46 36 50 30Z" fill="#5fb35a"/>` +
    `<path d="M50 30 C62 18 72 26 70 34 C62 38 54 36 50 30Z" fill="#4fa04a"/>` +
    `<path d="M50 52 C36 40 24 50 26 58 C36 62 46 60 50 52Z" fill="#5fb35a"/>` +
    `<path d="M50 52 C64 40 76 50 74 58 C64 62 54 60 50 52Z" fill="#4fa04a"/>` +
    `<path d="M50 74 C40 66 30 72 32 78 C40 80 46 78 50 74Z" fill="#5fb35a"/>` +
    `<path d="M50 74 C60 66 70 72 68 78 C60 80 54 78 50 74Z" fill="#4fa04a"/>`,
  // 8 drum
  sh(50, 92, 22) +
    `<path d="M28 22 H72 C72 40 58 48 56 56 L60 86 H40 L44 56 C42 48 28 40 28 22Z" fill="#c26a3a"/>` +
    `<path d="M32 30 H68 M36 40 H64" stroke="#3f8f85" stroke-width="3"/>` +
    `<ellipse cx="50" cy="22" rx="22" ry="6" fill="#f3e2c0"/>` +
    `<ellipse cx="50" cy="22" rx="22" ry="6" fill="none" stroke="#7a3f18" stroke-width="2.5"/>` +
    `<path d="M40 76 H60" stroke="#e2a83a" stroke-width="3"/>`,
  // 9 oud
  sh(50, 90, 26) +
    ln("M58 38 L80 12", "#6b3f1a", 6) +
    `<path d="M76 10 L86 4 L88 10 L80 16Z" fill="#4a2a10"/>` +
    `<ellipse cx="42" cy="60" rx="26" ry="24" fill="#a8642a" transform="rotate(-38 42 60)"/>` +
    `<ellipse cx="42" cy="60" rx="20" ry="18" fill="#c27a38" transform="rotate(-38 42 60)"/>` +
    `<circle cx="44" cy="56" r="6" fill="#4a2a10"/>` +
    ln("M30 74 L74 18", "#f3e2c0", 1.2),
  // 10 rug
  sh(50, 88, 34) +
    `<rect x="16" y="22" width="68" height="60" rx="3" fill="#b8302a"/>` +
    `<rect x="22" y="28" width="56" height="48" rx="2" fill="none" stroke="#e2a83a" stroke-width="3"/>` +
    `<path d="M50 34 L64 52 L50 70 L36 52Z" fill="#3f8f85"/><path d="M50 42 L58 52 L50 62 L42 52Z" fill="#f3e2c0"/>` +
    ln("M18 82 v6 M26 82 v6 M34 82 v6 M42 82 v6 M50 82 v6 M58 82 v6 M66 82 v6 M74 82 v6 M82 82 v6", "#e2a83a", 2) +
    ln("M18 16 v6 M26 16 v6 M34 16 v6 M42 16 v6 M50 16 v6 M58 16 v6 M66 16 v6 M74 16 v6 M82 16 v6", "#e2a83a", 2),
  // 11 slippers
  sh(50, 88, 32) +
    `<path d="M14 70 C14 52 26 46 36 50 L44 72 C44 82 36 86 26 86 C18 86 14 80 14 70Z" fill="#e2a83a"/>` +
    `<path d="M18 62 C20 52 30 50 36 52 L40 64 C32 66 24 66 18 62Z" fill="#b87a22"/>` +
    `<path d="M54 64 C54 46 66 40 76 44 L84 66 C84 76 76 80 66 80 C58 80 54 74 54 64Z" fill="#3f8f85"/>` +
    `<path d="M58 56 C60 46 70 44 76 46 L80 58 C72 60 64 60 58 56Z" fill="#2c6f66"/>`,
  // 12 vase
  sh(50, 92, 20) +
    `<path d="M40 14 H60 L58 24 C70 30 76 44 74 60 C72 76 62 86 50 86 C38 86 28 76 26 60 C24 44 30 30 42 24Z" fill="#2f6fae"/>` +
    `<path d="M30 52 H70" stroke="#f6efe2" stroke-width="5"/>` +
    `<path d="M33 64 H67" stroke="#e2a83a" stroke-width="3"/>` +
    `<path d="M50 40 L54 46 L50 52 L46 46Z" fill="#f6efe2"/>` +
    shine(36, 40, 3.5, 10, 10),
  // 13 honey jar
  sh(50, 90, 24) +
    `<rect x="30" y="20" width="40" height="10" rx="3" fill="#c26a3a"/>` +
    `<path d="M28 30 H72 V78 C72 86 28 86 28 78Z" fill="#f0b531"/>` +
    `<path d="M28 44 C36 48 40 42 46 48 C52 54 58 44 64 50 C68 54 72 48 72 48 V30 H28Z" fill="#f7cf5a"/>` +
    `<rect x="36" y="56" width="28" height="16" rx="3" fill="#f6efe2"/>` +
    shine(34, 64, 2.5, 10, 0),
  // 14 spice bowls
  sh(50, 88, 34) +
    `<path d="M10 62 C10 78 40 78 40 62Z" fill="#7a5a3a"/>` +
    `<path d="M12 62 C14 48 36 48 38 62Z" fill="#e25a2a"/>` +
    `<path d="M60 62 C60 78 90 78 90 62Z" fill="#7a5a3a"/>` +
    `<path d="M62 62 C64 48 86 48 88 62Z" fill="#f0b531"/>` +
    `<path d="M34 76 C34 90 66 90 66 76Z" fill="#8a6a44"/>` +
    `<path d="M36 76 C38 64 62 64 64 76Z" fill="#5aa35a"/>`,
  // 15 brass tray
  sh(50, 86, 36) +
    `<ellipse cx="50" cy="60" rx="38" ry="20" fill="#b87a22"/>` +
    `<ellipse cx="50" cy="57" rx="38" ry="20" fill="#e2b04a"/>` +
    `<ellipse cx="50" cy="57" rx="28" ry="13" fill="none" stroke="#b87a22" stroke-width="2"/>` +
    `<path d="M50 48 L54 57 L50 66 L46 57Z M40 57 L50 54 L60 57 L50 60Z" fill="#b87a22"/>` +
    shine(36, 51, 10, 3, 0),
  // 16 camel
  sh(50, 90, 32) +
    `<path d="M22 56 C22 40 32 34 40 42 C44 30 56 30 60 42 C64 48 68 50 72 46 L80 30 C84 26 90 30 88 36 L80 54 C78 62 72 66 66 66 H28 C24 66 22 62 22 56Z" fill="#d4a462"/>` +
    `<path d="M30 64 V88 M38 64 V88 M58 64 V88 M66 64 V88" stroke="#b8864a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M34 48 C42 46 54 46 62 50 L60 58 H36Z" fill="#b8302a"/>` +
    `<path d="M36 54 H60" stroke="#e2a83a" stroke-width="2.4"/>` +
    eye(84, 33, 2),
  // 17 palm tree
  sh(52, 90, 26) +
    `<path d="M48 88 C50 70 52 52 50 36 L56 36 C58 52 58 70 56 88Z" fill="#9a6a3a"/>` +
    `<path d="M50 50 h6 M49 62 h7 M49 74 h7" stroke="#7a4f24" stroke-width="2"/>` +
    `<path d="M53 36 C42 22 26 22 16 32 C30 30 40 32 53 36Z" fill="#4f9a48"/>` +
    `<path d="M53 36 C64 22 80 22 90 32 C76 30 66 32 53 36Z" fill="#5fb35a"/>` +
    `<path d="M53 36 C46 26 44 14 50 6 C54 16 56 26 53 36Z" fill="#4f9a48"/>` +
    `<path d="M53 36 C40 36 30 46 30 56 C38 48 46 42 53 36Z" fill="#5fb35a"/>` +
    `<path d="M53 36 C66 36 76 46 76 56 C68 48 60 42 53 36Z" fill="#4f9a48"/>` +
    `<circle cx="50" cy="40" r="3.5" fill="#7a4f24"/><circle cx="56" cy="41" r="3.5" fill="#7a4f24"/>`,
];

/* ---------------- Cosmic Postcards ---------------- */
const COSMIC: string[] = [
  // 0 rocket
  `<path d="M50 8 C64 20 68 40 62 64 H38 C32 40 36 20 50 8Z" fill="#eef1ff"/>` +
    `<path d="M50 8 C58 16 62 26 63 38 H37 C38 26 42 16 50 8Z" fill="#ff6b6b"/>` +
    `<circle cx="50" cy="46" r="7" fill="#5aa9ff" stroke="#3a4a8a" stroke-width="3"/>` +
    `<path d="M38 52 L24 68 L38 66Z M62 52 L76 68 L62 66Z" fill="#ff6b6b"/>` +
    `<path d="M42 64 H58 L54 74 H46Z" fill="#8a94c4"/>` +
    `<path d="M44 74 C44 84 50 92 50 92 C50 92 56 84 56 74Z" fill="#ffb347"/>` +
    `<path d="M47 74 C47 80 50 86 50 86 C50 86 53 80 53 74Z" fill="#ffe08a"/>`,
  // 1 ringed planet
  `<circle cx="50" cy="50" r="24" fill="#f0a35d"/>` +
    `<path d="M28 44 C40 40 60 40 72 44" stroke="#d9823e" stroke-width="4" fill="none"/>` +
    `<path d="M27 54 C40 50 60 50 73 54" stroke="#ffc48a" stroke-width="4" fill="none"/>` +
    `<ellipse cx="50" cy="52" rx="44" ry="11" fill="none" stroke="#ffd36e" stroke-width="5" transform="rotate(-16 50 52)"/>` +
    `<path d="M26 44 A24 24 0 0 1 74 44" fill="#f0a35d" transform="rotate(-16 50 52)" opacity="0"/>` +
    shine(42, 40, 5, 8),
  // 2 red planet
  `<circle cx="50" cy="50" r="30" fill="#d4563a"/>` +
    `<circle cx="40" cy="42" r="6" fill="#b8442c"/><circle cx="60" cy="60" r="8" fill="#b8442c"/><circle cx="62" cy="38" r="4" fill="#b8442c"/>` +
    `<path d="M36 22 C44 18 56 18 64 22 C58 26 42 26 36 22Z" fill="#fff" opacity=".85"/>` +
    shine(38, 36, 5, 10),
  // 3 moon
  `<path d="M58 20 A31 31 0 1 0 82 66 A26 26 0 1 1 58 20Z" fill="#f3e9c6"/>` +
    `<circle cx="34" cy="56" r="4" fill="#d6c99a"/><circle cx="40" cy="70" r="3" fill="#d6c99a"/>` +
    `<polygon points="${star5(76, 66, 5, 2)}" fill="#ffe08a"/>`,
  // 4 sun
  `<g stroke="#ffb347" stroke-width="5" stroke-linecap="round">` +
    Array.from({ length: 8 }, (_, k) => {
      const a = (k * Math.PI) / 4;
      return `<line x1="${(50 + Math.cos(a) * 30).toFixed(1)}" y1="${(50 + Math.sin(a) * 30).toFixed(1)}" x2="${(50 + Math.cos(a) * 42).toFixed(1)}" y2="${(50 + Math.sin(a) * 42).toFixed(1)}"/>`;
    }).join("") +
    `</g><circle cx="50" cy="50" r="24" fill="#ffd36e"/>` +
    eye(42, 48, 3) +
    eye(58, 48, 3) +
    ln("M43 58 Q50 64 57 58", INK, 2.6),
  // 5 comet
  `<path d="M14 18 L64 60" stroke="#8be0ff" stroke-width="16" stroke-linecap="round" opacity=".35"/>` +
    `<path d="M24 22 L64 60" stroke="#c9f2ff" stroke-width="8" stroke-linecap="round" opacity=".8"/>` +
    `<circle cx="68" cy="64" r="14" fill="#fff"/><circle cx="68" cy="64" r="9" fill="#bfefff"/>`,
  // 6 star
  `<polygon points="${star5(50, 52, 36, 15)}" fill="#ffd36e" stroke="#f0a020" stroke-width="3" stroke-linejoin="round"/>` +
    eye(43, 52, 3) +
    eye(57, 52, 3) +
    ln("M45 61 Q50 65 55 61", INK, 2.4),
  // 7 galaxy
  `<circle cx="50" cy="50" r="38" fill="#4b3a9e" opacity=".35"/>` +
    ln("M50 50 C50 38 66 36 70 48 C74 62 56 74 42 68 C24 60 26 34 46 26 C66 18 84 34 82 54", "#c9a8ff", 5) +
    ln("M50 50 C50 62 34 64 30 52 C26 38 44 26 58 32 C76 40 74 66 54 74", "#ff9ed2", 4) +
    `<circle cx="50" cy="50" r="7" fill="#fff"/>`,
  // 8 alien
  `<ellipse cx="50" cy="56" rx="24" ry="28" fill="#7ee08a"/>` +
    ln("M38 30 L30 14 M62 30 L70 14", "#5ab868", 3) +
    `<circle cx="30" cy="13" r="4" fill="#ffd36e"/><circle cx="70" cy="13" r="4" fill="#ffd36e"/>` +
    `<ellipse cx="41" cy="50" rx="7" ry="9" fill="${INK}"/><ellipse cx="59" cy="50" rx="7" ry="9" fill="${INK}"/>` +
    `<circle cx="43" cy="47" r="2.5" fill="#fff"/><circle cx="61" cy="47" r="2.5" fill="#fff"/>` +
    ln("M42 68 Q50 74 58 68", INK, 3),
  // 9 ufo
  `<path d="M34 46 C34 30 66 30 66 46Z" fill="#9fe8ff" opacity=".9"/>` +
    `<ellipse cx="50" cy="52" rx="38" ry="12" fill="#a0a8d0"/>` +
    `<ellipse cx="50" cy="49" rx="38" ry="10" fill="#c4c9e8"/>` +
    `<circle cx="30" cy="54" r="3" fill="#ffd36e"/><circle cx="50" cy="57" r="3" fill="#ff8fb1"/><circle cx="70" cy="54" r="3" fill="#7ee08a"/>` +
    `<path d="M40 62 L30 90 H70 L60 62Z" fill="#ffe08a" opacity=".3"/>`,
  // 10 helmet
  `<circle cx="50" cy="48" r="32" fill="#eef1ff"/>` +
    `<rect x="26" y="76" width="48" height="12" rx="5" fill="#b9c0e0"/>` +
    `<path d="M28 46 C28 30 72 30 72 46 C72 60 28 60 28 46Z" fill="#2c3a7a"/>` +
    `<path d="M34 40 C40 34 50 34 56 36" stroke="#9fe8ff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/>` +
    `<circle cx="74" cy="66" r="4" fill="#ff6b6b"/>`,
  // 11 satellite
  `<rect x="10" y="38" width="26" height="22" rx="2" fill="#3f6fd8"/><rect x="64" y="38" width="26" height="22" rx="2" fill="#3f6fd8"/>` +
    `<path d="M10 49 H36 M23 38 V60 M64 49 H90 M77 38 V60" stroke="#9fc3ff" stroke-width="2"/>` +
    `<path d="M36 49 H64" stroke="#8a94c4" stroke-width="4"/>` +
    `<rect x="40" y="36" width="20" height="26" rx="4" fill="#ffd36e"/>` +
    ln("M50 36 V24", "#8a94c4", 3) +
    `<circle cx="50" cy="20" r="5" fill="#ff6b6b"/>`,
  // 12 telescope
  `<rect x="20" y="34" width="52" height="16" rx="5" fill="#b48cff" transform="rotate(-24 46 42)"/>` +
    `<rect x="64" y="22" width="12" height="20" rx="3" fill="#8a5fd6" transform="rotate(-24 70 32)"/>` +
    `<rect x="14" y="48" width="12" height="10" rx="2" fill="#8a5fd6" transform="rotate(-24 20 53)"/>` +
    ln("M48 52 L34 88 M48 52 L62 88 M48 52 V86", "#e8e0ff", 4),
  // 13 robot
  `<rect x="26" y="34" width="48" height="40" rx="10" fill="#c4c9e8"/>` +
    `<rect x="34" y="44" width="32" height="16" rx="8" fill="#2c3a7a"/>` +
    `<circle cx="42" cy="52" r="4" fill="#7ee0ff"/><circle cx="58" cy="52" r="4" fill="#7ee0ff"/>` +
    ln("M50 34 V20", "#8a94c4", 3) +
    `<circle cx="50" cy="17" r="5" fill="#ff8fb1"/>` +
    `<rect x="18" y="48" width="8" height="16" rx="4" fill="#8a94c4"/><rect x="74" y="48" width="8" height="16" rx="4" fill="#8a94c4"/>` +
    `<rect x="36" y="74" width="10" height="12" rx="3" fill="#8a94c4"/><rect x="54" y="74" width="10" height="12" rx="3" fill="#8a94c4"/>`,
  // 14 asteroid
  `<path d="M24 40 C26 24 46 16 60 22 C76 28 84 42 78 58 C72 76 52 82 38 76 C22 70 22 54 24 40Z" fill="#8f8aa8"/>` +
    `<circle cx="44" cy="40" r="7" fill="#76718f"/><circle cx="62" cy="58" r="9" fill="#76718f"/><circle cx="40" cy="62" r="5" fill="#76718f"/>` +
    shine(36, 34, 5, 8),
  // 15 earth
  `<circle cx="50" cy="50" r="32" fill="#3f8fe0"/>` +
    `<path d="M30 36 C38 30 46 34 44 42 C42 50 32 50 28 46Z" fill="#5fc36a"/>` +
    `<path d="M56 28 C66 30 74 40 70 46 C64 50 58 44 56 36Z" fill="#5fc36a"/>` +
    `<path d="M46 60 C56 56 66 62 62 72 C58 78 48 76 46 68Z" fill="#5fc36a"/>` +
    `<path d="M26 60 C34 56 44 58 52 56" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/>` +
    shine(38, 34, 5, 9),
  // 16 constellation
  ln("M18 70 L36 50 L52 58 L66 30 L84 40", "#9fc3ff", 2.4) +
    [
      [18, 70],
      [36, 50],
      [52, 58],
      [66, 30],
      [84, 40],
    ]
      .map(([x, y], k) => `<polygon points="${star5(x, y, k === 3 ? 9 : 7, k === 3 ? 4 : 3)}" fill="#fff4c2"/>`)
      .join(""),
  // 17 moon lander
  `<path d="M34 34 H66 L72 58 H28Z" fill="#ffd36e"/>` +
    `<rect x="38" y="20" width="24" height="16" rx="5" fill="#c4c9e8"/>` +
    `<rect x="44" y="24" width="12" height="8" rx="3" fill="#2c3a7a"/>` +
    ln("M30 58 L18 84 M70 58 L82 84 M42 58 L38 84 M58 58 L62 84", "#8a94c4", 3.5) +
    ln("M12 84 H24 M76 84 H88", "#8a94c4", 4),
];

/* ---------------- Island Explorer ---------------- */
const ISLAND: string[] = [
  // 0 parrot
  sh(50, 92, 18) +
    `<path d="M40 80 L34 96 L48 86Z" fill="#2f7fd1"/><path d="M48 82 L48 98 L56 86Z" fill="#f2b632"/>` +
    `<ellipse cx="50" cy="56" rx="18" ry="28" fill="#e8453c"/>` +
    `<path d="M36 50 C30 64 36 78 46 80 C42 70 42 60 36 50Z" fill="#2f7fd1"/>` +
    `<path d="M36 46 C34 56 36 64 40 68 C40 60 40 52 36 46Z" fill="#f2b632"/>` +
    `<circle cx="56" cy="36" r="7" fill="#fff"/><circle cx="57" cy="36" r="3.5" fill="${INK}"/>` +
    `<path d="M64 38 C74 38 76 46 70 52 C68 46 66 44 62 44Z" fill="#3a3a3a"/>`,
  // 1 shell
  sh(50, 88, 28) +
    `<path d="M50 16 L82 70 C70 80 30 80 18 70Z" fill="#ffb59e"/>` +
    `<path d="M50 16 L50 76 M50 16 L34 74 M50 16 L66 74 M50 16 L24 70 M50 16 L76 70" stroke="#e6866d" stroke-width="2.4"/>` +
    `<path d="M40 76 H60 L56 86 H44Z" fill="#e6866d"/>`,
  // 2 pineapple
  sh(50, 92, 20) +
    `<path d="M50 34 L38 12 L48 22 L50 6 L52 22 L62 12Z" fill="#3fa35b"/>` +
    `<ellipse cx="50" cy="62" rx="20" ry="26" fill="#f2b632"/>` +
    `<path d="M34 50 L62 80 M30 62 L52 86 M38 40 L68 72 M66 50 L38 80 M70 62 L48 86 M62 40 L32 72" stroke="#c98a14" stroke-width="2"/>` +
    shine(42, 52, 3, 8, 0),
  // 3 compass
  sh(50, 90, 26) +
    `<circle cx="50" cy="52" r="30" fill="#f6ead2" stroke="#b07a3a" stroke-width="6"/>` +
    `<path d="M50 28 L57 52 L50 76 L43 52Z" fill="#e8453c"/>` +
    `<path d="M50 52 L57 52 L50 76 L43 52Z" fill="#3a4a6a"/>` +
    `<circle cx="50" cy="52" r="3.5" fill="#b07a3a"/>` +
    `<rect x="45" y="14" width="10" height="8" rx="2" fill="#b07a3a"/>`,
  // 4 sailboat
  `<path d="M6 80 Q18 74 30 80 T54 80 T78 80 T100 80 V100 H0Z" fill="#7fd3e6"/>` +
    `<path d="M20 70 H82 L72 84 H30Z" fill="#a0602e"/>` +
    ln("M50 70 V14", "#6b3f1a", 3) +
    `<path d="M52 16 L80 64 H52Z" fill="#fff"/>` +
    `<path d="M48 26 L26 64 H48Z" fill="#f2915a"/>` +
    `<path d="M50 14 L62 18 L50 22Z" fill="#e8453c"/>`,
  // 5 starfish
  sh(50, 88, 26) + `<polygon points="${star5(50, 52, 38, 16)}" fill="#ff9d5c" stroke="#e07a3a" stroke-width="2.5" stroke-linejoin="round"/>` + `<circle cx="50" cy="52" r="3" fill="#ffd2b0"/><circle cx="50" cy="32" r="2" fill="#ffd2b0"/><circle cx="34" cy="48" r="2" fill="#ffd2b0"/><circle cx="66" cy="48" r="2" fill="#ffd2b0"/><circle cx="40" cy="66" r="2" fill="#ffd2b0"/><circle cx="60" cy="66" r="2" fill="#ffd2b0"/>`,
  // 6 palm tree
  `<path d="M8 86 C30 76 70 76 92 86 V100 H8Z" fill="#f3dfae"/>` +
    `<path d="M48 84 C50 68 54 52 50 36 L56 36 C60 52 58 68 56 84Z" fill="#9a6a3a"/>` +
    `<path d="M53 36 C42 22 26 22 16 32 C30 30 40 32 53 36Z" fill="#2f8a3a"/>` +
    `<path d="M53 36 C64 22 80 22 90 32 C76 30 66 32 53 36Z" fill="#3fa35b"/>` +
    `<path d="M53 36 C40 36 30 46 30 56 C38 48 46 42 53 36Z" fill="#3fa35b"/>` +
    `<path d="M53 36 C66 36 76 46 76 56 C68 48 60 42 53 36Z" fill="#2f8a3a"/>` +
    `<circle cx="78" cy="16" r="8" fill="#ffd36e"/>`,
  // 7 crab
  sh(50, 86, 30) +
    ln("M28 62 L14 70 M28 68 L16 80 M72 62 L86 70 M72 68 L84 80", "#c8302a", 4) +
    `<ellipse cx="50" cy="62" rx="24" ry="16" fill="#e8453c"/>` +
    `<path d="M30 52 C20 44 18 30 26 26 C30 32 34 36 38 34 C38 42 36 48 30 52Z" fill="#e8453c"/>` +
    `<path d="M70 52 C80 44 82 30 74 26 C70 32 66 36 62 34 C62 42 64 48 70 52Z" fill="#e8453c"/>` +
    ln("M42 48 V40 M58 48 V40", "#c8302a", 3) +
    eye(42, 38, 4) +
    eye(58, 38, 4),
  // 8 coconut
  sh(50, 88, 26) +
    `<circle cx="50" cy="56" r="28" fill="#7a5032"/>` +
    `<path d="M30 46 C38 52 46 54 56 52" stroke="#5a3a22" stroke-width="2" fill="none"/>` +
    `<circle cx="44" cy="40" r="3" fill="#3f2614"/><circle cx="54" cy="40" r="3" fill="#3f2614"/><circle cx="49" cy="48" r="3" fill="#3f2614"/>` +
    shine(36, 52, 4, 9, 10),
  // 9 treasure chest
  sh(50, 90, 34) +
    `<rect x="18" y="46" width="64" height="38" rx="4" fill="#a0602e"/>` +
    `<path d="M18 46 C18 28 82 28 82 46Z" fill="#b87a3a"/>` +
    `<path d="M18 46 H82" stroke="#f2b632" stroke-width="4"/>` +
    `<path d="M30 32 V84 M70 32 V84" stroke="#f2b632" stroke-width="4"/>` +
    `<rect x="44" y="44" width="12" height="14" rx="2" fill="#f2b632"/>` +
    `<circle cx="50" cy="50" r="2" fill="#7a4f24"/>`,
  // 10 map
  sh(50, 86, 34) +
    `<path d="M14 24 L36 18 L64 26 L86 20 V76 L64 82 L36 74 L14 80Z" fill="#f6ead2"/>` +
    `<path d="M36 18 V74 M64 26 V82" stroke="#d9c49a" stroke-width="2"/>` +
    ln("M22 66 C30 54 40 60 48 50 C54 42 62 46 70 38", "#b8443a", 3) +
    `<path d="M66 32 L76 42 M76 32 L66 42" stroke="#e8453c" stroke-width="4" stroke-linecap="round"/>`,
  // 11 fish
  sh(50, 86, 30) +
    `<path d="M20 52 C30 32 62 30 74 52 C62 74 30 72 20 52Z" fill="#2fb5d0"/>` +
    `<path d="M72 52 L90 36 V68Z" fill="#ff9d5c"/>` +
    `<path d="M40 36 C46 46 46 58 40 68" stroke="#ffd36e" stroke-width="5" fill="none"/>` +
    eye(30, 48, 4),
  // 12 whale
  `<path d="M10 60 C10 38 40 30 62 40 C72 44 80 40 86 32 C88 40 84 48 78 52 C80 70 62 80 40 80 C22 80 10 72 10 60Z" fill="#3f6fd8"/>` +
    `<path d="M14 64 C24 74 44 76 64 70 C58 78 46 80 36 80 C24 80 16 72 14 64Z" fill="#cfe2ff"/>` +
    eye(28, 54, 3.5) +
    ln("M36 26 C36 18 32 14 28 12 M36 26 C36 18 40 14 44 12", "#7fd3e6", 3),
  // 13 lighthouse
  sh(50, 92, 22) +
    `<path d="M38 30 H62 L66 88 H34Z" fill="#fff"/>` +
    `<path d="M37 46 H63 L64 58 H36Z M35 70 H65 L66 82 H34Z" fill="#e8453c"/>` +
    `<rect x="36" y="22" width="28" height="10" fill="#3a4a6a"/>` +
    `<rect x="42" y="12" width="16" height="12" rx="2" fill="#ffe08a"/>` +
    `<path d="M40 12 L50 4 L60 12Z" fill="#e8453c"/>` +
    `<path d="M58 16 L92 6 V26Z" fill="#ffe08a" opacity=".45"/>`,
  // 14 anchor
  ln("M50 22 V84", "#3a4a6a", 6) +
    `<circle cx="50" cy="16" r="7" fill="none" stroke="#3a4a6a" stroke-width="5"/>` +
    ln("M36 36 H64", "#3a4a6a", 6) +
    ln("M20 62 C22 80 40 86 50 84 C60 86 78 80 80 62", "#3a4a6a", 6) +
    `<path d="M14 66 L20 56 L26 66Z M74 66 L80 56 L86 66Z" fill="#3a4a6a"/>`,
  // 15 beach ball
  sh(50, 90, 26) +
    `<path d="M50 52 V20 A32 32 0 0 1 82 52Z" fill="#e8453c"/>` +
    `<path d="M50 52 H82 A32 32 0 0 1 50 84Z" fill="#fff"/>` +
    `<path d="M50 52 V84 A32 32 0 0 1 18 52Z" fill="#2f7fd1"/>` +
    `<path d="M50 52 H18 A32 32 0 0 1 50 20Z" fill="#f2b632"/>` +
    `<circle cx="50" cy="52" r="32" fill="none" stroke="#d9c49a" stroke-width="1.5"/>` +
    `<circle cx="50" cy="52" r="6" fill="#fff"/>` +
    shine(38, 36, 5, 9),
  // 16 watermelon
  sh(50, 86, 34) +
    `<path d="M12 40 H88 C88 64 72 80 50 80 C28 80 12 64 12 40Z" fill="#3fa35b"/>` +
    `<path d="M18 40 H82 C82 60 68 74 50 74 C32 74 18 60 18 40Z" fill="#f2f5d8"/>` +
    `<path d="M22 40 H78 C78 58 66 70 50 70 C34 70 22 58 22 40Z" fill="#ff5a6e"/>` +
    `<ellipse cx="38" cy="50" rx="2" ry="3.5" fill="${INK}"/><ellipse cx="50" cy="58" rx="2" ry="3.5" fill="${INK}"/><ellipse cx="62" cy="50" rx="2" ry="3.5" fill="${INK}"/>`,
  // 17 octopus
  sh(50, 92, 30) +
    `<path d="M24 50 C24 26 76 26 76 50 C76 58 72 62 70 64 C76 70 80 80 74 84 C68 80 66 72 60 70 C60 78 58 88 52 88 C48 82 50 74 46 70 C42 78 36 86 30 84 C30 76 36 70 32 66 C26 72 18 74 16 68 C20 64 26 60 24 50Z" fill="#b48cff"/>` +
    eye(40, 46, 4.5) +
    eye(60, 46, 4.5) +
    ln("M44 58 Q50 62 56 58", INK, 2.6) +
    `<circle cx="34" cy="56" r="3" fill="#ff9ed2" opacity=".7"/><circle cx="66" cy="56" r="3" fill="#ff9ed2" opacity=".7"/>`,
];

export const ART: Record<MemLook, string[]> = { zellige: ZELLIGE, cosmic: COSMIC, island: ISLAND };

/** Each look's card back motif, drawn over the back's own colour (memory.module.css) in a 100×115 box. */
const STAR8 = Array.from({ length: 16 }, (_, k) => {
  const a = (k * Math.PI) / 8 - Math.PI / 2;
  const q = k % 2 ? 15 : 31;
  return `${(50 + Math.cos(a) * q).toFixed(1)},${(57.5 + Math.sin(a) * q).toFixed(1)}`;
}).join(" ");
export const BACKS: Record<MemLook, string> = {
  zellige:
    `<rect x="6" y="6" width="88" height="103" rx="9" fill="none" stroke="#f6efe2" stroke-width="2.5" opacity=".8"/>` +
    `<polygon points="${STAR8}" fill="#f6efe2"/><circle cx="50" cy="57.5" r="11" fill="#e07a4f"/>` +
    `<circle cx="50" cy="57.5" r="5" fill="#f6efe2"/>` +
    [
      [16, 16],
      [84, 16],
      [16, 99],
      [84, 99],
    ]
      .map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 7} ${y} L${x} ${y + 7} L${x - 7} ${y}Z" fill="#e07a4f"/>`)
      .join(""),
  cosmic:
    [
      [18, 20, 1.6],
      [80, 14, 1.2],
      [86, 44, 1.8],
      [14, 70, 1.3],
      [26, 96, 1.7],
      [74, 100, 1.2],
      [60, 26, 1],
      [36, 40, 0.9],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`)
      .join("") +
    `<circle cx="50" cy="57.5" r="20" fill="#ffd36e"/>` +
    `<path d="M34 50 C44 46 56 46 66 50" stroke="#f0a020" stroke-width="3" fill="none" opacity=".6"/>` +
    `<ellipse cx="50" cy="59" rx="36" ry="9" fill="none" stroke="#fff" stroke-width="3.5" opacity=".9" transform="rotate(-20 50 59)"/>` +
    `<rect x="6" y="6" width="88" height="103" rx="9" fill="none" stroke="#fff" stroke-width="1.5" opacity=".35"/>`,
  island:
    `<path d="M0 78 Q25 72 50 78 T100 78 V115 H0Z" fill="#17867f"/>` +
    `<path d="M0 92 Q25 86 50 92 T100 92 V115 H0Z" fill="#f3dfae"/>` +
    `<path d="M51 88 C53 72 54 58 50 46" stroke="#7a5532" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<path d="M50 46 C40 36 26 38 20 46 C32 44 40 46 50 46Z M50 46 C60 36 74 38 80 46 C68 44 60 46 50 46Z" fill="#2f8a3a"/>` +
    `<path d="M50 46 C42 46 34 54 34 62 C40 56 46 50 50 46Z M50 46 C58 46 66 54 66 62 C60 56 54 50 50 46Z" fill="#3fa35b"/>` +
    `<circle cx="78" cy="22" r="9" fill="#ffd36e"/>` +
    `<rect x="6" y="6" width="88" height="103" rx="9" fill="none" stroke="#fff" stroke-width="1.5" opacity=".5"/>`,
};
