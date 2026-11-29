import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { variantById, variantHref, type Variant } from "./variants";

/**
 * The Christmas games page (/christmas-games/, /es/juegos-de-navidad/ …): a seasonal collection that
 * links games and their Christmas pages. Nothing moves out of its own category. The header shows a
 * Christmas link instead of the couples one while the season is on (SEASON_END), and the page stays up
 * all year for search.
 */
export const christmasSegment: Record<Locale, string> = {
  en: "christmas-games",
  es: "juegos-de-navidad",
  pt: "jogos-de-natal",
  tr: "yilbasi-oyunlari",
  fr: "jeux-de-noel",
  de: "weihnachtsspiele",
  it: "giochi-di-natale",
  pl: "gry-swiateczne",
  nl: "kerstspelletjes",
  sv: "julspel",
  ja: "christmas-games",
  ko: "christmas-games",
};
export const christmasPath = (l: Locale) => localePath(l, `${christmasSegment[l]}/`);
export const christmasAlternates = Object.fromEntries(locales.map((l) => [l, christmasPath(l)])) as Record<Locale, string>;

/**
 * The page is up and in the footer all year. The red header pill and the Games-menu tile switch on in the
 * visitor's browser from NAV_START (too early before December), by `seasonScript` marking <html data-xmas>.
 * Builds before SEASON_END render them (hidden until then); builds after it leave them out.
 */
export const NAV_START = "2026-12-01";
export const SEASON_END = "2027-01-07";
export function christmasSeason(d = new Date()): boolean {
  return d.toISOString().slice(0, 10) < SEASON_END;
}
/** Inline <head> script: the visitor's own date decides, so the header turns on without a new build. */
/** From this day to SEASON_END the header's New Year pill (newyear.ts) replaces the Christmas one (<html data-nye>). */
export const NYE_START = "2026-12-26";
export const seasonScript = `(function(){try{var n=new Date(),k=n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2),d=document.documentElement.dataset;if((k>="${NAV_START}"&&k<"${SEASON_END}")||/[?&]xmas=1/.test(location.search))d.xmas="1";if((k>="${NYE_START}"&&k<"${SEASON_END}")||/[?&]nyepill=1/.test(location.search))d.nye="1";var m=k.slice(5),pt=document.documentElement.lang.slice(0,2)==="pt";if((pt?m>="05-20"&&m<="06-13":m>="01-15"&&m<="02-15")||/[?&]season=valentine/.test(location.search))d.val="1"}catch(e){}})();`;

/** An entry is a game or one of its variation pages. */
export type XEntry = { game: Game; variant?: Variant; name: Record<Locale, string> };
function entry(id: string): XEntry | null {
  const v = variantById(id);
  if (v) {
    const game = games.find((g) => g.id === v.parent);
    if (!game) return null;
    return { game, variant: v, name: v.name };
  }
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export function entryHref(l: Locale, e: XEntry): string {
  return e.variant ? variantHref(l, e.variant) : localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);
}

type GroupId = "together" | "puzzles" | "cosy";
export const christmasGroups: { id: GroupId; ids: string[] }[] = [
  { id: "together", ids: ["xmasquiz", "bingo-christmas", "hopsketch-christmas", "xmasquiz-emoji", "bingo-caller", "xmasquiz-movies"] },
  { id: "puzzles", ids: ["wordsearch-christmas", "xmasquiz-riddles", "scramble-christmas", "jigsaw-christmas", "crossword-christmas", "memory"] },
  { id: "cosy", ids: ["minigolf", "solitaire-christmas", "mahjong-christmas", "drift", "chess", "ludo"] },
];
/** The tree's ornaments (labels in `xm.orn`, same order). */
export const ORNAMENTS = ["xmasquiz", "bingo-christmas", "wordsearch-christmas", "hopsketch-christmas", "minigolf", "solitaire-christmas"];
/** The countdown's day: Christmas, or New Year's Day for the Turkish yılbaşı page. */
export const countdownTo = (l: Locale): [number, number] => (l === "tr" ? [0, 1] : [11, 25]);
export const christmasEntries = (ids: string[]) => ids.map(entry).filter((e): e is XEntry => !!e);
export const christmasAll = () => christmasEntries(christmasGroups.flatMap((g) => g.ids));

type Words = {
  nav: string;
  link: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  cta: string;
  /** the hub's Christmas look: hero, countdown, advent calendar, tree ornaments, gift tags, Santa letter */
  xm: { kicker: string; cta2: string; /** the quiz read aloud by a host (opens Read aloud) */ cta3: string; sleeps: string; merry: string; /** 26–31 Dec: days to New Year, then the greeting until 7 Jan */ sleepsNy: string; hny: string; advent: string; adventText: string; adventSoon: string; open: string; orn: string[]; tags: Record<string, string>; dear: string };
  groups: Record<GroupId, { title: string; text: string }>;
  faqH2: string;
  faq: [string, string][];
  guidesH2: string;
  breadcrumb: string;
  count: (n: number) => string;
};

export const christmasWords: Record<Locale, Words> = {
  en: {
    nav: "Christmas games",
    link: "Christmas",
    title: "Christmas Games: Free Online Games for Family",
    description: "Free Christmas games to play online: Christmas quiz and trivia, Christmas bingo, word search, riddles and party games for family, kids and adults.",
    h1: "Christmas games",
    intro: "Free **Christmas games** for the whole family: a Christmas quiz with 130 questions, **Christmas bingo** with printable cards, a drawing game, Christmas word search and riddles. Play on one phone round the table or **online with family** far away. No sign-up, no download.",
    cta: "Start the Christmas Quiz",
    xm: {"kicker": "Free · No sign-up", "cta2": "Play Christmas Bingo", "cta3": "Read the quiz aloud to your group", "sleeps": "Sleeps till Christmas", "merry": "Merry Christmas!", "sleepsNy": "Sleeps till New Year", "hny": "Happy New Year!", "advent": "Advent calendar", "adventText": "A door a day until Christmas Eve, with five new Christmas questions behind each one.", "adventSoon": "The first door opens on 1 December. Want a head start? Today's quiz is ready.", "open": "Open", "orn": ["Quiz", "Bingo", "Word Search", "Drawing", "Mini Golf", "Solitaire"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Printable", "hopsketch-christmas": "2–8 online", "bingo-caller": "For the TV", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Films"}, "dear": "Dear Santa,"},
    groups: {
      together: { title: "Christmas party games", text: "For the family table or a video call: everyone plays at once, online or on one phone." },
      puzzles: { title: "Christmas puzzles and word games", text: "Quiet games for the cosy hours: Christmas words, riddles and pictures." },
      cosy: { title: "Winter favourites", text: "Snowy mini golf, a race on frozen roads and the classics everyone knows." },
    },
    faqH2: "Christmas games: questions",
    faq: [
      ["What are good Christmas games for family?", "Games everyone can join at once work best: a Christmas quiz, Christmas bingo, and a drawing and guessing game. Here they all play on one phone passed round the table, or online so family far away can join."],
      ["What Christmas games can adults play?", "The Christmas Quiz with its movie, song and emoji packs, bingo with real prizes for a line and a full house, and a Christmas word search on Hard are all fun for grown-ups."],
      ["Can we play Christmas games online with family?", "Yes. Christmas Quiz, Bingo and the drawing game have online tables for up to 8 people: send a link and everyone plays from their own phone or computer."],
      ["Are these Christmas games free?", "Yes. Every game is free in the browser on phones, tablets and computers, with no account and no download."],
    ],
    guidesH2: "Christmas guides",
    breadcrumb: "Breadcrumb",
    count: (n) => `${n} games`,
  },
  es: {
    nav: "Juegos de Navidad",
    link: "Navidad",
    title: "Juegos de Navidad gratis online en familia",
    description: "Juegos de Navidad gratis online: quiz navideño, bingo de Navidad, sopa de letras, adivinanzas y juegos de fiesta para niños, adultos y toda la familia.",
    h1: "Juegos de Navidad",
    intro: "**Juegos navideños** gratis para toda la familia: un quiz de Navidad con 130 preguntas, **bingo de Navidad** con cartones para imprimir, un juego de dibujar, sopa de letras y adivinanzas navideñas. Juega pasando el móvil por la mesa u **online con la familia** que está lejos. Sin registro ni descargas.",
    cta: "Empezar el quiz de Navidad",
    xm: {"kicker": "Gratis · Sin registro", "cta2": "Jugar al bingo de Navidad", "cta3": "Leer el quiz en voz alta a tu grupo", "sleeps": "Días para Navidad", "merry": "¡Feliz Navidad!", "sleepsNy": "Días para Año Nuevo", "hny": "¡Feliz Año Nuevo!", "advent": "Calendario de Adviento", "adventText": "Una puerta cada día hasta Nochebuena, con cinco preguntas navideñas nuevas detrás de cada una.", "adventSoon": "La primera puerta se abre el 1 de diciembre. ¿Quieres adelantarte? El quiz de hoy ya está listo.", "open": "Abrir", "orn": ["Quiz", "Bingo", "Sopa de letras", "Dibujar", "Minigolf", "Solitario"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Para imprimir", "hopsketch-christmas": "2–8 online", "bingo-caller": "Para la tele", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Películas"}, "dear": "Querido Papá Noel:"},
    groups: {
      together: { title: "Juegos de Navidad en grupo", text: "Para la mesa o una videollamada: juegan todos a la vez, online o en un móvil." },
      puzzles: { title: "Pasatiempos navideños", text: "Juegos tranquilos para las tardes de invierno: palabras, adivinanzas e imágenes de Navidad." },
      cosy: { title: "Favoritos de invierno", text: "Minigolf nevado, carreras en carreteras heladas y los clásicos de siempre." },
    },
    faqH2: "Juegos de Navidad: preguntas",
    faq: [
      ["¿Qué juegos de Navidad son buenos para jugar en familia?", "Los que permiten jugar a todos a la vez: un quiz navideño, el bingo de Navidad y un juego de dibujar y adivinar. Aquí se juegan pasando un móvil o online con la familia que está lejos."],
      ["¿Qué juegos navideños hay para adultos?", "El quiz de Navidad con sus temas de películas, canciones y emojis, el bingo con premios de línea y bingo, y la sopa de letras navideña en Difícil."],
      ["¿Se puede jugar online en familia?", "Sí. El quiz, el bingo y el juego de dibujar tienen mesas online de hasta 8 personas: envía un enlace y cada uno juega desde su móvil u ordenador."],
      ["¿Son gratis?", "Sí. Todos los juegos son gratis en el navegador del móvil, la tableta o el ordenador, sin cuenta ni descargas."],
    ],
    guidesH2: "Guías de Navidad",
    breadcrumb: "Ruta de navegación",
    count: (n) => `${n} juegos`,
  },
  pt: {
    nav: "Jogos de Natal",
    link: "Natal",
    title: "Jogos e brincadeiras de Natal grátis online",
    description: "Brincadeiras e jogos de Natal grátis online: quiz de Natal, bingo de Natal, caça-palavras, charadas e jogos para família, crianças e adultos.",
    h1: "Jogos e brincadeiras de Natal",
    intro: "**Brincadeiras de Natal** grátis para a família toda: um quiz de Natal com 130 perguntas, **bingo de Natal** com cartelas para imprimir, um jogo de desenhar, caça-palavras e charadas de Natal. Jogue passando o celular pela mesa ou **online com a família** que está longe. Sem cadastro e sem download.",
    cta: "Começar o quiz de Natal",
    xm: {"kicker": "Grátis · Sem cadastro", "cta2": "Jogar bingo de Natal", "cta3": "Ler o quiz em voz alta para o grupo", "sleeps": "Dias até o Natal", "merry": "Feliz Natal!", "sleepsNy": "Dias até o Ano-Novo", "hny": "Feliz Ano-Novo!", "advent": "Calendário do Advento", "adventText": "Uma porta por dia até a véspera de Natal, com cinco perguntas novas de Natal atrás de cada uma.", "adventSoon": "A primeira porta abre em 1º de dezembro. Quer começar antes? O quiz de hoje já está pronto.", "open": "Abrir", "orn": ["Quiz", "Bingo", "Caça-palavras", "Desenho", "Minigolfe", "Paciência"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Para imprimir", "hopsketch-christmas": "2–8 online", "bingo-caller": "Para a TV", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Filmes"}, "dear": "Querido Papai Noel,"},
    groups: {
      together: { title: "Brincadeiras de Natal em grupo", text: "Para a ceia ou uma chamada de vídeo: todos jogam juntos, online ou num celular." },
      puzzles: { title: "Passatempos de Natal", text: "Jogos tranquilos para as tardes de fim de ano: palavras, charadas e imagens de Natal." },
      cosy: { title: "Favoritos de inverno", text: "Minigolfe na neve, corridas em pistas geladas e os clássicos de sempre." },
    },
    faqH2: "Jogos de Natal: perguntas",
    faq: [
      ["Quais são boas brincadeiras de Natal para a família?", "As que todos jogam juntos: um quiz de Natal, o bingo de Natal e um jogo de desenhar e adivinhar. Aqui dá para jogar passando um celular ou online com quem está longe."],
      ["Quais brincadeiras de Natal são para adultos?", "O quiz de Natal com filmes, músicas e emojis, o bingo com prêmios de linha e cartela cheia e o caça-palavras de Natal no Difícil."],
      ["Dá para jogar online com a família?", "Sim. Quiz, bingo e o jogo de desenhar têm mesas online para até 8 pessoas: mande um link e cada um joga do próprio celular ou computador."],
      ["É grátis?", "Sim. Todos os jogos são grátis no navegador do celular, tablet ou computador, sem conta e sem download."],
    ],
    guidesH2: "Guias de Natal",
    breadcrumb: "Navegação",
    count: (n) => `${n} jogos`,
  },
  tr: {
    nav: "Yılbaşı oyunları",
    link: "Yılbaşı",
    title: "Yılbaşı Oyunları: aileyle ücretsiz online oyna",
    description: "Ücretsiz yılbaşı oyunları: online tombala, yılbaşı bilgi yarışması, kelime avı, bilmeceler ve aile, arkadaş ve ofis için parti oyunları.",
    h1: "Yılbaşı oyunları",
    intro: "Tüm aile için ücretsiz **yılbaşı oyunları**: 130 soruluk bilgi yarışması, yazdırılabilir kartlarla **yılbaşı tombalası**, çiz ve tahmin et, kelime avı ve kış bilmeceleri. Telefonu sofrada dolaştırarak ya da uzaktaki aileyle **çevrimiçi** oyna. Üyelik ve indirme yok.",
    cta: "Yarışmayı başlat",
    xm: {"kicker": "Ücretsiz · Üyelik yok", "cta2": "Tombala oyna", "cta3": "Testi grubuna sesli oku", "sleeps": "Yılbaşına kalan gün", "merry": "Mutlu yıllar!", "sleepsNy": "Yılbaşına kalan gün", "hny": "Mutlu yıllar!", "advent": "Aralık takvimi", "adventText": "24 Aralık'a kadar her gün bir kapı, her kapının ardında beş yeni kış sorusu.", "adventSoon": "İlk kapı 1 Aralık'ta açılıyor. Beklemek istemiyor musun? Bugünün yarışması hazır.", "open": "Aç", "orn": ["Yarışma", "Tombala", "Kelime avı", "Çizim", "Mini golf", "Solitaire"], "tags": {"xmasquiz": "2–8 çevrimiçi", "bingo-christmas": "Yazdırılabilir", "hopsketch-christmas": "2–8 çevrimiçi", "bingo-caller": "TV için", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Filmler"}, "dear": "Sevgili Noel Baba,"},
    groups: {
      together: { title: "Yılbaşı parti oyunları", text: "Sofra ya da görüntülü arama için: herkes aynı anda oynar, çevrimiçi ya da tek telefonda." },
      puzzles: { title: "Yılbaşı bulmacaları", text: "Kış akşamları için sakin oyunlar: kelimeler, bilmeceler ve resimler." },
      cosy: { title: "Kış favorileri", text: "Karlı mini golf, buzlu yollarda yarış ve herkesin bildiği klasikler." },
    },
    faqH2: "Yılbaşı oyunları: sorular",
    faq: [
      ["Evde aileyle hangi yılbaşı oyunları oynanır?", "Herkesin aynı anda katılabildiği oyunlar en iyisi: tombala, yılbaşı bilgi yarışması ve çiz ve tahmin et. Burada hepsi tek telefonda ya da uzaktaki aileyle çevrimiçi oynanır."],
      ["Ofis yılbaşı partisi için oyun var mı?", "Evet. Tombala torbası tabloyu TV'de gösterir ve kart yazdırır; bilgi yarışması da 8 kişiye kadar çevrimiçi oynanır."],
      ["Aileyle çevrimiçi oynanabilir mi?", "Evet. Bilgi yarışması, tombala ve çizim oyununun 8 kişilik çevrimiçi masaları var: bağlantıyı gönder, herkes kendi telefonundan katılsın."],
      ["Ücretsiz mi?", "Evet. Tüm oyunlar telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap ve indirme yok."],
    ],
    guidesH2: "Yılbaşı rehberleri",
    breadcrumb: "Sayfa yolu",
    count: (n) => `${n} oyun`,
  },
  fr: {
    nav: "Jeux de Noël",
    link: "Noël",
    title: "Jeux de Noël gratuits en ligne, en famille",
    description: "Jeux de Noël gratuits en ligne : quiz de Noël, loto de Noël, mots mêlés, devinettes et jeux de soirée pour la famille, les enfants et les adultes.",
    h1: "Jeux de Noël",
    intro: "Des **jeux de Noël** gratuits pour toute la famille : un quiz de Noël de 130 questions, un **loto de Noël** avec cartons à imprimer, un jeu de dessin, des mots mêlés et des devinettes de Noël. Jouez en vous passant le téléphone à table ou **en ligne en famille** à distance. Sans inscription ni téléchargement.",
    cta: "Lancer le quiz de Noël",
    xm: {"kicker": "Gratuit · Sans inscription", "cta2": "Jouer au loto de Noël", "cta3": "Lire le quiz à voix haute au groupe", "sleeps": "Jours avant Noël", "merry": "Joyeux Noël !", "sleepsNy": "Jours avant le Nouvel An", "hny": "Bonne année !", "advent": "Calendrier de l'Avent", "adventText": "Une porte par jour jusqu'au réveillon, avec cinq nouvelles questions de Noël derrière chacune.", "adventSoon": "La première porte s'ouvre le 1er décembre. Envie de commencer ? Le quiz du jour est prêt.", "open": "Ouvrir", "orn": ["Quiz", "Loto", "Mots mêlés", "Dessin", "Mini-golf", "Solitaire"], "tags": {"xmasquiz": "2–8 en ligne", "bingo-christmas": "À imprimer", "hopsketch-christmas": "2–8 en ligne", "bingo-caller": "Pour la télé", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Films"}, "dear": "Cher Père Noël,"},
    groups: {
      together: { title: "Jeux de soirée de Noël", text: "Pour la table du réveillon ou un appel vidéo : tout le monde joue en même temps." },
      puzzles: { title: "Casse-tête et jeux de mots de Noël", text: "Des jeux calmes pour les après-midi d'hiver : mots, devinettes et images de Noël." },
      cosy: { title: "Les favoris de l'hiver", text: "Mini-golf enneigé, course sur routes gelées et les grands classiques." },
    },
    faqH2: "Jeux de Noël : questions",
    faq: [
      ["Quels jeux de Noël faire en famille ?", "Ceux où tout le monde joue en même temps : un quiz de Noël, le loto de Noël et un jeu de dessin. Ici, on joue en se passant un téléphone ou en ligne avec la famille éloignée."],
      ["Quels jeux de Noël pour adultes ?", "Le quiz de Noël et ses thèmes films, chansons et emoji, le loto avec quine et carton plein, et les mots mêlés de Noël en Difficile."],
      ["Peut-on jouer en ligne en famille ?", "Oui. Le quiz, le loto et le jeu de dessin ont des tables en ligne jusqu'à 8 : envoyez un lien et chacun joue depuis son téléphone ou son ordinateur."],
      ["Est-ce gratuit ?", "Oui. Tous les jeux sont gratuits dans le navigateur, sur téléphone, tablette et ordinateur, sans compte ni téléchargement."],
    ],
    guidesH2: "Guides de Noël",
    breadcrumb: "Fil d'Ariane",
    count: (n) => `${n} jeux`,
  },
  de: {
    nav: "Weihnachtsspiele",
    link: "Weihnachten",
    title: "Weihnachtsspiele: kostenlos online für Familie",
    description: "Kostenlose Weihnachtsspiele online: Weihnachtsquiz, Weihnachtsbingo, Suchsel, Weihnachtsrätsel und Partyspiele für Familie, Kinder und Erwachsene.",
    h1: "Weihnachtsspiele",
    intro: "Kostenlose **Weihnachtsspiele** für die ganze Familie: ein Weihnachtsquiz mit 130 Fragen, **Weihnachtsbingo** mit Karten zum Ausdrucken, ein Zeichenspiel, ein Weihnachts-Suchsel und Weihnachtsrätsel. Spielt reihum an einem Handy am Tisch oder **online mit der Familie** in der Ferne. Ohne Anmeldung, ohne Download.",
    cta: "Weihnachtsquiz starten",
    xm: {"kicker": "Kostenlos · Ohne Anmeldung", "cta2": "Weihnachtsbingo spielen", "cta3": "Quiz der Runde vorlesen", "sleeps": "Tage bis Weihnachten", "merry": "Frohe Weihnachten!", "sleepsNy": "Tage bis Neujahr", "hny": "Frohes neues Jahr!", "advent": "Adventskalender", "adventText": "Jeden Tag ein Türchen bis Heiligabend, hinter jedem fünf neue Weihnachtsfragen.", "adventSoon": "Das erste Türchen geht am 1. Dezember auf. Schon jetzt loslegen? Das Quiz von heute wartet.", "open": "Öffnen", "orn": ["Quiz", "Bingo", "Suchsel", "Zeichnen", "Minigolf", "Solitär"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Zum Ausdrucken", "hopsketch-christmas": "2–8 online", "bingo-caller": "Für den Fernseher", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Filme"}, "dear": "Lieber Weihnachtsmann,"},
    groups: {
      together: { title: "Weihnachtsspiele für die Familie", text: "Für den Familientisch oder einen Videoanruf: Alle spielen gleichzeitig, online oder an einem Handy." },
      puzzles: { title: "Weihnachtsrätsel und Wortspiele", text: "Ruhige Spiele für gemütliche Stunden: Weihnachtswörter, Rätsel und Bilder." },
      cosy: { title: "Winterlieblinge", text: "Minigolf im Schnee, Rennen auf vereisten Straßen und die Klassiker, die alle kennen." },
    },
    faqH2: "Weihnachtsspiele: Fragen",
    faq: [
      ["Welche Weihnachtsspiele eignen sich für die Familie?", "Spiele, bei denen alle gleichzeitig mitmachen: ein Weihnachtsquiz, Weihnachtsbingo und ein Zeichen- und Ratespiel. Hier spielt ihr reihum an einem Handy oder online mit der Familie in der Ferne."],
      ["Welche Weihnachtsspiele gibt es für Erwachsene?", "Das Weihnachtsquiz mit Film-, Lieder- und Emoji-Paketen, Bingo mit Gewinnen für Reihe und volle Karte und das Weihnachts-Suchsel auf Schwer."],
      ["Kann man online mit der Familie spielen?", "Ja. Quiz, Bingo und das Zeichenspiel haben Online-Tische für bis zu 8 Leute: Link schicken, und jeder spielt am eigenen Handy oder Computer."],
      ["Sind die Spiele kostenlos?", "Ja. Alle Spiele sind kostenlos im Browser auf Handy, Tablet und Computer, ohne Konto und ohne Download."],
    ],
    guidesH2: "Weihnachtsratgeber",
    breadcrumb: "Brotkrumen",
    count: (n) => `${n} Spiele`,
  },
  it: {
    nav: "Giochi di Natale",
    link: "Natale",
    title: "Giochi di Natale gratis online per la famiglia",
    description: "Giochi di Natale gratis online: tombola di Natale, quiz di Natale, cerca parole, indovinelli e giochi da fare a Natale con famiglia, bambini e adulti.",
    h1: "Giochi di Natale",
    intro: "**Giochi di Natale** gratis per tutta la famiglia: la **tombola di Natale** con le cartelle da stampare, un quiz di Natale con 130 domande, un gioco di disegno, il cerca parole e gli indovinelli di Natale. Giocate passandovi il telefono a tavola oppure **online con la famiglia** lontana. Senza registrazione né download.",
    cta: "Inizia il quiz di Natale",
    xm: {"kicker": "Gratis · Senza registrazione", "cta2": "Gioca a tombola", "cta3": "Leggi il quiz ad alta voce al gruppo", "sleeps": "Giorni a Natale", "merry": "Buon Natale!", "sleepsNy": "Giorni a Capodanno", "hny": "Buon anno!", "advent": "Calendario dell'Avvento", "adventText": "Una porta al giorno fino alla Vigilia, con cinque nuove domande di Natale dietro ognuna.", "adventSoon": "La prima porta si apre il 1° dicembre. Vuoi iniziare prima? Il quiz di oggi è pronto.", "open": "Apri", "orn": ["Quiz", "Tombola", "Cerca parole", "Disegno", "Minigolf", "Solitario"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Da stampare", "hopsketch-christmas": "2–8 online", "bingo-caller": "Per la TV", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Film"}, "dear": "Caro Babbo Natale,"},
    groups: {
      together: { title: "Giochi da fare a Natale in compagnia", text: "Per la tavolata o una videochiamata: tutti giocano insieme, online o su un telefono." },
      puzzles: { title: "Passatempi di Natale", text: "Giochi tranquilli per i pomeriggi d'inverno: parole, indovinelli e immagini di Natale." },
      cosy: { title: "I preferiti dell'inverno", text: "Minigolf sulla neve, corse su strade ghiacciate e i classici di sempre." },
    },
    faqH2: "Giochi di Natale: domande",
    faq: [
      ["Quali giochi fare a Natale in famiglia?", "Quelli in cui giocano tutti insieme: la tombola di Natale, un quiz e un gioco di disegno. Qui si gioca passandosi un telefono o online con i parenti lontani."],
      ["Come si fa la tombola di Natale online?", "Apri la Tombola di Natale: puoi giocare online fino a 8 o usare il tabellone in casa, che estrae i numeri, li legge ad alta voce e stampa le cartelle."],
      ["Si può giocare online con la famiglia?", "Sì. Quiz, tombola e gioco di disegno hanno tavoli online fino a 8 persone: manda un link e ognuno gioca dal suo telefono o computer."],
      ["Sono gratis?", "Sì. Tutti i giochi sono gratis nel browser su telefono, tablet e computer, senza account né download."],
    ],
    guidesH2: "Guide di Natale",
    breadcrumb: "Percorso",
    count: (n) => `${n} giochi`,
  },
  pl: {
    nav: "Gry świąteczne",
    link: "Święta",
    title: "Gry świąteczne online za darmo dla rodziny",
    description: "Darmowe gry świąteczne online: quiz świąteczny, bingo świąteczne, puzzle, wykreślanka, zagadki i zabawy na święta dla dzieci, dorosłych i całej rodziny.",
    h1: "Gry świąteczne",
    intro: "Darmowe **gry świąteczne** dla całej rodziny: quiz świąteczny ze 130 pytaniami, **bingo świąteczne** z kartami do druku, gra w rysowanie, wykreślanka i zagadki świąteczne. Grajcie, podając sobie telefon przy stole, albo **online z rodziną** daleko. Bez rejestracji i pobierania.",
    cta: "Zacznij quiz świąteczny",
    xm: {"kicker": "Za darmo · Bez rejestracji", "cta2": "Zagraj w bingo", "cta3": "Przeczytaj quiz na głos grupie", "sleeps": "Dni do świąt", "merry": "Wesołych Świąt!", "sleepsNy": "Dni do Nowego Roku", "hny": "Szczęśliwego Nowego Roku!", "advent": "Kalendarz adwentowy", "adventText": "Jedno okienko dziennie aż do Wigilii, za każdym pięć nowych świątecznych pytań.", "adventSoon": "Pierwsze okienko otwiera się 1 grudnia. Chcesz zacząć wcześniej? Dzisiejszy quiz już czeka.", "open": "Otwórz", "orn": ["Quiz", "Bingo", "Wykreślanka", "Rysowanie", "Minigolf", "Pasjans"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Do druku", "hopsketch-christmas": "2–8 online", "bingo-caller": "Na telewizor", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Filmy"}, "dear": "Drogi Mikołaju,"},
    groups: {
      together: { title: "Zabawy świąteczne w grupie", text: "Na wigilijny stół albo rozmowę wideo: wszyscy grają naraz, online albo na jednym telefonie." },
      puzzles: { title: "Świąteczne łamigłówki", text: "Spokojne gry na zimowe popołudnia: słowa, zagadki i obrazki." },
      cosy: { title: "Zimowe ulubione", text: "Minigolf w śniegu, wyścigi po oblodzonych drogach i klasyki, które wszyscy znają." },
    },
    faqH2: "Gry świąteczne: pytania",
    faq: [
      ["Jakie gry świąteczne dla rodziny?", "Takie, w które wszyscy grają naraz: quiz świąteczny, bingo i gra w rysowanie i zgadywanie. Tutaj gracie na jednym telefonie albo online z rodziną daleko."],
      ["Jakie gry świąteczne dla dorosłych?", "Quiz świąteczny z zestawami o filmach, piosenkach i emoji, bingo z nagrodami za linię i pełną kartę oraz wykreślanka świąteczna na trudnym."],
      ["Czy można grać online z rodziną?", "Tak. Quiz, bingo i gra w rysowanie mają stoły online do 8 osób: wyślij link, a każdy gra na swoim telefonie lub komputerze."],
      ["Czy to jest darmowe?", "Tak. Wszystkie gry są darmowe w przeglądarce na telefonie, tablecie i komputerze, bez konta i pobierania."],
    ],
    guidesH2: "Poradniki świąteczne",
    breadcrumb: "Ścieżka",
    count: (n) => `${n} gier`,
  },
  nl: {
    nav: "Kerstspelletjes",
    link: "Kerst",
    title: "Kerstspelletjes: gratis online spelen met familie",
    description: "Gratis kerstspelletjes om online te spelen: kerstquiz, kerstbingo, woordzoeker, raadsels en partyspellen voor familie, kinderen en volwassenen.",
    h1: "Kerstspelletjes",
    intro: "Gratis **kerstspelletjes** voor het hele gezin: een kerstquiz met 130 vragen, **kerstbingo** met printbare kaarten, een tekenspel, een kerstwoordzoeker en raadsels. Speel met één telefoon rond de tafel of **online met familie** die ver weg woont. Geen aanmelding, geen download.",
    cta: "Start de Kerstquiz",
    xm: {"kicker": "Gratis · Zonder aanmelding", "cta2": "Speel Kerstbingo", "cta3": "Lees de quiz voor aan je groep", "sleeps": "Nachtjes slapen tot Kerst", "merry": "Fijne Kerst!", "sleepsNy": "Nachtjes slapen tot Nieuwjaar", "hny": "Gelukkig Nieuwjaar!", "advent": "Adventskalender", "adventText": "Elke dag een deurtje tot Kerstavond, met achter elk deurtje vijf nieuwe kerstvragen.", "adventSoon": "Het eerste deurtje gaat open op 1 december. Alvast beginnen? De quiz van vandaag staat klaar.", "open": "Open", "orn": ["Quiz", "Bingo", "Woordzoeker", "Tekenen", "Minigolf", "Patience"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Printbaar", "hopsketch-christmas": "2–8 online", "bingo-caller": "Voor op tv", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Films"}, "dear": "Lieve Kerstman,"},
    groups: {
      together: { title: "Kerstpartyspellen", text: "Voor aan de familietafel of in een videogesprek: iedereen speelt tegelijk, online of op één telefoon." },
      puzzles: { title: "Kerstpuzzels en woordspellen", text: "Rustige spellen voor de gezellige uurtjes: kerstwoorden, raadsels en plaatjes." },
      cosy: { title: "Winterfavorieten", text: "Minigolf in de sneeuw, een race over bevroren wegen en de klassiekers die iedereen kent." },
    },
    faqH2: "Kerstspelletjes: veelgestelde vragen",
    faq: [
      ["Welke kerstspelletjes zijn leuk voor de familie?", "Spellen waar iedereen tegelijk aan mee kan doen werken het best: een kerstquiz, kerstbingo en een teken- en raadspel. Je speelt ze hier met één telefoon die rond de tafel gaat, of online zodat familie die ver weg woont kan meedoen."],
      ["Welke kerstspelletjes kunnen volwassenen spelen?", "De Kerstquiz met zijn film-, muziek- en emojipakketten, bingo met echte prijzen voor een rij en een volle kaart, en een kerstwoordzoeker op Moeilijk zijn ook leuk voor volwassenen."],
      ["Kunnen we online kerstspelletjes spelen met familie?", "Ja. De Kerstquiz, Bingo en het tekenspel hebben online tafels voor maximaal 8 personen: stuur een link en iedereen speelt vanaf de eigen telefoon of computer."],
      ["Zijn deze kerstspelletjes gratis?", "Ja. Elk spel is gratis in de browser op telefoon, tablet en computer, zonder account en zonder download."],
    ],
    guidesH2: "Uitleg voor Kerst",
    breadcrumb: "Kruimelpad",
    count: (n) => `${n} ${n === 1 ? "spel" : "spellen"}`,
  },
  sv: {
    nav: "Julspel",
    link: "Jul",
    title: "Julspel: gratis onlinespel för hela familjen",
    description: "Gratis julspel att spela online: julquiz, julbingo, ordletare, gåtor och sällskapsspel för familjen, barn och vuxna.",
    h1: "Julspel",
    intro: "Gratis **julspel** för hela familjen: ett julquiz med 130 frågor, **julbingo** med utskrivbara kort, ett ritspel, julordletare och gåtor. Spela på en mobil runt bordet eller **online med familjen** som bor långt bort. Ingen registrering, ingen nedladdning.",
    cta: "Starta julquizet",
    xm: {"kicker": "Gratis · Ingen registrering", "cta2": "Spela julbingo", "cta3": "Läs quizet högt för gruppen", "sleeps": "Nätter till jul", "merry": "God jul!", "sleepsNy": "Nätter till nyår", "hny": "Gott nytt år!", "advent": "Adventskalender", "adventText": "En lucka om dagen fram till julafton, med fem nya julfrågor bakom varje lucka.", "adventSoon": "Första luckan öppnas den 1 december. Vill du ha ett försprång? Dagens quiz är redo.", "open": "Öppna", "orn": ["Quiz", "Bingo", "Ordletare", "Ritspel", "Minigolf", "Patiens"], "tags": {"xmasquiz": "2–8 online", "bingo-christmas": "Utskrivbar", "hopsketch-christmas": "2–8 online", "bingo-caller": "För tv:n", "xmasquiz-emoji": "Emoji", "xmasquiz-movies": "Filmer"}, "dear": "Kära tomten,"},
    groups: {
      together: { title: "Julspel för sällskapet", text: "För familjebordet eller videosamtalet: alla spelar samtidigt, online eller på en mobil." },
      puzzles: { title: "Julpussel och ordspel", text: "Lugna spel för myskvällarna: juliga ord, gåtor och bilder." },
      cosy: { title: "Vinterfavoriter", text: "Minigolf i snö, ett race på frusna vägar och klassikerna som alla kan." },
    },
    faqH2: "Julspel: vanliga frågor",
    faq: [
      ["Vilka julspel passar bra för familjen?", "Spel som alla kan vara med i samtidigt fungerar bäst: ett julquiz, julbingo och ett ritspel där man gissar. Här spelar alla på en mobil som skickas runt bordet, eller online så att familjen som bor långt bort kan haka på."],
      ["Vilka julspel kan vuxna spela?", "Julquizet med filmer, låtar och emoji, bingo med riktiga priser för rad och full bricka, och en julordletare på Svår är kul även för vuxna."],
      ["Kan vi spela julspel online med familjen?", "Ja. Julquiz, Bingo och ritspelet har onlinebord för upp till 8 personer: skicka en länk så spelar alla från sin egen mobil eller dator."],
      ["Är de här julspelen gratis?", "Ja. Alla spel är gratis i webbläsaren på mobil, surfplatta och dator, utan konto och utan nedladdning."],
    ],
    guidesH2: "Julguider",
    breadcrumb: "Brödsmulor",
    count: (n) => `${n} spel`,
  },
  ja: {
    nav: "クリスマスゲーム",
    link: "クリスマス",
    title: "クリスマスゲーム：家族で遊べる無料オンラインゲーム",
    description: "オンラインで遊べる無料のクリスマスゲーム。クリスマスクイズ、クリスマスビンゴ、ことば探し、なぞなぞ、パーティーゲームを家族や子ども、大人みんなで。",
    h1: "クリスマスゲーム",
    intro: "家族みんなで遊べる無料の**クリスマスゲーム**：130問のクリスマスクイズ、印刷できるカード付きの**クリスマスビンゴ**、お絵かきゲーム、クリスマスのことば探し、なぞなぞ。スマホ1台をみんなで回して遊んだり、離れて暮らす家族と**オンライン**で遊んだりできます。登録もダウンロードも不要です。",
    cta: "クリスマスクイズを始める",
    xm: {"kicker": "無料 · 登録不要", "cta2": "クリスマスビンゴを遊ぶ", "cta3": "みんなにクイズを読み上げる", "sleeps": "クリスマスまでの日数", "merry": "メリークリスマス！", "sleepsNy": "新年までの日数", "hny": "あけましておめでとう！", "advent": "アドベントカレンダー", "adventText": "クリスマスイブまで毎日ひとつずつ扉が開き、その奥に新しいクリスマスの問題が5問ずつ待っています。", "adventSoon": "最初の扉は12月1日に開きます。先取りしたい人は、今日のクイズへどうぞ。", "open": "開ける", "orn": ["クイズ", "ビンゴ", "ことば探し", "お絵かき", "ミニゴルフ", "ソリティア"], "tags": {"xmasquiz": "2〜8人オンライン", "bingo-christmas": "印刷OK", "hopsketch-christmas": "2〜8人オンライン", "bingo-caller": "テレビ用", "xmasquiz-emoji": "絵文字", "xmasquiz-movies": "映画"}, "dear": "サンタさんへ"},
    groups: {
      together: { title: "クリスマスパーティーゲーム", text: "家族の食卓やビデオ通話にぴったり。オンラインでも、スマホ1台でも、みんな同時に遊べます。" },
      puzzles: { title: "クリスマスのパズルと言葉遊び", text: "のんびり過ごす時間に。クリスマスの言葉、なぞなぞ、絵のゲームです。" },
      cosy: { title: "冬の人気ゲーム", text: "雪景色のミニゴルフ、凍った道のレース、みんなが知っている定番ゲーム。" },
    },
    faqH2: "クリスマスゲームのよくある質問",
    faq: [
      ["家族で遊べるクリスマスゲームのおすすめは？", "みんなが同時に参加できるゲームがおすすめです。クリスマスクイズ、クリスマスビンゴ、お絵かきクイズなどがあり、スマホ1台を回して遊ぶことも、離れた家族とオンラインで遊ぶこともできます。"],
      ["大人向けのクリスマスゲームはありますか？", "映画・音楽・絵文字のパックがあるクリスマスクイズ、1列そろいと全部そろいで賞品を用意して盛り上がれるビンゴ、むずかしいレベルのクリスマスことば探しは、大人にもぴったりです。"],
      ["家族とオンラインでクリスマスゲームを遊べますか？", "はい。クリスマスクイズ、ビンゴ、お絵かきクイズは最大8人までのオンラインテーブルがあります。リンクを送れば、みんなが自分のスマホやパソコンから参加できます。"],
      ["このクリスマスゲームは無料ですか？", "はい。スマホ、タブレット、パソコンのブラウザで、すべてのゲームを無料で遊べます。アカウント登録もダウンロードも不要です。"],
    ],
    guidesH2: "クリスマスの攻略ガイド",
    breadcrumb: "パンくずリスト",
    count: (n) => `${n}ゲーム`,
  },
  ko: {
    nav: "크리스마스 게임",
    link: "크리스마스",
    title: "크리스마스 게임: 가족과 함께하는 무료 온라인 게임",
    description: "온라인으로 즐기는 무료 크리스마스 게임: 크리스마스 퀴즈와 상식, 크리스마스 빙고, 단어 찾기, 수수께끼, 가족·아이·어른을 위한 파티 게임.",
    h1: "크리스마스 게임",
    intro: "온 가족을 위한 무료 **크리스마스 게임**: 130문제짜리 크리스마스 퀴즈, 인쇄용 카드가 있는 **크리스마스 빙고**, 그림 게임, 크리스마스 단어 찾기와 수수께끼가 있어요. 식탁에 둘러앉아 휴대폰 하나로 하거나, 멀리 있는 **가족과 온라인으로** 함께하세요. 가입도 다운로드도 필요 없어요.",
    cta: "크리스마스 퀴즈 시작",
    xm: {"kicker": "무료 · 가입 없음", "cta2": "크리스마스 빙고 하기", "cta3": "모두에게 퀴즈 읽어 주기", "sleeps": "크리스마스까지", "merry": "메리 크리스마스!", "sleepsNy": "새해까지", "hny": "새해 복 많이 받으세요!", "advent": "어드벤트 캘린더", "adventText": "크리스마스이브까지 하루에 문 하나, 문마다 새로운 크리스마스 문제 다섯 개가 숨어 있어요.", "adventSoon": "첫 번째 문은 12월 1일에 열려요. 미리 해 보고 싶나요? 오늘의 퀴즈가 준비돼 있어요.", "open": "열기", "orn": ["퀴즈", "빙고", "단어 찾기", "그림", "미니 골프", "솔리테어"], "tags": {"xmasquiz": "2–8명 온라인", "bingo-christmas": "인쇄 가능", "hopsketch-christmas": "2–8명 온라인", "bingo-caller": "TV용", "xmasquiz-emoji": "이모지", "xmasquiz-movies": "영화"}, "dear": "산타 할아버지께,"},
    groups: {
      together: { title: "크리스마스 파티 게임", text: "가족 식탁이나 영상 통화에서: 온라인이든 휴대폰 하나든 모두 함께 즐겨요." },
      puzzles: { title: "크리스마스 퍼즐과 단어 게임", text: "포근한 시간을 위한 조용한 게임: 크리스마스 단어, 수수께끼, 그림." },
      cosy: { title: "겨울 인기 게임", text: "눈 덮인 미니 골프, 얼어붙은 길 위의 레이스, 누구나 아는 고전 게임." },
    },
    faqH2: "크리스마스 게임: 질문",
    faq: [
      ["가족과 하기 좋은 크리스마스 게임은 뭐가 있나요?", "모두 한꺼번에 참여할 수 있는 게임이 가장 좋아요: 크리스마스 퀴즈, 크리스마스 빙고, 그림 그리고 맞히는 게임. 여기서는 모두 휴대폰 하나를 돌려 가며 하거나, 멀리 있는 가족도 온라인으로 함께할 수 있어요."],
      ["어른들이 할 만한 크리스마스 게임은 뭐가 있나요?", "영화·노래·이모지 팩이 있는 크리스마스 퀴즈, 한 줄과 빙고판 완성에 진짜 상품을 걸 수 있는 빙고, 어려움 난이도의 크리스마스 단어 찾기 모두 어른들도 재미있게 즐겨요."],
      ["가족과 온라인으로 크리스마스 게임을 할 수 있나요?", "네. 크리스마스 퀴즈, 빙고, 그림 게임에는 최대 8명이 함께하는 온라인 테이블이 있어요: 링크를 보내면 모두 각자 휴대폰이나 컴퓨터로 참여해요."],
      ["이 크리스마스 게임은 무료인가요?", "네. 모든 게임은 휴대폰, 태블릿, 컴퓨터의 브라우저에서 무료로 할 수 있고, 계정도 다운로드도 필요 없어요."],
    ],
    guidesH2: "크리스마스 가이드",
    breadcrumb: "탐색 경로",
    count: (n) => `게임 ${n}개`,
  },
};
