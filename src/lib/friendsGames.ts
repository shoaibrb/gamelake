import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { isTableGame, metaOf } from "../games/shared/tableProtocol";

/**
 * The public "games to play with friends online" page (/games-to-play-with-friends-online/, /tr/arkadaslarla-oynanacak-oyunlar/ …):
 * every game with online tables, grouped by how many can play, each card opening the game's invite step (`?play=invite`).
 * Unlike /together/ (noindex, the player's own hub) this page is for search. Segments are each language's main phrase
 * (Ahrefs, 16 Nov 2026: TR "arkadaşlarla oynanacak oyunlar" 5.4K KD 0, ES "juegos para jugar con amigos online" 2.9K,
 * PT "jogos online com amigos" 2.7K KD 13, FR "jeux en ligne entre amis" 2.4K KD 10, IT "giochi online con amici" 1.8K KD 2,
 * DE "online spiele mit freunden" 1.3K KD 1, PL "gry do grania ze znajomymi" 150 KD 0, US 150).
 */
export const friendsSegment: Record<Locale, string> = {
  en: "games-to-play-with-friends-online",
  es: "juegos-para-jugar-con-amigos-online",
  pt: "jogos-online-com-amigos",
  tr: "arkadaslarla-oynanacak-oyunlar",
  fr: "jeux-en-ligne-entre-amis",
  de: "online-spiele-mit-freunden",
  it: "giochi-online-con-amici",
  pl: "gry-do-grania-ze-znajomymi",
  nl: "online-spelletjes-met-vrienden",
  sv: "spel-att-spela-med-vanner-online",
  ja: "tomodachi-to-asobu-online-game",
  ko: "games-to-play-with-friends-online",
};
export const friendsPath = (l: Locale) => localePath(l, `${friendsSegment[l]}/`);
export const friendsAlternates = Object.fromEntries(locales.map((l) => [l, friendsPath(l)])) as Record<Locale, string>;

export type FriendsGame = { game: Game; min: number; max: number };
/** Every listed game with online tables (couples' question games live on their own page). */
export function friendsGames(): FriendsGame[] {
  return games
    .filter((g) => g.category !== "couples")
    .flatMap((g) => {
      if (!isTableGame(g.id)) return [];
      const s = metaOf(g.id).seats;
      return [{ game: g, min: s.min, max: s.max }];
    });
}
/** Party games (5–8), small groups (3–4), one on one (2). */
export function friendsGroups() {
  const all = friendsGames();
  return {
    party: all.filter((f) => f.max >= 5).sort((a, b) => b.max - a.max),
    small: all.filter((f) => f.max >= 3 && f.max <= 4),
    duel: all.filter((f) => f.max === 2),
  };
}
export const friendsGameHref = (l: Locale, g: Game) => localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`) + "?play=invite";

type Words = {
  nav: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: (n: number) => string;
  stepsH2: string;
  steps: [string, string][];
  partyH2: string;
  partyText: string;
  smallH2: string;
  smallText: string;
  duelH2: string;
  duelText: string;
  players: (min: number, max: number) => string;
  faqH2: string;
  faq: [string, string][];
  breadcrumb: string;
};

const range = (min: number, max: number) => (min === max ? `${min}` : `${min}–${max}`);

export const friendsWords: Record<Locale, Words> = {
  en: {
    nav: "Games to play with friends",
    title: "Games to Play With Friends Online: Free, No Download",
    description: "Free games to play with friends online: send a link and play together from any phone or computer. Party games for up to 8, card games and 1v1s. No sign-up.",
    kicker: "FREE · NO DOWNLOAD · NO SIGN-UP",
    h1: "Games to Play With Friends Online",
    intro: (n) => `${n} free games you can play with friends online: pick one, send the link, and everyone joins from their own phone or computer.`,
    stepsH2: "How to play with friends",
    steps: [
      ["Pick a game", "Choose one below and tap it: it opens ready to invite."],
      ["Send the link", "Share the invite in any chat, or read out the 6-character code."],
      ["Play together", "Friends open the link and sit down. Hops fills empty seats, so two of you is enough."],
    ],
    partyH2: "Party games for groups (up to 8)",
    partyText: "Races, drawing and quiz games where the whole group plays at once.",
    smallH2: "Games for 3 or 4 friends",
    smallText: "Card and board games for a small group around the same virtual table.",
    duelH2: "Two-player games (1v1)",
    duelText: "Classic duels to play with one friend online.",
    players: (a, b) => `${range(a, b)} players`,
    faqH2: "Playing with friends online: questions",
    faq: [
      ["How do I play these games with friends online?", "Open a game, tap Play a friend and share the link or code. Your friends open it in their browser and join your table."],
      ["Do my friends need an account or an app?", "No. Everything runs in the browser on phones and computers, with no download and no sign-up."],
      ["What if we don't have enough players?", "Hops, GameLake's bot, takes any empty seats, so you can start a party game with just two people."],
      ["Are these games free?", "Yes, every game is free to play."],
    ],
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos para jugar con amigos",
    title: "Juegos para jugar con amigos online gratis",
    description: "Juegos para jugar con amigos online gratis: envía un enlace y jugad juntos desde el móvil o el ordenador. Juegos de grupo hasta 8, cartas y 1 contra 1.",
    kicker: "GRATIS · SIN DESCARGAS · SIN REGISTRO",
    h1: "Juegos para jugar con amigos online",
    intro: (n) => `${n} juegos gratis para jugar con amigos online: elige uno, envía el enlace y cada uno entra desde su móvil u ordenador.`,
    stepsH2: "Cómo jugar con amigos",
    steps: [
      ["Elige un juego", "Toca uno de abajo: se abre listo para invitar."],
      ["Envía el enlace", "Compártelo en cualquier chat o di en voz alta el código de 6 caracteres."],
      ["Jugad juntos", "Tus amigos abren el enlace y se sientan. Hops ocupa los sitios libres, así que bastáis dos."],
    ],
    partyH2: "Juegos de grupo (hasta 8)",
    partyText: "Carreras, dibujos y preguntas en los que juega todo el grupo a la vez.",
    smallH2: "Juegos para 3 o 4 amigos",
    smallText: "Juegos de cartas y de mesa para un grupo pequeño en la misma mesa virtual.",
    duelH2: "Juegos de dos (1 contra 1)",
    duelText: "Duelos clásicos para jugar online con un amigo.",
    players: (a, b) => `${range(a, b)} jugadores`,
    faqH2: "Jugar con amigos online: preguntas",
    faq: [
      ["¿Cómo juego con amigos online?", "Abre un juego, toca Jugar con un amigo y comparte el enlace o el código. Tus amigos lo abren en el navegador y entran en tu mesa."],
      ["¿Mis amigos necesitan cuenta o app?", "No. Todo funciona en el navegador del móvil o del ordenador, sin descargas ni registro."],
      ["¿Y si no somos suficientes?", "Hops, el bot de GameLake, ocupa los sitios libres, así que podéis empezar un juego de grupo solo dos."],
      ["¿Estos juegos son gratis?", "Sí, todos son gratis."],
    ],
    breadcrumb: "Ruta de navegación",
  },
  pt: {
    nav: "Jogos online com amigos",
    title: "Jogos online com amigos: grátis, sem download",
    description: "Jogos online com amigos grátis: mande um link e joguem juntos pelo celular ou computador. Jogos de grupo para até 8, cartas e 1 contra 1. Sem cadastro.",
    kicker: "GRÁTIS · SEM DOWNLOAD · SEM CADASTRO",
    h1: "Jogos online com amigos",
    intro: (n) => `${n} jogos grátis para jogar com amigos online: escolha um, mande o link e cada um entra pelo próprio celular ou computador.`,
    stepsH2: "Como jogar com amigos",
    steps: [
      ["Escolha um jogo", "Toque num jogo abaixo: ele abre pronto para convidar."],
      ["Mande o link", "Compartilhe o convite em qualquer chat ou fale o código de 6 caracteres."],
      ["Joguem juntos", "Seus amigos abrem o link e escolhem a vaga. O Hops ocupa as vagas livres, então duas pessoas bastam."],
    ],
    partyH2: "Jogos de grupo (até 8)",
    partyText: "Corridas, desenhos e quizzes em que o grupo inteiro joga ao mesmo tempo.",
    smallH2: "Jogos para 3 ou 4 amigos",
    smallText: "Jogos de cartas e de tabuleiro para um grupo pequeno na mesma mesa virtual.",
    duelH2: "Jogos para dois (1 contra 1)",
    duelText: "Duelos clássicos para jogar online com um amigo.",
    players: (a, b) => `${range(a, b)} jogadores`,
    faqH2: "Jogos online com amigos: perguntas",
    faq: [
      ["Como jogar com amigos online?", "Abra um jogo, toque em Jogar com um amigo e compartilhe o link ou o código. Seus amigos abrem no navegador e entram na sua mesa."],
      ["Meus amigos precisam de conta ou app?", "Não. Tudo funciona no navegador do celular ou do computador, sem download e sem cadastro."],
      ["E se não tivermos jogadores suficientes?", "O Hops, o bot do GameLake, ocupa as vagas livres, então dá para começar um jogo de grupo com só duas pessoas."],
      ["Esses jogos são grátis?", "Sim, todos são grátis."],
    ],
    breadcrumb: "Navegação",
  },
  tr: {
    nav: "Arkadaşlarla oynanacak oyunlar",
    title: "Arkadaşlarla oynanacak oyunlar: ücretsiz, online",
    description: "Arkadaşlarla oynanacak ücretsiz online oyunlar: bağlantı gönder, telefondan ya da PC'den birlikte oynayın. 8 kişilik parti oyunları, kart oyunları, 1v1.",
    kicker: "ÜCRETSİZ · İNDİRME YOK · ÜYELİK YOK",
    h1: "Arkadaşlarla oynanacak oyunlar",
    intro: (n) => `Arkadaşlarınla çevrimiçi oynayabileceğin ${n} ücretsiz oyun: birini seç, bağlantıyı gönder, herkes kendi telefonundan ya da bilgisayarından katılsın.`,
    stepsH2: "Arkadaşlarla nasıl oynanır",
    steps: [
      ["Bir oyun seç", "Aşağıdan birine dokun: davet etmeye hazır açılır."],
      ["Bağlantıyı gönder", "Daveti herhangi bir sohbette paylaş ya da 6 karakterlik kodu söyle."],
      ["Birlikte oynayın", "Arkadaşların bağlantıyı açıp yerlerine oturur. Boş yerlerde Hops oynar, yani iki kişi yeter."],
    ],
    partyH2: "Kalabalık gruplar için parti oyunları (8 kişiye kadar)",
    partyText: "Tüm grubun aynı anda oynadığı yarışlar, çizim ve bilgi yarışması oyunları.",
    smallH2: "3 ya da 4 arkadaş için oyunlar",
    smallText: "Aynı sanal masada küçük bir grup için kart ve masa oyunları.",
    duelH2: "İki kişilik oyunlar (1v1)",
    duelText: "Bir arkadaşınla çevrimiçi oynayacağın klasik düellolar.",
    players: (a, b) => `${range(a, b)} oyuncu`,
    faqH2: "Arkadaşlarla online oyun: sorular",
    faq: [
      ["Bu oyunları arkadaşlarımla online nasıl oynarım?", "Bir oyun aç, Arkadaşınla oyna'ya dokun ve bağlantıyı ya da kodu paylaş. Arkadaşların tarayıcıda açıp masana katılır."],
      ["Arkadaşlarımın hesaba ya da uygulamaya ihtiyacı var mı?", "Hayır. Her şey telefonda ya da bilgisayarda tarayıcıda çalışır; indirme ve üyelik yok."],
      ["Yeterli oyuncumuz yoksa?", "GameLake'in botu Hops boş yerleri doldurur; parti oyununa iki kişiyle başlayabilirsiniz."],
      ["Bu oyunlar ücretsiz mi?", "Evet, hepsi ücretsiz."],
    ],
    breadcrumb: "İçerik yolu",
  },
  fr: {
    nav: "Jeux en ligne entre amis",
    title: "Jeux en ligne entre amis : gratuits, sans téléchargement",
    description: "Jeux en ligne entre amis gratuits : envoie un lien et jouez ensemble sur téléphone ou PC. Jeux de groupe jusqu'à 8, cartes et duels. Sans inscription.",
    kicker: "GRATUIT · SANS TÉLÉCHARGEMENT · SANS INSCRIPTION",
    h1: "Jeux en ligne entre amis",
    intro: (n) => `${n} jeux gratuits à jouer en ligne entre amis : choisis-en un, envoie le lien, et chacun rejoint depuis son téléphone ou son ordinateur.`,
    stepsH2: "Comment jouer entre amis",
    steps: [
      ["Choisis un jeu", "Touche un jeu ci-dessous : il s'ouvre prêt à inviter."],
      ["Envoie le lien", "Partage l'invitation dans n'importe quelle conversation ou dicte le code à 6 caractères."],
      ["Jouez ensemble", "Tes amis ouvrent le lien et s'installent. Hops prend les places libres : à deux, ça suffit."],
    ],
    partyH2: "Jeux de groupe (jusqu'à 8)",
    partyText: "Courses, dessin et quiz où tout le groupe joue en même temps.",
    smallH2: "Jeux pour 3 ou 4 amis",
    smallText: "Jeux de cartes et de société pour un petit groupe autour de la même table virtuelle.",
    duelH2: "Jeux à deux (1 contre 1)",
    duelText: "Des duels classiques à jouer en ligne avec un ami.",
    players: (a, b) => `${range(a, b)} joueurs`,
    faqH2: "Jouer en ligne entre amis : questions",
    faq: [
      ["Comment jouer à ces jeux en ligne entre amis ?", "Ouvre un jeu, touche Jouer avec un ami et partage le lien ou le code. Tes amis l'ouvrent dans leur navigateur et rejoignent ta table."],
      ["Mes amis ont-ils besoin d'un compte ou d'une appli ?", "Non. Tout fonctionne dans le navigateur, sur téléphone et ordinateur, sans téléchargement ni inscription."],
      ["Et si on n'est pas assez nombreux ?", "Hops, le bot de GameLake, prend les places libres : vous pouvez lancer un jeu de groupe à deux."],
      ["Ces jeux sont-ils gratuits ?", "Oui, tous les jeux sont gratuits."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "Online-Spiele mit Freunden",
    title: "Online-Spiele mit Freunden: kostenlos, ohne Download",
    description: "Kostenlose Online-Spiele mit Freunden: Link schicken, zusammen am Handy oder PC spielen. Partyspiele für bis zu 8, Kartenspiele, 1 gegen 1. Ohne Anmeldung.",
    kicker: "KOSTENLOS · OHNE DOWNLOAD · OHNE ANMELDUNG",
    h1: "Online-Spiele mit Freunden",
    intro: (n) => `${n} kostenlose Spiele, die du online mit Freunden spielen kannst: eins aussuchen, Link schicken, und alle kommen vom eigenen Handy oder Computer dazu.`,
    stepsH2: "So spielst du mit Freunden",
    steps: [
      ["Spiel aussuchen", "Tipp unten auf ein Spiel: Es öffnet sich bereit zum Einladen."],
      ["Link schicken", "Teil die Einladung in jedem Chat oder sag den 6-stelligen Code an."],
      ["Zusammen spielen", "Deine Freunde öffnen den Link und setzen sich. Hops besetzt freie Plätze, zu zweit reicht also."],
    ],
    partyH2: "Partyspiele für Gruppen (bis zu 8)",
    partyText: "Rennen, Zeichen- und Quizspiele, bei denen die ganze Gruppe gleichzeitig spielt.",
    smallH2: "Spiele für 3 oder 4 Freunde",
    smallText: "Karten- und Brettspiele für eine kleine Runde am selben virtuellen Tisch.",
    duelH2: "Spiele zu zweit (1 gegen 1)",
    duelText: "Klassische Duelle, online mit einem Freund.",
    players: (a, b) => `${range(a, b)} Spieler`,
    faqH2: "Online-Spiele mit Freunden: Fragen",
    faq: [
      ["Wie spiele ich diese Spiele online mit Freunden?", "Öffne ein Spiel, tipp auf Mit Freunden spielen und teil den Link oder Code. Deine Freunde öffnen ihn im Browser und kommen an deinen Tisch."],
      ["Brauchen meine Freunde ein Konto oder eine App?", "Nein. Alles läuft im Browser auf Handy und Computer, ohne Download und ohne Anmeldung."],
      ["Was, wenn wir nicht genug Leute sind?", "Hops, der Bot von GameLake, besetzt freie Plätze, ihr könnt also schon zu zweit ein Partyspiel starten."],
      ["Sind die Spiele kostenlos?", "Ja, alle Spiele sind kostenlos."],
    ],
    breadcrumb: "Brotkrümelnavigation",
  },
  it: {
    nav: "Giochi online con amici",
    title: "Giochi online con amici: gratis, senza download",
    description: "Giochi online con amici gratis: manda un link e giocate insieme da telefono o PC. Giochi di gruppo fino a 8, carte e 1 contro 1. Senza registrazione.",
    kicker: "GRATIS · SENZA DOWNLOAD · SENZA REGISTRAZIONE",
    h1: "Giochi online con amici",
    intro: (n) => `${n} giochi gratis da fare online con gli amici: scegline uno, manda il link e ognuno entra dal proprio telefono o computer.`,
    stepsH2: "Come giocare con gli amici",
    steps: [
      ["Scegli un gioco", "Tocca un gioco qui sotto: si apre pronto per invitare."],
      ["Manda il link", "Condividi l'invito in qualsiasi chat o detta il codice di 6 caratteri."],
      ["Giocate insieme", "I tuoi amici aprono il link e si siedono. Hops occupa i posti liberi, quindi bastate in due."],
    ],
    partyH2: "Giochi di gruppo (fino a 8)",
    partyText: "Gare, disegni e quiz in cui tutto il gruppo gioca nello stesso momento.",
    smallH2: "Giochi per 3 o 4 amici",
    smallText: "Giochi di carte e da tavolo per un piccolo gruppo allo stesso tavolo virtuale.",
    duelH2: "Giochi a due (1 contro 1)",
    duelText: "Sfide classiche da giocare online con un amico.",
    players: (a, b) => `${range(a, b)} giocatori`,
    faqH2: "Giochi online con amici: domande",
    faq: [
      ["Come si gioca online con gli amici?", "Apri un gioco, tocca Sfida un amico e condividi il link o il codice. I tuoi amici lo aprono nel browser ed entrano al tuo tavolo."],
      ["I miei amici hanno bisogno di un account o di un'app?", "No. Tutto funziona nel browser di telefono e computer, senza download e senza registrazione."],
      ["E se non siamo abbastanza?", "Hops, il bot di GameLake, occupa i posti liberi: potete iniziare un gioco di gruppo anche in due."],
      ["Questi giochi sono gratis?", "Sì, sono tutti gratis."],
    ],
    breadcrumb: "Percorso",
  },
  pl: {
    nav: "Gry do grania ze znajomymi",
    title: "Gry do grania ze znajomymi online za darmo",
    description: "Darmowe gry do grania ze znajomymi online: wyślij link i grajcie razem na telefonie lub PC. Gry imprezowe do 8 osób, karciane i 1 na 1. Bez rejestracji.",
    kicker: "ZA DARMO · BEZ POBIERANIA · BEZ REJESTRACJI",
    h1: "Gry do grania ze znajomymi online",
    intro: (n) => `${n} darmowych gier do grania ze znajomymi online: wybierz jedną, wyślij link, a każdy dołączy ze swojego telefonu albo komputera.`,
    stepsH2: "Jak grać ze znajomymi",
    steps: [
      ["Wybierz grę", "Dotknij gry poniżej: otworzy się gotowa do zapraszania."],
      ["Wyślij link", "Udostępnij zaproszenie na dowolnym czacie albo podyktuj 6-znakowy kod."],
      ["Grajcie razem", "Znajomi otwierają link i zajmują miejsca. Wolne miejsca zajmuje Hops, więc wystarczą dwie osoby."],
    ],
    partyH2: "Gry imprezowe dla grup (do 8 osób)",
    partyText: "Wyścigi, rysowanie i quizy, w które gra cała grupa naraz.",
    smallH2: "Gry dla 3 lub 4 znajomych",
    smallText: "Gry karciane i planszowe dla małej grupy przy jednym wirtualnym stole.",
    duelH2: "Gry dla dwojga (1 na 1)",
    duelText: "Klasyczne pojedynki online ze znajomym.",
    players: (a, b) => `${range(a, b)} graczy`,
    faqH2: "Gry ze znajomymi online: pytania",
    faq: [
      ["Jak grać w te gry ze znajomymi online?", "Otwórz grę, dotknij Zagraj ze znajomym i udostępnij link lub kod. Znajomi otwierają go w przeglądarce i dołączają do twojego stołu."],
      ["Czy znajomi potrzebują konta albo aplikacji?", "Nie. Wszystko działa w przeglądarce na telefonie i komputerze, bez pobierania i rejestracji."],
      ["A jeśli jest nas za mało?", "Hops, bot GameLake, zajmuje wolne miejsca, więc grę imprezową zaczniecie nawet we dwoje."],
      ["Czy te gry są darmowe?", "Tak, wszystkie są darmowe."],
    ],
    breadcrumb: "Ścieżka",
  },
  nl: {
    nav: "Spelletjes met vrienden",
    title: "Spelletjes om online met vrienden te spelen: gratis",
    description: "Gratis spelletjes om online met vrienden te spelen: stuur een link en speel samen op elke telefoon of computer. Partyspellen tot 8 spelers, kaartspellen en 1-tegen-1. Geen account.",
    kicker: "GRATIS · GEEN DOWNLOAD · GEEN ACCOUNT",
    h1: "Online spelletjes met vrienden",
    intro: (n) => `${n} gratis spelletjes die je online met vrienden kunt spelen: kies er een, stuur de link en iedereen doet mee vanaf zijn of haar eigen telefoon of computer.`,
    stepsH2: "Zo speel je met vrienden",
    steps: [
      ["Kies een spel", "Kies hieronder een spel en tik erop: het opent klaar om uit te nodigen."],
      ["Stuur de link", "Deel de uitnodiging in een chat, of lees de code van 6 tekens voor."],
      ["Speel samen", "Vrienden openen de link en schuiven aan. Hops vult lege plekken op, dus met z'n tweeën kun je al beginnen."],
    ],
    partyH2: "Partyspellen voor groepen (tot 8)",
    partyText: "Races, tekenspellen en quizzen waarbij de hele groep tegelijk speelt.",
    smallH2: "Spellen voor 3 of 4 vrienden",
    smallText: "Kaart- en bordspellen voor een kleine groep aan dezelfde virtuele tafel.",
    duelH2: "Spellen voor twee spelers (1 tegen 1)",
    duelText: "Klassieke duels om online met één vriend te spelen.",
    players: (a, b) => `${range(a, b)} spelers`,
    faqH2: "Online met vrienden spelen: veelgestelde vragen",
    faq: [
      ["Hoe speel ik deze spelletjes online met vrienden?", "Open een spel, tik op Speel tegen een vriend en deel de link of code. Je vrienden openen die in hun browser en schuiven aan bij jouw tafel."],
      ["Hebben mijn vrienden een account of app nodig?", "Nee. Alles draait in de browser op telefoons en computers, zonder download en zonder account."],
      ["Wat als we niet met genoeg spelers zijn?", "Hops, de bot van GameLake, neemt alle lege plekken in, dus je kunt een partyspel al met twee personen starten."],
      ["Zijn deze spelletjes gratis?", "Ja, alle spellen zijn gratis te spelen."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "Spel att spela med vänner",
    title: "Spela med vänner online: gratis, utan nedladdning",
    description: "Spela med vänner online gratis: skicka en länk och hoppa in från mobil eller dator. Partyspel för upp till 8, kortspel och 1 mot 1. Utan registrering.",
    kicker: "GRATIS · INGEN NEDLADDNING · INGEN REGISTRERING",
    h1: "Spel att spela med vänner online",
    intro: (n) => `${n} gratis spel att spela med vänner online: välj ett, skicka länken så går alla med från sin egen mobil eller dator.`,
    stepsH2: "Så spelar du med vänner",
    steps: [
      ["Välj ett spel", "Tryck på ett av spelen nedan så öppnas det färdigt för inbjudan."],
      ["Skicka länken", "Dela inbjudan i valfri chatt, eller läs upp koden på 6 tecken."],
      ["Spela tillsammans", "Vännerna öppnar länken och slår sig ner. Hops fyller tomma platser, så det räcker att ni är två."],
    ],
    partyH2: "Partyspel för grupper (upp till 8)",
    partyText: "Race, ritspel och quiz där hela gruppen spelar samtidigt.",
    smallH2: "Spel för 3 eller 4 vänner",
    smallText: "Kort- och brädspel för en liten grupp runt samma virtuella bord.",
    duelH2: "Tvåspelarspel (1 mot 1)",
    duelText: "Klassiska dueller att spela med en vän online.",
    players: (a, b) => `${range(a, b)} spelare`,
    faqH2: "Spela med vänner online: vanliga frågor",
    faq: [
      ["Hur spelar jag de här spelen med vänner online?", "Öppna ett spel, tryck på Spela mot en vän och dela länken eller koden. Dina vänner öppnar den i webbläsaren och går med vid ditt bord."],
      ["Behöver mina vänner konto eller app?", "Nej. Allt körs i webbläsaren på mobil och dator, utan nedladdning och utan registrering."],
      ["Vad gör vi om vi är för få spelare?", "Hops, GameLakes bot, tar alla tomma platser, så du kan starta ett partyspel med bara två personer."],
      ["Är spelen gratis?", "Ja, alla spel är gratis att spela."],
    ],
    breadcrumb: "Brödsmulor",
  },
  ja: {
    nav: "友だちと遊べるゲーム",
    title: "友だちとオンラインで遊べるゲーム｜無料・ダウンロード不要",
    description: "友だちとオンラインで遊べる無料ゲーム。リンクを送るだけで、スマホでもパソコンでもいっしょに遊べます。8人までのパーティーゲーム、トランプゲーム、1対1の対戦も。登録不要。",
    kicker: "無料・ダウンロード不要・登録不要",
    h1: "友だちとオンラインで遊べるゲーム",
    intro: (n) => `友だちとオンラインで遊べる無料ゲームが${n}ゲーム。ゲームを選んでリンクを送れば、みんなが自分のスマホやパソコンから参加できます。`,
    stepsH2: "友だちとの遊び方",
    steps: [
      ["ゲームを選ぶ", "下から好きなゲームをタップすると、招待の準備ができた状態で開きます。"],
      ["リンクを送る", "いつものチャットで招待を共有するか、6文字のコードを伝えましょう。"],
      ["いっしょに遊ぶ", "友だちはリンクを開いて席につくだけ。空いた席はHopsが埋めるので、2人いれば始められます。"],
    ],
    partyH2: "グループで盛り上がるパーティーゲーム（最大8人）",
    partyText: "レース、お絵かき、クイズなど、みんなで同時に遊べるゲームです。",
    smallH2: "3〜4人で遊べるゲーム",
    smallText: "同じバーチャルテーブルを少人数で囲んで遊べる、トランプゲームとボードゲームです。",
    duelH2: "2人用ゲーム（1対1）",
    duelText: "友だち1人とオンラインで対戦できる、定番の対決ゲームです。",
    players: (a, b) => `${range(a, b)}人`,
    faqH2: "友だちとオンラインで遊ぶ：よくある質問",
    faq: [
      ["友だちとオンラインで遊ぶにはどうすればいいですか？", "ゲームを開いて「友だちと遊ぶ」をタップし、リンクかコードを共有してください。友だちがブラウザで開けば、同じテーブルに参加できます。"],
      ["友だちもアカウントやアプリが必要ですか？", "いいえ。スマホでもパソコンでもブラウザだけで遊べます。ダウンロードも登録も不要です。"],
      ["人数が足りないときはどうなりますか？", "GameLakeのボットのHopsが空いた席に入るので、2人だけでもパーティーゲームを始められます。"],
      ["ゲームは無料ですか？", "はい、すべてのゲームを無料で遊べます。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "친구와 함께 하는 게임",
    title: "친구와 함께 하는 온라인 게임: 무료, 다운로드 없음",
    description: "친구와 함께 하는 무료 온라인 게임: 링크를 보내고 휴대폰이나 컴퓨터에서 함께 플레이하세요. 최대 8명 파티 게임, 카드 게임, 1대1 게임. 가입 필요 없음.",
    kicker: "무료 · 다운로드 없음 · 가입 없음",
    h1: "친구와 함께 하는 온라인 게임",
    intro: (n) => `친구와 온라인으로 즐기는 무료 게임 ${n}개: 하나 고르고 링크를 보내면 모두 자기 휴대폰이나 컴퓨터로 참여해요.`,
    stepsH2: "친구와 플레이하는 방법",
    steps: [
      ["게임 고르기", "아래에서 하나 골라 누르세요. 바로 초대할 수 있게 열려요."],
      ["링크 보내기", "아무 채팅방에나 초대 링크를 공유하거나 6자리 코드를 불러 주세요."],
      ["함께 플레이하기", "친구가 링크를 열고 자리에 앉으면 돼요. 빈자리는 홉스가 채우니까 둘만 있어도 충분해요."],
    ],
    partyH2: "여럿이 하는 파티 게임 (최대 8명)",
    partyText: "모두가 한꺼번에 즐기는 레이스, 그림, 퀴즈 게임이에요.",
    smallH2: "3~4명이 하는 게임",
    smallText: "같은 가상 테이블에 둘러앉아 소규모로 즐기는 카드 게임과 보드게임이에요.",
    duelH2: "2인용 게임 (1대1)",
    duelText: "친구 한 명과 온라인으로 겨루는 클래식 대결이에요.",
    players: (a, b) => `${range(a, b)}명`,
    faqH2: "친구와 온라인으로 플레이하기: 질문",
    faq: [
      ["친구와 온라인으로 어떻게 플레이하나요?", "게임을 열고 친구와 플레이를 누른 뒤 링크나 코드를 공유하세요. 친구가 브라우저에서 열면 내 테이블에 참여해요."],
      ["친구도 계정이나 앱이 있어야 하나요?", "아니요. 모든 게임이 휴대폰과 컴퓨터 브라우저에서 실행되고, 다운로드도 가입도 필요 없어요."],
      ["인원이 부족하면 어떻게 해요?", "GameLake의 봇 홉스가 빈자리를 채워 줘서 두 명만 있어도 파티 게임을 시작할 수 있어요."],
      ["이 게임들은 무료인가요?", "네, 모든 게임을 무료로 즐길 수 있어요."],
    ],
    breadcrumb: "이동 경로",
  },
};
