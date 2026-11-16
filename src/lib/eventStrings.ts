/** Strings for limited-time events (src/lib/events.ts): the event card on Me and the Daily hub, the Holiday tab, the unlock. */
import type { Locale } from "./i18n";

export type EventStrings = {
  kicker: string;
  title: (n: number) => string;
  soFar: (n: number) => string;
  endsIn: (d: number) => string;
  cta: string;
  doneToday: string;
  rewards: string;
  tab: string;
  note: string;
  limited: string;
  days: (n: number) => string;
  toGo: (n: number) => string;
  name: string;
};

type Per = Record<Locale, EventStrings>;

/** Holiday Event 2026 (1–31 December). */
const holiday2026: Per = {
  en: {
    kicker: "Holiday event",
    title: (n) => `Play on ${n} days in December`,
    soFar: (n) => (n === 1 ? "Any daily counts. 1 day so far." : `Any daily counts. ${n} days so far.`),
    endsIn: (d) => (d <= 1 ? "Last day!" : `Ends in ${d} days`),
    cta: "Play today's daily",
    doneToday: "Today counts ✓",
    rewards: "Rewards",
    tab: "Holiday",
    note: "Only in December 2026. Earned ones are yours to keep.",
    limited: "Limited",
    days: (n) => `${n} days`,
    toGo: (n) => `${n} to go`,
    name: "Holiday 2026",
  },
  es: {
    kicker: "Evento navideño",
    title: (n) => `Juega ${n} días en diciembre`,
    soFar: (n) => (n === 1 ? "Cuenta cualquier diaria. Llevas 1 día." : `Cuenta cualquier diaria. Llevas ${n} días.`),
    endsIn: (d) => (d <= 1 ? "¡Último día!" : `Termina en ${d} días`),
    cta: "Jugar la diaria de hoy",
    doneToday: "Hoy cuenta ✓",
    rewards: "Premios",
    tab: "Navidad",
    note: "Solo en diciembre de 2026. Los que consigas son tuyos para siempre.",
    limited: "Limitado",
    days: (n) => `${n} días`,
    toGo: (n) => `faltan ${n}`,
    name: "Navidad 2026",
  },
  pt: {
    kicker: "Evento de fim de ano",
    title: (n) => `Jogue em ${n} dias de dezembro`,
    soFar: (n) => (n === 1 ? "Qualquer diário conta. 1 dia até agora." : `Qualquer diário conta. ${n} dias até agora.`),
    endsIn: (d) => (d <= 1 ? "Último dia!" : `Termina em ${d} dias`),
    cta: "Jogar o diário de hoje",
    doneToday: "Hoje conta ✓",
    rewards: "Prêmios",
    tab: "Fim de ano",
    note: "Só em dezembro de 2026. O que você ganhar é seu para sempre.",
    limited: "Limitado",
    days: (n) => `${n} dias`,
    toGo: (n) => `faltam ${n}`,
    name: "Fim de ano 2026",
  },
  tr: {
    kicker: "Yılbaşı etkinliği",
    title: (n) => `Aralık'ta ${n} gün oyna`,
    soFar: (n) => `Her günlük bulmaca sayılır. Şimdiye kadar ${n} gün.`,
    endsIn: (d) => (d <= 1 ? "Son gün!" : `${d} gün sonra bitiyor`),
    cta: "Bugünün bulmacasını oyna",
    doneToday: "Bugün sayıldı ✓",
    rewards: "Ödüller",
    tab: "Yılbaşı",
    note: "Yalnızca Aralık 2026'da. Kazandıkların sonsuza dek senin.",
    limited: "Sınırlı",
    days: (n) => `${n} gün`,
    toGo: (n) => `${n} kaldı`,
    name: "Yılbaşı 2026",
  },
  fr: {
    kicker: "Événement des fêtes",
    title: (n) => `Jouez ${n} jours en décembre`,
    soFar: (n) => (n === 1 ? "Chaque défi du jour compte. 1 jour pour l'instant." : `Chaque défi du jour compte. ${n} jours pour l'instant.`),
    endsIn: (d) => (d <= 1 ? "Dernier jour !" : `Se termine dans ${d} jours`),
    cta: "Jouer le défi du jour",
    doneToday: "Aujourd'hui compte ✓",
    rewards: "Récompenses",
    tab: "Fêtes",
    note: "Seulement en décembre 2026. Ce que vous gagnez reste à vous.",
    limited: "Limité",
    days: (n) => `${n} jours`,
    toGo: (n) => `encore ${n}`,
    name: "Fêtes 2026",
  },
  de: {
    kicker: "Feiertags-Event",
    title: (n) => `Spiele an ${n} Tagen im Dezember`,
    soFar: (n) => (n === 1 ? "Jedes Tagesrätsel zählt. Bisher 1 Tag." : `Jedes Tagesrätsel zählt. Bisher ${n} Tage.`),
    endsIn: (d) => (d <= 1 ? "Letzter Tag!" : `Endet in ${d} Tagen`),
    cta: "Heutiges Tagesrätsel spielen",
    doneToday: "Heute zählt ✓",
    rewards: "Belohnungen",
    tab: "Feiertage",
    note: "Nur im Dezember 2026. Was du verdienst, bleibt dir.",
    limited: "Limitiert",
    days: (n) => `${n} Tage`,
    toGo: (n) => `noch ${n}`,
    name: "Feiertage 2026",
  },
  pl: {
    kicker: "Wydarzenie świąteczne",
    title: (n) => `Zagraj w ${n} dni grudnia`,
    soFar: (n) => `Liczy się każde codzienne wyzwanie. Dni do tej pory: ${n}.`,
    endsIn: (d) => (d <= 1 ? "Ostatni dzień!" : `Koniec za ${d} dni`),
    cta: "Zagraj w dzisiejsze wyzwanie",
    doneToday: "Dzisiaj się liczy ✓",
    rewards: "Nagrody",
    tab: "Święta",
    note: "Tylko w grudniu 2026. Zdobyte nagrody zostają na zawsze.",
    limited: "Limitowane",
    days: (n) => `${n} dni`,
    toGo: (n) => `zostało ${n}`,
    name: "Święta 2026",
  },
  it: {
    kicker: "Evento delle feste",
    title: (n) => `Gioca ${n} giorni a dicembre`,
    soFar: (n) => (n === 1 ? "Vale qualsiasi sfida del giorno. Finora 1 giorno." : `Vale qualsiasi sfida del giorno. Finora ${n} giorni.`),
    endsIn: (d) => (d <= 1 ? "Ultimo giorno!" : `Finisce tra ${d} giorni`),
    cta: "Gioca la sfida di oggi",
    doneToday: "Oggi vale ✓",
    rewards: "Premi",
    tab: "Feste",
    note: "Solo a dicembre 2026. Quello che vinci resta tuo.",
    limited: "Limitato",
    days: (n) => `${n} giorni`,
    toGo: (n) => `ne mancano ${n}`,
    name: "Feste 2026",
  },
  nl: {
    kicker: "Feestdagenevenement",
    title: (n) => `Speel op ${n} dagen in december`,
    soFar: (n) => (n === 1 ? "Elke dagelijkse puzzel telt. Tot nu toe 1 dag." : `Elke dagelijkse puzzel telt. Tot nu toe ${n} dagen.`),
    endsIn: (d) => (d <= 1 ? "Laatste dag!" : `Nog ${d} dagen`),
    cta: "Speel de dagelijkse puzzel van vandaag",
    doneToday: "Vandaag telt mee ✓",
    rewards: "Beloningen",
    tab: "Feestdagen",
    note: "Alleen in december 2026. Wat je verdient, mag je houden.",
    limited: "Beperkt",
    days: (n) => `${n} dagen`,
    toGo: (n) => `Nog ${n}`,
    name: "Feestdagen 2026",
  },
  sv: {
    kicker: "Julevent",
    title: (n) => `Spela ${n} dagar i december`,
    soFar: (n) => (n === 1 ? "Alla dagliga pussel räknas. 1 dag hittills." : `Alla dagliga pussel räknas. ${n} dagar hittills.`),
    endsIn: (d) => (d <= 1 ? "Sista dagen!" : `Slutar om ${d} dagar`),
    cta: "Spela dagens pussel",
    doneToday: "Idag räknas ✓",
    rewards: "Belöningar",
    tab: "Jul",
    note: "Bara i december 2026. Det du tjänat ihop får du behålla.",
    limited: "Begränsad",
    days: (n) => `${n} ${n === 1 ? "dag" : "dagar"}`,
    toGo: (n) => `${n} kvar`,
    name: "Jul 2026",
  },
};

export const eventStrings: Record<string, Per> = { holiday2026 };
