import type { Locale } from "./i18n";

/**
 * When the couples page shows its banner to the Valentine's Day page (Jan 15 – Feb 15; Brazil's Dia dos Namorados
 * May 20 – Jun 13 on /pt/), with the days left. ?season=valentine previews it.
 */
export const VAL_WINDOW: [string, string] = ["01-15", "02-15"];
export const VAL_WINDOW_PT: [string, string] = ["05-20", "06-13"];
/** The day itself (month-day), for the countdown. */
export const VAL_DAY = "02-14";
export const VAL_DAY_PT = "06-12";

type W = { chip: string; title: string; text: string; days: string; today: string; cta: string };
export const valentineWords: Record<Locale, W> = {
  en: { chip: "Valentine's Day", title: "Valentine's Day games for two", text: "New for Valentine's: a jar of 21 questions, a retro quiz show, a paper fortune teller, and a candy-heart word search and love-letter crossword.", days: "{n} days to Valentine's Day", today: "Happy Valentine's Day!", cta: "See the Valentine's picks" },
  es: { chip: "San Valentín", title: "Juegos de San Valentín para dos", text: "Novedades de San Valentín: un tarro de 21 preguntas, un concurso retro, un comecocos de papel, y una sopa de letras de corazones y un crucigrama de carta de amor.", days: "Faltan {n} días para San Valentín", today: "¡Feliz San Valentín!", cta: "Ver los juegos de San Valentín" },
  pt: { chip: "Dia dos Namorados", title: "Jogos do Dia dos Namorados para dois", text: "Novidades do Dia dos Namorados: um pote de 21 perguntas, um show de perguntas retrô, um come-come de papel, e um caça-palavras de corações e uma cruzadinha de carta de amor.", days: "Faltam {n} dias para o Dia dos Namorados", today: "Feliz Dia dos Namorados!", cta: "Ver os jogos do Dia dos Namorados" },
  tr: { chip: "Sevgililer Günü", title: "İki kişilik Sevgililer Günü oyunları", text: "Sevgililer Günü'ne özel yeni oyunlar: 21 soruluk kavanoz, retro bir yarışma, kağıt falı, şeker kalpli kelime avı ve aşk mektubu bulmacası.", days: "Sevgililer Günü'ne {n} gün kaldı", today: "Sevgililer Günü kutlu olsun!", cta: "Sevgililer Günü oyunlarını gör" },
  fr: { chip: "Saint-Valentin", title: "Jeux de la Saint-Valentin à deux", text: "Nouveautés de la Saint-Valentin : un bocal de 21 questions, un jeu télé rétro, une cocotte en papier, des mots mêlés en cœurs en sucre et des mots croisés en lettre d'amour.", days: "Plus que {n} jours avant la Saint-Valentin", today: "Joyeuse Saint-Valentin !", cta: "Voir les jeux de la Saint-Valentin" },
  de: { chip: "Valentinstag", title: "Valentinstag-Spiele für zwei", text: "Neu zum Valentinstag: ein Glas mit 21 Fragen, eine Retro-Quizshow, Himmel und Hölle aus Papier, ein Zuckerherz-Suchsel und ein Liebesbrief-Kreuzworträtsel.", days: "Noch {n} Tage bis zum Valentinstag", today: "Alles Liebe zum Valentinstag!", cta: "Zu den Valentinstag-Spielen" },
  it: { chip: "San Valentino", title: "Giochi di San Valentino per due", text: "Novità per San Valentino: un barattolo di 21 domande, un quiz televisivo rétro, inferno e paradiso di carta, un cerca parole di cuori di zucchero e un cruciverba lettera d'amore.", days: "Mancano {n} giorni a San Valentino", today: "Buon San Valentino!", cta: "Vedi i giochi di San Valentino" },
  pl: { chip: "Walentynki", title: "Gry walentynkowe dla dwojga", text: "Nowości na walentynki: słoik 21 pytań, retro teleturniej, papierowe piekło-niebo, wykreślanka z cukrowymi serduszkami i krzyżówka jak list miłosny.", days: "Do walentynek zostało {n} dni", today: "Szczęśliwych walentynek!", cta: "Zobacz gry walentynkowe" },
  nl: { chip: "Valentijnsdag", title: "Valentijnsspellen voor twee", text: "Nieuw voor Valentijn: een pot met 21 vragen, een retro tv-quiz, een happertje, een woordzoeker met snoephartjes en een kruiswoordpuzzel als liefdesbrief.", days: "Nog {n} dagen tot Valentijnsdag", today: "Fijne Valentijnsdag!", cta: "Bekijk de Valentijnsspellen" },
  sv: { chip: "Alla hjärtans dag", title: "Alla hjärtans dag-spel för två", text: "Nytt till alla hjärtans dag: en burk med 21 frågor, en retro tv-frågesport, en spågumma, en ordletare med godishjärtan och ett korsord som ett kärleksbrev.", days: "{n} dagar kvar till alla hjärtans dag", today: "Glad alla hjärtans dag!", cta: "Se alla hjärtans dag-spelen" },
  ja: { chip: "バレンタインデー", title: "ふたりで遊ぶバレンタインデーゲーム", text: "バレンタインの新作：ビンに入った21の質問、レトロなクイズ番組、パクパク占い、キャンディハートのことば探し、ラブレターのクロスワード。", days: "バレンタインデーまであと{n}日", today: "ハッピーバレンタイン！", cta: "バレンタインのおすすめを見る" },
  ko: { chip: "밸런타인데이", title: "둘이 하는 밸런타인데이 게임", text: "밸런타인 신작: 21가지 질문 병, 레트로 퀴즈쇼, 동서남북 종이접기 점, 사탕 하트 단어 찾기와 연애편지 십자말풀이.", days: "밸런타인데이까지 {n}일", today: "해피 밸런타인데이!", cta: "밸런타인 추천 보기" },
};

/** Is the Valentine's look on for this visitor today (or forced with ?season=valentine)? Days to the day itself. */
export function valentineNow(locale: Locale, d = new Date(), search = ""): { on: boolean; days: number } {
  const [a, b] = locale === "pt" ? VAL_WINDOW_PT : VAL_WINDOW;
  const day = locale === "pt" ? VAL_DAY_PT : VAL_DAY;
  const k = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const on = search.includes("season=valentine") || (k >= a && k <= b);
  const today = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const [mm, dd] = day.split("-").map(Number);
  const t = new Date(d.getFullYear(), mm - 1, dd);
  if (t < today) t.setFullYear(t.getFullYear() + 1);
  return { on, days: Math.round((t.getTime() - today.getTime()) / 864e5) };
}
