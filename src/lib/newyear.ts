import { games } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { variantById, variantHref } from "./variants";
import { christmasSegment, type XEntry } from "./christmas";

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
  tr: "yilbasi-oyunlari",
  fr: "jeux-nouvel-an",
  de: "silvester-spiele",
  it: "giochi-di-capodanno",
  pl: "gry-sylwestrowe",
  nl: "oud-en-nieuw-spelletjes",
  sv: "nyarsspel",
  ja: "omisoka-games",
  ko: "new-years-eve-games",
};
export const newYearPath = (l: Locale) => localePath(l, `${newYearSegment[l]}/`);
export const newYearAlternates = Object.fromEntries(locales.map((l) => [l, newYearPath(l)])) as Record<Locale, string>;
/**
 * The versions that are the New Year page's own, for hreflang and the sitemap. Turkish has none: Turkey's page
 * (/tr/yilbasi-oyunlari/) is the Christmas page, so listing it here put one address in both groups.
 */
export const newYearOwn = Object.fromEntries(
  locales.filter((l) => newYearSegment[l] !== christmasSegment[l]).map((l) => [l, newYearPath(l)]),
) as Partial<Record<Locale, string>>;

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
    title: "New Year's Eve Games: Party Games and a Quiz",
    description: "Free New Year's Eve games: a New Year's Eve quiz, bingo, a drawing game and more party games for the whole room, on one phone or online. No download.",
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
    title: "Juegos de Año Nuevo: quiz y juegos de fiesta",
    description: "Juegos para Año Nuevo gratis: un quiz de Año Nuevo, bingo, un juego de dibujo y más juegos para toda la familia, en un móvil o en línea.",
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
    title: "Jogos de Ano-Novo: quiz e brincadeiras",
    description: "Jogos de Ano-Novo grátis: um quiz de Ano-Novo, bingo, jogo de desenho e mais brincadeiras para a família toda, num celular ou online.",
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
    nav: "Yılbaşı oyunları",
    link: "Yeni yıl",
    title: "Yılbaşı Oyunları: Bilgi Yarışması ve Parti Oyunları",
    description: "Ücretsiz yılbaşı oyunları: yeni yıl bilgi yarışması, tombala, çizim oyunu ve tüm aile için parti oyunları; tek telefonda ya da çevrimiçi. İndirme yok.",
    h1: "Yılbaşı oyunları",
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
    title: "Jeux du Nouvel An : quiz et jeux de soirée",
    description: "Jeux du Nouvel An gratuits : un quiz du Nouvel An, un loto, un jeu de dessin et d'autres jeux pour tout le réveillon, sur un téléphone ou en ligne.",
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
    title: "Silvester-Spiele: Quiz und Partyspiele",
    description: "Kostenlose Silvester-Spiele: ein Silvester-Quiz, Bingo, ein Zeichenspiel und weitere Partyspiele für die ganze Runde, an einem Handy oder online.",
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
    title: "Giochi di Capodanno: quiz e giochi di gruppo",
    description: "Giochi di Capodanno gratis: un quiz di Capodanno, la tombola, un gioco di disegno e altri giochi da fare in compagnia, su un telefono o online.",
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
    title: "Gry sylwestrowe: quiz i zabawy na imprezę",
    description: "Darmowe gry na Sylwestra: quiz sylwestrowy, bingo, gra w rysowanie i inne zabawy dla całej ekipy, na jednym telefonie albo online.",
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
  nl: {
    nav: "Oud en nieuw-spelletjes",
    link: "Oud en nieuw",
    title: "Oud en nieuw spelletjes: partyspellen en quiz",
    description: "Gratis oud en nieuw spelletjes: oudejaarsquiz, bingo, tekenspel en meer partyspellen voor de hele groep, op één telefoon of online. Zonder download.",
    h1: "Oud en nieuw spelletjes",
    intro: "Partyspellen voor de hele groep tijdens het aftellen naar middernacht: een oudejaarsquiz, bingo, tekenen en meer.",
    kicker: "GRATIS · ZONDER ACCOUNT",
    midnightIn: "MIDDERNACHT OVER",
    yourTime: "Jouw tijd · 31 dec",
    units: ["DAGEN", "UREN", "MIN", "SEC"],
    happy: "Gelukkig nieuwjaar!",
    play: "Speel de oud en nieuw-quiz",
    partyH2: "Partyspellen voor vanavond",
    partyText: "Spellen die de hele groep tegelijk kan spelen: op één telefoon, op de tv of online met vrienden die er niet bij kunnen zijn.",
    guidesH2: "Uitleg voor het feest",
    faqH2: "Oud en nieuw spelletjes: veelgestelde vragen",
    faq: [
      ["Houdt het aftellen rekening met mijn tijdzone?", "Ja. Het telt af naar middernacht waar jij bent, dus het staat op nul als jouw nieuwjaar begint, of je nu in Amsterdam, Brussel of Istanbul zit."],
      ["Welke spelletjes zijn leuk voor oud en nieuw met een groep?", "Spellen die iedereen tegelijk speelt: bingo met een bingomeester op de tv, het tekenspel, Dit of dat en de oud en nieuw-quiz met tot 8 mensen op hun eigen telefoon."],
      ["Kunnen we online spelen met vrienden die er niet zijn?", "Ja. Bingo en het tekenspel hebben online tafels voor tot 8 spelers: stuur de link en iedereen doet mee vanaf zijn of haar eigen telefoon."],
      ["Zijn deze spellen gratis?", "Ja. Elk spel is gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "Nyårsspel",
    link: "Nyår",
    title: "Nyårsspel: festspel och nyårsquiz",
    description: "Gratis nyårsspel: nyårsquiz, bingo, ritspel och fler festspel för hela sällskapet, på en telefon eller online. Ingen nedladdning.",
    h1: "Nyårsspel",
    intro: "Festspel för hela sällskapet medan ni räknar ner till midnatt: nyårsquiz, bingo, ritspel och mer.",
    kicker: "GRATIS · INGEN REGISTRERING",
    midnightIn: "MIDNATT OM",
    yourTime: "Din tid · 31 dec",
    units: ["DAGAR", "TIMMAR", "MIN", "SEK"],
    happy: "Gott nytt år!",
    play: "Spela nyårsquizet",
    partyH2: "Festspel för ikväll",
    partyText: "Spel som hela sällskapet kan spela samtidigt: på en telefon, på tv:n eller online med vänner som inte kunde komma.",
    guidesH2: "Guider inför festen",
    faqH2: "Nyårsspel: vanliga frågor",
    faq: [
      ["Följer nedräkningen min tidszon?", "Ja. Den räknar ner till midnatt där du är, så den når noll vid just ditt nyår, oavsett om du är i New York, London eller Istanbul."],
      ["Vilka är bra nyårsspel för en grupp?", "Spel som alla spelar samtidigt: bingo med en uppläsare på tv:n, ritspelet där ni gissar, Antingen eller och nyårsquizet för upp till 8 personer på varsin telefon."],
      ["Kan vi spela online med vänner som inte är här?", "Ja. Bingo och ritspelet har onlinebord för upp till 8 spelare: skicka länken så går alla med från sin egen telefon."],
      ["Är spelen gratis?", "Ja. Alla spel är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
    ],
    breadcrumb: "Brödsmulor",
  },
  ja: {
    nav: "大晦日ゲーム",
    link: "大晦日",
    title: "大晦日ゲーム｜みんなで遊べるパーティーゲームとクイズ",
    description: "無料の大晦日ゲーム。大晦日クイズ、ビンゴ、お絵かきゲームなど、みんなで盛り上がるパーティーゲームを1台でもオンラインでも。ダウンロード不要。",
    h1: "大晦日ゲーム",
    intro: "年越しカウントダウンを待つ間に、みんなで遊べるパーティーゲーム。大晦日クイズ、ビンゴ、お絵かきなどを楽しめます。",
    kicker: "無料 · 登録不要",
    midnightIn: "午前0時まで",
    yourTime: "あなたの時刻 · 12月31日",
    units: ["日", "時間", "分", "秒"],
    happy: "あけましておめでとう！",
    play: "大晦日クイズを遊ぶ",
    partyH2: "今夜のパーティーゲーム",
    partyText: "みんなで同時に遊べるゲームです。1台のスマホでも、テレビでも、来られなかった友だちとオンラインでも遊べます。",
    guidesH2: "パーティーの攻略ガイド",
    faqH2: "大晦日ゲームのよくある質問",
    faq: [
      ["カウントダウンは自分の時間帯に合いますか？", "はい。今いる場所の午前0時までを数えるので、東京でもロンドンでもニューヨークでも、あなたの新年といっしょにゼロになります。"],
      ["大人数で遊べるおすすめの大晦日ゲームは？", "全員が同時に遊べるゲームがおすすめです。テレビで進行役がコールするビンゴ、お絵かきクイズ、どっちがいい？、そして最大8人が自分のスマホで参加できる大晦日クイズなどがあります。"],
      ["来られない友だちとオンラインで遊べますか？", "はい。ビンゴとお絵かきゲームには最大8人のオンラインテーブルがあります。リンクを送れば、みんな自分のスマホから参加できます。"],
      ["これらのゲームは無料ですか？", "はい。すべて無料で、スマホ、タブレット、パソコンのブラウザですぐ遊べます。ダウンロードもアカウント登録も不要です。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "연말 파티 게임",
    link: "새해",
    title: "연말 파티 게임: 파티 게임과 퀴즈",
    description: "무료 연말 게임: 12월 31일 밤 퀴즈, 빙고, 그림 게임 등 모두가 함께하는 파티 게임을 휴대폰 하나로 또는 온라인으로 즐기세요. 다운로드 없음.",
    h1: "연말 파티 게임",
    intro: "자정을 기다리며 모두 함께 즐기는 파티 게임: 연말 퀴즈, 빙고, 그림 게임 등.",
    kicker: "무료 · 가입 없음",
    midnightIn: "자정까지",
    yourTime: "현지 시간 · 12월 31일",
    units: ["일", "시간", "분", "초"],
    happy: "새해 복 많이 받으세요!",
    play: "연말 퀴즈 플레이",
    partyH2: "오늘 밤을 위한 파티 게임",
    partyText: "모두가 한꺼번에 즐기는 게임: 휴대폰 하나로, TV로, 또는 오지 못한 친구들과 온라인으로.",
    guidesH2: "파티를 위한 가이드",
    faqH2: "연말 파티 게임: 질문",
    faq: [
      ["카운트다운은 내 시간대를 따르나요?", "네. 내가 있는 곳의 자정까지 세기 때문에 뉴욕이든 런던이든 이스탄불이든 내 새해에 맞춰 0이 돼요."],
      ["여럿이 하기 좋은 연말 게임은 뭐예요?", "모두가 한꺼번에 하는 게임이요: TV에 진행자를 띄운 빙고, 그림 그리고 맞히는 게임, 밸런스 게임, 그리고 최대 8명이 각자 휴대폰으로 하는 연말 퀴즈."],
      ["여기 없는 친구들과 온라인으로 할 수 있나요?", "네. 빙고와 그림 게임에는 최대 8명까지 들어오는 온라인 테이블이 있어요. 링크를 보내면 모두 자기 휴대폰으로 참여해요."],
      ["이 게임들은 무료인가요?", "네. 모든 게임은 휴대폰, 태블릿, 컴퓨터 브라우저에서 무료이고, 다운로드도 계정도 필요 없어요."],
    ],
    breadcrumb: "이동 경로",
  },
};
