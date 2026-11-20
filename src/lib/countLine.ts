import type { Locale } from "./i18n";
import { isTableGame, TABLE_GAMES } from "@/games/shared/tableProtocol";

/**
 * The badge above the title on category and hub pages (16 Nov 2026, Shoaib picked "the numbers" over "Free · No download":
 * we also offer downloads for offline play, so that line could mislead). Counted from the page's own games, so every page says
 * something different and true: "18 GAMES · 14 ONLINE · 4 DAILY". Online = has an online table; daily = has a Daily mode.
 */
type W = { games: (n: number) => string; online: (n: number, all: boolean) => string; daily: (n: number) => string; players: (a: number, b: number) => string };

const plPl = (n: number, one: string, few: string, many: string) => {
  if (n === 1) return one;
  const d = n % 10, h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};

const WORDS: Record<Locale, W> = {
  en: { games: (n) => `${n} ${n === 1 ? "GAME" : "GAMES"}`, online: (n, all) => (all && n > 1 ? `ALL ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} DAILY`, players: (a, b) => `${a}–${b} PLAYERS` },
  es: { games: (n) => `${n} ${n === 1 ? "JUEGO" : "JUEGOS"}`, online: (n, all) => (all && n > 1 ? `LOS ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} ${n === 1 ? "DIARIO" : "DIARIOS"}`, players: (a, b) => `DE ${a} A ${b} JUGADORES` },
  pt: { games: (n) => `${n} ${n === 1 ? "JOGO" : "JOGOS"}`, online: (n, all) => (all && n > 1 ? `TODOS OS ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} ${n === 1 ? "DIÁRIO" : "DIÁRIOS"}`, players: (a, b) => `DE ${a} A ${b} JOGADORES` },
  tr: { games: (n) => `${n} OYUN`, online: (n, all) => (all && n > 1 ? `HEPSİ ÇEVRİMİÇİ` : `${n} ÇEVRİMİÇİ`), daily: (n) => `${n} GÜNLÜK`, players: (a, b) => `${a}–${b} OYUNCU` },
  fr: { games: (n) => `${n} ${n === 1 ? "JEU" : "JEUX"}`, online: (n, all) => (all && n > 1 ? `LES ${n} EN LIGNE` : `${n} EN LIGNE`), daily: (n) => `${n} ${n === 1 ? "QUOTIDIEN" : "QUOTIDIENS"}`, players: (a, b) => `DE ${a} À ${b} JOUEURS` },
  de: { games: (n) => `${n} ${n === 1 ? "SPIEL" : "SPIELE"}`, online: (n, all) => (all && n > 1 ? `ALLE ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} TÄGLICH`, players: (a, b) => `${a}–${b} SPIELER` },
  it: { games: (n) => `${n} ${n === 1 ? "GIOCO" : "GIOCHI"}`, online: (n, all) => (all && n > 1 ? `TUTTI E ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} ${n === 1 ? "GIORNALIERO" : "GIORNALIERI"}`, players: (a, b) => `DA ${a} A ${b} GIOCATORI` },
  pl: { games: (n) => `${n} ${plPl(n, "GRA", "GRY", "GIER")}`, online: (n, all) => (all && n > 1 ? `WSZYSTKIE ONLINE` : `${n} ONLINE`), daily: (n) => `${n} ${plPl(n, "CODZIENNA", "CODZIENNE", "CODZIENNYCH")}`, players: (a, b) => `${a}–${b} GRACZY` },
  nl: { games: (n) => `${n} ${n === 1 ? "SPEL" : "SPELLEN"}`, online: (n, all) => (all && n > 1 ? `ALLE ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} DAGELIJKS`, players: (a, b) => `${a}–${b} SPELERS` },
  sv: { games: (n) => `${n} ${n === 1 ? "SPEL" : "SPEL"}`, online: (n, all) => (all && n > 1 ? `ALLA ${n} ONLINE` : `${n} ONLINE`), daily: (n) => `${n} DAGLIGA`, players: (a, b) => `${a}–${b} SPELARE` },
  ja: { games: (n) => `${n}ゲーム`, online: (n, all) => (all && n > 1 ? `全${n}オンライン対応` : `${n}オンライン対応`), daily: (n) => `${n}デイリー`, players: (a, b) => `${a}〜${b}人` },
  ko: { games: (n) => `게임 ${n}개`, online: (n, all) => (all && n > 1 ? `${n}개 모두 온라인` : `온라인 ${n}`), daily: (n) => `데일리 ${n}`, players: (a, b) => `${a}–${b}인` },
};

/** "18 GAMES · 14 ONLINE · 4 DAILY" for a list of games (online and daily parts left out when 0; daily only when asked). */
export function countLine(locale: Locale, list: { id: string; daily?: boolean }[], withDaily = true): string {
  const w = WORDS[locale];
  const online = list.filter((g) => isTableGame(g.id)).length;
  const daily = list.filter((g) => g.daily).length;
  const parts = [w.games(list.length)];
  if (online) parts.push(w.online(online, online === list.length));
  if (withDaily && daily) parts.push(w.daily(daily));
  return parts.join(" · ");
}

/** "57 GAMES · 2–8 PLAYERS" for a list of online games (the friends page). */
export function playersLine(locale: Locale, list: { id: string }[]): string {
  const w = WORDS[locale];
  let min = Infinity, max = 0;
  for (const g of list) {
    if (!isTableGame(g.id)) continue;
    const s = (TABLE_GAMES[g.id] as { seats?: { min: number; max: number } }).seats;
    if (s) { min = Math.min(min, s.min); max = Math.max(max, s.max); }
  }
  return max ? `${w.games(list.length)} · ${w.players(min, max)}` : w.games(list.length);
}
