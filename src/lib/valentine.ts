import { games } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { variantById, variantHref } from "./variants";
import type { XEntry } from "./christmas";

/**
 * The Valentine's Day games page (/valentines-day-games/, /de/valentinstag-spiele/ …, 16 Nov 2026, Shoaib approved the
 * mockup): paper-heart garland, falling hearts, a balloon bouquet of the games, a live clock to the next Valentine's Day
 * (Brazil: Dia dos Namorados, 12 June), a "14 days of love" box of chocolates (one question, dare or date idea a day up to
 * the day; all open the rest of the year), the new Valentine games as love letters and more games for two. Up all year.
 */
export const valentineSegment: Record<Locale, string> = {
  en: "valentines-day-games",
  es: "juegos-de-san-valentin",
  pt: "jogos-dia-dos-namorados",
  tr: "sevgililer-gunu-oyunlari",
  fr: "jeux-saint-valentin",
  de: "valentinstag-spiele",
  it: "giochi-di-san-valentino",
  pl: "gry-walentynkowe",
  nl: "valentijnsdag-spelletjes",
  sv: "alla-hjartans-dag-spel",
  ja: "valentine-game",
  ko: "valentines-day-games",
};
export const valentinePath = (l: Locale) => localePath(l, `${valentineSegment[l]}/`);
export const valentineAlternates = Object.fromEntries(locales.map((l) => [l, valentinePath(l)])) as Record<Locale, string>;

/** The balloons in the bouquet, then the love letters ("new"), then more games for two. */
export const VAL_BALLOONS = ["twentyone", "coupleshow", "fortune", "wordsearch-valentine", "crossword-valentine", "lovetester"];
export const VAL_NEW = ["twentyone", "coupleshow", "fortune", "wordsearch-valentine", "crossword-valentine"];
export const VAL_MORE = ["lovetester", "heartstring", "thisorthat", "truthordare", "wouldyourather", "drawtogether"];

function entry(id: string): XEntry | null {
  const v = variantById(id);
  if (v) {
    const game = games.find((g) => g.id === v.parent);
    return game ? { game, variant: v, name: v.name } : null;
  }
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export const valEntries = (ids: string[]) => ids.map(entry).filter((e): e is XEntry => !!e);
export function valHref(l: Locale, e: XEntry): string {
  return e.variant ? variantHref(l, e.variant) : localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);
}

type Words = {
  nav: string;
  title: string;
  description: string;
  h1: [string, string];
  /** **bold** parts are lit up */
  intro: string;
  cta: string;
  cta2: string;
  boxH2: string;
  /** during the 14 days */
  boxOn: string;
  /** the rest of the year (all chocolates open) */
  boxOff: string;
  ribbon: string;
  today: string;
  pick: string;
  /** question, dare, date idea */
  kinds: [string, string, string];
  newH2: string;
  newText: string;
  newTag: string;
  moreH2: string;
  moreText: string;
  short: Record<string, string>;
  faqH2: string;
  faq: [string, string][];
  breadcrumb: string;
};

export const valentineWords: Record<Locale, Words> = {
  en: {
    nav: "Valentine's Day games",
    title: "Valentine's Day Games for Couples, Free Online",
    description: "Free Valentine's Day games for couples: 21 questions, a couples quiz show, a paper fortune teller, a word search and a crossword. One phone or online.",
    h1: ["Valentine's", "Day games"],
    intro: "Free **Valentine's Day games** for the two of you: a jar of **21 questions**, a retro **couples quiz show**, a paper fortune teller, a candy-heart word search and a love-letter crossword. Play on one phone or **online** from two cities.",
    cta: "Start 21 Questions",
    cta2: "Play the Quiz Show",
    boxH2: "14 days of love",
    boxOn: "One chocolate a day until Valentine's: a sweet question, a little dare or a date idea for the two of you.",
    boxOff: "Every chocolate is open until next year's box: pick one for tonight.",
    ribbon: "1 – 14 February",
    today: "Today's chocolate",
    pick: "Tap a chocolate",
    kinds: ["Question", "Dare", "Date idea"],
    newH2: "New for Valentine's",
    newText: "Five games made for this Valentine's Day.",
    newTag: "NEW",
    moreH2: "More games for two",
    moreText: "Couples favourites to keep the evening going.",
    short: { twentyone: "21 Questions", coupleshow: "Quiz Show", fortune: "Fortune Teller", "wordsearch-valentine": "Word Search", "crossword-valentine": "Crossword", lovetester: "Love Tester" },
    faqH2: "Questions about Valentine's Day games",
    faq: [
      ["What are good Valentine's Day games for couples?", "21 Questions for Couples and the Couples Quiz Show are the favourites: one gets you talking, the other tests how well you know each other. The paper fortune teller, Love Tester and This or That are quick and silly."],
      ["Can we play from two different places?", "Yes. This or That, Draw Together, Heartstring and many more have online tables: one of you sends an invite link and the other joins from their own phone."],
      ["Are the games free?", "Yes, every game is free, runs in the browser and needs no sign-up."],
    ],
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos de San Valentín",
    title: "Juegos de San Valentín para parejas, gratis",
    description: "Juegos de San Valentín gratis para parejas: 21 preguntas, un concurso de parejas, comecocos de papel, sopa de letras y crucigrama. En un móvil u online.",
    h1: ["Juegos de", "San Valentín"],
    intro: "**Juegos de San Valentín** gratis para los dos: un tarro de **21 preguntas**, un **concurso de parejas** retro, un comecocos de papel, una sopa de letras de corazones y un crucigrama en carta de amor. En un solo móvil u **online** desde dos ciudades.",
    cta: "Empezar 21 preguntas",
    cta2: "Jugar al concurso",
    boxH2: "14 días de amor",
    boxOn: "Un bombón al día hasta San Valentín: una pregunta dulce, un pequeño reto o una idea de cita para los dos.",
    boxOff: "Todos los bombones están abiertos hasta la caja del año que viene: elige uno para esta noche.",
    ribbon: "1 – 14 de febrero",
    today: "El bombón de hoy",
    pick: "Toca un bombón",
    kinds: ["Pregunta", "Reto", "Idea de cita"],
    newH2: "Novedades de San Valentín",
    newText: "Cinco juegos hechos para este San Valentín.",
    newTag: "NUEVO",
    moreH2: "Más juegos para dos",
    moreText: "Los favoritos de las parejas para seguir la noche.",
    short: { twentyone: "21 preguntas", coupleshow: "Concurso", fortune: "Comecocos", "wordsearch-valentine": "Sopa de letras", "crossword-valentine": "Crucigrama", lovetester: "Test de amor" },
    faqH2: "Preguntas sobre los juegos de San Valentín",
    faq: [
      ["¿Qué juegos de San Valentín van bien para parejas?", "Las 21 preguntas y el concurso de parejas son los favoritos: uno os hace hablar y el otro mide cuánto os conocéis. El comecocos, el test de amor y Esto o aquello son rápidos y divertidos."],
      ["¿Podemos jugar cada uno desde un sitio?", "Sí. Esto o aquello, Dibujar juntos, Heartstring y muchos más tienen mesas online: uno envía un enlace y el otro entra desde su móvil."],
      ["¿Los juegos son gratis?", "Sí, todos son gratis, funcionan en el navegador y no piden registro."],
    ],
    breadcrumb: "Ruta de navegación",
  },
  pt: {
    nav: "Jogos do Dia dos Namorados",
    title: "Jogos do Dia dos Namorados para casal, grátis",
    description: "Jogos grátis do Dia dos Namorados: 21 perguntas, show de perguntas para casal, come-come de papel, caça-palavras e cruzadinha. No celular ou online.",
    h1: ["Jogos do Dia", "dos Namorados"],
    intro: "**Jogos do Dia dos Namorados** grátis para vocês dois: um pote de **21 perguntas**, um **show de perguntas para casal** retrô, um come-come de papel, um caça-palavras de corações e uma cruzadinha em carta de amor. Num celular só ou **online** de duas cidades.",
    cta: "Começar 21 perguntas",
    cta2: "Jogar o show",
    boxH2: "14 dias de amor",
    boxOn: "Um bombom por dia até o Dia dos Namorados: uma pergunta fofa, um pequeno desafio ou uma ideia de encontro para vocês dois.",
    boxOff: "Todos os bombons ficam abertos até a caixa do ano que vem: escolha um para hoje à noite.",
    ribbon: "30 de maio – 12 de junho",
    today: "O bombom de hoje",
    pick: "Toque num bombom",
    kinds: ["Pergunta", "Desafio", "Ideia de encontro"],
    newH2: "Novidades do Dia dos Namorados",
    newText: "Cinco jogos feitos para este Dia dos Namorados.",
    newTag: "NOVO",
    moreH2: "Mais jogos para dois",
    moreText: "Os favoritos dos casais para a noite continuar.",
    short: { twentyone: "21 perguntas", coupleshow: "Show", fortune: "Come-come", "wordsearch-valentine": "Caça-palavras", "crossword-valentine": "Cruzadinha", lovetester: "Teste do amor" },
    faqH2: "Perguntas sobre os jogos do Dia dos Namorados",
    faq: [
      ["Quais jogos do Dia dos Namorados são bons para casal?", "As 21 perguntas e o show de perguntas para casal são os favoritos: um faz vocês conversarem, o outro mostra o quanto se conhecem. O come-come de papel, o teste do amor e Isso ou aquilo são rápidos e divertidos."],
      ["Dá para jogar cada um de um lugar?", "Sim. Isso ou aquilo, Desenhar juntos, Heartstring e muitos outros têm mesas online: um envia o link e o outro entra pelo próprio celular."],
      ["Os jogos são grátis?", "Sim, todos são grátis, rodam no navegador e não pedem cadastro."],
    ],
    breadcrumb: "Navegação estrutural",
  },
  tr: {
    nav: "Sevgililer Günü oyunları",
    title: "Sevgililer Günü Oyunları: Çiftler İçin Ücretsiz",
    description: "Çiftler için ücretsiz Sevgililer Günü oyunları: 21 soru, Çift Şov, kağıt falı, kelime avı ve bulmaca. Tek telefonda ya da çevrimiçi.",
    h1: ["Sevgililer Günü", "oyunları"],
    intro: "İkiniz için ücretsiz **Sevgililer Günü oyunları**: bir kavanoz dolusu **21 soru**, retro bir **Çift Şov**, kağıt falı, şeker kalpli kelime avı ve aşk mektubu bulmacası. Tek telefonda ya da iki şehirden **çevrimiçi** oynayın.",
    cta: "21 soruya başla",
    cta2: "Çift Şov'u oyna",
    boxH2: "14 günlük aşk",
    boxOn: "Sevgililer Günü'ne kadar her gün bir çikolata: tatlı bir soru, küçük bir cesaret ya da ikiniz için bir buluşma fikri.",
    boxOff: "Gelecek yılın kutusuna kadar bütün çikolatalar açık: bu akşam için birini seç.",
    ribbon: "1 – 14 Şubat",
    today: "Bugünün çikolatası",
    pick: "Bir çikolataya dokun",
    kinds: ["Soru", "Cesaret", "Buluşma fikri"],
    newH2: "Sevgililer Günü'ne yeni",
    newText: "Bu Sevgililer Günü için yapılmış beş oyun.",
    newTag: "YENİ",
    moreH2: "İki kişilik daha fazla oyun",
    moreText: "Akşam uzasın diye çiftlerin favorileri.",
    short: { twentyone: "21 soru", coupleshow: "Çift Şov", fortune: "Kağıt falı", "wordsearch-valentine": "Kelime avı", "crossword-valentine": "Bulmaca", lovetester: "Aşk testi" },
    faqH2: "Sevgililer Günü oyunları hakkında sorular",
    faq: [
      ["Çiftler için hangi Sevgililer Günü oyunları iyi?", "21 soru ve Çift Şov en sevilenler: biri sohbeti açar, öteki birbirinizi ne kadar tanıdığınızı ölçer. Kağıt falı, Aşk testi ve Bu mu Şu mu kısa ve eğlenceli."],
      ["Ayrı yerlerden oynayabilir miyiz?", "Evet. Bu mu Şu mu, Birlikte Çiz, Heartstring ve daha birçoğunun çevrimiçi masası var: biriniz davet bağlantısı gönderir, öteki kendi telefonundan katılır."],
      ["Oyunlar ücretsiz mi?", "Evet, hepsi ücretsiz, tarayıcıda çalışır ve üyelik istemez."],
    ],
    breadcrumb: "Sayfa yolu",
  },
  fr: {
    nav: "Jeux de la Saint-Valentin",
    title: "Jeux de Saint-Valentin pour couple, gratuits",
    description: "Jeux de Saint-Valentin gratuits pour couple : 21 questions, un jeu télé à deux, une cocotte en papier, des mots mêlés et des mots croisés. Un téléphone ou en ligne.",
    h1: ["Jeux de la", "Saint-Valentin"],
    intro: "Des **jeux de Saint-Valentin** gratuits pour vous deux : un bocal de **21 questions**, un **jeu télé de couple** rétro, une cocotte en papier, des mots mêlés en cœurs bonbons et des mots croisés en lettre d'amour. Sur un seul téléphone ou **en ligne** depuis deux villes.",
    cta: "Lancer les 21 questions",
    cta2: "Jouer au jeu télé",
    boxH2: "14 jours d'amour",
    boxOn: "Un chocolat par jour jusqu'à la Saint-Valentin : une question tendre, un petit défi ou une idée de sortie pour vous deux.",
    boxOff: "Tous les chocolats sont ouverts jusqu'à la boîte de l'an prochain : choisis-en un pour ce soir.",
    ribbon: "1er – 14 février",
    today: "Le chocolat du jour",
    pick: "Touche un chocolat",
    kinds: ["Question", "Défi", "Idée de sortie"],
    newH2: "Nouveautés de la Saint-Valentin",
    newText: "Cinq jeux faits pour cette Saint-Valentin.",
    newTag: "NOUVEAU",
    moreH2: "Encore des jeux à deux",
    moreText: "Les favoris des couples pour prolonger la soirée.",
    short: { twentyone: "21 questions", coupleshow: "Jeu télé", fortune: "Cocotte", "wordsearch-valentine": "Mots mêlés", "crossword-valentine": "Mots croisés", lovetester: "Love test" },
    faqH2: "Questions sur les jeux de la Saint-Valentin",
    faq: [
      ["Quels jeux de Saint-Valentin choisir en couple ?", "Les 21 questions et le jeu télé de couple sont les favoris : l'un vous fait parler, l'autre montre si vous vous connaissez bien. La cocotte en papier, le Love test et Ceci ou cela sont rapides et drôles."],
      ["Peut-on jouer chacun de son côté ?", "Oui. Ceci ou cela, Dessiner ensemble, Heartstring et bien d'autres ont des tables en ligne : l'un envoie un lien, l'autre rejoint depuis son téléphone."],
      ["Les jeux sont-ils gratuits ?", "Oui, tous sont gratuits, tournent dans le navigateur et sans inscription."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "Valentinstag-Spiele",
    title: "Valentinstag-Spiele für Paare, kostenlos",
    description: "Kostenlose Valentinstag-Spiele für Paare: 21 Fragen, eine Paar-Quiz-Show, Himmel und Hölle, ein Suchsel und ein Kreuzworträtsel. Auf einem Handy oder online.",
    h1: ["Valentinstag-", "Spiele"],
    intro: "Kostenlose **Valentinstag-Spiele** für euch zwei: ein Glas mit **21 Fragen**, eine Retro-**Paar-Quiz-Show**, Himmel und Hölle aus Papier, ein Suchsel aus Zuckerherzen und ein Kreuzworträtsel als Liebesbrief. Auf einem Handy oder **online** aus zwei Städten.",
    cta: "21 Fragen starten",
    cta2: "Quiz-Show spielen",
    boxH2: "14 Tage Liebe",
    boxOn: "Eine Praline am Tag bis zum Valentinstag: eine süße Frage, eine kleine Mutprobe oder eine Date-Idee für euch zwei.",
    boxOff: "Alle Pralinen sind offen bis zur Schachtel im nächsten Jahr: such dir eine für heute Abend aus.",
    ribbon: "1. – 14. Februar",
    today: "Die Praline von heute",
    pick: "Tipp auf eine Praline",
    kinds: ["Frage", "Mutprobe", "Date-Idee"],
    newH2: "Neu zum Valentinstag",
    newText: "Fünf Spiele, gemacht für diesen Valentinstag.",
    newTag: "NEU",
    moreH2: "Mehr Spiele zu zweit",
    moreText: "Lieblinge von Paaren für einen langen Abend.",
    short: { twentyone: "21 Fragen", coupleshow: "Quiz-Show", fortune: "Himmel & Hölle", "wordsearch-valentine": "Suchsel", "crossword-valentine": "Kreuzworträtsel", lovetester: "Liebestest" },
    faqH2: "Fragen zu den Valentinstag-Spielen",
    faq: [
      ["Welche Valentinstag-Spiele passen für Paare?", "21 Fragen und die Paar-Quiz-Show sind die Lieblinge: das eine bringt euch ins Gespräch, das andere zeigt, wie gut ihr euch kennt. Himmel und Hölle, der Liebestest und Dies oder Das sind schnell und albern."],
      ["Können wir von zwei Orten aus spielen?", "Ja. Dies oder Das, Zusammen zeichnen, Heartstring und viele mehr haben Online-Tische: einer schickt einen Link, der andere kommt mit dem eigenen Handy dazu."],
      ["Sind die Spiele kostenlos?", "Ja, alle sind kostenlos, laufen im Browser und brauchen keine Anmeldung."],
    ],
    breadcrumb: "Brotkrumen",
  },
  it: {
    nav: "Giochi di San Valentino",
    title: "Giochi di San Valentino per coppie, gratis",
    description: "Giochi di San Valentino gratis per coppie: 21 domande, quiz di coppia, inferno e paradiso, cerca parole e cruciverba. Su un telefono o online.",
    h1: ["Giochi di", "San Valentino"],
    intro: "**Giochi di San Valentino** gratis per voi due: un barattolo di **21 domande**, un **quiz di coppia** in stile anni '70, inferno e paradiso di carta, un cerca parole di cuori di zucchero e un cruciverba in lettera d'amore. Su un solo telefono o **online** da due città.",
    cta: "Inizia le 21 domande",
    cta2: "Gioca al quiz",
    boxH2: "14 giorni d'amore",
    boxOn: "Un cioccolatino al giorno fino a San Valentino: una domanda dolce, una piccola sfida o un'idea per un appuntamento.",
    boxOff: "Tutti i cioccolatini sono aperti fino alla scatola del prossimo anno: scegline uno per stasera.",
    ribbon: "1 – 14 febbraio",
    today: "Il cioccolatino di oggi",
    pick: "Tocca un cioccolatino",
    kinds: ["Domanda", "Sfida", "Appuntamento"],
    newH2: "Novità di San Valentino",
    newText: "Cinque giochi fatti per questo San Valentino.",
    newTag: "NUOVO",
    moreH2: "Altri giochi per due",
    moreText: "I preferiti delle coppie per continuare la serata.",
    short: { twentyone: "21 domande", coupleshow: "Quiz", fortune: "Inferno e paradiso", "wordsearch-valentine": "Cerca parole", "crossword-valentine": "Cruciverba", lovetester: "Test d'amore" },
    faqH2: "Domande sui giochi di San Valentino",
    faq: [
      ["Quali giochi di San Valentino vanno bene per le coppie?", "Le 21 domande e il quiz di coppia sono i preferiti: uno vi fa parlare, l'altro mostra quanto vi conoscete. Inferno e paradiso, il test d'amore e Questo o quello sono veloci e divertenti."],
      ["Possiamo giocare da due posti diversi?", "Sì. Questo o quello, Disegniamo insieme, Heartstring e molti altri hanno tavoli online: uno manda il link e l'altro entra dal suo telefono."],
      ["I giochi sono gratis?", "Sì, sono tutti gratis, funzionano nel browser e senza registrazione."],
    ],
    breadcrumb: "Percorso",
  },
  pl: {
    nav: "Gry walentynkowe",
    title: "Gry walentynkowe dla par, za darmo",
    description: "Darmowe gry walentynkowe dla par: 21 pytań, quiz dla par, papierowa wróżka, wykreślanka i krzyżówka. Na jednym telefonie albo online.",
    h1: ["Gry", "walentynkowe"],
    intro: "Darmowe **gry walentynkowe** dla was dwojga: słoik **21 pytań**, retro **quiz dla par**, papierowa wróżka, wykreślanka z cukrowych serduszek i krzyżówka w liście miłosnym. Na jednym telefonie albo **online** z dwóch miast.",
    cta: "Zacznij 21 pytań",
    cta2: "Zagraj w quiz",
    boxH2: "14 dni miłości",
    boxOn: "Jedna czekoladka dziennie aż do Walentynek: słodkie pytanie, małe wyzwanie albo pomysł na randkę dla was dwojga.",
    boxOff: "Wszystkie czekoladki są otwarte aż do przyszłorocznego pudełka: wybierz jedną na dziś wieczór.",
    ribbon: "1 – 14 lutego",
    today: "Dzisiejsza czekoladka",
    pick: "Dotknij czekoladki",
    kinds: ["Pytanie", "Wyzwanie", "Pomysł na randkę"],
    newH2: "Nowe na Walentynki",
    newText: "Pięć gier zrobionych na te Walentynki.",
    newTag: "NOWE",
    moreH2: "Więcej gier we dwoje",
    moreText: "Ulubione gry par na dalszą część wieczoru.",
    short: { twentyone: "21 pytań", coupleshow: "Quiz", fortune: "Wróżka", "wordsearch-valentine": "Wykreślanka", "crossword-valentine": "Krzyżówka", lovetester: "Test miłości" },
    faqH2: "Pytania o gry walentynkowe",
    faq: [
      ["Jakie gry walentynkowe są dobre dla par?", "21 pytań i quiz dla par to ulubione: jedno rozkręca rozmowę, drugie sprawdza, jak dobrze się znacie. Papierowa wróżka, test miłości i To czy to są szybkie i zabawne."],
      ["Czy możemy grać z dwóch miejsc?", "Tak. To czy to, Rysujmy razem, Heartstring i wiele innych mają stoły online: jedna osoba wysyła link, druga dołącza ze swojego telefonu."],
      ["Czy gry są darmowe?", "Tak, wszystkie są darmowe, działają w przeglądarce i nie wymagają rejestracji."],
    ],
    breadcrumb: "Ścieżka",
  },
  nl: {
    nav: "Valentijnsdag spelletjes",
    title: "Valentijnsdag spelletjes voor koppels, gratis",
    description: "Gratis Valentijnsdag spelletjes voor koppels: 21 vragen, een koppelquiz, een happertje, een woordzoeker en een kruiswoordpuzzel. Op één telefoon of online.",
    h1: ["Valentijnsdag", "spelletjes"],
    intro: "Gratis **Valentijnsdag spelletjes** voor jullie twee: een pot met **21 vragen**, een retro **koppelquiz**, een papieren happertje, een woordzoeker van snoephartjes en een kruiswoordpuzzel als liefdesbrief. Op één telefoon of **online** vanuit twee steden.",
    cta: "Start 21 vragen",
    cta2: "Speel de quiz",
    boxH2: "14 dagen liefde",
    boxOn: "Elke dag een bonbon tot Valentijnsdag: een lieve vraag, een kleine uitdaging of een date-idee voor jullie twee.",
    boxOff: "Alle bonbons zijn open tot de doos van volgend jaar: kies er een voor vanavond.",
    ribbon: "1 – 14 februari",
    today: "De bonbon van vandaag",
    pick: "Tik op een bonbon",
    kinds: ["Vraag", "Uitdaging", "Date-idee"],
    newH2: "Nieuw voor Valentijnsdag",
    newText: "Vijf spelletjes gemaakt voor deze Valentijnsdag.",
    newTag: "NIEUW",
    moreH2: "Meer spelletjes voor twee",
    moreText: "Favorieten van koppels om de avond door te laten gaan.",
    short: { twentyone: "21 vragen", coupleshow: "Koppelquiz", fortune: "Happertje", "wordsearch-valentine": "Woordzoeker", "crossword-valentine": "Kruiswoord", lovetester: "Liefdestest" },
    faqH2: "Vragen over Valentijnsdag spelletjes",
    faq: [
      ["Welke Valentijnsdag spelletjes zijn leuk voor koppels?", "21 vragen en de koppelquiz zijn favoriet: de een laat jullie praten, de ander test hoe goed jullie elkaar kennen. Het happertje, de liefdestest en Dit of dat zijn snel en grappig."],
      ["Kunnen we vanaf twee plekken spelen?", "Ja. Dit of dat, Samen tekenen, Heartstring en nog veel meer hebben online tafels: de een stuurt een link, de ander doet mee op de eigen telefoon."],
      ["Zijn de spelletjes gratis?", "Ja, alles is gratis, werkt in de browser en zonder aanmelden."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "Alla hjärtans dag-spel",
    title: "Alla hjärtans dag-spel för par, gratis",
    description: "Gratis alla hjärtans dag-spel för par: 21 frågor, ett parquiz, en lus, en ordletare och ett korsord. På en telefon eller online.",
    h1: ["Alla hjärtans", "dag-spel"],
    intro: "Gratis **alla hjärtans dag-spel** för er två: en burk med **21 frågor**, ett retro **parquiz**, en papperslus, en ordletare med godishjärtan och ett korsord som kärleksbrev. På en telefon eller **online** från två städer.",
    cta: "Starta 21 frågor",
    cta2: "Spela parquizet",
    boxH2: "14 dagar av kärlek",
    boxOn: "En pralin om dagen fram till alla hjärtans dag: en söt fråga, en liten utmaning eller en dejtidé för er två.",
    boxOff: "Alla praliner är öppna tills nästa års ask: välj en till i kväll.",
    ribbon: "1 – 14 februari",
    today: "Dagens pralin",
    pick: "Tryck på en pralin",
    kinds: ["Fråga", "Utmaning", "Dejtidé"],
    newH2: "Nytt till alla hjärtans dag",
    newText: "Fem spel gjorda för den här alla hjärtans dag.",
    newTag: "NYTT",
    moreH2: "Fler spel för två",
    moreText: "Pars favoriter för att kvällen ska fortsätta.",
    short: { twentyone: "21 frågor", coupleshow: "Parquiz", fortune: "Lus", "wordsearch-valentine": "Ordletare", "crossword-valentine": "Korsord", lovetester: "Kärlekstest" },
    faqH2: "Frågor om alla hjärtans dag-spel",
    faq: [
      ["Vilka alla hjärtans dag-spel passar par?", "21 frågor och parquizet är favoriter: det ena får er att prata, det andra visar hur väl ni känner varandra. Lusen, kärlekstestet och Det här eller det där är snabba och fåniga."],
      ["Kan vi spela från två olika ställen?", "Ja. Det här eller det där, Rita tillsammans, Heartstring och många fler har onlinebord: en skickar en länk och den andra går med från sin egen telefon."],
      ["Är spelen gratis?", "Ja, alla är gratis, körs i webbläsaren och kräver ingen registrering."],
    ],
    breadcrumb: "Sökväg",
  },
  ja: {
    nav: "バレンタインデーのゲーム",
    title: "バレンタインデーのカップル向けゲーム｜無料オンライン",
    description: "バレンタインデーにぴったりの無料カップル向けゲーム。21の質問、カップルクイズ、パクパク占い、ことば探し、クロスワード。1台でもオンラインでも遊べます。",
    h1: ["バレンタインデーの", "ふたりゲーム"],
    intro: "ふたりで遊べる無料の**バレンタインデーゲーム**が勢ぞろい。ビンに入った**21の質問**、レトロな**カップルクイズ**、パクパク占い、キャンディハートのことば探し、ラブレターのクロスワード。スマホ1台でも、離れた場所から**オンライン**でも遊べます。",
    cta: "21の質問を始める",
    cta2: "カップルクイズで遊ぶ",
    boxH2: "愛の14日間",
    boxOn: "バレンタインまで1日1個のチョコ。ふたりへの甘い質問、ちょっとしたお題、デートのアイデアが出てきます。",
    boxOff: "来年の箱が届くまで、どのチョコも自由に開けられます。今夜の1個を選んでください。",
    ribbon: "2月1日〜14日",
    today: "今日のチョコ",
    pick: "チョコをタップ",
    kinds: ["質問", "お題", "デート案"],
    newH2: "バレンタインの新作",
    newText: "今年のバレンタインのために作った5つのゲームです。",
    newTag: "NEW",
    moreH2: "ふたりで遊べるゲーム",
    moreText: "夜をもっと盛り上げる、カップルに人気のゲームです。",
    short: { twentyone: "21の質問", coupleshow: "カップルクイズ", fortune: "パクパク占い", "wordsearch-valentine": "ことば探し", "crossword-valentine": "クロスワード", lovetester: "ラブテスター" },
    faqH2: "バレンタインデーのゲームについてのよくある質問",
    faq: [
      ["バレンタインデーにおすすめのカップル向けゲームは？", "人気なのは「カップルの21の質問」と「カップルクイズ」です。前者は会話が弾み、後者はお互いをどれだけ知っているか試せます。パクパク占い、ラブテスター、どっちがいい？も、手軽で盛り上がります。"],
      ["離れた場所からでも遊べますか？", "はい。どっちがいい？、いっしょにお絵かき、ハートストリングなど、多くのゲームにオンラインで遊べるテーブルがあります。ひとりが招待リンクを送れば、もうひとりは自分のスマホから参加できます。"],
      ["ゲームは無料ですか？", "はい、すべて無料です。ブラウザで遊べて、登録も必要ありません。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "발렌타인데이 게임",
    title: "커플을 위한 발렌타인데이 게임, 무료 온라인",
    description: "커플을 위한 무료 발렌타인데이 게임: 21가지 질문, 커플 퀴즈쇼, 동서남북 종이접기 점, 단어 찾기, 십자말풀이. 휴대폰 하나로 또는 온라인으로.",
    h1: ["발렌타인데이", "게임"],
    intro: "두 사람을 위한 무료 **발렌타인데이 게임**: **21가지 질문**이 담긴 유리병, 레트로 **커플 퀴즈쇼**, 동서남북 종이접기 점, 하트 사탕 단어 찾기, 연애편지 십자말풀이. 휴대폰 하나로, 또는 서로 다른 도시에서 **온라인**으로 즐기세요.",
    cta: "21가지 질문 시작",
    cta2: "퀴즈쇼 플레이",
    boxH2: "사랑의 14일",
    boxOn: "발렌타인데이까지 하루에 초콜릿 하나: 두 사람을 위한 달콤한 질문, 작은 도전, 데이트 아이디어가 들어 있어요.",
    boxOff: "내년 상자가 나올 때까지 모든 초콜릿이 열려 있어요. 오늘 밤을 위해 하나 골라 보세요.",
    ribbon: "2월 1일 – 14일",
    today: "오늘의 초콜릿",
    pick: "초콜릿을 눌러 보세요",
    kinds: ["질문", "도전", "데이트 아이디어"],
    newH2: "발렌타인 신작",
    newText: "이번 발렌타인데이를 위해 만든 게임 5개.",
    newTag: "NEW",
    moreH2: "둘이 하는 게임 더 보기",
    moreText: "저녁을 계속 즐겁게 이어 갈 커플 인기 게임.",
    short: { twentyone: "21가지 질문", coupleshow: "퀴즈쇼", fortune: "동서남북 종이접기 점", "wordsearch-valentine": "단어 찾기", "crossword-valentine": "십자말풀이", lovetester: "이름 궁합" },
    faqH2: "발렌타인데이 게임에 대한 질문",
    faq: [
      ["커플에게 좋은 발렌타인데이 게임은 뭐예요?", "커플을 위한 21가지 질문과 커플 퀴즈쇼가 가장 인기 있어요. 하나는 대화를 이끌어 주고, 다른 하나는 서로를 얼마나 잘 아는지 시험해요. 동서남북 종이접기 점, 이름 궁합, 밸런스 게임는 짧고 유쾌해요."],
      ["서로 다른 곳에서 플레이할 수 있나요?", "네. 밸런스 게임, 함께 그리기, 하트스트링 등 많은 게임에 온라인 테이블이 있어요. 한 사람이 초대 링크를 보내면 다른 사람이 자기 휴대폰으로 참여해요."],
      ["게임은 무료인가요?", "네, 모든 게임은 무료이고 브라우저에서 실행되며 가입이 필요 없어요."],
    ],
    breadcrumb: "이동 경로",
  },
};

/** 0 question, 1 dare, 2 date idea */
type Choc = [0 | 1 | 2, Record<Locale, string>];

/** The 14 chocolates, day 1 to the day itself. */
export const CHOCOLATES: Choc[] = [
  [0, { en: "What was your very first impression of me?", es: "¿Cuál fue tu primera impresión de mí?", pt: "Qual foi a sua primeira impressão de mim?", tr: "Bende ilk dikkatini çeken şey neydi?", fr: "Quelle a été ta toute première impression de moi ?", de: "Was war dein allererster Eindruck von mir?", it: "Qual è stata la tua primissima impressione di me?", pl: "Jakie było twoje pierwsze wrażenie na mój temat?", nl: "Wat was je allereerste indruk van mij?", sv: "Vad var ditt allra första intryck av mig?", ja: "私の第一印象はどうだった？", ko: "나에 대한 첫인상은 어땠어?" }],
  [2, { en: "Cook dinner together from whatever is in the fridge.", es: "Cocinad juntos la cena con lo que haya en la nevera.", pt: "Façam o jantar juntos com o que tiver na geladeira.", tr: "Buzdolabında ne varsa onunla birlikte akşam yemeği yapın.", fr: "Cuisinez ensemble le dîner avec ce qu'il y a dans le frigo.", de: "Kocht zusammen ein Abendessen aus dem, was im Kühlschrank ist.", it: "Cucinate insieme la cena con quello che c'è in frigo.", pl: "Ugotujcie razem kolację z tego, co jest w lodówce.", nl: "Kook samen een avondmaal van wat er in de koelkast ligt.", sv: "Laga middag tillsammans av det som finns i kylen.", ja: "冷蔵庫にあるもので、いっしょに晩ごはんを作ろう。", ko: "냉장고에 있는 재료로 함께 저녁을 만들어요." }],
  [1, { en: "Send me a voice note with three things you like about me.", es: "Mándame un audio con tres cosas que te gustan de mí.", pt: "Me mande um áudio com três coisas que você gosta em mim.", tr: "Bende sevdiğin üç şeyi sesli mesajla gönder.", fr: "Envoie-moi un vocal avec trois choses que tu aimes chez moi.", de: "Schick mir eine Sprachnachricht mit drei Dingen, die du an mir magst.", it: "Mandami un vocale con tre cose che ti piacciono di me.", pl: "Wyślij mi wiadomość głosową z trzema rzeczami, które we mnie lubisz.", nl: "Stuur me een spraakbericht met drie dingen die je leuk vindt aan mij.", sv: "Skicka ett röstmeddelande med tre saker du gillar hos mig.", ja: "私の好きなところを3つ、ボイスメッセージで送って。", ko: "내가 좋은 점 세 가지를 음성 메시지로 보내 줘." }],
  [0, { en: "Which song makes you think of us?", es: "¿Qué canción te hace pensar en nosotros?", pt: "Qual música faz você pensar em nós?", tr: "Hangi şarkı sana bizi hatırlatıyor?", fr: "Quelle chanson te fait penser à nous ?", de: "Bei welchem Lied denkst du an uns?", it: "Quale canzone ti fa pensare a noi?", pl: "Która piosenka kojarzy ci się z nami?", nl: "Bij welk liedje denk je aan ons?", sv: "Vilken låt får dig att tänka på oss?", ja: "ふたりを思い出す曲は？", ko: "우리를 떠올리게 하는 노래는?" }],
  [2, { en: "Have a picnic on the living-room floor.", es: "Haced un pícnic en el suelo del salón.", pt: "Façam um piquenique no chão da sala.", tr: "Salonun ortasında piknik yapın.", fr: "Faites un pique-nique par terre dans le salon.", de: "Macht ein Picknick auf dem Wohnzimmerboden.", it: "Fate un picnic sul pavimento del salotto.", pl: "Zróbcie piknik na podłodze w salonie.", nl: "Houd een picknick op de vloer van de woonkamer.", sv: "Ha picknick på vardagsrumsgolvet.", ja: "リビングの床でピクニックをしよう。", ko: "거실 바닥에서 피크닉을 해요." }],
  [1, { en: "Recreate our first photo together.", es: "Recread nuestra primera foto juntos.", pt: "Recriem a primeira foto de vocês juntos.", tr: "Birlikte çektiğimiz ilk fotoğrafı yeniden çekelim.", fr: "Refaites votre toute première photo ensemble.", de: "Stellt euer erstes gemeinsames Foto nach.", it: "Rifate la vostra prima foto insieme.", pl: "Odtwórzcie wasze pierwsze wspólne zdjęcie.", nl: "Maak jullie eerste foto samen opnieuw.", sv: "Återskapa er första bild tillsammans.", ja: "ふたりの最初の写真を再現してみよう。", ko: "우리의 첫 사진을 똑같이 다시 찍어요." }],
  [0, { en: "What small thing do I do that makes your day?", es: "¿Qué detalle mío te alegra el día?", pt: "Que pequena coisa eu faço que melhora o seu dia?", tr: "Yaptığım hangi küçük şey gününü güzelleştiriyor?", fr: "Quel petit geste de ma part illumine ta journée ?", de: "Welche Kleinigkeit von mir rettet dir den Tag?", it: "Quale piccola cosa che faccio ti migliora la giornata?", pl: "Jaka drobna rzecz, którą robię, poprawia ci dzień?", nl: "Welk klein ding dat ik doe maakt jouw dag goed?", sv: "Vilken liten sak jag gör gör din dag?", ja: "私がしている小さなことで、あなたが嬉しくなることは？", ko: "내가 하는 작은 일 중 너의 하루를 행복하게 하는 건?" }],
  [2, { en: "Take a walk without phones and plan your dream trip.", es: "Dad un paseo sin móviles y planead el viaje de vuestros sueños.", pt: "Façam uma caminhada sem celular e planejem a viagem dos sonhos.", tr: "Telefonsuz yürüyüşe çıkın ve hayalinizdeki yolculuğu planlayın.", fr: "Promenez-vous sans téléphone et imaginez votre voyage de rêve.", de: "Macht einen Spaziergang ohne Handy und plant eure Traumreise.", it: "Fate una passeggiata senza telefono e progettate il viaggio dei sogni.", pl: "Idźcie na spacer bez telefonów i zaplanujcie wymarzoną podróż.", nl: "Maak een wandeling zonder telefoon en plan jullie droomreis.", sv: "Ta en promenad utan telefoner och planera er drömresa.", ja: "スマホなしで散歩しながら、夢の旅行を計画しよう。", ko: "폰 없이 산책하며 꿈의 여행을 계획해요." }],
  [1, { en: "Write me a two-line love poem, right now.", es: "Escríbeme ahora mismo un poema de amor de dos versos.", pt: "Escreva agora um poema de amor de dois versos para mim.", tr: "Şimdi bana iki dizelik bir aşk şiiri yaz.", fr: "Écris-moi tout de suite un poème d'amour de deux vers.", de: "Schreib mir jetzt sofort ein Liebesgedicht aus zwei Zeilen.", it: "Scrivimi subito una poesia d'amore di due versi.", pl: "Napisz mi teraz dwuwersowy wiersz miłosny.", nl: "Schrijf nu meteen een liefdesgedicht van twee regels voor me.", sv: "Skriv en kärleksdikt på två rader till mig, nu direkt.", ja: "今すぐ、2行のラブポエムを書いて。", ko: "지금 바로 두 줄짜리 사랑 시를 써 줘." }],
  [0, { en: "Where do you see us in five years?", es: "¿Dónde nos ves dentro de cinco años?", pt: "Onde você vê a gente daqui a cinco anos?", tr: "Beş yıl sonra bizi nerede görüyorsun?", fr: "Où nous vois-tu dans cinq ans ?", de: "Wo siehst du uns in fünf Jahren?", it: "Dove ci vedi tra cinque anni?", pl: "Gdzie widzisz nas za pięć lat?", nl: "Waar zie je ons over vijf jaar?", sv: "Var ser du oss om fem år?", ja: "5年後のふたりはどうなっていると思う？", ko: "5년 뒤 우리는 어디에 있을까?" }],
  [2, { en: "Watch the sunset (or the sunrise) together.", es: "Ved juntos la puesta de sol (o el amanecer).", pt: "Vejam juntos o pôr do sol (ou o nascer).", tr: "Gün batımını (ya da gün doğumunu) birlikte izleyin.", fr: "Regardez ensemble le coucher (ou le lever) du soleil.", de: "Schaut euch zusammen den Sonnenuntergang (oder -aufgang) an.", it: "Guardate insieme il tramonto (o l'alba).", pl: "Obejrzyjcie razem zachód (albo wschód) słońca.", nl: "Kijk samen naar de zonsondergang (of zonsopgang).", sv: "Titta på solnedgången (eller soluppgången) tillsammans.", ja: "ふたりで夕日（それとも朝日）を見よう。", ko: "함께 노을(또는 해돋이)을 봐요." }],
  [1, { en: "Teach me something you're good at in ten minutes.", es: "Enséñame en diez minutos algo que se te dé bien.", pt: "Me ensine em dez minutos algo em que você é bom ou boa.", tr: "İyi olduğun bir şeyi bana on dakikada öğret.", fr: "Apprends-moi en dix minutes un truc pour lequel tu es doué·e.", de: "Bring mir in zehn Minuten etwas bei, das du gut kannst.", it: "Insegnami in dieci minuti una cosa in cui sei bravo o brava.", pl: "Naucz mnie w dziesięć minut czegoś, co dobrze ci wychodzi.", nl: "Leer me in tien minuten iets waar je goed in bent.", sv: "Lär mig något du är bra på på tio minuter.", ja: "得意なことを10分で教えて。", ko: "네가 잘하는 걸 10분 동안 알려 줘." }],
  [0, { en: "What's your favourite memory of us so far?", es: "¿Cuál es tu recuerdo favorito de nosotros hasta ahora?", pt: "Qual é a sua lembrança favorita de nós até agora?", tr: "Şimdiye kadarki en sevdiğin anımız hangisi?", fr: "Quel est ton souvenir préféré de nous jusqu'ici ?", de: "Was ist bisher deine liebste Erinnerung an uns?", it: "Qual è il tuo ricordo preferito di noi finora?", pl: "Jakie jest twoje ulubione wspomnienie o nas?", nl: "Wat is tot nu toe je liefste herinnering aan ons?", sv: "Vilket är ditt favoritminne av oss hittills?", ja: "これまでのふたりで、いちばん好きな思い出は？", ko: "지금까지 우리 추억 중 제일 좋아하는 건?" }],
  [2, { en: "Happy Valentine's Day! Play a game for two tonight and end with a slow dance in the kitchen.", es: "¡Feliz San Valentín! Jugad esta noche a un juego para dos y terminad con un baile lento en la cocina.", pt: "Feliz Dia dos Namorados! Joguem um jogo para dois hoje à noite e terminem com uma dança lenta na cozinha.", tr: "Mutlu Sevgililer Günü! Bu akşam iki kişilik bir oyun oynayın ve mutfakta ağır bir dansla bitirin.", fr: "Joyeuse Saint-Valentin ! Jouez à un jeu à deux ce soir et finissez par un slow dans la cuisine.", de: "Schönen Valentinstag! Spielt heute Abend ein Spiel zu zweit und tanzt zum Schluss einen Blues in der Küche.", it: "Buon San Valentino! Stasera giocate a un gioco per due e finite con un lento in cucina.", pl: "Szczęśliwych Walentynek! Zagrajcie dziś w grę we dwoje i zakończcie wolnym tańcem w kuchni.", nl: "Fijne Valentijnsdag! Speel vanavond een spelletje voor twee en sluit af met een slow in de keuken.", sv: "Glad alla hjärtans dag! Spela ett spel för två i kväll och avsluta med en långsam dans i köket.", ja: "ハッピーバレンタイン！今夜はふたりで遊べるゲームを楽しんで、最後はキッチンでゆっくりダンスをどうぞ。", ko: "해피 밸런타인데이! 오늘 밤 둘이 게임을 하고 부엌에서 슬로 댄스로 마무리해요." }],
];
