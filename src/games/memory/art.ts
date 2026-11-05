/**
 * The card pictures: 36 hand-drawn pond and lakeside pictures in the GameLake style (flat colours,
 * a darker copy for shading, ink #14303A for eyes and lines). Each one draws into a 100×100 box.
 * 0–17 are pond critters, 18–35 lakeside things (see THEMES in engine.ts); names live in strings.ts.
 * Kept as plain SVG markup so the same drawings serve the game, its cover and the art preview.
 */
const INK = "#14303A";
const shadow = (cx = 50, cy = 88, rx = 30) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="5.5" fill="${INK}" opacity=".14"/>`;
const eye = (x: number, y: number, r = 6, look = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + look}" cy="${y + 0.6}" r="${r * 0.55}" fill="${INK}"/><circle cx="${x + look + r * 0.22}" cy="${y - r * 0.18}" r="${r * 0.2}" fill="#fff"/>`;
const dot = (x: number, y: number, r: number, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d: string, color = INK, w = 3) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const water = (y = 84, color = "#7FD3E6") =>
  line(`M14 ${y} q9 -5 18 0 t18 0 t18 0 t18 0`, color, 3.2);

export const ART: string[] = [
  // 0 frog
  shadow(50, 88, 32) +
    `<path d="M20 70 C18 50 32 40 50 40 C68 40 82 50 80 70 C79 82 66 87 50 87 C34 87 21 82 20 70Z" fill="#3F9A30"/>` +
    `<path d="M22 68 C21 50 33 41 50 41 C67 41 79 50 78 68 C77 79 65 83 50 83 C35 83 23 79 22 68Z" fill="#5DC04A"/>` +
    `<ellipse cx="50" cy="68" rx="17" ry="12" fill="#D6F59A"/>` +
    `<path d="M16 46 C16 31 31 25 50 25 C69 25 84 31 84 46 C84 58 69 63 50 63 C31 63 16 58 16 46Z" fill="#5DC04A"/>` +
    `<circle cx="32" cy="27" r="12" fill="#5DC04A"/><circle cx="68" cy="27" r="12" fill="#5DC04A"/>` +
    eye(32, 27, 8, 1) + eye(68, 27, 8, -1) +
    line("M37 48 Q50 57 63 48", INK, 3) +
    `<ellipse cx="24" cy="48" rx="5.5" ry="3.2" fill="#FF8FA3" opacity=".75"/><ellipse cx="76" cy="48" rx="5.5" ry="3.2" fill="#FF8FA3" opacity=".75"/>` +
    `<path d="M14 88 C14 82 22 80 30 83 L34 88Z" fill="#3F9A30"/><path d="M86 88 C86 82 78 80 70 83 L66 88Z" fill="#3F9A30"/>`,
  // 1 duck (mallard)
  shadow(50, 89, 34) +
    `<path d="M8 54 L20 58 L14 64Z" fill="#2B2F36"/><path d="M6 62 L18 62 L14 68Z" fill="#fff"/>` +
    `<path d="M12 64 C14 56 26 56 38 58 L66 58 C80 58 88 66 86 75 C84 85 70 89 48 89 C28 89 12 80 12 64Z" fill="#A9B1BC"/>` +
    `<path d="M16 64 C18 59 28 59 38 61 L64 61 C76 61 82 67 81 74 C79 81 68 84 48 84 C30 84 16 78 16 64Z" fill="#D7DCE3"/>` +
    `<path d="M30 66 C40 60 58 62 64 70 C56 77 38 76 30 66Z" fill="#8F99A6"/>` +
    `<path d="M40 70 C46 68 52 68 56 71 L54 74 C48 72 44 72 40 73Z" fill="#3F6FD8"/>` +
    `<path d="M62 60 C72 58 84 62 86 72 C80 76 70 74 62 62Z" fill="#8C5A3C"/>` +
    `<path d="M66 60 C62 52 62 40 66 32 C70 20 88 20 90 34 C92 44 84 50 78 58Z" fill="#2E8F5A"/>` +
    `<path d="M64 58 C68 54 76 54 80 56 L79 60 C74 59 68 59 64 62Z" fill="#fff"/>` +
    `<path d="M88 32 C96 30 99 34 98 37 C96 40 91 40 87 39Z" fill="#F5B700"/>` +
    eye(80, 31, 3.6, 0.6),
  // 2 duckling
  shadow(50, 89, 26) +
    `<path d="M22 66 C22 52 34 46 48 48 L62 50 C74 52 80 60 78 70 C76 82 64 86 48 86 C32 86 22 80 22 66Z" fill="#F2B600"/>` +
    `<path d="M25 65 C25 54 35 50 48 51 L61 53 C71 55 76 61 74 69 C72 79 62 82 48 82 C34 82 25 77 25 65Z" fill="#FFD43B"/>` +
    `<circle cx="58" cy="36" r="17" fill="#FFD43B"/>` +
    `<path d="M50 20 C52 14 58 14 58 20 C60 15 66 16 63 22" fill="#FFD43B"/>` +
    `<path d="M72 37 C80 35 86 38 85 41 C83 45 76 45 72 43Z" fill="#FF8A1F"/>` +
    eye(62, 32, 4, 0.8) +
    `<ellipse cx="55" cy="42" rx="4" ry="2.4" fill="#FF9F80" opacity=".7"/>` +
    `<path d="M30 64 C36 58 46 60 48 66 C42 72 34 72 30 64Z" fill="#F2B600"/>` +
    `<path d="M40 86 L36 92 L46 92Z M56 86 L54 92 L63 92Z" fill="#FF8A1F"/>`,
  // 3 koi
  shadow(50, 86, 30) +
    `<path d="M14 50 C24 30 54 26 70 40 L84 30 C88 30 88 34 86 38 L80 50 L86 62 C88 66 88 70 84 70 L70 60 C54 74 24 70 14 50Z" fill="#E25B1C"/>` +
    `<path d="M17 50 C27 33 53 30 68 42 L72 50 L68 58 C53 70 27 67 17 50Z" fill="#F57C2A"/>` +
    `<path d="M30 36 C38 34 46 38 46 46 C38 50 32 46 30 36Z" fill="#FFF8EA"/>` +
    `<path d="M48 56 C54 52 62 54 64 60 C58 64 50 62 48 56Z" fill="#FFF8EA"/>` +
    `<path d="M40 30 C46 22 56 22 60 32Z" fill="#E25B1C"/>` +
    `<path d="M40 66 C46 74 54 74 56 66Z" fill="#E25B1C"/>` +
    eye(25, 47, 4, -0.8) +
    line("M18 55 Q22 57 24 55", INK, 2) +
    line("M52 40 Q56 48 52 56", "#C2410C", 2),
  // 4 turtle
  shadow(50, 87, 34) +
    `<ellipse cx="82" cy="62" rx="10" ry="8" fill="#8CC35A"/>` + eye(85, 60, 2.6, 0.5) +
    `<path d="M22 74 L16 84 L28 84Z M64 74 L60 84 L72 84Z M34 76 L32 86 L42 86Z" fill="#8CC35A"/>` +
    `<path d="M14 72 C14 46 30 32 50 32 C70 32 80 46 80 72Z" fill="#4E7A2A"/>` +
    `<path d="M18 70 C18 48 32 36 48 36 C66 36 76 48 76 70Z" fill="#6E9F3A"/>` +
    `<path d="M36 46 L48 40 L60 46 L60 58 L48 64 L36 58Z" fill="#8DBA4E"/>` +
    `<path d="M22 64 L30 56 L36 58 L36 68Z M60 58 L66 56 L72 64 L72 68 L60 68Z M44 66 L48 64 L52 66 L52 70 L44 70Z" fill="#8DBA4E"/>` +
    `<rect x="12" y="68" width="70" height="6" rx="3" fill="#C9A15A"/>`,
  // 5 heron
  shadow(48, 90, 22) +
    `<path d="M40 64 L38 90 M50 64 L52 90" stroke="#E0A030" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M24 52 C24 40 34 36 46 38 L58 42 C64 46 64 58 56 64 C46 70 30 68 24 52Z" fill="#6F88A3"/>` +
    `<path d="M26 50 C28 42 36 40 46 42 L56 46 C58 52 54 60 48 62 C38 64 30 60 26 50Z" fill="#9AB0C6"/>` +
    `<path d="M16 50 L26 46 L26 56Z" fill="#4E6680"/>` +
    `<path d="M56 46 C60 36 56 30 58 22 C60 14 70 12 74 18" fill="none" stroke="#9AB0C6" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="72" cy="18" r="7" fill="#C9D6E3"/>` +
    `<path d="M77 16 L94 22 L77 21Z" fill="#E0A030"/>` +
    `<path d="M68 12 C64 8 58 8 54 10" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
    dot(73, 16, 1.8),
  // 6 snail
  shadow(48, 86, 34) +
    `<path d="M12 84 C12 76 20 74 30 74 L72 74 C80 74 86 70 86 60 L86 50 C86 44 92 44 92 50 L92 64 C92 78 84 86 70 86 L16 86Z" fill="#E8C49A"/>` +
    `<path d="M84 50 L80 34 M90 48 L94 32" stroke="#E8C49A" stroke-width="3.4" stroke-linecap="round"/>` +
    dot(80, 33, 3.6, INK) + dot(94, 31, 3.6, INK) +
    `<circle cx="46" cy="52" r="26" fill="#B5652F"/>` +
    `<circle cx="46" cy="50" r="24" fill="#D9874A"/>` +
    line("M46 50 m0 0 a5 5 0 1 1 6 4 a10 10 0 1 1 -14 -10 a15 15 0 1 1 22 16", "#9C4E20", 4) +
    line("M86 64 Q89 67 90 64", INK, 2),
  // 7 dragonfly
  shadow(50, 90, 18) +
    `<ellipse cx="34" cy="34" rx="22" ry="9" fill="#BDEBF5" opacity=".9" transform="rotate(-18 34 34)"/>` +
    `<ellipse cx="66" cy="34" rx="22" ry="9" fill="#BDEBF5" opacity=".9" transform="rotate(18 66 34)"/>` +
    `<ellipse cx="34" cy="50" rx="19" ry="7.5" fill="#9BDCEB" opacity=".9" transform="rotate(14 34 50)"/>` +
    `<ellipse cx="66" cy="50" rx="19" ry="7.5" fill="#9BDCEB" opacity=".9" transform="rotate(-14 66 50)"/>` +
    `<rect x="45" y="36" width="10" height="50" rx="5" fill="#128C99"/>` +
    `<rect x="46.5" y="36" width="7" height="48" rx="3.5" fill="#1FB5C1"/>` +
    line("M46 50 H54 M46 58 H54 M46 66 H54 M46 74 H54", "#128C99", 1.8) +
    `<circle cx="50" cy="30" r="9" fill="#1FB5C1"/>` +
    `<circle cx="44.5" cy="26" r="5" fill="#2C4A7A"/><circle cx="55.5" cy="26" r="5" fill="#2C4A7A"/>` +
    `<circle cx="43.5" cy="24.5" r="1.5" fill="#fff"/><circle cx="54.5" cy="24.5" r="1.5" fill="#fff"/>`,
  // 8 crab
  shadow(50, 88, 34) +
    `<path d="M22 70 L8 78 M24 76 L14 86 M78 70 L92 78 M76 76 L86 86" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M30 48 L22 34 M70 48 L78 34" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M10 30 C10 20 22 16 28 24 L22 30 L30 32 C26 40 12 40 10 30Z" fill="#E2483D"/>` +
    `<path d="M90 30 C90 20 78 16 72 24 L78 30 L70 32 C74 40 88 40 90 30Z" fill="#E2483D"/>` +
    `<ellipse cx="50" cy="66" rx="32" ry="20" fill="#C0392B"/>` +
    `<ellipse cx="50" cy="63" rx="30" ry="17" fill="#E2483D"/>` +
    `<path d="M42 50 V40 M58 50 V40" stroke="#C0392B" stroke-width="3.4" stroke-linecap="round"/>` +
    eye(42, 38, 5, 0) + eye(58, 38, 5, 0) +
    line("M42 66 Q50 72 58 66", INK, 2.8) +
    `<ellipse cx="34" cy="64" rx="4" ry="2.4" fill="#FF9F9F" opacity=".8"/><ellipse cx="66" cy="64" rx="4" ry="2.4" fill="#FF9F9F" opacity=".8"/>`,
  // 9 otter (floating on its back)
  water(86) +
    `<path d="M10 72 C10 58 26 52 44 54 L70 58 C82 60 88 66 86 72 C84 78 70 80 50 80 C30 80 10 80 10 72Z" fill="#6E4127"/>` +
    `<path d="M24 68 C26 60 38 58 52 60 L68 62 C76 64 76 70 70 72 C60 76 30 76 24 68Z" fill="#E9D2B4"/>` +
    `<path d="M86 70 C94 66 98 72 94 76 C90 78 86 76 84 74Z" fill="#6E4127"/>` +
    `<circle cx="22" cy="54" r="15" fill="#8A5A3B"/>` +
    `<ellipse cx="20" cy="60" rx="9" ry="6.5" fill="#E9D2B4"/>` +
    `<circle cx="11" cy="43" r="4.5" fill="#8A5A3B"/><circle cx="31" cy="42" r="4.5" fill="#8A5A3B"/>` +
    dot(16, 51, 2.4) + dot(27, 51, 2.4) + dot(21, 57, 2.6) +
    line("M18 61 Q21 63 24 61", INK, 1.8) +
    `<ellipse cx="44" cy="56" rx="6" ry="4.5" fill="#8A5A3B"/><ellipse cx="56" cy="57" rx="6" ry="4.5" fill="#8A5A3B"/>` +
    `<ellipse cx="50" cy="52" rx="8" ry="6" fill="#F2D27A"/>` +
    line("M45 50 Q50 47 55 50", "#C9A040", 1.6),
  // 10 raccoon
  shadow(50, 89, 30) +
    `<path d="M22 86 C18 70 26 56 50 56 C74 56 82 70 78 86Z" fill="#7C8792"/>` +
    `<path d="M38 86 C36 74 42 66 50 66 C58 66 64 74 62 86Z" fill="#C9D0D6"/>` +
    `<path d="M20 22 L26 6 L38 18Z M80 22 L74 6 L62 18Z" fill="#5F6A75"/>` +
    `<path d="M23 18 L27 10 L33 16Z M77 18 L73 10 L67 16Z" fill="#2B2F36"/>` +
    `<path d="M14 38 C14 20 32 12 50 12 C68 12 86 20 86 38 C86 54 70 62 50 62 C30 62 14 54 14 38Z" fill="#9AA4AE"/>` +
    `<path d="M18 36 C24 28 40 28 50 34 C60 28 76 28 82 36 C78 46 64 46 50 42 C36 46 22 46 18 36Z" fill="#2B2F36"/>` +
    `<path d="M36 46 C40 54 60 54 64 46 C60 60 40 60 36 46Z" fill="#E9EDF0"/>` +
    eye(36, 37, 5, 0.6) + eye(64, 37, 5, -0.6) +
    `<ellipse cx="50" cy="48" rx="5" ry="3.6" fill="${INK}"/>` +
    line("M45 54 Q50 57 55 54", INK, 2),
  // 11 kingfisher
  shadow(50, 89, 24) +
    `<rect x="10" y="80" width="80" height="6" rx="3" fill="#8C5A3C"/>` +
    `<path d="M44 80 L42 86 M54 80 L54 86" stroke="#E2483D" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M30 56 C30 40 40 32 52 32 C64 32 70 42 68 56 C66 72 56 80 48 80 C38 80 30 70 30 56Z" fill="#1F6FBF"/>` +
    `<path d="M38 58 C40 50 46 48 52 50 C60 52 62 60 60 68 C58 76 52 78 48 78 C42 78 36 70 38 58Z" fill="#F28C28"/>` +
    `<path d="M24 74 L14 92 L30 80Z" fill="#1F6FBF"/>` +
    `<circle cx="54" cy="28" r="15" fill="#2C8BE0"/>` +
    `<path d="M66 26 L95 30 L66 33Z" fill="#2B2F36"/>` +
    `<path d="M46 32 C50 30 56 32 58 36 C52 38 48 36 46 32Z" fill="#F28C28"/>` +
    `<ellipse cx="44" cy="33" rx="4" ry="5" fill="#fff"/>` +
    eye(58, 24, 3.6, 0.8) +
    line("M38 46 Q44 42 48 46", "#5BC0FF", 2.4),
  // 12 swan
  `<ellipse cx="52" cy="76" rx="46" ry="14" fill="#BDEBF5"/>` +
    water(86, "#7FD3E6") +
    `<path d="M14 66 C14 56 24 52 34 56 L62 62 C74 62 86 58 92 50 C92 66 82 80 60 80 L30 80 C20 80 14 74 14 66Z" fill="#AFC0D0"/>` +
    `<path d="M18 66 C18 58 26 56 34 59 L60 64 C72 64 82 60 88 56 C86 68 76 76 60 76 L30 76 C22 76 18 72 18 66Z" fill="#FFFFFF"/>` +
    `<path d="M50 70 C40 66 42 56 48 56 C56 56 72 60 80 52 C72 64 62 70 50 70Z" fill="#E7ECF1"/>` +
    `<path d="M26 60 C20 46 22 36 30 30 C38 24 40 18 36 14" fill="none" stroke="#AFC0D0" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M26 60 C20 46 22 36 30 30 C38 24 40 18 36 14" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round"/>` +
    `<circle cx="34" cy="14" r="7.6" fill="#AFC0D0"/><circle cx="34" cy="14" r="6.4" fill="#fff"/>` +
    `<path d="M28 12 L18 18 L28 18Z" fill="#F07A2A"/>` +
    `<path d="M30 10 L26 13 L30 16Z" fill="${INK}"/>` + dot(35, 12, 1.8),
  // 13 salamander
  shadow(50, 86, 34) +
    `<path d="M24 60 L14 52 M28 66 L20 76 M66 62 L76 54 M62 68 L70 78" stroke="#2A2F3A" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M10 40 C10 30 22 28 30 34 C40 42 54 42 66 48 C80 54 90 66 92 84 C84 70 72 62 58 60 C44 58 36 58 26 54 C16 52 10 48 10 40Z" fill="#2A2F3A"/>` +
    eye(16, 36, 3.4, 0.4) +
    dot(28, 44, 3.4, "#FFD23F") + dot(40, 48, 4, "#FFD23F") + dot(52, 50, 3.4, "#FFD23F") +
    dot(64, 55, 4, "#FFD23F") + dot(76, 64, 3, "#FFD23F") + dot(84, 74, 2.4, "#FFD23F") + dot(22, 38, 2.2, "#FFD23F") +
    line("M10 44 Q14 46 18 44", "#FFD23F", 1.8),
  // 14 butterfly
  shadow(50, 89, 20) +
    `<path d="M48 46 C40 24 22 14 12 22 C4 30 12 46 26 50 C34 52 42 50 48 48Z" fill="#C2367F"/>` +
    `<path d="M52 46 C60 24 78 14 88 22 C96 30 88 46 74 50 C66 52 58 50 52 48Z" fill="#C2367F"/>` +
    `<path d="M47 46 C40 28 24 20 16 26 C10 32 16 44 28 47 C36 49 42 48 47 47Z" fill="#E255A1"/>` +
    `<path d="M53 46 C60 28 76 20 84 26 C90 32 84 44 72 47 C64 49 58 48 53 47Z" fill="#E255A1"/>` +
    `<path d="M48 52 C38 54 24 60 24 72 C24 80 34 80 40 74 C44 70 46 62 48 54Z" fill="#C2367F"/>` +
    `<path d="M52 52 C62 54 76 60 76 72 C76 80 66 80 60 74 C56 70 54 62 52 54Z" fill="#C2367F"/>` +
    dot(26, 34, 4.4, "#FFD23F") + dot(74, 34, 4.4, "#FFD23F") + dot(34, 68, 3, "#FFD23F") + dot(66, 68, 3, "#FFD23F") +
    `<rect x="46" y="36" width="8" height="40" rx="4" fill="${INK}"/>` +
    line("M48 38 Q44 26 38 22 M52 38 Q56 26 62 22", INK, 2),
  // 15 bat
  shadow(50, 88, 22) +
    `<path d="M50 42 C40 30 22 26 6 34 C14 38 16 46 14 52 C22 48 28 52 30 58 C36 52 44 54 50 60Z" fill="#3B3160"/>` +
    `<path d="M50 42 C60 30 78 26 94 34 C86 38 84 46 86 52 C78 48 72 52 70 58 C64 52 56 54 50 60Z" fill="#3B3160"/>` +
    `<path d="M50 44 C42 34 28 32 16 36 C22 40 22 46 22 49 C28 47 32 50 34 54 C40 50 46 52 50 56Z" fill="#5B4A8A"/>` +
    `<path d="M50 44 C58 34 72 32 84 36 C78 40 78 46 78 49 C72 47 68 50 66 54 C60 50 54 52 50 56Z" fill="#5B4A8A"/>` +
    `<path d="M38 26 L36 12 L46 22Z M62 26 L64 12 L54 22Z" fill="#5B4A8A"/>` +
    `<ellipse cx="50" cy="56" rx="12" ry="18" fill="#5B4A8A"/>` +
    `<circle cx="50" cy="32" r="13" fill="#6E5C9E"/>` +
    `<ellipse cx="50" cy="60" rx="7" ry="11" fill="#9C8BC9"/>` +
    eye(45, 30, 3.6, 0.3) + eye(55, 30, 3.6, -0.3) +
    `<path d="M46 37 L48 41 L50 37 L52 41 L54 37Z" fill="#fff"/>`,
  // 16 bee
  shadow(50, 88, 26) +
    `<ellipse cx="38" cy="30" rx="13" ry="18" fill="#DDF3FA" opacity=".95" transform="rotate(-24 38 30)"/>` +
    `<ellipse cx="60" cy="28" rx="13" ry="18" fill="#DDF3FA" opacity=".95" transform="rotate(20 60 28)"/>` +
    `<ellipse cx="50" cy="58" rx="30" ry="22" fill="#E8A800"/>` +
    `<ellipse cx="50" cy="56" rx="28" ry="20" fill="#FFCB2F"/>` +
    `<path d="M40 36 C36 46 36 66 40 77 L50 78 C46 66 46 46 50 36Z" fill="#2A2F3A"/>` +
    `<path d="M60 37 C56 48 56 64 60 76 L68 72 C65 62 65 48 68 40Z" fill="#2A2F3A"/>` +
    `<path d="M80 56 L92 58 L80 62Z" fill="#2A2F3A"/>` +
    `<circle cx="26" cy="54" r="12" fill="#2A2F3A"/>` +
    eye(23, 51, 3.6, -0.6) +
    line("M24 43 Q18 34 12 34 M28 43 Q28 34 24 30", INK, 2),
  // 17 owl
  shadow(50, 90, 28) +
    `<path d="M22 46 C22 24 36 16 50 16 C64 16 78 24 78 46 L78 70 C78 84 66 90 50 90 C34 90 22 84 22 70Z" fill="#8A5A2B"/>` +
    `<path d="M22 22 L32 30 L24 36Z M78 22 L68 30 L76 36Z" fill="#8A5A2B"/>` +
    `<path d="M34 60 C34 52 42 50 50 50 C58 50 66 52 66 60 L66 72 C66 82 58 86 50 86 C42 86 34 82 34 72Z" fill="#E9CFA0"/>` +
    line("M42 62 L45 65 L48 62 M52 62 L55 65 L58 62 M42 72 L45 75 L48 72 M52 72 L55 75 L58 72", "#B98A55", 1.8) +
    `<circle cx="38" cy="38" r="11" fill="#E9CFA0"/><circle cx="62" cy="38" r="11" fill="#E9CFA0"/>` +
    `<circle cx="38" cy="38" r="7.5" fill="#FFB020"/><circle cx="62" cy="38" r="7.5" fill="#FFB020"/>` +
    dot(38, 38, 4.2) + dot(62, 38, 4.2) + dot(39.5, 36.5, 1.4, "#fff") + dot(63.5, 36.5, 1.4, "#fff") +
    `<path d="M46 44 L54 44 L50 52Z" fill="#F07A2A"/>` +
    `<path d="M40 88 L38 93 M46 89 L46 94 M54 89 L54 94 M60 88 L62 93" stroke="#F07A2A" stroke-width="2.6" stroke-linecap="round"/>`,

  // 18 lily pad
  water(84) +
    `<path d="M50 50 L92 44 C94 66 76 82 50 82 C24 82 6 68 8 50 C10 30 30 18 50 18 C66 18 80 26 88 38Z" fill="#2F8F3A"/>` +
    `<path d="M50 48 L88 42 C88 62 72 76 50 76 C28 76 12 64 13 48 C14 32 30 22 50 22 C64 22 76 28 84 38Z" fill="#4CB84A"/>` +
    line("M50 48 L22 34 M50 48 L18 56 M50 48 L34 72 M50 48 L60 72 M50 48 L78 60 M50 48 L44 24", "#2F8F3A", 2.2) +
    `<circle cx="70" cy="30" r="4.6" fill="#BDEBF5" opacity=".9"/><circle cx="68.6" cy="28.6" r="1.4" fill="#fff"/>`,
  // 19 lotus
  water(86) +
    `<ellipse cx="50" cy="76" rx="34" ry="8" fill="#3F9A30"/>` +
    `<path d="M50 74 C34 74 16 66 12 52 C26 50 40 56 50 70 C60 56 74 50 88 52 C84 66 66 74 50 74Z" fill="#F48FB1"/>` +
    `<path d="M50 72 C38 64 30 50 34 30 C44 36 50 50 50 66 C50 50 56 36 66 30 C70 50 62 64 50 72Z" fill="#EC6A98"/>` +
    `<path d="M50 70 C42 56 42 36 50 18 C58 36 58 56 50 70Z" fill="#E2457F"/>` +
    `<path d="M50 66 C46 56 46 42 50 30 C54 42 54 56 50 66Z" fill="#F48FB1" opacity=".7"/>` +
    `<ellipse cx="50" cy="66" rx="6" ry="3" fill="#FFD23F"/>`,
  // 20 cattails
  shadow(50, 90, 26) +
    `<path d="M24 90 C30 70 26 52 18 40 C30 52 36 70 32 90Z" fill="#3F9A30"/>` +
    `<path d="M76 90 C70 72 76 56 86 46 C76 62 72 74 70 90Z" fill="#3F9A30"/>` +
    line("M38 90 V20 M52 90 V12 M64 90 V26", "#5DA040", 3.4) +
    `<rect x="33" y="24" width="10" height="30" rx="5" fill="#7A4A26"/>` +
    `<rect x="47" y="16" width="10" height="32" rx="5" fill="#8C5A3C"/>` +
    `<rect x="59" y="30" width="10" height="28" rx="5" fill="#7A4A26"/>` +
    `<rect x="49" y="19" width="3" height="24" rx="1.5" fill="#B07A50"/>` +
    `<path d="M44 90 C46 74 54 66 62 60 C56 70 52 80 52 90Z" fill="#5DC04A"/>`,
  // 21 mushroom
  shadow(50, 88, 30) +
    `<path d="M38 56 C36 70 34 80 36 86 L64 86 C66 80 64 70 62 56Z" fill="#EADFC8"/>` +
    `<path d="M40 56 C38 70 37 78 39 84 L50 84 C48 76 48 66 50 56Z" fill="#FFF8EA"/>` +
    `<path d="M10 56 C10 30 28 16 50 16 C72 16 90 30 90 56 C80 60 20 60 10 56Z" fill="#9C5524"/>` +
    `<path d="M14 54 C14 32 30 20 50 20 C70 20 86 32 86 54 C76 57 24 57 14 54Z" fill="#C2783A"/>` +
    `<path d="M24 40 C28 30 36 26 44 26" stroke="#E0A060" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="50" cy="58" rx="36" ry="4" fill="#D9C9A3"/>`,
  // 22 acorn
  shadow(50, 90, 22) +
    `<path d="M28 46 C28 64 36 84 50 88 C64 84 72 64 72 46Z" fill="#B5733A"/>` +
    `<path d="M32 46 C32 62 38 78 48 84 C42 72 40 60 42 46Z" fill="#D18E4E"/>` +
    `<path d="M22 46 C20 30 34 22 50 22 C66 22 80 30 78 46 C70 50 30 50 22 46Z" fill="#6B4226"/>` +
    line("M30 32 L36 44 M40 26 L44 44 M52 24 L54 44 M62 26 L62 44 M71 32 L68 44", "#8C5A3C", 2.4) +
    `<path d="M50 22 C50 16 54 10 60 8" stroke="#6B4226" stroke-width="4.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M58 12 C66 4 78 8 80 16 C72 20 62 18 58 12Z" fill="#5DA040"/>`,
  // 23 maple leaf
  shadow(50, 90, 22) +
    `<path d="M50 8 L58 26 L68 20 L66 38 L82 30 L78 44 L92 48 L76 60 L80 68 L56 64 L54 82 L46 82 L44 64 L20 68 L24 60 L8 48 L22 44 L18 30 L34 38 L32 20 L42 26Z" fill="#D9531E"/>` +
    `<path d="M50 14 L56 30 L64 26 L62 42 L76 36 L72 46 L84 50 L70 58 L72 64 L52 60 L50 78 L48 60 L28 64 L30 58 L16 50 L28 46 L24 36 L38 42 L36 26 L44 30Z" fill="#F07A2A"/>` +
    line("M50 90 V30 M50 56 L30 44 M50 56 L70 44 M50 64 L34 62 M50 64 L66 62", "#B8401A", 2.2),
  // 24 dandelion
  shadow(50, 91, 16) +
    line("M50 90 C50 74 52 62 50 52", "#5DA040", 3.4) +
    `<path d="M50 84 C40 80 32 72 30 64 C40 66 46 74 50 82Z" fill="#5DC04A"/>` +
    `<circle cx="50" cy="34" r="30" fill="#BFD3E2"/><circle cx="50" cy="34" r="27" fill="#D6E4EE"/>` +
    Array.from({ length: 16 }, (_, k) => {
      const a = (k / 16) * Math.PI * 2;
      const x = 50 + Math.cos(a) * 24;
      const y = 34 + Math.sin(a) * 24;
      return `<line x1="50" y1="34" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#9FB4C6" stroke-width="1.8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#fff"/>`;
    }).join("") +
    `<circle cx="50" cy="34" r="6" fill="#B9C6A0"/>` +
    `<circle cx="86" cy="12" r="3" fill="#BFD3E2"/>` + line("M86 15 L82 23", "#9FB4C6", 1.6) +
    `<circle cx="92" cy="30" r="2.6" fill="#BFD3E2"/>` + line("M92 33 L89 39", "#9FB4C6", 1.4),
  // 25 seashell
  shadow(50, 88, 30) +
    `<path d="M50 84 L20 44 C18 26 34 14 50 14 C66 14 82 26 80 44Z" fill="#E98A7E"/>` +
    `<path d="M50 80 L24 44 C23 28 36 18 50 18 C64 18 77 28 76 44Z" fill="#F7B5A6"/>` +
    line("M50 80 L50 18 M50 80 L36 22 M50 80 L64 22 M50 80 L26 32 M50 80 L74 32", "#E98A7E", 2.6) +
    `<path d="M40 84 L44 76 L56 76 L60 84 C56 88 44 88 40 84Z" fill="#E98A7E"/>`,
  // 26 rowboat
  water(84) +
    `<path d="M76 34 L60 74 M24 34 L40 74" stroke="#B07A50" stroke-width="3.4" stroke-linecap="round"/>` +
    `<ellipse cx="78" cy="30" rx="4" ry="7" fill="#B07A50" transform="rotate(22 78 30)"/>` +
    `<ellipse cx="22" cy="30" rx="4" ry="7" fill="#B07A50" transform="rotate(-22 22 30)"/>` +
    `<path d="M8 52 L92 52 C88 70 76 78 50 78 C24 78 12 70 8 52Z" fill="#1F7FA6"/>` +
    `<path d="M12 56 L88 56 C86 62 82 66 78 68 L22 68 C18 66 14 62 12 56Z" fill="#2D9CDB"/>` +
    `<rect x="12" y="60" width="76" height="3.4" fill="#FFF8EA" opacity=".9"/>` +
    `<path d="M8 52 L92 52 L90 48 L10 48Z" fill="#C9A15A"/>` +
    `<rect x="40" y="44" width="20" height="5" rx="2" fill="#8C5A3C"/>`,
  // 27 paper boat
  water(84) +
    `<path d="M8 56 L92 56 L76 80 L24 80Z" fill="#3E86C2"/>` +
    `<path d="M8 56 L50 56 L38 80 L24 80Z" fill="#5BA3DB"/>` +
    `<path d="M50 12 L24 56 L76 56Z" fill="#8CC4EC"/>` +
    `<path d="M50 12 L50 56 L76 56Z" fill="#6AAFE2"/>` +
    line("M30 68 H54 M34 73 H50", "#D6ECFA", 2),
  // 28 bobber
  `<ellipse cx="50" cy="80" rx="38" ry="8" fill="none" stroke="#7FD3E6" stroke-width="3"/>` +
    `<ellipse cx="50" cy="80" rx="24" ry="4.6" fill="none" stroke="#BDEBF5" stroke-width="2.4"/>` +
    line("M50 24 C52 14 62 8 74 6", "#2B2F36", 1.6) +
    `<rect x="47" y="18" width="6" height="12" rx="2" fill="#2B2F36"/>` +
    `<circle cx="50" cy="56" r="24" fill="#C0392B"/>` +
    `<path d="M26 56 A24 24 0 0 0 74 56Z" fill="#F2F2F2"/>` +
    `<path d="M26 56 A24 24 0 0 1 74 56Z" fill="#E2483D"/>` +
    `<rect x="26" y="54" width="48" height="4" fill="#2B2F36"/>` +
    `<ellipse cx="40" cy="42" rx="6" ry="3.6" fill="#fff" opacity=".45" transform="rotate(-30 40 42)"/>` +
    `<path d="M47 80 h6 v6 h-6z" fill="#2B2F36"/>`,
  // 29 lantern
  shadow(50, 91, 22) +
    `<circle cx="50" cy="54" r="34" fill="#FFD23F" opacity=".22"/>` +
    line("M50 6 V16", "#2B2F36", 2.4) +
    `<path d="M40 16 C40 10 60 10 60 16Z" fill="#2B2F36"/>` +
    `<path d="M30 30 C28 22 38 16 50 16 C62 16 72 22 70 30 C78 46 78 66 70 80 C62 88 38 88 30 80 C22 66 22 46 30 30Z" fill="#C0392B"/>` +
    `<path d="M34 30 C33 24 40 20 50 20 C60 20 67 24 66 30 C73 46 73 64 66 77 C58 84 42 84 34 77 C27 64 27 46 34 30Z" fill="#E2483D"/>` +
    `<ellipse cx="50" cy="52" rx="12" ry="20" fill="#FFB347"/>` +
    `<ellipse cx="50" cy="56" rx="6" ry="11" fill="#FFE08A"/>` +
    line("M30 34 H70 M28 70 H72", "#9B2C20", 2.4) +
    `<rect x="40" y="82" width="20" height="6" rx="2" fill="#2B2F36"/>` +
    line("M50 88 V94", "#FFB347", 2.4),
  // 30 moon (on a night-sky disc)
  `<circle cx="50" cy="50" r="40" fill="#1E3A5F"/>` +
    `<circle cx="50" cy="50" r="40" fill="#2C4A7A" opacity=".5"/>` +
    `<path d="M58 18 C40 22 30 38 32 54 C34 72 50 84 68 80 C52 92 22 84 18 58 C14 34 34 14 58 18Z" fill="#FFE9A8"/>` +
    `<path d="M58 18 C44 24 36 38 37 54 C38 68 48 78 62 81 C46 86 26 76 23 56 C20 36 38 18 58 18Z" fill="#FFF4CC"/>` +
    dot(34, 46, 3.4, "#F0D68A") + dot(42, 66, 2.6, "#F0D68A") + dot(30, 60, 2, "#F0D68A") +
    `<path d="M70 34 l2.4 5 5 2.4 -5 2.4 -2.4 5 -2.4 -5 -5 -2.4 5 -2.4z" fill="#FFF4CC"/>` +
    `<path d="M76 58 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6z" fill="#FFF4CC"/>`,
  // 31 sun
  Array.from({ length: 12 }, (_, k) => {
    const a = (k / 12) * Math.PI * 2;
    const x1 = 50 + Math.cos(a) * 30;
    const y1 = 50 + Math.sin(a) * 30;
    const x2 = 50 + Math.cos(a) * (k % 2 ? 40 : 44);
    const y2 = 50 + Math.sin(a) * (k % 2 ? 40 : 44);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#FFA41B" stroke-width="5" stroke-linecap="round"/>`;
  }).join("") +
    `<circle cx="50" cy="50" r="25" fill="#FFA41B"/>` +
    `<circle cx="50" cy="48" r="23" fill="#FFCB2F"/>` +
    dot(42, 46, 2.8) + dot(58, 46, 2.8) +
    line("M42 56 Q50 63 58 56", INK, 2.8) +
    `<ellipse cx="36" cy="54" rx="4" ry="2.4" fill="#FF8A57" opacity=".75"/><ellipse cx="64" cy="54" rx="4" ry="2.4" fill="#FF8A57" opacity=".75"/>`,
  // 32 rain cloud
  `<path d="M30 66 L24 80 M46 68 L40 84 M62 66 L56 80 M76 64 L72 74" stroke="#3FA9F5" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M20 60 C10 60 8 46 18 42 C16 28 32 22 40 30 C44 16 66 14 70 30 C84 26 94 40 86 50 C94 56 88 64 80 62Z" fill="#8D9AA8"/>` +
    `<path d="M22 56 C14 56 13 46 21 44 C20 32 33 27 41 34 C45 21 64 20 67 34 C79 31 87 41 81 49 C87 54 83 59 77 58Z" fill="#B9C6D3"/>` +
    `<ellipse cx="38" cy="38" rx="8" ry="4" fill="#DCE5EE"/>`,
  // 33 campfire
  shadow(50, 88, 34) +
    `<rect x="16" y="72" width="68" height="11" rx="5.5" fill="#7A4A26" transform="rotate(-12 50 78)"/>` +
    `<rect x="16" y="72" width="68" height="11" rx="5.5" fill="#8C5A3C" transform="rotate(12 50 78)"/>` +
    `<circle cx="20" cy="85" r="4" fill="#D9A574"/><circle cx="80" cy="85" r="4" fill="#D9A574"/>` +
    `<path d="M50 12 C58 28 74 36 72 56 C70 70 60 76 50 76 C40 76 30 70 28 56 C26 42 38 36 40 22 C46 30 46 38 50 40 C54 32 52 22 50 12Z" fill="#F0602A"/>` +
    `<path d="M50 30 C56 42 64 48 62 60 C60 70 56 74 50 74 C44 74 38 70 38 60 C38 52 44 48 46 40 C48 46 50 50 52 50 C54 44 52 38 50 30Z" fill="#FFA41B"/>` +
    `<path d="M50 50 C54 56 56 62 54 68 C52 72 48 72 46 68 C44 62 48 58 50 50Z" fill="#FFE08A"/>`,
  // 34 anchor
  shadow(50, 90, 26) +
    `<circle cx="50" cy="18" r="9" fill="none" stroke="#2C4A7A" stroke-width="6"/>` +
    `<rect x="45" y="26" width="10" height="56" rx="4" fill="#2C4A7A"/>` +
    `<rect x="30" y="34" width="40" height="8" rx="4" fill="#2C4A7A"/>` +
    `<path d="M14 56 C14 76 30 88 50 88 C70 88 86 76 86 56 L94 62 L84 48 L76 60 L82 58 C80 72 68 80 50 80 C32 80 20 72 18 58 L24 60 L16 48 L6 62Z" fill="#2C4A7A"/>` +
    `<rect x="47" y="28" width="3" height="50" rx="1.5" fill="#5B7FB5"/>`,
  // 35 rainbow
  `<path d="M8 74 A42 42 0 0 1 92 74" fill="none" stroke="#E2483D" stroke-width="7"/>` +
    `<path d="M15 74 A35 35 0 0 1 85 74" fill="none" stroke="#FFA41B" stroke-width="7"/>` +
    `<path d="M22 74 A28 28 0 0 1 78 74" fill="none" stroke="#FFD23F" stroke-width="7"/>` +
    `<path d="M29 74 A21 21 0 0 1 71 74" fill="none" stroke="#5DC04A" stroke-width="7"/>` +
    `<path d="M36 74 A14 14 0 0 1 64 74" fill="none" stroke="#3FA9F5" stroke-width="7"/>` +
    `<path d="M4 78 C4 70 12 66 18 70 C20 62 32 62 34 70 C40 70 42 78 36 80 L8 80 C5 80 4 79 4 78Z" fill="#fff"/>` +
    `<path d="M96 78 C96 70 88 66 82 70 C80 62 68 62 66 70 C60 70 58 78 64 80 L92 80 C95 80 96 79 96 78Z" fill="#fff"/>`,
];

/** One picture as a complete SVG document (for <img> previews and the cover). */
export const artSvg = (id: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${ART[id] ?? ""}</svg>`;
