import type { Locale } from "@/lib/i18n";
import type { MusicTrack } from "../shared/sfx";
import { romanceTrack, type RomanceSpec } from "../shared/velvet/romance";

/**
 * Each case's own music (Shoaib approved the "Escape Room: own frame and case music" canvas, 21 Nov 2026): low and curious,
 * about half as loud as other games' music (`gain`), and like every game it plays only once the player turns music on.
 * The Night Gallery is a drone: when the alarm cuts the lights the page sets the intensity to 0.6 and only the low notes stay.
 */
const SPECS: Record<string, RomanceSpec> = {
  // a music box over a ticking clock (the case's old Velvet track, quieter)
  clockmaker: { key: 50, prog: [[0, "m7"], [8, "maj7"], [3, "maj7"], [10, "7"]], bpm: 72, comp: "box", lead: "bell", groove: "rim", minor: true, seed: 811, gain: 0.34 },
  // a muted upright piano over brushes that fall like rail joints, a low walking bass, a far-off whistle now and then
  sleeper: { key: 45, prog: [[0, "m9"], [5, "m7"], [10, "7"], [3, "maj7"]], bpm: 66, comp: "piano", lead: "whistle", groove: "brush", upright: true, minor: true, seed: 214, gain: 0.3 },
  // a hotel bar after midnight, 1926: soft piano chords, walking bass, brushes, a hummed tune far down
  suite: { key: 48, prog: [[2, "m9"], [7, "13"], [0, "maj9"], [9, "m7"]], bpm: 80, comp: "ep", lead: "hum", groove: "brush", upright: true, seed: 926, gain: 0.3 },
  // sparse celesta over a low cello-like pad, no beat
  gallery: { key: 43, prog: [[0, "m9"], [8, "maj7"], [5, "m7"], [7, "sus"]], bpm: 60, comp: "bell", pad: true, lead: "none", groove: "none", minor: true, seed: 417, gain: 0.32, drone: true },
};

const tracks = new Map<string, MusicTrack>();
/** The case's track (made once, kept for the visit). */
export function caseTrack(id: string): MusicTrack {
  let t = tracks.get(id);
  if (!t) {
    t = romanceTrack(SPECS[id] ?? SPECS.clockmaker);
    tracks.set(id, t);
  }
  return t;
}

/** The line under Music in the sound card. */
export const TUNE: Record<Locale, Record<string, string>> = {
  en: { clockmaker: "A music box over a ticking clock", sleeper: "Upright piano over the rails", suite: "A hotel bar after midnight", gallery: "Celesta and a low cello" },
  es: { clockmaker: "Una caja de música sobre un reloj", sleeper: "Piano vertical sobre los raíles", suite: "Un bar de hotel pasada la medianoche", gallery: "Celesta y un violonchelo grave" },
  pt: { clockmaker: "Uma caixinha de música sobre um relógio", sleeper: "Piano de armário sobre os trilhos", suite: "Um bar de hotel depois da meia-noite", gallery: "Celesta e um violoncelo grave" },
  tr: { clockmaker: "Tik tak eden saatin üstünde müzik kutusu", sleeper: "Raylar üstünde duvar piyanosu", suite: "Gece yarısından sonra otel barı", gallery: "Çelesta ve pes bir çello" },
  fr: { clockmaker: "Une boîte à musique sur le tic-tac d'une horloge", sleeper: "Piano droit sur les rails", suite: "Un bar d'hôtel après minuit", gallery: "Célesta et violoncelle grave" },
  de: { clockmaker: "Eine Spieluhr über einer tickenden Uhr", sleeper: "Klavier über den Schienen", suite: "Eine Hotelbar nach Mitternacht", gallery: "Celesta und ein tiefes Cello" },
  pl: { clockmaker: "Pozytywka na tle tykającego zegara", sleeper: "Pianino na tle stukotu szyn", suite: "Hotelowy bar po północy", gallery: "Czelesta i niska wiolonczela" },
  it: { clockmaker: "Un carillon su un orologio che ticchetta", sleeper: "Pianoforte verticale sulle rotaie", suite: "Un bar d'albergo dopo mezzanotte", gallery: "Celesta e un violoncello grave" },
  nl: { clockmaker: "Een speeldoos boven een tikkende klok", sleeper: "Piano boven de rails", suite: "Een hotelbar na middernacht", gallery: "Celesta en een lage cello" },
  sv: { clockmaker: "En speldosa över en tickande klocka", sleeper: "Piano över rälsen", suite: "En hotellbar efter midnatt", gallery: "Celesta och en låg cello" },
  ja: { clockmaker: "時計の音とオルゴール", sleeper: "線路の音とアップライトピアノ", suite: "真夜中のホテルのバー", gallery: "チェレスタと低いチェロ" },
  ko: { clockmaker: "시계 소리 위의 오르골", sleeper: "철길 위의 업라이트 피아노", suite: "자정 넘은 호텔 바", gallery: "첼레스타와 낮은 첼로" },
};
