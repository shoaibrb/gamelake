import type { Locale } from "@/lib/i18n";
import type { Picture } from "./engine";

/**
 * Christmas Jigsaw (variant page "jigsaw-christmas"): classic winter and Christmas paintings, all public domain
 * (painters who died long ago; museum open-access or Wikimedia Commons public-domain files), cropped to 4:3.
 * Files: public/jigsaw/xmas-<key>.webp (1024×768) and thumbs/xmas-<key>.webp (240×180).
 */
type Art = { key: string; artist: string; year: string; title: Record<Locale, string> };

export const XMAS_ART: Art[] = [
  { key: "johansen", artist: "Viggo Johansen", year: "1891", title: { en: "Silent Night", es: "Noche de paz", pt: "Noite feliz", tr: "Sessiz Gece", fr: "Douce nuit", de: "Stille Nacht", it: "Notte silenziosa", pl: "Cicha noc", nl: "Stille nacht", sv: "Stilla natt", ja: "きよしこの夜", ko: "고요한 밤" } },
  { key: "bruegel", artist: "Pieter Bruegel", year: "1565", title: { en: "The Hunters in the Snow", es: "Los cazadores en la nieve", pt: "Caçadores na neve", tr: "Karda Avcılar", fr: "Les Chasseurs dans la neige", de: "Die Jäger im Schnee", it: "Cacciatori nella neve", pl: "Myśliwi na śniegu", nl: "Jagers in de sneeuw", sv: "Jägarna i snön", ja: "雪中の狩人", ko: "눈 속의 사냥꾼" } },
  { key: "zajicek", artist: "Carl Wenzel Zajicek", year: "1908", title: { en: "Christmas Market Am Hof, Vienna", es: "Mercado navideño Am Hof, Viena", pt: "Mercado de Natal Am Hof, Viena", tr: "Am Hof Noel Pazarı, Viyana", fr: "Marché de Noël Am Hof, Vienne", de: "Christkindlmarkt Am Hof, Wien", it: "Mercatino di Natale Am Hof, Vienna", pl: "Jarmark świąteczny Am Hof, Wiedeń", nl: "Kerstmarkt Am Hof, Wenen", sv: "Julmarknad på Am Hof, Wien", ja: "ウィーン、アム・ホーフのクリスマスマーケット", ko: "빈 암 호프의 크리스마스 시장" } },
  { key: "centralpark", artist: "Currier & Ives", year: "1862", title: { en: "Central Park, Winter: The Skating Pond", es: "Central Park en invierno: la pista de patinaje", pt: "Central Park no inverno: o lago de patinação", tr: "Kışın Central Park: Paten Gölü", fr: "Central Park en hiver : l'étang des patineurs", de: "Central Park im Winter: der Eislaufteich", it: "Central Park d'inverno: il laghetto dei pattinatori", pl: "Central Park zimą: lodowisko", nl: "Central Park in de winter: de schaatsvijver", sv: "Central Park på vintern: skridskodammen", ja: "セントラルパーク、冬：スケートの池", ko: "센트럴 파크의 겨울: 스케이트 연못" } },
  { key: "larsson", artist: "Carl Larsson", year: "1904", title: { en: "Christmas Eve", es: "Nochebuena", pt: "Véspera de Natal", tr: "Noel Arifesi", fr: "Le Réveillon de Noël", de: "Heiligabend", it: "La Vigilia di Natale", pl: "Wigilia", nl: "Kerstavond", sv: "Julafton", ja: "クリスマスイブ", ko: "크리스마스이브" } },
  { key: "avercamp", artist: "Hendrick Avercamp", year: "c. 1608", title: { en: "Winter Landscape with Ice Skaters", es: "Paisaje invernal con patinadores", pt: "Paisagem de inverno com patinadores", tr: "Buz Patencilerle Kış Manzarası", fr: "Paysage d'hiver avec patineurs", de: "Winterlandschaft mit Eisläufern", it: "Paesaggio invernale con pattinatori", pl: "Zimowy pejzaż z łyżwiarzami", nl: "Winterlandschap met schaatsers", sv: "Vinterlandskap med skridskoåkare", ja: "スケートをする人々のいる冬景色", ko: "스케이트 타는 사람들이 있는 겨울 풍경" } },
  { key: "schweitzer", artist: "Émile Schweitzer", year: "1894", title: { en: "Christmas Market in Strasbourg", es: "Mercado de Navidad en Estrasburgo", pt: "Feira de Natal em Estrasburgo", tr: "Strazburg'da Noel Pazarı", fr: "La Foire de Noël à Strasbourg", de: "Weihnachtsmarkt in Straßburg", it: "Mercatino di Natale a Strasburgo", pl: "Jarmark bożonarodzeniowy w Strasburgu", nl: "Kerstmarkt in Straatsburg", sv: "Julmarknad i Strasbourg", ja: "ストラスブールのクリスマスマーケット", ko: "스트라스부르의 크리스마스 시장" } },
  { key: "tidemand", artist: "Adolph Tidemand", year: "1846", title: { en: "Norwegian Christmas Tradition", es: "Tradición navideña noruega", pt: "Tradição natalina norueguesa", tr: "Norveç Noel Geleneği", fr: "Tradition de Noël norvégienne", de: "Norwegischer Weihnachtsbrauch", it: "Tradizione natalizia norvegese", pl: "Norweski zwyczaj świąteczny", nl: "Noorse kersttraditie", sv: "Norsk jultradition", ja: "ノルウェーのクリスマスの風習", ko: "노르웨이의 크리스마스 풍습" } },
];

export const xmasPictures: Picture[] = XMAS_ART.map((a) => ({
  id: `x-${a.key}`,
  src: `/jigsaw/xmas-${a.key}.webp`,
  thumb: `/jigsaw/thumbs/xmas-${a.key}.webp`,
  aspect: "wide" as const,
}));

/** "Silent Night · Viggo Johansen, 1891" for a Christmas picture id, or null for any other picture. */
export function xmasCaption(id: string, l: Locale): string | null {
  const a = XMAS_ART.find((x) => `x-${x.key}` === id);
  return a ? `${a.title[l]} · ${a.artist}, ${a.year}` : null;
}
