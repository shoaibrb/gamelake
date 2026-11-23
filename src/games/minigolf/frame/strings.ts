import type { Locale } from "@/lib/i18n";

/** Words only the Mini Golf frame uses (start card's course map, the scorecard end card, the time ticket at a party). */
export type GolfFrameStrings = {
  /** The start card's map of the four courses, and the end card's button back to it. */
  map: string;
  /** The start card's big button: "Play Hedgerow Park". */
  play: (course: string) => string;
  /** The party card (everyone on the same hole at once, vs Hops). */
  party: string;
  /** The key under the scorecard. */
  legend: { under: string; par: string; over: string };
  /** The stamp on the scorecard. */
  stamp: { under: (n: number) => string; over: (n: number) => string; even: string };
  aces: string;
  stars: string;
  best: (n: number) => string;
  /** The party ticket's clock. */
  time: string;
};

const en: GolfFrameStrings = {
  map: "Course map",
  play: (c) => `Play ${c}`,
  party: "Party",
  legend: { under: "under par", par: "par", over: "over par" },
  stamp: { under: (n) => `${n} under`, over: (n) => `${n} over`, even: "On par" },
  aces: "Holes in one",
  stars: "Stars",
  best: (n) => `Your best: ${n}`,
  time: "Time",
};

const es: GolfFrameStrings = {
  map: "Mapa de campos",
  play: (c) => `Jugar ${c}`,
  party: "Fiesta",
  legend: { under: "bajo par", par: "par", over: "sobre par" },
  stamp: { under: (n) => `${n} bajo par`, over: (n) => `${n} sobre par`, even: "Al par" },
  aces: "Hoyos en uno",
  stars: "Estrellas",
  best: (n) => `Tu récord: ${n}`,
  time: "Tiempo",
};

const pt: GolfFrameStrings = {
  map: "Mapa dos campos",
  play: (c) => `Jogar ${c}`,
  party: "Festa",
  legend: { under: "abaixo do par", par: "par", over: "acima do par" },
  stamp: { under: (n) => `${n} abaixo`, over: (n) => `${n} acima`, even: "No par" },
  aces: "Buracos em um",
  stars: "Estrelas",
  best: (n) => `Seu recorde: ${n}`,
  time: "Tempo",
};

const tr: GolfFrameStrings = {
  map: "Parkur haritası",
  play: (c) => `${c} oyna`,
  party: "Parti",
  legend: { under: "par altı", par: "par", over: "par üstü" },
  stamp: { under: (n) => `${n} par altı`, over: (n) => `${n} par üstü`, even: "Tam par" },
  aces: "Tek vuruşta delik",
  stars: "Yıldız",
  best: (n) => `En iyin: ${n}`,
  time: "Süre",
};

const fr: GolfFrameStrings = {
  map: "Carte des parcours",
  play: (c) => `Jouer à ${c}`,
  party: "Fête",
  legend: { under: "sous le par", par: "par", over: "au-dessus du par" },
  stamp: { under: (n) => `${n} sous le par`, over: (n) => `${n} au-dessus`, even: "Dans le par" },
  aces: "Trous en un",
  stars: "Étoiles",
  best: (n) => `Ton record : ${n}`,
  time: "Temps",
};

const de: GolfFrameStrings = {
  map: "Bahnenkarte",
  play: (c) => `${c} spielen`,
  party: "Party",
  legend: { under: "unter Par", par: "Par", over: "über Par" },
  stamp: { under: (n) => `${n} unter Par`, over: (n) => `${n} über Par`, even: "Genau Par" },
  aces: "Hole-in-one",
  stars: "Sterne",
  best: (n) => `Dein Rekord: ${n}`,
  time: "Zeit",
};

const pl: GolfFrameStrings = {
  map: "Mapa pól",
  play: (c) => `Graj: ${c}`,
  party: "Impreza",
  legend: { under: "poniżej par", par: "par", over: "powyżej par" },
  stamp: { under: (n) => `${n} poniżej par`, over: (n) => `${n} powyżej par`, even: "Równo par" },
  aces: "Dołki za jednym",
  stars: "Gwiazdki",
  best: (n) => `Twój rekord: ${n}`,
  time: "Czas",
};

const it: GolfFrameStrings = {
  map: "Mappa dei percorsi",
  play: (c) => `Gioca a ${c}`,
  party: "Festa",
  legend: { under: "sotto il par", par: "par", over: "sopra il par" },
  stamp: { under: (n) => `${n} sotto il par`, over: (n) => `${n} sopra il par`, even: "In par" },
  aces: "Buche in uno",
  stars: "Stelle",
  best: (n) => `Il tuo record: ${n}`,
  time: "Tempo",
};

const nl: GolfFrameStrings = {
  map: "Kaart van de banen",
  play: (c) => `Speel ${c}`,
  party: "Feestje",
  legend: { under: "onder par", par: "par", over: "boven par" },
  stamp: { under: (n) => `${n} onder par`, over: (n) => `${n} boven par`, even: "Precies par" },
  aces: "Hole-in-one",
  stars: "Sterren",
  best: (n) => `Je record: ${n}`,
  time: "Tijd",
};

const sv: GolfFrameStrings = {
  map: "Bankarta",
  play: (c) => `Spela ${c}`,
  party: "Fest",
  legend: { under: "under par", par: "par", over: "över par" },
  stamp: { under: (n) => `${n} under par`, over: (n) => `${n} över par`, even: "På par" },
  aces: "Hole in one",
  stars: "Stjärnor",
  best: (n) => `Ditt rekord: ${n}`,
  time: "Tid",
};

const ja: GolfFrameStrings = {
  map: "コースマップ",
  play: (c) => `${c}で遊ぶ`,
  party: "パーティー",
  legend: { under: "アンダー", par: "パー", over: "オーバー" },
  stamp: { under: (n) => `${n}アンダー`, over: (n) => `${n}オーバー`, even: "イーブン" },
  aces: "ホールインワン",
  stars: "スター",
  best: (n) => `ベスト: ${n}`,
  time: "時間",
};

const ko: GolfFrameStrings = {
  map: "코스 지도",
  play: (c) => `${c} 플레이`,
  party: "파티",
  legend: { under: "언더파", par: "파", over: "오버파" },
  stamp: { under: (n) => `${n} 언더`, over: (n) => `${n} 오버`, even: "이븐파" },
  aces: "홀인원",
  stars: "별",
  best: (n) => `최고 기록: ${n}`,
  time: "시간",
};

const FRAME: Record<Locale, GolfFrameStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
export const frameStrings = (l: Locale) => FRAME[l] ?? en;
