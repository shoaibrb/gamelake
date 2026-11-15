import { games, gamesSegment } from "./games";
import { localePath, locales, type Locale } from "./i18n";
import { variantById, variantHref } from "./variants";
import type { XEntry } from "./christmas";

/**
 * The New Year's Eve games page (/new-years-eve-games/, /de/silvester-spiele/ …): a small countdown to the
 * visitor's own midnight whose button opens the New Year's Eve Quiz, plus party games. GameLake is a games site
 * first: the countdown frames the games, never a bare clock page (Shoaib, 16 Nov: no gimmick games for it). The page is up all year;
 * the header's New Year pill takes the Christmas pill's place from 26 Dec to 7 Jan (`data-nye`, christmas.ts).
 */
export const newYearSegment: Record<Locale, string> = {
  en: "new-years-eve-games",
  es: "juegos-de-ano-nuevo",
  pt: "jogos-de-ano-novo",
  tr: "yilbasi-geri-sayim",
  fr: "jeux-nouvel-an",
  de: "silvester-spiele",
  it: "giochi-di-capodanno",
  pl: "gry-sylwestrowe",
};
export const newYearPath = (l: Locale) => localePath(l, `${newYearSegment[l]}/`);
export const newYearAlternates = Object.fromEntries(locales.map((l) => [l, newYearPath(l)])) as Record<Locale, string>;

/** The party games under the countdown (games or variation pages), in order. */
export const NEW_YEAR_IDS = ["bingo-newyear", "wordsearch-newyear", "hopsketch", "thisorthat", "drawtogether", "minigolf", "airhockey", "memory"];

function entry(id: string): XEntry | null {
  const v = variantById(id);
  if (v) {
    const game = games.find((g) => g.id === v.parent);
    return game ? { game, variant: v, name: v.name } : null;
  }
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export const newYearEntries = () => NEW_YEAR_IDS.map(entry).filter((e): e is XEntry => !!e);
export const quizEntry = () => entry("xmasquiz-newyear");
export function nyHref(l: Locale, e: XEntry): string {
  return e.variant ? variantHref(l, e.variant) : localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);
}

type Words = {
  nav: string;
  link: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  kicker: string;
  /** The countdown card. */
  midnightIn: string;
  yourTime: string;
  units: [string, string, string, string];
  happy: string;
  play: string;
  partyH2: string;
  partyText: string;
  guidesH2: string;
  faqH2: string;
  faq: [string, string][];
  breadcrumb: string;
};

export const newYearWords: Record<Locale, Words> = {
  en: {
    nav: "New Year's Eve games",
    link: "New Year",
    title: "New Year's Eve Games & Countdown to Midnight",
    description: "Free New Year's Eve games online: a countdown to midnight in your own time zone a New Year's Eve quiz and party games for the whole room. No download.",
    h1: "New Year's Eve Games",
    intro: "Party games for the whole room while you count down to midnight: a New Year's Eve quiz, bingo, drawing and more.",
    kicker: "FREE · NO SIGN-UP",
    midnightIn: "MIDNIGHT IN",
    yourTime: "Your time · 31 Dec",
    units: ["DAYS", "HOURS", "MIN", "SEC"],
    happy: "Happy New Year!",
    play: "Play the New Year's Eve Quiz",
    partyH2: "Party games for tonight",
    partyText: "Games the whole room can play at once: on one phone, on the TV, or online with friends who couldn't make it.",
    guidesH2: "Guides for the party",
    faqH2: "New Year's Eve games: questions",
    faq: [
      ["Does the countdown use my time zone?", "Yes. It counts to midnight where you are, so it reaches zero with your own New Year, whether you're in New York, London or Istanbul."],
      ["What are good New Year's Eve games for a group?", "Games everyone plays at once: bingo with a caller on the TV, the drawing and guessing game, This or That, and the New Year's Eve Quiz with up to 8 people on their own phones."],
      ["Can we play online with friends who aren't here?", "Yes. Bingo and the drawing game have online tables for up to 8 players: send the link and everyone joins from their own phone."],
      ["Are these games free?", "Yes. Every game is free in your browser on phone, tablet or computer, with no download and no account."],
    ],
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos de Año Nuevo",
    link: "Año Nuevo",
    title: "Juegos de Año Nuevo y cuenta regresiva",
    description: "Juegos para Año Nuevo gratis: cuenta regresiva para la medianoche en tu zona horaria con un quiz de Año Nuevo y juegos para toda la familia.",
    h1: "Juegos para Año Nuevo",
    intro: "Juegos para toda la familia mientras llega la medianoche: un quiz de Año Nuevo, bingo, dibujar y más.",
    kicker: "GRATIS · SIN REGISTRO",
    midnightIn: "FALTA PARA MEDIANOCHE",
    yourTime: "Tu hora · 31 dic",
    units: ["DÍAS", "HORAS", "MIN", "SEG"],
    happy: "¡Feliz Año Nuevo!",
    play: "Jugar al quiz de Año Nuevo",
    partyH2: "Juegos para esta noche",
    partyText: "Juegos para jugar todos a la vez: en un móvil, en la tele o online con quien no pudo venir.",
    guidesH2: "Guías para la fiesta",
    faqH2: "Juegos de Año Nuevo: preguntas",
    faq: [
      ["¿La cuenta regresiva usa mi zona horaria?", "Sí. Cuenta hasta la medianoche donde estés, así llega a cero con tu Año Nuevo, estés en Ciudad de México, Madrid o Buenos Aires."],
      ["¿Qué juegos de fin de año sirven para un grupo?", "Los que juega todo el mundo a la vez: bingo con el cantor en la tele, el juego de dibujar y adivinar, Esto o Aquello y el quiz de Año Nuevo, hasta con 8 personas en su propio móvil."],
      ["¿Podemos jugar online con quien no está?", "Sí. El bingo y el juego de dibujar tienen mesas online de hasta 8 jugadores: envía el enlace y cada uno entra desde su móvil."],
      ["¿Son gratis?", "Sí. Todos los juegos son gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
    ],
    breadcrumb: "Ruta",
  },
  pt: {
    nav: "Jogos de Ano-Novo",
    link: "Ano-Novo",
    title: "Jogos de Ano-Novo e contagem regressiva",
    description: "Jogos de Ano-Novo grátis: contagem regressiva para a meia-noite no seu fuso horário com um quiz de Ano-Novo e brincadeiras para a família toda.",
    h1: "Jogos de Ano-Novo",
    intro: "Brincadeiras para a turma toda enquanto a meia-noite chega: quiz de Ano-Novo, bingo, desenho e mais.",
    kicker: "GRÁTIS · SEM CADASTRO",
    midnightIn: "FALTA PARA A MEIA-NOITE",
    yourTime: "Seu horário · 31 dez",
    units: ["DIAS", "HORAS", "MIN", "SEG"],
    happy: "Feliz Ano-Novo!",
    play: "Jogar o quiz de Ano-Novo",
    partyH2: "Brincadeiras para a virada",
    partyText: "Jogos para todo mundo jogar junto: num celular, na TV ou online com quem não pôde vir.",
    guidesH2: "Guias para a festa",
    faqH2: "Jogos de Ano-Novo: perguntas",
    faq: [
      ["A contagem regressiva usa o meu fuso horário?", "Sim. Ela conta até a meia-noite onde você está, então ela chega a zero junto com a sua virada, em São Paulo, Lisboa ou Manaus."],
      ["Quais brincadeiras de Ano-Novo servem para um grupo?", "As que todo mundo joga junto: bingo com o sorteador na TV, o jogo de desenhar e adivinhar, Isto ou Aquilo e o quiz de Ano-Novo, com até 8 pessoas no próprio celular."],
      ["Dá para jogar online com quem não está aqui?", "Sim. O bingo e o jogo de desenhar têm mesas online para até 8 jogadores: mande o link e cada um entra pelo próprio celular."],
      ["Os jogos são grátis?", "Sim. Todos são grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
    ],
    breadcrumb: "Caminho",
  },
  tr: {
    nav: "Yılbaşı geri sayım ve oyunlar",
    link: "Yeni yıl",
    title: "Yılbaşı Geri Sayım ve Yılbaşı Oyunları",
    description: "Yılbaşına kaç gün kaldı? Kendi saat diliminde gece yarısına geri sayım, yeni yıl bilgi yarışması ve tüm aile için ücretsiz yılbaşı oyunları. İndirme yok.",
    h1: "Yılbaşı geri sayım ve oyunlar",
    intro: "Gece yarısını beklerken tüm aile için oyunlar: yeni yıl bilgi yarışması, tombala, çizim ve dahası.",
    kicker: "ÜCRETSİZ · ÜYELİK YOK",
    midnightIn: "GECE YARISINA",
    yourTime: "Senin saatin · 31 Ara",
    units: ["GÜN", "SAAT", "DK", "SN"],
    happy: "Mutlu yıllar!",
    play: "Yeni yıl yarışmasını oyna",
    partyH2: "Yılbaşı gecesi için oyunlar",
    partyText: "Herkesin aynı anda oynadığı oyunlar: tek telefonda, televizyonda ya da gelemeyen arkadaşlarla çevrimiçi.",
    guidesH2: "Parti için rehberler",
    faqH2: "Yılbaşı oyunları: sorular",
    faq: [
      ["Geri sayım benim saat dilimime göre mi?", "Evet. Bulunduğun yerdeki gece yarısına sayar, böylece senin yeni yılınla birlikte sıfıra iner."],
      ["Kalabalık için hangi yılbaşı oyunları iyi?", "Herkesin aynı anda oynadığı oyunlar: televizyonda çekilişli tombala, çiz ve tahmin et, Bu mu Şu mu ve herkesin kendi telefonundan 8 kişiye kadar oynadığı yeni yıl bilgi yarışması."],
      ["Burada olmayan arkadaşlarla çevrimiçi oynayabilir miyiz?", "Evet. Tombala ve çizim oyununun 8 kişiye kadar çevrimiçi masaları var: bağlantıyı gönder, herkes kendi telefonundan katılsın."],
      ["Oyunlar ücretsiz mi?", "Evet. Hepsi telefon, tablet ya da bilgisayardaki tarayıcıda ücretsiz; indirme ya da hesap yok."],
    ],
    breadcrumb: "Yol",
  },
  fr: {
    nav: "Jeux du Nouvel An",
    link: "Nouvel An",
    title: "Jeux du Nouvel An et compte à rebours",
    description: "Jeux du Nouvel An gratuits : compte à rebours jusqu'à minuit dans votre fuseau horaire avec un quiz du Nouvel An, et des jeux pour tout le réveillon.",
    h1: "Jeux pour le Nouvel An",
    intro: "Des jeux pour tout le salon en attendant minuit : un quiz du Nouvel An, du loto, du dessin et plus.",
    kicker: "GRATUIT · SANS INSCRIPTION",
    midnightIn: "MINUIT DANS",
    yourTime: "Votre heure · 31 déc.",
    units: ["JOURS", "HEURES", "MIN", "SEC"],
    happy: "Bonne année !",
    play: "Jouer au quiz du Nouvel An",
    partyH2: "Jeux pour le réveillon",
    partyText: "Des jeux auxquels tout le monde joue en même temps : sur un téléphone, sur la télé ou en ligne avec ceux qui n'ont pas pu venir.",
    guidesH2: "Guides pour la fête",
    faqH2: "Jeux du Nouvel An : questions",
    faq: [
      ["Le compte à rebours suit-il mon fuseau horaire ?", "Oui. Il compte jusqu'à minuit là où vous êtes : il arrive à zéro avec votre propre Nouvel An."],
      ["Quels jeux du Nouvel An pour un groupe ?", "Ceux où tout le monde joue en même temps : le loto avec le tirage sur la télé, le jeu de dessin à deviner, Ceci ou Cela et le quiz du Nouvel An, jusqu'à 8 joueurs sur leur propre téléphone."],
      ["Peut-on jouer en ligne avec des amis absents ?", "Oui. Le loto et le jeu de dessin ont des tables en ligne jusqu'à 8 joueurs : envoyez le lien, chacun rejoint depuis son téléphone."],
      ["Ces jeux sont-ils gratuits ?", "Oui. Tous les jeux sont gratuits dans le navigateur, sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "Silvester-Spiele",
    link: "Silvester",
    title: "Silvester-Spiele und Countdown bis Mitternacht",
    description: "Kostenlose Silvester-Spiele: ein Countdown bis Mitternacht in deiner Zeitzone mit einem Silvester-Quiz, dazu Partyspiele für die ganze Runde. Ohne Download.",
    h1: "Silvester-Spiele",
    intro: "Partyspiele für die ganze Runde, bis Mitternacht: ein Silvester-Quiz, Bingo, Zeichnen und mehr.",
    kicker: "KOSTENLOS · OHNE ANMELDUNG",
    midnightIn: "MITTERNACHT IN",
    yourTime: "Deine Zeit · 31. Dez.",
    units: ["TAGE", "STD", "MIN", "SEK"],
    happy: "Frohes neues Jahr!",
    play: "Silvester-Quiz spielen",
    partyH2: "Partyspiele für Silvester",
    partyText: "Spiele, bei denen alle gleichzeitig mitmachen: an einem Handy, auf dem Fernseher oder online mit allen, die nicht kommen konnten.",
    guidesH2: "Ratgeber für die Party",
    faqH2: "Silvester-Spiele: Fragen",
    faq: [
      ["Zählt der Countdown in meiner Zeitzone?", "Ja. Er zählt bis Mitternacht dort, wo du bist, damit er mit deinem eigenen Jahreswechsel bei null ankommt, ob in Berlin, Wien oder Zürich."],
      ["Welche Silvester-Spiele passen für eine Gruppe?", "Spiele, bei denen alle gleichzeitig mitmachen: Bingo mit der Ziehung auf dem Fernseher, das Zeichen- und Ratespiel, Dies oder Das und das Silvester-Quiz mit bis zu 8 Leuten am eigenen Handy."],
      ["Können wir online mit Freunden spielen, die nicht da sind?", "Ja. Bingo und das Zeichenspiel haben Online-Tische für bis zu 8 Spieler: Link schicken, jeder spielt am eigenen Handy mit."],
      ["Sind die Spiele kostenlos?", "Ja. Alle Spiele sind kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."],
    ],
    breadcrumb: "Navigationspfad",
  },
  it: {
    nav: "Giochi di Capodanno",
    link: "Capodanno",
    title: "Giochi di Capodanno e conto alla rovescia",
    description: "Giochi di Capodanno gratis: conto alla rovescia fino a mezzanotte nel tuo fuso orario con un quiz di Capodanno e giochi da fare in compagnia.",
    h1: "Giochi di Capodanno",
    intro: "Giochi per tutta la compagnia in attesa della mezzanotte: quiz di Capodanno, tombola, disegno e altro.",
    kicker: "GRATIS · SENZA REGISTRAZIONE",
    midnightIn: "MEZZANOTTE TRA",
    yourTime: "La tua ora · 31 dic",
    units: ["GIORNI", "ORE", "MIN", "SEC"],
    happy: "Buon anno!",
    play: "Gioca al quiz di Capodanno",
    partyH2: "Giochi da fare a Capodanno",
    partyText: "Giochi a cui tutti giocano insieme: su un telefono, sulla TV o online con chi non è potuto venire.",
    guidesH2: "Guide per la festa",
    faqH2: "Giochi di Capodanno: domande",
    faq: [
      ["Il conto alla rovescia segue il mio fuso orario?", "Sì. Conta fino alla mezzanotte dove sei, così arriva a zero con il tuo Capodanno."],
      ["Quali giochi di Capodanno per un gruppo?", "Quelli in cui giocano tutti insieme: la tombola con il tabellone sulla TV, il gioco del disegno da indovinare, Meglio questo o quello? e il quiz di Capodanno, fino a 8 persone ognuna sul suo telefono."],
      ["Possiamo giocare online con chi non c'è?", "Sì. La tombola e il gioco del disegno hanno tavoli online fino a 8 giocatori: manda il link e ognuno entra dal proprio telefono."],
      ["I giochi sono gratis?", "Sì. Tutti i giochi sono gratis nel browser di telefono, tablet o computer, senza download e senza account."],
    ],
    breadcrumb: "Percorso",
  },
  pl: {
    nav: "Gry sylwestrowe",
    link: "Sylwester",
    title: "Gry sylwestrowe i odliczanie do Nowego Roku",
    description: "Darmowe gry na sylwestra: odliczanie do północy w twojej strefie czasowej z quizem sylwestrowym i zabawami dla całej ekipy. Bez pobierania.",
    h1: "Gry sylwestrowe",
    intro: "Zabawy dla całej ekipy, zanim wybije północ: quiz sylwestrowy, bingo, rysowanie i więcej.",
    kicker: "ZA DARMO · BEZ REJESTRACJI",
    midnightIn: "DO PÓŁNOCY",
    yourTime: "Twój czas · 31 gru",
    units: ["DNI", "GODZ", "MIN", "SEK"],
    happy: "Szczęśliwego Nowego Roku!",
    play: "Zagraj w quiz sylwestrowy",
    partyH2: "Zabawy na sylwestra",
    partyText: "Gry, w które wszyscy grają naraz: na jednym telefonie, na telewizorze albo online z tymi, którzy nie dotarli.",
    guidesH2: "Poradniki na imprezę",
    faqH2: "Gry sylwestrowe: pytania",
    faq: [
      ["Czy odliczanie jest w mojej strefie czasowej?", "Tak. Odlicza do północy tam, gdzie jesteś, więc dochodzi do zera razem z twoim Nowym Rokiem."],
      ["Jakie zabawy sylwestrowe dla grupy?", "Takie, w które grają wszyscy naraz: bingo z losowaniem na telewizorze, gra w rysowanie i zgadywanie, Wolisz? oraz quiz sylwestrowy dla maksymalnie 8 osób, każda na swoim telefonie."],
      ["Czy możemy grać online z nieobecnymi?", "Tak. Bingo i gra w rysowanie mają stoły online do 8 osób: wyślij link, a każdy dołączy ze swojego telefonu."],
      ["Czy gry są darmowe?", "Tak. Wszystkie gry są darmowe w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez konta."],
    ],
    breadcrumb: "Ścieżka",
  },
};
