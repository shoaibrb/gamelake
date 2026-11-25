import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { LOCAL_PLAY } from "./localPlay";
import { isTableGame } from "../games/shared/tableProtocol";

/**
 * The two-player / co-op games page (/2-player-games/, /tr/iki-kisilik-oyunlar/ …): co-op games first, then games two can play
 * on one screen, then online duels. In every language; each market's term (Ahrefs, 21 Nov 2026):
 * US "2 player games" 258K KD 72, TR "iki kişilik oyunlar" 67K KD 0, BR "jogos cooperativos" 7.0K KD 0, PL "gry dla 2 osób"
 * 4.8K KD 0, ES "juegos cooperativos" 3.6K KD 19, KR "2인용 게임" 3.3K, JP "協力ゲーム" 2.5K, DE "spiele für 2" 2.1K KD 0,
 * FR "jeux coop" 2.1K KD 0, SE "spel för två" 1.0K, IT "giochi per due" 1.1K KD 0 (23 Nov 2026; "giochi cooperativi" 400). NL
 * "spelletjes voor 2" 300 (NL searches the English "2 player games" 8.9K, so its title carries it): built anyway (Shoaib,
 * 23 Nov 2026: the 900 rule picks the games we make; a hub of games we already have goes in every language).
 * pt/es/fr/ja lead with co-op (their term), the others with "for two".
 */
export const twoSegment: Partial<Record<Locale, string>> = {
  en: "2-player-games",
  tr: "iki-kisilik-oyunlar",
  pt: "jogos-cooperativos",
  es: "juegos-cooperativos",
  pl: "gry-dla-2-osob",
  de: "spiele-fuer-2",
  fr: "jeux-coop",
  it: "giochi-per-due",
  nl: "spelletjes-voor-2",
  sv: "spel-for-tva",
  ja: "kyoryoku-game",
  ko: "2-player-games",
};
export const twoLocales = locales.filter((l) => twoSegment[l]);
export const twoPath = (l: Locale) => (twoSegment[l] ? localePath(l, `${twoSegment[l]}/`) : undefined);
export const twoAlternates = Object.fromEntries(twoLocales.map((l) => [l, twoPath(l)!])) as Partial<Record<Locale, string>>;
/** The language switcher: this page where it exists, else the friends page's language home. */
export const twoSwitcher = () => Object.fromEntries(locales.map((l) => [l, twoPath(l) ?? localePath(l)])) as Record<Locale, string>;

/** Co-op: two friends on the same side, against the level. */
const COOP = ["threelegged", "huddleup", "cindercove", "heartstring", "seesaw", "duet", "escaperoom"];
/** On one screen (one keyboard, one phone or taking turns). */
const LOCAL = ["airhockey", "pingpong", "connect4", "tictactoe", "dotsandboxes", "wordchain", "wordtiles", "hangman", "memory", "ludo", "yutnori", "chinesecheckers", "yatzy", "farkle", "shutthebox", "wordquad"];
/** Online one on one. */
const DUEL = ["chess", "pool", "penalty", "battleship", "stickragdoll", "tabletennis", "checkers", "backgammon", "reversi", "isolation", "gomoku", "mancala", "morris", "dominoes", "cribbage", "janggi", "karuta", "truco"];

export type TwoGame = { game: Game; online: boolean; local: boolean };
const pick = (ids: string[]): TwoGame[] =>
  ids.flatMap((id) => {
    const game = games.find((g) => g.id === id);
    return game ? [{ game, online: isTableGame(id), local: LOCAL_PLAY.has(id) }] : [];
  });
export function twoGroups() {
  return { coop: pick(COOP), local: pick(LOCAL), duel: pick(DUEL) };
}
/** Online duels open on the invite step; the others open on their own start card (one screen or online). */
export const twoGameHref = (l: Locale, g: Game, invite: boolean) =>
  localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`) + (invite ? "?play=invite" : "");

type Words = {
  nav: string;
  title: string;
  description: string;
  h1: string;
  intro: (n: number) => string;
  coopH2: string;
  coopText: string;
  localH2: string;
  localText: string;
  duelH2: string;
  duelText: string;
  /** chips on the cards */
  online: string;
  local: string;
  faqH2: string;
  faq: [string, string][];
  breadcrumb: string;
};

export const twoWords: Partial<Record<Locale, Words>> = {
  en: {
    nav: "2 player games",
    title: "2 Player Games: Free Co-op and 1v1 Games Online",
    description: "Free 2 player games in your browser: co-op platformers, games for two on one screen and online 1v1 duels. Play on one keyboard, one phone or two devices. No download.",
    h1: "2 Player Games",
    intro: (n) => `${n} free games for two: team up in co-op levels, share one keyboard or phone, or send a friend a link and play 1v1 from your own devices.`,
    coopH2: "Co-op games for two",
    coopText: "You're on the same side: every level needs both of you, so talk it through.",
    localH2: "Two players on one screen",
    localText: "One keyboard, one phone or one tablet: sit side by side or pass it over.",
    duelH2: "Online 1v1 games",
    duelText: "Classic duels to play against a friend on two devices.",
    online: "Online",
    local: "One screen",
    faqH2: "2 player games: questions",
    faq: [
      ["Can two people play on one computer?", "Yes. The co-op games and the games under Two players on one screen split the keyboard (WASD and the arrow keys) or the screen, so you both play at once."],
      ["How do I play 2 player games online with a friend?", "Open a game marked Online, tap Play a friend and send the link or the 6-character code. Your friend opens it in their browser and sits down at your table."],
      ["What are the best co-op games for two?", "Cinder Cove (fire and water), Heartstring (two lanterns on one string), Seesaw, Duet Rhythm and the escape room for two are all built for pairs, with levels you can only finish together."],
      ["Are these games free?", "Yes. Every game is free, with no download and no sign-up."],
    ],
    breadcrumb: "Breadcrumb",
  },
  tr: {
    nav: "İki kişilik oyunlar",
    // Ahrefs TR 25 Nov 2026: iki kişilik oyunlar 67K KD 0 (parent topic), 2 kişilik oyunlar 40K KD 0: the title carries both spellings
    title: "İki Kişilik Oyunlar: Ücretsiz 2 Kişilik Oyunlar",
    description: "Ücretsiz 2 kişilik oyunlar: ortak platform oyunları, tek ekranda iki kişilik oyunlar ve online 1v1 düellolar. Tek klavye, tek telefon ya da iki cihaz. İndirme yok.",
    h1: "İki Kişilik Oyunlar",
    intro: (n) => `${n} ücretsiz 2 kişilik oyun: ortak bölümlerde takım olun, tek klavyeyi ya da telefonu paylaşın veya arkadaşına bir bağlantı gönderip kendi cihazlarınızdan 1v1 oynayın.`,
    coopH2: "İki kişilik ortak oyunlar",
    coopText: "Aynı taraftasınız: her bölüm ikinizi de istiyor, o yüzden konuşarak oynayın.",
    localH2: "Tek ekranda iki kişi",
    localText: "Tek klavye, tek telefon ya da tek tablet: yan yana oturun veya sırayla oynayın.",
    duelH2: "Çevrimiçi 1v1 oyunlar",
    duelText: "Bir arkadaşınla iki cihazdan oynayabileceğin klasik düellolar.",
    online: "Çevrimiçi",
    local: "Tek ekran",
    faqH2: "İki kişilik oyunlar: sorular",
    faq: [
      ["İki kişi aynı bilgisayarda oynayabilir mi?", "Evet. Ortak oyunlar ve tek ekran oyunları klavyeyi (WASD ve ok tuşları) ya da ekranı ikiye böler, böylece ikiniz aynı anda oynarsınız."],
      ["İki kişilik oyunları arkadaşımla çevrimiçi nasıl oynarım?", "Çevrimiçi yazan bir oyunu aç, Arkadaşınla oyna'ya dokun ve bağlantıyı ya da 6 karakterlik kodu gönder. Arkadaşın tarayıcısında açıp masana oturur."],
      ["En iyi iki kişilik ortak oyunlar hangileri?", "Cinder Cove (ateş ve su), Heartstring (tek ipe bağlı iki fener), Seesaw, Duet Rhythm ve iki kişilik kaçış odası; hepsi ancak birlikte bitirebileceğiniz bölümlerle çiftler için yapıldı."],
      ["Bu oyunlar ücretsiz mi?", "Evet. Tüm oyunlar ücretsiz; indirme ve kayıt gerekmez."],
    ],
    breadcrumb: "Sayfa yolu",
  },
  pt: {
    nav: "Jogos cooperativos",
    title: "Jogos Cooperativos Online Grátis para 2 Jogadores",
    description: "Jogos cooperativos grátis no navegador: plataforma em dupla, jogos para dois na mesma tela e duelos 1 contra 1 online. Um teclado, um celular ou dois aparelhos. Sem download.",
    h1: "Jogos cooperativos online",
    intro: (n) => `${n} jogos grátis para dois: façam equipe em fases cooperativas, dividam um teclado ou celular, ou mande um link para um amigo e joguem 1 contra 1 cada um no seu aparelho.`,
    coopH2: "Jogos cooperativos para dois",
    coopText: "Vocês estão do mesmo lado: cada fase precisa dos dois, então conversem.",
    localH2: "Dois jogadores na mesma tela",
    localText: "Um teclado, um celular ou um tablet: sentem lado a lado ou passem a vez.",
    duelH2: "Jogos 1 contra 1 online",
    duelText: "Duelos clássicos para jogar contra um amigo em dois aparelhos.",
    online: "Online",
    local: "Mesma tela",
    faqH2: "Jogos cooperativos: perguntas",
    faq: [
      ["Duas pessoas podem jogar no mesmo computador?", "Sim. Os jogos cooperativos e os da mesma tela dividem o teclado (WASD e as setas) ou a tela, e vocês jogam ao mesmo tempo."],
      ["Como jogo online com um amigo?", "Abra um jogo marcado como Online, toque em Jogar com um amigo e mande o link ou o código de 6 caracteres. Seu amigo abre no navegador e senta na sua mesa."],
      ["Quais são os melhores jogos cooperativos para dois?", "Cinder Cove (fogo e água), Heartstring (duas lanternas presas a um fio), Seesaw, Duet Rhythm e a sala de fuga para dois foram feitos para duplas, com fases que só se terminam juntos."],
      ["Os jogos são grátis?", "Sim. Todos são grátis, sem download e sem cadastro."],
    ],
    breadcrumb: "Navegação",
  },
  es: {
    nav: "Juegos cooperativos",
    title: "Juegos Cooperativos Online Gratis para 2 Jugadores",
    description: "Juegos cooperativos gratis en el navegador: plataformas a dúo, juegos para dos en la misma pantalla y duelos 1 contra 1 online. Un teclado, un móvil o dos dispositivos. Sin descargas.",
    h1: "Juegos cooperativos online",
    intro: (n) => `${n} juegos gratis para dos: formad equipo en niveles cooperativos, compartid un teclado o un móvil, o envía un enlace a un amigo y jugad 1 contra 1 cada uno desde su dispositivo.`,
    coopH2: "Juegos cooperativos para dos",
    coopText: "Estáis en el mismo bando: cada nivel os necesita a los dos, así que habladlo.",
    localH2: "Dos jugadores en la misma pantalla",
    localText: "Un teclado, un móvil o una tableta: sentaos juntos o pasaos el turno.",
    duelH2: "Juegos 1 contra 1 online",
    duelText: "Duelos clásicos para jugar contra un amigo en dos dispositivos.",
    online: "Online",
    local: "Misma pantalla",
    faqH2: "Juegos cooperativos: preguntas",
    faq: [
      ["¿Pueden jugar dos personas en el mismo ordenador?", "Sí. Los juegos cooperativos y los de la misma pantalla reparten el teclado (WASD y las flechas) o la pantalla, así que jugáis a la vez."],
      ["¿Cómo juego online con un amigo?", "Abre un juego marcado como Online, toca Jugar con un amigo y envía el enlace o el código de 6 caracteres. Tu amigo lo abre en el navegador y se sienta en tu mesa."],
      ["¿Cuáles son los mejores juegos cooperativos para dos?", "Cinder Cove (fuego y agua), Heartstring (dos farolillos atados a un hilo), Seesaw, Duet Rhythm y la sala de escape para dos están hechos para parejas, con niveles que solo se superan juntos."],
      ["¿Son gratis?", "Sí. Todos son gratis, sin descargas ni registro."],
    ],
    breadcrumb: "Ruta de navegación",
  },
  pl: {
    nav: "Gry dla 2 osób",
    title: "Gry dla 2 Osób: Darmowe Gry Kooperacyjne i 1 na 1",
    description: "Darmowe gry dla 2 osób w przeglądarce: platformówki w kooperacji, gry dla dwojga na jednym ekranie i pojedynki 1 na 1 online. Jedna klawiatura, jeden telefon albo dwa urządzenia.",
    h1: "Gry dla 2 osób",
    intro: (n) => `${n} darmowych gier dla dwojga: grajcie razem w poziomach kooperacji, dzielcie jedną klawiaturę lub telefon albo wyślij znajomemu link i grajcie 1 na 1 na swoich urządzeniach.`,
    coopH2: "Gry kooperacyjne dla dwojga",
    coopText: "Jesteście po tej samej stronie: każdy poziom wymaga was obojga, więc rozmawiajcie.",
    localH2: "Dwóch graczy na jednym ekranie",
    localText: "Jedna klawiatura, jeden telefon albo tablet: usiądźcie obok siebie lub podawajcie sobie urządzenie.",
    duelH2: "Gry 1 na 1 online",
    duelText: "Klasyczne pojedynki ze znajomym na dwóch urządzeniach.",
    online: "Online",
    local: "Jeden ekran",
    faqH2: "Gry dla 2 osób: pytania",
    faq: [
      ["Czy dwie osoby mogą grać na jednym komputerze?", "Tak. Gry kooperacyjne i gry na jednym ekranie dzielą klawiaturę (WASD i strzałki) albo ekran, więc gracie jednocześnie."],
      ["Jak grać online ze znajomym?", "Otwórz grę oznaczoną Online, dotknij Zagraj ze znajomym i wyślij link albo 6-znakowy kod. Znajomy otwiera go w przeglądarce i siada przy twoim stole."],
      ["Jakie są najlepsze gry kooperacyjne dla dwojga?", "Cinder Cove (ogień i woda), Heartstring (dwa lampiony na jednej nici), Seesaw, Duet Rhythm i escape room dla dwojga powstały dla par: ich poziomy da się skończyć tylko razem."],
      ["Czy te gry są darmowe?", "Tak. Wszystkie są darmowe, bez pobierania i bez rejestracji."],
    ],
    breadcrumb: "Ścieżka nawigacji",
  },
  de: {
    nav: "Spiele für 2",
    title: "Spiele für 2: Kostenlose Koop- und 1-gegen-1-Spiele",
    description: "Kostenlose Spiele für 2 im Browser: Koop-Jump-’n’-Runs, Spiele zu zweit an einem Bildschirm und Online-Duelle 1 gegen 1. Eine Tastatur, ein Handy oder zwei Geräte. Kein Download.",
    h1: "Spiele für 2",
    intro: (n) => `${n} kostenlose Spiele zu zweit: Spielt Koop-Level als Team, teilt euch eine Tastatur oder ein Handy, oder schick einem Freund einen Link und spielt 1 gegen 1 auf euren eigenen Geräten.`,
    coopH2: "Koop-Spiele zu zweit",
    coopText: "Ihr seid im selben Team: Jedes Level braucht euch beide, also sprecht euch ab.",
    localH2: "Zu zweit an einem Bildschirm",
    localText: "Eine Tastatur, ein Handy oder ein Tablet: setzt euch nebeneinander oder gebt es weiter.",
    duelH2: "Online-Spiele 1 gegen 1",
    duelText: "Klassische Duelle gegen einen Freund auf zwei Geräten.",
    online: "Online",
    local: "Ein Bildschirm",
    faqH2: "Spiele für 2: Fragen",
    faq: [
      ["Können zwei an einem Computer spielen?", "Ja. Die Koop-Spiele und die Spiele für einen Bildschirm teilen die Tastatur (WASD und Pfeiltasten) oder den Bildschirm, so spielt ihr gleichzeitig."],
      ["Wie spiele ich online mit einem Freund?", "Öffne ein Spiel mit Online, tippe auf Mit Freund spielen und schick den Link oder den 6-stelligen Code. Dein Freund öffnet ihn im Browser und setzt sich an deinen Tisch."],
      ["Was sind die besten Koop-Spiele zu zweit?", "Cinder Cove (Feuer und Wasser), Heartstring (zwei Laternen an einem Faden), Seesaw, Duet Rhythm und der Escape Room für zwei sind für Paare gemacht: Ihre Level schafft ihr nur zusammen."],
      ["Sind die Spiele kostenlos?", "Ja. Alle Spiele sind kostenlos, ohne Download und ohne Anmeldung."],
    ],
    breadcrumb: "Brotkrümelnavigation",
  },
  fr: {
    nav: "Jeux coop",
    title: "Jeux Coop en Ligne Gratuits à 2 Joueurs",
    description: "Jeux coop gratuits dans le navigateur : plateformes en duo, jeux à deux sur le même écran et duels 1 contre 1 en ligne. Un clavier, un téléphone ou deux appareils. Sans téléchargement.",
    h1: "Jeux coop en ligne",
    intro: (n) => `${n} jeux gratuits à deux : faites équipe dans des niveaux en coop, partagez un clavier ou un téléphone, ou envoie un lien à un ami et jouez en 1 contre 1, chacun sur son appareil.`,
    coopH2: "Jeux coop à deux",
    coopText: "Vous êtes dans le même camp : chaque niveau a besoin de vous deux, alors parlez-vous.",
    localH2: "À deux sur le même écran",
    localText: "Un clavier, un téléphone ou une tablette : asseyez-vous côte à côte ou passez-le.",
    duelH2: "Jeux 1 contre 1 en ligne",
    duelText: "Des duels classiques contre un ami sur deux appareils.",
    online: "En ligne",
    local: "Même écran",
    faqH2: "Jeux coop : questions",
    faq: [
      ["Peut-on jouer à deux sur un seul ordinateur ?", "Oui. Les jeux coop et les jeux sur le même écran partagent le clavier (ZQSD et les flèches) ou l'écran : vous jouez en même temps."],
      ["Comment jouer en ligne avec un ami ?", "Ouvre un jeu marqué En ligne, touche Jouer avec un ami et envoie le lien ou le code à 6 caractères. Ton ami l'ouvre dans son navigateur et s'assoit à ta table."],
      ["Quels sont les meilleurs jeux coop à deux ?", "Cinder Cove (feu et eau), Heartstring (deux lanternes liées par un fil), Seesaw, Duet Rhythm et l'escape game à deux sont faits pour les duos : leurs niveaux ne se finissent qu'ensemble."],
      ["Ces jeux sont-ils gratuits ?", "Oui. Tous sont gratuits, sans téléchargement ni inscription."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  it: {
    nav: "Giochi per due",
    title: "Giochi per Due: Giochi Cooperativi e 1 contro 1 Gratis",
    description: "Giochi per due gratis nel browser: platform in cooperativa, giochi per due sullo stesso schermo e duelli 1 contro 1 online. Una tastiera, un telefono o due dispositivi. Senza download.",
    h1: "Giochi per due",
    intro: (n) => `${n} giochi gratis per due: fate squadra nei livelli cooperativi, dividete una tastiera o un telefono, oppure manda un link a un amico e giocate 1 contro 1 ognuno dal suo dispositivo.`,
    coopH2: "Giochi cooperativi per due",
    coopText: "Siete dalla stessa parte: ogni livello ha bisogno di entrambi, quindi parlatevi.",
    localH2: "Due giocatori sullo stesso schermo",
    localText: "Una tastiera, un telefono o un tablet: sedetevi vicini o passatevelo.",
    duelH2: "Giochi 1 contro 1 online",
    duelText: "Duelli classici contro un amico su due dispositivi.",
    online: "Online",
    local: "Stesso schermo",
    faqH2: "Giochi per due: domande",
    faq: [
      ["Si può giocare in due sullo stesso computer?", "Sì. I giochi cooperativi e quelli sullo stesso schermo dividono la tastiera (WASD e le frecce) o lo schermo, così giocate insieme."],
      ["Come gioco online con un amico?", "Apri un gioco segnato come Online, tocca Sfida un amico e manda il link o il codice di 6 caratteri. Il tuo amico lo apre nel browser e si siede al tuo tavolo."],
      ["Quali sono i migliori giochi cooperativi per due?", "Cinder Cove (fuoco e acqua), Heartstring (due lanterne legate a un filo), Seesaw, Duet Rhythm e l'escape room per due sono fatti per le coppie: i loro livelli si finiscono solo insieme."],
      ["Questi giochi sono gratis?", "Sì. Sono tutti gratis, senza download e senza registrazione."],
    ],
    breadcrumb: "Percorso di navigazione",
  },
  nl: {
    nav: "Spelletjes voor 2",
    title: "Spelletjes voor 2: Gratis 2 Player Games en Coöp",
    description: "Gratis spelletjes voor 2 in je browser: coöp-platformspellen, spellen voor twee op één scherm en online duels 1 tegen 1. Eén toetsenbord, één telefoon of twee apparaten. Zonder downloaden.",
    h1: "Spelletjes voor 2",
    intro: (n) => `${n} gratis spelletjes voor twee: speel coöp-levels als team, deel één toetsenbord of telefoon, of stuur een vriend een link en speel 1 tegen 1 op je eigen apparaat.`,
    coopH2: "Coöp-spelletjes voor twee",
    coopText: "Jullie staan aan dezelfde kant: elk level heeft jullie allebei nodig, dus overleg.",
    localH2: "Met z'n tweeën op één scherm",
    localText: "Eén toetsenbord, één telefoon of één tablet: ga naast elkaar zitten of geef hem door.",
    duelH2: "Online spelletjes 1 tegen 1",
    duelText: "Klassieke duels tegen een vriend op twee apparaten.",
    online: "Online",
    local: "Eén scherm",
    faqH2: "Spelletjes voor 2: vragen",
    faq: [
      ["Kunnen twee mensen op één computer spelen?", "Ja. De coöp-spellen en de spellen op één scherm verdelen het toetsenbord (WASD en de pijltjestoetsen) of het scherm, zodat jullie tegelijk spelen."],
      ["Hoe speel ik online met een vriend?", "Open een spel met Online, tik op Speel tegen een vriend en stuur de link of de code van 6 tekens. Je vriend opent hem in de browser en schuift aan bij jouw tafel."],
      ["Wat zijn de beste coöp-spelletjes voor twee?", "Cinder Cove (vuur en water), Heartstring (twee lantaarns aan één draad), Seesaw, Duet Rhythm en de escape room voor twee zijn gemaakt voor duo's: hun levels haal je alleen samen."],
      ["Zijn deze spelletjes gratis?", "Ja. Alles is gratis, zonder downloaden en zonder account."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "Spel för två",
    title: "Spel för Två: Gratis Samarbetsspel och 1 mot 1",
    description: "Gratis spel för två i webbläsaren: plattformsspel i samarbete, spel för två på samma skärm och dueller 1 mot 1 online. Ett tangentbord, en mobil eller två enheter. Ingen nedladdning.",
    h1: "Spel för två",
    intro: (n) => `${n} gratis spel för två: samarbeta genom banor, dela ett tangentbord eller en mobil, eller skicka en länk till en vän och spela 1 mot 1 på varsin enhet.`,
    coopH2: "Samarbetsspel för två",
    coopText: "Ni är på samma sida: varje bana kräver er båda, så prata med varandra.",
    localH2: "Två spelare på samma skärm",
    localText: "Ett tangentbord, en mobil eller en surfplatta: sitt bredvid varandra eller turas om.",
    duelH2: "Spel 1 mot 1 online",
    duelText: "Klassiska dueller mot en vän på två enheter.",
    online: "Online",
    local: "Samma skärm",
    faqH2: "Spel för två: frågor",
    faq: [
      ["Kan två spela på samma dator?", "Ja. Samarbetsspelen och spelen för samma skärm delar tangentbordet (WASD och piltangenterna) eller skärmen, så ni spelar samtidigt."],
      ["Hur spelar jag online med en vän?", "Öppna ett spel märkt Online, tryck på Spela med en vän och skicka länken eller den 6 tecken långa koden. Din vän öppnar den i webbläsaren och sätter sig vid ditt bord."],
      ["Vilka är de bästa samarbetsspelen för två?", "Cinder Cove (eld och vatten), Heartstring (två lyktor på samma tråd), Seesaw, Duet Rhythm och escape roomet för två är gjorda för par: banorna klarar ni bara tillsammans."],
      ["Är spelen gratis?", "Ja. Alla spel är gratis, utan nedladdning och utan konto."],
    ],
    breadcrumb: "Brödsmulor",
  },
  ja: {
    nav: "協力ゲーム",
    title: "協力ゲーム 無料｜2人で遊べるオンラインゲーム",
    description: "ブラウザで遊べる無料の協力ゲーム。2人で進むアクション、1つの画面で遊べる2人用ゲーム、オンライン対戦。キーボード1つ、スマホ1台、または2台で。ダウンロード不要。",
    h1: "協力ゲーム",
    intro: (n) => `2人で遊べる無料ゲーム${n}本。協力ステージに挑んだり、1つのキーボードやスマホを2人で使ったり、リンクを送ってそれぞれの端末で1対1の対戦をしたりできます。`,
    coopH2: "2人で遊ぶ協力ゲーム",
    coopText: "2人は同じチームです。どのステージも2人がそろわないと進めないので、声をかけ合ってください。",
    localH2: "1つの画面で2人プレイ",
    localText: "キーボード1つ、スマホやタブレット1台で、並んで遊んだり交代で遊んだりできます。",
    duelH2: "オンライン1対1ゲーム",
    duelText: "友だちと2台の端末で対戦できる、定番の対決ゲームです。",
    online: "オンライン",
    local: "1画面",
    faqH2: "協力ゲーム：よくある質問",
    faq: [
      ["1台のパソコンで2人で遊べますか？", "はい。協力ゲームと1画面のゲームはキーボード（WASDと矢印キー）や画面を2人で分けるので、同時に遊べます。"],
      ["友だちとオンラインで遊ぶにはどうすればいいですか？", "「オンライン」と表示されたゲームを開いて「友だちと遊ぶ」をタップし、リンクか6文字のコードを送ってください。友だちがブラウザで開けば、同じテーブルに参加できます。"],
      ["おすすめの2人協力ゲームは？", "Cinder Cove（火と水）、Heartstring（1本の糸でつながった2つのランタン）、Seesaw、Duet Rhythm、2人で挑む脱出ゲームは、どれも2人でないとクリアできないステージで作られています。"],
      ["無料で遊べますか？", "はい。すべてのゲームが無料で、ダウンロードも登録も不要です。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "2인용 게임",
    title: "2인용 게임: 무료 협동 게임과 1대1 온라인 게임",
    description: "브라우저에서 즐기는 무료 2인용 게임: 협동 플랫폼 게임, 한 화면에서 둘이 하는 게임, 온라인 1대1 대결. 키보드 하나, 휴대폰 하나 또는 기기 두 대로. 다운로드 없음.",
    h1: "2인용 게임",
    intro: (n) => `둘이 함께 하는 무료 게임 ${n}개: 협동 스테이지를 함께 깨거나, 키보드나 휴대폰 하나를 나눠 쓰거나, 친구에게 링크를 보내 각자 기기로 1대1 대결을 해 보세요.`,
    coopH2: "둘이 하는 협동 게임",
    coopText: "두 사람은 같은 편이에요. 모든 스테이지가 둘 다 있어야 풀리니까 서로 말하면서 해 보세요.",
    localH2: "한 화면에서 둘이 하기",
    localText: "키보드 하나, 휴대폰이나 태블릿 하나로 나란히 앉아 하거나 번갈아 해요.",
    duelH2: "온라인 1대1 게임",
    duelText: "친구와 기기 두 대로 겨루는 클래식 대결이에요.",
    online: "온라인",
    local: "한 화면",
    faqH2: "2인용 게임: 질문",
    faq: [
      ["컴퓨터 한 대로 둘이 할 수 있나요?", "네. 협동 게임과 한 화면 게임은 키보드(WASD와 방향키)나 화면을 나눠서 둘이 동시에 플레이해요."],
      ["친구와 온라인으로 어떻게 하나요?", "온라인 표시가 있는 게임을 열고 친구와 플레이를 누른 뒤 링크나 6자리 코드를 보내세요. 친구가 브라우저에서 열면 내 테이블에 앉아요."],
      ["둘이 하기 좋은 협동 게임은 뭐예요?", "Cinder Cove(불과 물), Heartstring(실 하나로 묶인 두 등불), Seesaw, Duet Rhythm, 2인 방탈출은 모두 둘이 함께여야만 깰 수 있는 스테이지로 만들어졌어요."],
      ["게임은 무료인가요?", "네. 모든 게임이 무료이고 다운로드나 가입이 필요 없어요."],
    ],
    breadcrumb: "이동 경로",
  },
};
