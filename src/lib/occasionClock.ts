import type { Locale } from "./i18n";

/**
 * The live clock on the occasion pages (16 Nov 2026, Shoaib: "a clock running that says Valentine's Day 2027 … and
 * Christmas 2026, then auto updates for the next"). A page passes one or more yearly targets; the clock counts to the
 * nearest one in the visitor's own time zone, names it with its year, shows the greeting on the day (or days) and then
 * rolls on to next year's date by itself. The pages are static, so all of this runs in the browser.
 */
export type ClockTarget = {
  /** month 1–12 and day */
  m: number;
  d: number;
  /** label with {y} for the year, e.g. "Christmas {y}" */
  name: string;
  greet: string;
  /** how many days the greeting stays up (from the day itself) */
  days: number;
};

export type ClockState =
  | { kind: "greet"; text: string }
  | { kind: "count"; label: string; parts: [number, number, number, number] };

/** Where the clock stands at `now` for the given targets. */
export function clockAt(now: Date, targets: ClockTarget[]): ClockState {
  const Y = now.getFullYear();
  let best: { at: Date; t: ClockTarget } | null = null;
  for (const t of targets) {
    for (const y of [Y - 1, Y, Y + 1]) {
      const at = new Date(y, t.m - 1, t.d);
      const end = new Date(y, t.m - 1, t.d + t.days);
      if (now >= at && now < end) return { kind: "greet", text: t.greet };
      if (at > now && (!best || at < best.at)) best = { at, t };
    }
  }
  if (!best) return { kind: "greet", text: "" };
  const left = Math.max(0, Math.floor((best.at.getTime() - now.getTime()) / 1000));
  return {
    kind: "count",
    label: best.t.name.replace("{y}", String(best.at.getFullYear())),
    parts: [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60],
  };
}

type Names = { xmas: string; ny: string; val: string; units: [string, string, string, string] };

export const clockWords: Record<Locale, Names> = {
  en: { xmas: "Christmas {y}", ny: "New Year {y}", val: "Valentine's Day {y}", units: ["DAYS", "HOURS", "MIN", "SEC"] },
  es: { xmas: "Navidad {y}", ny: "Año Nuevo {y}", val: "San Valentín {y}", units: ["DÍAS", "HORAS", "MIN", "SEG"] },
  pt: { xmas: "Natal {y}", ny: "Ano-Novo {y}", val: "Dia dos Namorados {y}", units: ["DIAS", "HORAS", "MIN", "SEG"] },
  tr: { xmas: "Yılbaşı {y}", ny: "Yılbaşı {y}", val: "Sevgililer Günü {y}", units: ["GÜN", "SAAT", "DK", "SN"] },
  fr: { xmas: "Noël {y}", ny: "Nouvel An {y}", val: "Saint-Valentin {y}", units: ["JOURS", "HEURES", "MIN", "SEC"] },
  de: { xmas: "Weihnachten {y}", ny: "Neujahr {y}", val: "Valentinstag {y}", units: ["TAGE", "STD", "MIN", "SEK"] },
  it: { xmas: "Natale {y}", ny: "Capodanno {y}", val: "San Valentino {y}", units: ["GIORNI", "ORE", "MIN", "SEC"] },
  pl: { xmas: "Boże Narodzenie {y}", ny: "Nowy Rok {y}", val: "Walentynki {y}", units: ["DNI", "GODZ", "MIN", "SEK"] },
  nl: { xmas: "Kerst {y}", ny: "Nieuwjaar {y}", val: "Valentijnsdag {y}", units: ["DAGEN", "UUR", "MIN", "SEC"] },
  sv: { xmas: "Jul {y}", ny: "Nyår {y}", val: "Alla hjärtans dag {y}", units: ["DAGAR", "TIM", "MIN", "SEK"] },
  ja: { xmas: "{y}年のクリスマス", ny: "{y}年のお正月", val: "{y}年のバレンタイン", units: ["日", "時間", "分", "秒"] },
  ko: { xmas: "{y} 크리스마스", ny: "{y} 새해", val: "{y} 밸런타인데이", units: ["일", "시간", "분", "초"] },
};

/** Brazil's Dia dos Namorados is 12 June; everyone else 14 February. */
export const valentineDay = (l: Locale): [number, number] => (l === "pt" ? [6, 12] : [2, 14]);
