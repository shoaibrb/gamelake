/* GameLake covers for the card games in their card-room frame (Shoaib, 21 Nov 2026: "redo covers to match the games' new designs";
 * the approved "Card games: own frame" canvas). Every cover is the game's own felt (the same colours as
 * src/games/shared/cardroom/rooms.ts) in a walnut rail with a brass line, under a warm table light, with the navy-and-brass card back.
 * Each scene fills the 400×400 viewBox, so covers.js's tile underneath never shows. Italian and Spanish cards reuse covers.js's
 * itCard3 / spCard (called when the covers are drawn, after covers.js has loaded).
 */
"use strict";
(function () {
  let n = 0;
  const id = (p) => `cr${p}${++n}`;
  const R = (x) => +x.toFixed(2);
  const SUIT = {
    h: "M10 18.5 C3 13 0 9.5 0 6 A5 5 0 0 1 10 3.6 A5 5 0 0 1 20 6 C20 9.5 17 13 10 18.5Z",
    d: "M10 0 L18 10 L10 20 L2 10Z",
    s: "M10 0.5 C17 7 20 10 20 13 A4.6 4.6 0 0 1 11.6 15.6 L13.2 19.6 H6.8 L8.4 15.6 A4.6 4.6 0 0 1 0 13 C0 10 3 7 10 0.5Z",
    c: "M10 1 A4.7 4.7 0 0 1 13.6 8.8 A4.7 4.7 0 1 1 11.6 15.4 L13.2 19.6 H6.8 L8.4 15.4 A4.7 4.7 0 1 1 6.4 8.8 A4.7 4.7 0 0 1 10 1Z",
  };
  const RED = "#B8262F", BLACK = "#17161B", BRASS = "#E2B464";
  const inkOf = (s) => (s === "h" || s === "d" ? RED : BLACK);
  const suit = (s, x, y, size, fill = inkOf(s)) =>
    `<path d="${SUIT[s]}" fill="${fill}" transform="translate(${R(x - size / 2)} ${R(y - size / 2)}) scale(${R(size / 20)})"/>`;

  /* ---------- shared defs per cover: paper, gold, navy back, soft shadow ---------- */
  function kit() {
    const k = { paper: id("pp"), gold: id("gd"), navy: id("nv"), lat: id("lt"), shadow: id("sd"), glow: id("gw") };
    k.defs =
      `<linearGradient id="${k.paper}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".6" stop-color="#F8F1E0"/><stop offset="1" stop-color="#E8DDC3"/></linearGradient>` +
      `<linearGradient id="${k.gold}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC8A"/><stop offset=".5" stop-color="#C99A2E"/><stop offset="1" stop-color="#8E6614"/></linearGradient>` +
      `<linearGradient id="${k.navy}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#26385E"/><stop offset="1" stop-color="#141F36"/></linearGradient>` +
      `<pattern id="${k.lat}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V8 M0 0 H8" stroke="${BRASS}" stroke-opacity=".38" stroke-width=".9"/></pattern>` +
      `<filter id="${k.shadow}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#0a0503" flood-opacity=".55"/></filter>` +
      `<filter id="${k.glow}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>`;
    return k;
  }

  /** The table: walnut room, wooden rail, brass line, the game's felt, a warm light from above. */
  function scene(K, felt, inner, { light = [200, 150] } = {}) {
    const fg = id("fg"), wg = id("wg"), noise = id("nz"), vig = id("vg"), lamp = id("lp"), clip = id("cl");
    let grain = "";
    let s = 9;
    const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < 30; i++) {
      const y = i * 14 + r() * 8, a = 2 + r() * 4;
      grain += `<path d="M0 ${R(y)} C120 ${R(y - a)} 260 ${R(y + a)} 400 ${R(y - a / 2)}" stroke="#1d0f06" stroke-width="${R(0.6 + r())}" opacity="${R(0.18 + r() * 0.14)}" fill="none"/>`;
    }
    return (
      `<defs>${K.defs}` +
      `<radialGradient id="${fg}" cx="${R(light[0] / 4)}%" cy="${R(light[1] / 4)}%" r="78%"><stop offset="0" stop-color="${felt[0]}"/><stop offset=".55" stop-color="${mix(felt[0], felt[1], 0.45)}"/><stop offset="1" stop-color="${felt[1]}"/></radialGradient>` +
      `<linearGradient id="${wg}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B4428"/><stop offset=".5" stop-color="#4A2E1A"/><stop offset="1" stop-color="#2A190D"/></linearGradient>` +
      `<filter id="${noise}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .08 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>` +
      `<radialGradient id="${vig}" cx="50%" cy="46%" r="66%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>` +
      `<radialGradient id="${lamp}" cx="${R(light[0] / 4)}%" cy="${R(light[1] / 4)}%" r="55%"><stop offset="0" stop-color="#FFE9B8" stop-opacity=".22"/><stop offset="1" stop-color="#FFE9B8" stop-opacity="0"/></radialGradient>` +
      `<clipPath id="${clip}"><rect x="24" y="24" width="352" height="352" rx="26"/></clipPath></defs>` +
      // the rail
      `<rect width="400" height="400" fill="url(#${wg})"/><g opacity=".9">${grain}</g>` +
      `<rect x="6" y="6" width="388" height="388" rx="36" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>` +
      `<rect x="10" y="10" width="380" height="380" rx="34" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>` +
      // brass line and the felt
      `<rect x="20" y="20" width="360" height="360" rx="29" fill="none" stroke="${BRASS}" stroke-width="2.4" opacity=".85"/>` +
      `<rect x="24" y="24" width="352" height="352" rx="26" fill="url(#${fg})"/>` +
      `<g clip-path="url(#${clip})"><rect width="400" height="400" fill="#fff" filter="url(#${noise})"/>${inner}` +
      `<rect width="400" height="400" fill="url(#${lamp})"/><rect width="400" height="400" fill="url(#${vig})"/></g>` +
      `<rect x="24" y="24" width="352" height="352" rx="26" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/>`
    );
  }
  function mix(a, b, t) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }

  /* ---------- French cards ---------- */
  const PIPS = {
    1: [[0.5, 0.5]],
    2: [[0.5, 0.2], [0.5, 0.8]],
    3: [[0.5, 0.2], [0.5, 0.5], [0.5, 0.8]],
    4: [[0.3, 0.2], [0.7, 0.2], [0.3, 0.8], [0.7, 0.8]],
    5: [[0.3, 0.2], [0.7, 0.2], [0.5, 0.5], [0.3, 0.8], [0.7, 0.8]],
    6: [[0.3, 0.2], [0.7, 0.2], [0.3, 0.5], [0.7, 0.5], [0.3, 0.8], [0.7, 0.8]],
    7: [[0.3, 0.2], [0.7, 0.2], [0.5, 0.35], [0.3, 0.5], [0.7, 0.5], [0.3, 0.8], [0.7, 0.8]],
    8: [[0.3, 0.2], [0.7, 0.2], [0.5, 0.35], [0.3, 0.5], [0.7, 0.5], [0.5, 0.65], [0.3, 0.8], [0.7, 0.8]],
    9: [[0.3, 0.18], [0.7, 0.18], [0.3, 0.39], [0.7, 0.39], [0.5, 0.5], [0.3, 0.61], [0.7, 0.61], [0.3, 0.82], [0.7, 0.82]],
    10: [[0.3, 0.18], [0.7, 0.18], [0.5, 0.29], [0.3, 0.39], [0.7, 0.39], [0.3, 0.61], [0.7, 0.61], [0.5, 0.71], [0.3, 0.82], [0.7, 0.82]],
  };
  /** A French card, its top-left corner at (x, y), turned rot degrees round its middle. code "10h", "Ks", "As". */
  function face(K, x, y, w, code, rot = 0, { glow = null, shadow = true } = {}) {
    const h = w * 1.4, rank = code.slice(0, -1), s = code.slice(-1), ink = inkOf(s);
    const cx = x + w / 2, cy = y + h / 2;
    let o = `<g transform="rotate(${rot} ${R(cx)} ${R(cy)})"${shadow ? ` filter="url(#${K.shadow})"` : ""}>`;
    if (glow) o += `<rect x="${R(x - 6)}" y="${R(y - 6)}" width="${R(w + 12)}" height="${R(h + 12)}" rx="${R(w * 0.14)}" fill="${glow}" opacity=".7" filter="url(#${K.glow})"/>`;
    o += `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${R(w * 0.08)}" fill="url(#${K.paper})" stroke="#CDBF9C" stroke-width=".8"/>`;
    const idx = `<text x="${R(x + w * 0.14)}" y="${R(y + w * 0.24)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${R(w * (rank === "10" ? 0.19 : 0.22))}" fill="${ink}">${rank}</text>` + suit(s, x + w * 0.14, y + w * 0.36, w * 0.14);
    o += idx + `<g transform="rotate(180 ${R(cx)} ${R(cy)})">${idx}</g>`;
    const ix = x + w * 0.24, iy = y + w * 0.16, iw = w * 0.52, ih = h - w * 0.32;
    if (rank === "A") {
      o += suit(s, cx, cy, w * 0.46);
    } else if (rank === "K" || rank === "Q" || rank === "J") {
      // a court: gilded frame, a sash in the suit's colour and the letter in serif
      const band = id("cb");
      o += `<defs><clipPath id="${band}"><rect x="${R(ix)}" y="${R(iy)}" width="${R(iw)}" height="${R(ih)}" rx="${R(w * 0.04)}"/></clipPath></defs>`;
      o += `<rect x="${R(ix)}" y="${R(iy)}" width="${R(iw)}" height="${R(ih)}" rx="${R(w * 0.04)}" fill="${s === "h" || s === "d" ? "#F7E3DC" : "#E1E5EE"}"/>`;
      o += `<g clip-path="url(#${band})"><path d="M${R(ix - 10)} ${R(iy + ih * 0.62)} L${R(ix + iw + 10)} ${R(iy + ih * 0.38)} L${R(ix + iw + 10)} ${R(iy + ih * 0.5)} L${R(ix - 10)} ${R(iy + ih * 0.74)}Z" fill="${ink}" opacity=".85"/></g>`;
      o += `<rect x="${R(ix)}" y="${R(iy)}" width="${R(iw)}" height="${R(ih)}" rx="${R(w * 0.04)}" fill="none" stroke="url(#${K.gold})" stroke-width="${R(w * 0.035)}"/>`;
      if (rank !== "J") {
        const c = w * 0.16;
        o += `<path d="M${R(cx - c)} ${R(iy + ih * 0.22)} L${R(cx - c * 1.15)} ${R(iy + ih * 0.08)} L${R(cx - c * 0.45)} ${R(iy + ih * 0.15)} L${R(cx)} ${R(iy + ih * 0.04)} L${R(cx + c * 0.45)} ${R(iy + ih * 0.15)} L${R(cx + c * 1.15)} ${R(iy + ih * 0.08)} L${R(cx + c)} ${R(iy + ih * 0.22)}Z" fill="url(#${K.gold})"/>`;
      }
      o += `<text x="${R(cx)}" y="${R(iy + ih * 0.58)}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="700" font-size="${R(w * 0.42)}" fill="${ink}" stroke="#FFFDF6" stroke-width="${R(w * 0.03)}" paint-order="stroke">${rank}</text>`;
      o += suit(s, cx, iy + ih * 0.86, w * 0.12);
    } else {
      const pips = PIPS[+rank] || [];
      const ps = w * (+rank >= 9 ? 0.15 : 0.17);
      for (const [px, py] of pips) {
        const X = ix + iw * px, Y = iy + ih * py;
        o += py > 0.55 ? `<g transform="rotate(180 ${R(X)} ${R(Y)})">${suit(s, X, Y, ps)}</g>` : suit(s, X, Y, ps);
      }
    }
    o += `<path d="M${R(x + w * 0.1)} ${R(y + h * 0.05)} Q${R(x + w * 0.35)} ${R(y + h * 0.025)} ${R(x + w * 0.6)} ${R(y + h * 0.035)}" stroke="#fff" stroke-width="${R(w * 0.03)}" stroke-linecap="round" fill="none" opacity=".75"/>`;
    return o + `</g>`;
  }
  /** The navy-and-brass card back (the same as /cards/back.svg). */
  function back(K, x, y, w, rot = 0, shadow = true) {
    const h = w * 1.4, cx = x + w / 2, cy = y + h / 2, d = w * 0.13;
    return (
      `<g transform="rotate(${rot} ${R(cx)} ${R(cy)})"${shadow ? ` filter="url(#${K.shadow})"` : ""}>` +
      `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${R(w * 0.08)}" fill="#F7EEDA"/>` +
      `<rect x="${R(x + w * 0.07)}" y="${R(y + w * 0.07)}" width="${R(w * 0.86)}" height="${R(h - w * 0.14)}" rx="${R(w * 0.06)}" fill="url(#${K.navy})"/>` +
      `<rect x="${R(x + w * 0.07)}" y="${R(y + w * 0.07)}" width="${R(w * 0.86)}" height="${R(h - w * 0.14)}" rx="${R(w * 0.06)}" fill="url(#${K.lat})"/>` +
      `<rect x="${R(x + w * 0.105)}" y="${R(y + w * 0.105)}" width="${R(w * 0.79)}" height="${R(h - w * 0.21)}" rx="${R(w * 0.04)}" fill="none" stroke="${BRASS}" stroke-opacity=".8" stroke-width="${R(w * 0.016)}"/>` +
      `<path d="M${R(cx)} ${R(cy - d * 1.3)} L${R(cx + d)} ${R(cy)} L${R(cx)} ${R(cy + d * 1.3)} L${R(cx - d)} ${R(cy)}Z" fill="#162238" stroke="${BRASS}" stroke-width="${R(w * 0.02)}"/>` +
      `<path d="M${R(cx)} ${R(cy - d * 0.7)} L${R(cx + d * 0.52)} ${R(cy)} L${R(cx)} ${R(cy + d * 0.7)} L${R(cx - d * 0.52)} ${R(cy)}Z" fill="${BRASS}"/>` +
      `</g>`
    );
  }
  /** A brass-edged empty slot on the felt. */
  const slot = (x, y, w, label = "") =>
    `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(w * 1.4)}" rx="${R(w * 0.08)}" fill="#000" fill-opacity=".16" stroke="${BRASS}" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="5 4"/>` +
    (label ? `<text x="${R(x + w / 2)}" y="${R(y + w * 0.7)}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="700" font-size="${R(w * 0.4)}" fill="${BRASS}" opacity=".5">${label}</text>` : "");
  /** A brass chip with a number. */
  const chip = (K, cx, cy, r, text) =>
    `<g filter="url(#${K.shadow})"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${K.gold})"/><circle cx="${cx}" cy="${cy}" r="${R(r * 0.78)}" fill="none" stroke="#7A5512" stroke-width="1.4" stroke-dasharray="3 3"/>` +
    `<text x="${cx}" y="${cy + 1}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="800" font-size="${R(r * 0.9)}" fill="#3A2408">${text}</text></g>`;
  /** A four-point glint. */
  const glint = (x, y, r, o = 0.9) =>
    `<path d="M${x} ${y - r} Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z" fill="#FFF2CC" opacity="${o}"/>`;

  /* ---------- the 21 tables (felt colours as in rooms.ts) ---------- */
  const F = {
    solitaire: ["#2a7350", "#173f2c"], spider: ["#3a4790", "#1b2050"], freecell: ["#2a6f76", "#123a3f"], pyramid: ["#9a5233", "#4a2212"],
    tripeaks: ["#3f6585", "#1b3247"], golf: ["#6a7b30", "#30380f"], hearts: ["#7a2a3a", "#3e121c"], spades: ["#2b4170", "#121d38"],
    batak: ["#8a2a24", "#40100c"], pinochle: ["#2f5a3d", "#14301d"], belote: ["#2b5a86", "#112a44"], crazyeights: ["#5a2f72", "#28123a"],
    cribbage: ["#46603a", "#1f2f18"], okey: ["#2a6a62", "#11332f"], okey101: ["#5a3550", "#2a1626"], scopa: ["#666230", "#2f2d10"], briscola: ["#9a4a30", "#461c0f"],
    tressette: ["#6a2438", "#2e0c18"], scala40: ["#36573f", "#16281b"], burraco: ["#296778", "#0f303a"], machiavelli: ["#8a6a2a", "#3d2c0c"],
    truco: ["#4f6a2c", "#222f10"], klaverjassen: ["#2f6a42", "#13311d"], toepen: ["#7a4e2a", "#36210e"], plump: ["#4d6a86", "#1e2c3c"],
  };
  /** A round beer mat with a printed number. */
  const mat = (K, cx, cy, r, text, ink) =>
    `<g filter="url(#${K.shadow})"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#F4ECDA"/><circle cx="${cx}" cy="${cy}" r="${R(r * 0.86)}" fill="none" stroke="${ink}" stroke-width="3"/>` +
    `<text x="${cx}" y="${cy + 1}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="800" font-size="${R(r * 0.8)}" fill="${ink}">${text}</text></g>`;

  const C = {};

  // Solitaire: the winning cascade running down from the King, the four aces home
  C.solitaire = () => {
    const K = kit();
    let o = "";
    o += slot(234, 46, 50) + slot(292, 46, 50);
    o += face(K, 234, 46, 50, "As") + face(K, 292, 46, 50, "Ah") + slot(176, 46, 50, "A");
    o += back(K, 50, 46, 50) + back(K, 54, 42, 50);
    const run = ["Ks", "Qh", "Jc", "10d", "9s", "8h", "7c"];
    run.forEach((c, i) => (o += face(K, 70 + i * 34, 128 + i * 30, 88, c, -4 + i * 1.5)));
    o += glint(330, 120, 8) + glint(96, 300, 6, 0.7);
    return scene(K, F.solitaire, o, { light: [230, 170] });
  };
  // Spider: a full run of spades fanned from King to Ace, about to lift off; the stock in the corner
  C.spider = () => {
    const K = kit();
    let o = "";
    for (let k = 0; k < 5; k++) o += back(K, 300 - k * 5, 44 + k * 3, 52, 6);
    const run = ["Ks", "Qs", "Js", "10s", "9s", "8s", "7s", "6s", "5s", "4s", "3s", "2s", "As"];
    run.forEach((c, i) => {
      const a = -66 + i * 11;
      const rad = (a * Math.PI) / 180;
      const x = 200 + Math.sin(rad) * 170 - 36, y = 330 - Math.cos(rad) * 170 - 50;
      o += face(K, x, y, 72, c, a);
    });
    o += glint(200, 120, 9) + glint(150, 140, 5, 0.7);
    return scene(K, F.spider, o, { light: [200, 210] });
  };
  // FreeCell: four brass free cells, two in use, the columns in alternating colours below
  C.freecell = () => {
    const K = kit();
    let o = "";
    [48, 124, 200, 276].forEach((x, i) => (o += slot(x, 44, 64)));
    o += face(K, 48, 44, 64, "7h") + face(K, 200, 44, 64, "Qc");
    const cols = [["Kd", "Qs", "Jh", "10c"], ["9s", "8h", "7s"], ["Kc", "Qh", "Js", "10h", "9c"], ["6d", "5c", "4h"]];
    cols.forEach((col, ci) => col.forEach((c, ri) => (o += face(K, 48 + ci * 76, 150 + ri * 34, 64, c))));
    o += glint(116, 60, 7);
    return scene(K, F.freecell, o, { light: [200, 120] });
  };
  // Pyramid: the pyramid of cards, a King gone and a pair making 13 lit at the base
  C.pyramid = () => {
    const K = kit(), w = 48;
    let o = "";
    const rows = [["Qs"], ["4d", "8c"], ["Jh", "2s", "9d"], ["6c", "Kh", "3s", "10d"], ["5h", "7s", "Ad", "8s", "Qc"]];
    rows.forEach((row, ri) =>
      row.forEach((c, ci) => {
        const x = 200 - (row.length * (w + 6)) / 2 + ci * (w + 6), y = 44 + ri * 40;
        const glow = (ri === 4 && (ci === 0 || ci === 3)) ? "#FFD98A" : null;
        o += face(K, x, y, w, c, 0, { glow });
      })
    );
    o += back(K, 66, 292, 52, -6) + face(K, 128, 294, 52, "8d", 4);
    o += chip(K, 318, 330, 22, "13");
    return scene(K, F.pyramid, o, { light: [200, 140] });
  };
  // TriPeaks: three peaks of cards and a run building on the waste
  C.tripeaks = () => {
    const K = kit(), w = 40;
    let o = "";
    [74, 200, 326].forEach((px) => {
      o += back(K, px - w / 2, 48, w);
      o += back(K, px - w - 2, 80, w) + back(K, px + 2, 80, w);
    });
    const base = ["9h", "4c", "Js", "2d", "Qh", "7s", "5d", "10c", "Kh"];
    base.forEach((c, i) => (o += face(K, 30 + i * 38.5, 128, w + 2, c)));
    o += back(K, 96, 252, 60, -4) + back(K, 100, 248, 60, -4);
    ["7h", "8c", "9d"].forEach((c, i) => (o += face(K, 190 + i * 30, 240 + i * 4, 64, c, -6 + i * 6, { glow: i === 2 ? "#FFD98A" : null })));
    o += glint(250, 228, 7);
    return scene(K, F.tripeaks, o, { light: [200, 150] });
  };
  // Golf: the seven columns, a run off the stock, and a little brass flag on the green
  C.golf = () => {
    const K = kit(), w = 42;
    let o = "";
    const cols = [["9s", "4h", "Kc"], ["2d", "8c", "6h"], ["Qs", "5d", "7c"], ["3h", "Jc", "10s"], ["8d", "As", "4c"], ["6s", "9d", "2h"], ["Kh", "7d", "5s"]];
    cols.forEach((col, ci) => col.forEach((c, ri) => (o += face(K, 42 + ci * 46, 46 + ri * 28, w, c, 0, { glow: ri === 2 && ci === 3 ? "#FFD98A" : null }))));
    o += back(K, 66, 262, 60, -5) + back(K, 70, 258, 60, -5);
    ["Jd", "Qc"].forEach((c, i) => (o += face(K, 160 + i * 34, 254, 64, c, -4 + i * 8)));
    // the flag
    o += `<g filter="url(#${K.shadow})"><ellipse cx="320" cy="336" rx="22" ry="6" fill="#0d0a03" opacity=".35"/><rect x="318" y="240" width="4" height="96" rx="2" fill="url(#${K.gold})"/><path d="M322 242 L356 254 L322 266Z" fill="#B8262F"/><circle cx="320" cy="336" r="5" fill="#F8F2E2"/></g>`;
    return scene(K, F.golf, o, { light: [200, 150] });
  };
  // Hearts: a trick in the middle with the Queen of spades landing on it, hearts drifting up
  C.hearts = () => {
    const K = kit();
    let o = "";
    o += face(K, 120, 112, 78, "2h", -24) + face(K, 204, 104, 78, "Kh", 18) + face(K, 120, 196, 78, "9h", 12);
    o += face(K, 168, 150, 96, "Qs", -4, { glow: "#FF9AA8" });
    [[74, 90, 16], [330, 120, 12], [310, 300, 18], [80, 300, 10], [346, 210, 8]].forEach(([x, y, s]) => (o += `<g opacity=".8">${suit("h", x, y, s, "#E85D6F")}</g>`));
    return scene(K, F.hearts, o, { light: [210, 170] });
  };
  // Spades: the Ace of spades on top of the trick, the bid chip beside it
  C.spades = () => {
    const K = kit();
    let o = "";
    o += face(K, 96, 120, 84, "Ks", -18) + face(K, 222, 120, 84, "Qs", 16);
    o += face(K, 148, 96, 104, "As", 0, { glow: "#9BB7FF" });
    o += chip(K, 98, 300, 26, "4") + chip(K, 302, 304, 20, "3");
    o += glint(270, 92, 8) + glint(130, 96, 5, 0.7);
    return scene(K, F.spades, o, { light: [200, 160] });
  };
  // Batak: the trump-led trick on red felt and a tulip glass of tea on its saucer
  C.batak = () => {
    const K = kit();
    let o = "";
    o += face(K, 82, 110, 80, "10s", -20) + face(K, 186, 92, 80, "Ks", 10) + face(K, 120, 176, 80, "3s", 4);
    o += face(K, 190, 180, 88, "As", 14, { glow: "#FFD98A" });
    // tea
    o += `<g filter="url(#${K.shadow})"><ellipse cx="318" cy="314" rx="40" ry="13" fill="#B8262F"/><ellipse cx="318" cy="312" rx="40" ry="13" fill="#E9E4DA"/><ellipse cx="318" cy="311" rx="30" ry="9" fill="#C9C2B4"/>` +
      `<path d="M300 250 C296 262 302 274 306 284 C300 294 300 304 304 310 H332 C336 304 336 294 330 284 C334 274 340 262 336 250Z" fill="#9A3A12" opacity=".92"/>` +
      `<path d="M300 250 C296 262 302 274 306 284 C300 294 300 304 304 310 H332 C336 304 336 294 330 284 C334 274 340 262 336 250Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>` +
      `<path d="M300 250 H336" stroke="url(#${K.gold})" stroke-width="3"/><path d="M306 262 C305 272 309 280 311 286" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></g>`;
    return scene(K, F.batak, o, { light: [190, 160] });
  };
  // Pinochle: the meld laid down: Queen of spades and Jack of diamonds (the pinochle) with a royal marriage behind
  C.pinochle = () => {
    const K = kit();
    let o = "";
    o += face(K, 66, 104, 78, "Kh", -16) + face(K, 112, 92, 78, "Qh", -6);
    o += face(K, 196, 96, 92, "Qs", 4, { glow: "#FFD98A" }) + face(K, 262, 112, 92, "Jd", 14, { glow: "#FFD98A" });
    o += chip(K, 200, 318, 30, "40");
    o += back(K, 70, 270, 54, -10) + back(K, 74, 266, 54, -10);
    return scene(K, F.pinochle, o, { light: [210, 160] });
  };
  // Belote: the King and Queen of trumps (belote, rebelote) beside the Jack, and a small espresso
  C.belote = () => {
    const K = kit();
    let o = "";
    o += face(K, 70, 120, 84, "Jh", -14) + face(K, 150, 100, 92, "Kh", -2, { glow: "#FFD98A" }) + face(K, 230, 112, 92, "Qh", 12, { glow: "#FFD98A" });
    o += `<g filter="url(#${K.shadow})"><ellipse cx="88" cy="322" rx="38" ry="12" fill="#F3EEE4"/><ellipse cx="88" cy="320" rx="28" ry="8" fill="#D9D2C2"/>` +
      `<path d="M66 286 H110 V300 C110 314 100 320 88 320 C76 320 66 314 66 300Z" fill="#FBF8F2"/><ellipse cx="88" cy="286" rx="22" ry="6" fill="#5A2E14"/><ellipse cx="88" cy="286" rx="18" ry="4" fill="#8B4E22"/>` +
      `<path d="M110 292 C122 292 122 306 110 306" stroke="#FBF8F2" stroke-width="4" fill="none"/></g>`;
    o += chip(K, 312, 320, 22, "20");
    return scene(K, F.belote, o, { light: [200, 150] });
  };
  // Crazy Eights: four wild 8s fanned over the suit wheel
  C.crazyeights = () => {
    const K = kit();
    let o = "";
    const wheel = [["s", "#2B3A67"], ["h", "#B8262F"], ["c", "#1D5B3A"], ["d", "#C9822B"]];
    wheel.forEach(([, col], i) => {
      const a0 = (i * Math.PI) / 2 - Math.PI / 4, a1 = a0 + Math.PI / 2, r = 128;
      o += `<path d="M200 218 L${R(200 + Math.cos(a0) * r)} ${R(218 + Math.sin(a0) * r)} A${r} ${r} 0 0 1 ${R(200 + Math.cos(a1) * r)} ${R(218 + Math.sin(a1) * r)}Z" fill="${col}" opacity=".55"/>`;
    });
    o += `<circle cx="200" cy="218" r="128" fill="none" stroke="${BRASS}" stroke-width="2.5" opacity=".8"/>`;
    ["8s", "8h", "8c", "8d"].forEach((c, i) => (o += face(K, 152 + (i - 1.5) * 44, 120 + Math.abs(i - 1.5) * 12, 96, c, (i - 1.5) * 16, { glow: i === 3 ? "#FFD98A" : null })));
    o += glint(84, 80, 8) + glint(326, 96, 6);
    return scene(K, F.crazyeights, o, { light: [200, 180] });
  };
  // Cribbage: the walnut peg board with brass and red pegs, and a hand worth fifteen twice
  C.cribbage = () => {
    const K = kit();
    let o = "";
    const bw = id("bw");
    o += `<defs><linearGradient id="${bw}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A52"/><stop offset="1" stop-color="#7A4A22"/></linearGradient></defs>`;
    o += `<g transform="rotate(-8 200 120)" filter="url(#${K.shadow})"><rect x="44" y="70" width="312" height="96" rx="18" fill="url(#${bw})"/><rect x="44" y="70" width="312" height="96" rx="18" fill="none" stroke="#3A2410" stroke-opacity=".5" stroke-width="2"/>`;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 30; i++) o += `<circle cx="${R(64 + i * 9.6 + (i >= 15 ? 6 : 0))}" cy="${R(92 + row * 26)}" r="2" fill="#2A170A"/>`;
    o += `<rect x="198" y="80" width="4" height="76" rx="2" fill="#2A170A" opacity=".45"/>`;
    [[134, 92, BRASS], [172, 92, BRASS], [221, 118, "#B8262F"], [259, 118, "#B8262F"], [96, 144, "#2B6CB0"]].forEach(([x, y, c]) => (o += `<circle cx="${x}" cy="${y}" r="5.5" fill="${c}" stroke="#1d0f06" stroke-width="1.2"/><circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.6" fill="#fff" opacity=".7"/>`));
    o += `</g>`;
    ["5h", "Jd", "5c", "10s", "5s"].forEach((c, i) => (o += face(K, 74 + i * 52, 214 + Math.abs(i - 2) * 6, 72, c, (i - 2) * 6)));
    return scene(K, F.cribbage, o, { light: [200, 150] });
  };
  // Okey: the wooden rack with a run and a group, the indicator in the middle and the okey tile lit
  C.okey = () => {
    const K = kit();
    let o = "";
    const COL = { r: "#C0332B", k: "#17161B", b: "#2560A8", y: "#D99A1A" };
    const tileAt = (x, y, num, c, glow) =>
      `<g filter="url(#${K.shadow})">${glow ? `<rect x="${x - 5}" y="${y - 5}" width="44" height="58" rx="8" fill="#FFD98A" opacity=".75" filter="url(#${K.glow})"/>` : ""}` +
      `<rect x="${x}" y="${y + 3}" width="34" height="48" rx="5" fill="#CDBE97"/><rect x="${x}" y="${y}" width="34" height="48" rx="5" fill="url(#${K.paper})"/>` +
      `<text x="${x + 17}" y="${y + 20}" text-anchor="middle" dominant-baseline="central" font-family="Bric" font-weight="800" font-size="20" fill="${COL[c]}">${num}</text>` +
      `<circle cx="${x + 17}" cy="${y + 38}" r="3.6" fill="${COL[c]}"/></g>`;
    // the middle: indicator tile and the face-down pile
    o += `<g filter="url(#${K.shadow})"><rect x="114" y="84" width="34" height="48" rx="5" fill="#E9DFC6"/><rect x="118" y="80" width="34" height="48" rx="5" fill="#F7EEDA"/></g>`;
    o += tileAt(170, 74, "6", "y") + tileAt(226, 74, "7", "y", true);
    o += `<path d="M206 98 h14" stroke="${BRASS}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    // the rack
    const rw = id("rw");
    o += `<defs><linearGradient id="${rw}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A52"/><stop offset="1" stop-color="#6E3F1C"/></linearGradient></defs>`;
    o += `<g filter="url(#${K.shadow})"><rect x="30" y="186" width="340" height="132" rx="12" fill="url(#${rw})"/><rect x="30" y="252" width="340" height="5" fill="#3A2410" opacity=".45"/><rect x="30" y="312" width="340" height="6" rx="3" fill="#3A2410" opacity=".35"/></g>`;
    [["4", "r"], ["5", "r"], ["6", "r"], ["7", "r"]].forEach(([nn, c], i) => (o += tileAt(42 + i * 38, 196, nn, c)));
    [["9", "k"], ["9", "b"], ["9", "r"]].forEach(([nn, c], i) => (o += tileAt(206 + i * 38, 196, nn, c)));
    [["11", "b"], ["12", "b"], ["13", "b"]].forEach(([nn, c], i) => (o += tileAt(42 + i * 38, 260, nn, c)));
    [["2", "k"], ["7", "y"]].forEach(([nn, c], i) => (o += tileAt(206 + i * 38, 260, nn, c, i === 1)));
    return scene(K, F.okey, o, { light: [200, 120] });
  };
  // 101 Okey: plum baize with opened melds laid out and a brass "101" counter, your rack in front with a set ready to lay
  C.okey101 = () => {
    const K = kit();
    let o = "";
    const COL = { r: "#C0332B", k: "#17161B", b: "#2560A8", y: "#D99A1A" };
    const tileAt = (x, y, num, c, glow, w = 30) => {
      const h = Math.round(w * 1.42);
      return `<g filter="url(#${K.shadow})">${glow ? `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="8" fill="#FFD98A" opacity=".75" filter="url(#${K.glow})"/>` : ""}` +
        `<rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="5" fill="#CDBE97"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#${K.paper})"/>` +
        `<text x="${x + w / 2}" y="${y + h * 0.4}" text-anchor="middle" dominant-baseline="central" font-family="Bric" font-weight="800" font-size="${R(w * 0.6)}" fill="${COL[c]}">${num}</text>` +
        `<circle cx="${x + w / 2}" cy="${y + h * 0.78}" r="${R(w * 0.1)}" fill="${COL[c]}"/></g>`;
    };
    const meld = (x, y, ts, w) => ts.map(([nn, c], i) => tileAt(x + i * (w + 3), y, nn, c, false, w)).join("");
    // opened melds on the table
    o += meld(56, 52, [["10", "r"], ["11", "r"], ["12", "r"], ["13", "r"]], 26);
    o += meld(210, 52, [["12", "k"], ["12", "b"], ["12", "y"]], 26);
    o += meld(56, 112, [["7", "b"], ["8", "b"], ["9", "b"]], 26);
    o += meld(176, 112, [["13", "y"], ["13", "k"], ["13", "b"]], 26);
    // the brass counter
    o += `<g filter="url(#${K.shadow})"><rect x="292" y="110" width="66" height="44" rx="10" fill="#2A1626" stroke="${BRASS}" stroke-width="2.5"/>` +
      `<text x="325" y="133" text-anchor="middle" dominant-baseline="central" font-family="Bric" font-weight="800" font-size="24" fill="${BRASS}">101</text></g>`;
    // the rack
    const rw = id("rw");
    o += `<defs><linearGradient id="${rw}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A52"/><stop offset="1" stop-color="#6E3F1C"/></linearGradient></defs>`;
    o += `<g filter="url(#${K.shadow})"><rect x="22" y="200" width="356" height="128" rx="12" fill="url(#${rw})"/><rect x="22" y="263" width="356" height="5" fill="#3A2410" opacity=".45"/><rect x="22" y="322" width="356" height="6" rx="3" fill="#3A2410" opacity=".35"/></g>`;
    [["9", "r"], ["9", "y"], ["9", "k"]].forEach(([nn, c], i) => (o += tileAt(34 + i * 34, 206, nn, c, true)));
    [["3", "b"], ["4", "b"], ["5", "b"], ["6", "b"]].forEach(([nn, c], i) => (o += tileAt(156 + i * 34, 206, nn, c)));
    [["2", "k"], ["2", "k"]].forEach(([nn, c], i) => (o += tileAt(34 + i * 34, 270, nn, c)));
    [["11", "y"], ["5", "r"], ["8", "k"]].forEach(([nn, c], i) => (o += tileAt(122 + i * 34, 270, nn, c)));
    o += tileAt(258, 270, "1", "y");
    return scene(K, F.okey101, o, { light: [200, 110] });
  };
  /* Italian and Spanish cards: covers.js's itCard3 / spCard / itBack (with their own thick edges). */
  /* The real Neapolitan cards the games show (British Museum 1875,1211.172-211, public domain; public/cards/napoletane):
     the picture in a rounded card with a thick paper edge. Suits b c d s = batons, cups, coins, swords. */
  const NAP = "../../public/cards/napoletane/";
  const NSUIT = { d: 0, c: 1, s: 2, b: 3 };
  const napCard = (x, y, w, file, rot = 0, glow = null, d = 6) => {
    const h = w * 1.7, r = w * 0.08, id = `np${Math.random().toString(36).slice(2, 8)}`;
    let o = `<g transform="rotate(${rot} ${R(x + w / 2)} ${R(y + h / 2)})">`;
    if (glow) o += glowAt(x + w / 2, y + h / 2, w * 0.8, glow, 0.55, 18);
    o += `<rect x="${x + 2}" y="${y + d}" width="${w}" height="${R(h)}" rx="${R(r)}" fill="#8F7646"/><rect x="${x + 1}" y="${y + d / 2}" width="${w}" height="${R(h)}" rx="${R(r)}" fill="#D8C08A"/>`;
    o += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${R(h)}" rx="${R(r)}"/></clipPath>`;
    o += `<image href="${NAP}${file}.webp" x="${x}" y="${y}" width="${w}" height="${R(h)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
    o += `<rect x="${x}" y="${y}" width="${w}" height="${R(h)}" rx="${R(r)}" fill="none" stroke="#B9A377" stroke-width=".8"/>`;
    if (glow) o += `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${R(h + 6)}" rx="${R(r + 3)}" fill="none" stroke="${glow}" stroke-width="4"/>`;
    return o + `</g>`;
  };
  const IT = (x, y, w, s, nn, rot = 0, glow = null) => napCard(x, y, w, `${NSUIT[s]}${nn}`, rot, glow);
  const itBack = (x, y, w, rot = 0) => napCard(x, y, w, "back", rot, null, 4);
  /** Truco's Spanish cards on the same deck: swords and clubs are the Neapolitan swords and batons, 1–7 the same numbers. */
  const spCard = (x, y, w, n, suit, rot = 0) => napCard(x, y - 10, w, `${suit === 0 ? 2 : 3}${n}`, rot);
  // Scopa: the settebello sweeps the 3 and the 4 off the table
  C.scopa = () => {
    const K = kit();
    let o = "";
    o += IT(92, 92, 70, "b", "3", -10) + IT(238, 96, 70, "c", "4", 10);
    o += IT(156, 150, 88, "d", "7", 0, "#FFD98A");
    o += glint(168, 140, 9) + glint(250, 160, 6, 0.8);
    for (let k = 0; k < 3; k++) o += itBack(52 + k * 3, 254 - k * 3, 46, -8);
    return scene(K, F.scopa, o, { light: [200, 170] });
  };
  // Briscola: the deck with the trump card under it, and the Ace of cups taking the trick
  C.briscola = () => {
    const K = kit();
    let o = "";
    o += `<g transform="rotate(90 102 140)">${IT(72, 96, 60, "d", "2")}</g>`;
    for (let k = 0; k < 4; k++) o += itBack(70 + k * 2, 102 - k * 3, 58, 0);
    o += IT(176, 112, 76, "c", "3", -8) + IT(232, 128, 84, "c", "1", 8, "#FFD98A");
    return scene(K, F.briscola, o, { light: [210, 170] });
  };
  // Tressette: the three strongest of a suit, Three over Two over Ace
  C.tressette = () => {
    const K = kit();
    let o = "";
    o += IT(96, 120, 78, "s", "1", -16) + IT(160, 102, 80, "s", "2", -2) + IT(224, 118, 84, "s", "3", 14, "#FFD98A");
    o += glint(300, 110, 8);
    return scene(K, F.tressette, o, { light: [200, 170] });
  };
  // Scala 40: a run and a set laid down, the joker standing in
  C.scala40 = () => {
    const K = kit();
    let o = "";
    ["7d", "8d", "9d"].forEach((c, i) => (o += face(K, 52 + i * 48, 70, 70, c)));
    o += jokerCard(K, 196, 70, 70);
    ["Qs", "Qh", "Qc"].forEach((c, i) => (o += face(K, 110 + i * 48, 210, 70, c, 0, { glow: i === 1 ? "#FFD98A" : null })));
    o += chip(K, 314, 318, 22, "40");
    return scene(K, F.scala40, o, { light: [200, 150] });
  };
  /** A joker for the French-card games: a gold star on paper. */
  function jokerCard(K, x, y, w, rot = 0) {
    const h = w * 1.4, cx = x + w / 2, cy = y + h / 2;
    return (
      `<g transform="rotate(${rot} ${R(cx)} ${R(cy)})" filter="url(#${K.shadow})"><rect x="${x}" y="${y}" width="${w}" height="${R(h)}" rx="${R(w * 0.08)}" fill="url(#${K.paper})" stroke="#CDBF9C" stroke-width=".8"/>` +
      `<path d="M${cx} ${R(cy - w * 0.3)} L${R(cx + w * 0.09)} ${R(cy - w * 0.09)} L${R(cx + w * 0.3)} ${R(cy - w * 0.07)} L${R(cx + w * 0.13)} ${R(cy + w * 0.07)} L${R(cx + w * 0.19)} ${R(cy + w * 0.3)} L${cx} ${R(cy + w * 0.17)} L${R(cx - w * 0.19)} ${R(cy + w * 0.3)} L${R(cx - w * 0.13)} ${R(cy + w * 0.07)} L${R(cx - w * 0.3)} ${R(cy - w * 0.07)} L${R(cx - w * 0.09)} ${R(cy - w * 0.09)}Z" fill="url(#${K.gold})" stroke="#8E6614" stroke-width="1"/>` +
      `<path d="M${R(x + w * 0.1)} ${R(y + h * 0.05)} Q${R(x + w * 0.35)} ${R(y + h * 0.025)} ${R(x + w * 0.6)} ${R(y + h * 0.035)}" stroke="#fff" stroke-width="${R(w * 0.03)}" stroke-linecap="round" fill="none" opacity=".75"/></g>`
    );
  }
  // Burraco: a clean burraco of seven spades, the pozzetto waiting beside it
  C.burraco = () => {
    const K = kit();
    let o = "";
    ["3s", "4s", "5s", "6s", "7s", "8s", "9s"].forEach((c, i) => (o += face(K, 40 + i * 40, 104 + Math.abs(i - 3) * 4, 74, c, (i - 3) * 2, { glow: i === 3 ? "#FFD98A" : null })));
    for (let k = 0; k < 3; k++) o += back(K, 250 + k * 4, 250 - k * 4, 60, 8);
    for (let k = 0; k < 3; k++) o += back(K, 300 + k * 4, 262 - k * 4, 54, -6);
    o += chip(K, 116, 314, 26, "200");
    return scene(K, F.burraco, o, { light: [200, 150] });
  };
  // Machiavelli: the shared table being rebuilt, a card lifted from one meld into another
  C.machiavelli = () => {
    const K = kit();
    let o = "";
    ["5h", "6h", "7h", "8h"].forEach((c, i) => (o += face(K, 44 + i * 40, 60, 62, c)));
    ["Jc", "Js", "Jd"].forEach((c, i) => (o += face(K, 232 + i * 40, 60, 62, c)));
    ["3s", "4s"].forEach((c, i) => (o += face(K, 62 + i * 40, 210, 62, c)));
    o += slot(142, 210, 62);
    o += `<path d="M196 132 C150 150 150 190 170 206" stroke="${BRASS}" stroke-width="3" stroke-dasharray="6 6" fill="none" stroke-linecap="round"/>`;
    o += face(K, 168, 150, 68, "5s", 10, { glow: "#FFD98A" });
    o += face(K, 248, 220, 62, "Jh", 4);
    return scene(K, F.machiavelli, o, { light: [200, 150] });
  };
  // Truco: the three best cards (Ace of swords, Ace of clubs, Seven of swords) and a mate gourd on the table
  C.truco = () => {
    const K = kit();
    let o = "";
    o += spCard(92, 102, 74, 7, 0, -14) + spCard(240, 104, 74, 1, 1, 14);
    o += spCard(160, 88, 82, 1, 0, 0);
    o += `<g filter="url(#${K.shadow})"><ellipse cx="320" cy="334" rx="30" ry="9" fill="#0d0a03" opacity=".3"/><path d="M296 300 C290 324 300 340 320 340 C340 340 350 324 344 300Z" fill="#8A5A2B"/>` +
      `<path d="M296 300 C290 324 300 340 320 340 C340 340 350 324 344 300Z" fill="none" stroke="#4E3016" stroke-width="2"/><rect x="292" y="292" width="56" height="10" rx="5" fill="url(#${K.gold})"/>` +
      `<ellipse cx="320" cy="294" rx="22" ry="4" fill="#3E5A1A"/><path d="M326 294 L344 250" stroke="url(#${K.gold})" stroke-width="4" stroke-linecap="round"/></g>`;
    return scene(K, F.truco, o, { light: [200, 160] });
  };

  // Klaverjassen: the two top trumps (Jack and Nine of clubs) lit, the Ace beside, and the roem on a beer mat
  C.klaverjassen = () => {
    const K = kit();
    let o = "";
    o += face(K, 70, 112, 84, "Ac", -14) + face(K, 150, 96, 92, "Jc", -2, { glow: "#FFD98A" }) + face(K, 230, 108, 92, "9c", 12, { glow: "#FFD98A" });
    o += mat(K, 96, 318, 34, "+50", "#B8262F");
    o += back(K, 300, 280, 54, 12) + back(K, 304, 276, 54, 12);
    return scene(K, F.klaverjassen, o, { light: [200, 150] });
  };
  // Toepen: the last trick decides: a Ten (the top card) played, three more in hand, the stake on a beer mat
  C.toepen = () => {
    const K = kit();
    let o = "";
    ["Jh", "Qh", "Kh"].forEach((c, i) => (o += face(K, 58 + i * 46, 196 + Math.abs(i - 1) * 8, 70, c, (i - 1) * 9)));
    o += face(K, 214, 80, 96, "10h", 8, { glow: "#FFD98A" });
    o += mat(K, 318, 318, 36, "3", "#1D4E8F");
    o += glint(96, 84, 8) + glint(330, 120, 6);
    return scene(K, F.toepen, o, { light: [210, 150] });
  };
  // Plump: a bid kept: the score sheet with the rounds and a winning trick on the blue runner
  C.plump = () => {
    const K = kit();
    let o = "";
    o += `<g filter="url(#${K.shadow})" transform="rotate(-6 92 250)"><rect x="34" y="176" width="118" height="152" rx="6" fill="#FBF7EC"/>`;
    for (let i = 0; i < 7; i++) o += `<line x1="44" y1="${206 + i * 17}" x2="142" y2="${206 + i * 17}" stroke="#9DB3CF" stroke-width="1"/>`;
    o += `<line x1="92" y1="186" x2="92" y2="318" stroke="#C9483F" stroke-width="1.4"/>`;
    [["2", "12"], ["0", "5"], ["3", "13"], ["1", "11"], ["2", "0"]].forEach(([b, sc], i) => (o += `<text x="66" y="${222 + i * 17}" text-anchor="middle" font-family="Fraunces" font-weight="700" font-size="13" fill="#2A3A5A">${b}</text><text x="118" y="${222 + i * 17}" text-anchor="middle" font-family="Fraunces" font-weight="700" font-size="13" fill="${sc === "0" ? "#B8262F" : "#2A3A5A"}">${sc}</text>`));
    o += `</g>`;
    o += face(K, 184, 86, 84, "Qs", -8) + face(K, 250, 98, 92, "As", 8, { glow: "#FFD98A" });
    o += face(K, 232, 226, 74, "7d", -4) + face(K, 292, 232, 74, "Kd", 10);
    return scene(K, F.plump, o, { light: [200, 150] });
  };

  window.ROOM_COVERS = C;
})();
