import { localePath, locales, type Locale } from "../i18n";

/**
 * The hub pages added with the 5 Dec 2026 layout (Shoaib approved the boards of "GameLake hub and category pages"):
 * Multiplayer, Solitaire and Sports. Addresses, names, search titles and descriptions in each market's own words.
 * English terms (keyword map, US + UK + CA + AU): multiplayer games 45.9K KD 58, solitaire games 153.7K KD 83, sports games
 * 10.05K KD 63. Each market's slug uses its own head word (juegos multijugador, jeux de patience/solitaire, Sportspiele …).
 * Kept free of games.ts so menus and the footer can link here cheaply.
 */
export type NewHubId = "multi" | "solitaire" | "sports";

type Words = { segment: string; nav: string; h1: string; title: string; description: string };

export const NEW_HUBS: Record<NewHubId, Record<Locale, Words>> = {
  multi: {
    en: { segment: "multiplayer-games", nav: "Multiplayer games", h1: "Multiplayer games", title: "Multiplayer Games: Play Free Online with Friends or Anyone", description: "Free online multiplayer games: duels, board games, party games and big rooms. Press Play to find someone, or send a friend the link." },
    es: { segment: "juegos-multijugador", nav: "Juegos multijugador", h1: "Juegos multijugador", title: "Juegos multijugador online gratis: con amigos o con quien sea", description: "Juegos multijugador gratis en el navegador: duelos, juegos de mesa, de fiesta y salas llenas de gente. Pulsa Jugar o manda el enlace a un amigo." },
    pt: { segment: "jogos-multiplayer", nav: "Jogos multiplayer", h1: "Jogos multiplayer", title: "Jogos multiplayer online grátis: com amigos ou com qualquer um", description: "Jogos multiplayer grátis no navegador: duelos, jogos de tabuleiro, de festa e salas cheias de gente. Toque em Jogar ou mande o link para um amigo." },
    tr: { segment: "cok-oyunculu-oyunlar", nav: "Çok oyunculu oyunlar", h1: "Çok oyunculu oyunlar", title: "Çok Oyunculu Oyunlar: Arkadaşlarınla Ücretsiz Online Oyna", description: "Ücretsiz çok oyunculu oyunlar: düellolar, kutu oyunları, parti oyunları ve kalabalık odalar. Oyna'ya bas ya da bir arkadaşına bağlantıyı gönder." },
    fr: { segment: "jeux-multijoueurs", nav: "Jeux multijoueurs", h1: "Jeux multijoueurs", title: "Jeux multijoueurs gratuits en ligne : avec tes amis ou n'importe qui", description: "Jeux multijoueurs gratuits dans le navigateur : duels, jeux de société, jeux de soirée et grandes salles. Appuie sur Jouer ou envoie le lien à un ami." },
    de: { segment: "multiplayer-spiele", nav: "Multiplayer-Spiele", h1: "Multiplayer-Spiele", title: "Multiplayer-Spiele: kostenlos online mit Freunden oder anderen", description: "Kostenlose Multiplayer-Spiele im Browser: Duelle, Brettspiele, Partyspiele und volle Räume. Tippe auf Spielen oder schick einem Freund den Link." },
    it: { segment: "giochi-multiplayer", nav: "Giochi multiplayer", h1: "Giochi multiplayer", title: "Giochi multiplayer online gratis: con gli amici o con chiunque", description: "Giochi multiplayer gratis nel browser: duelli, giochi da tavolo, giochi di gruppo e stanze affollate. Premi Gioca o manda il link a un amico." },
    pl: { segment: "gry-multiplayer", nav: "Gry multiplayer", h1: "Gry multiplayer", title: "Gry multiplayer online za darmo: ze znajomymi albo z kimkolwiek", description: "Darmowe gry multiplayer w przeglądarce: pojedynki, gry planszowe, imprezowe i pełne pokoje. Naciśnij Graj albo wyślij link znajomemu." },
    nl: { segment: "multiplayer-spellen", nav: "Multiplayer spellen", h1: "Multiplayer spellen", title: "Multiplayer spellen: gratis online met vrienden of met iedereen", description: "Gratis multiplayer spellen in je browser: duels, bordspellen, partyspellen en volle kamers. Tik op Spelen of stuur een vriend de link." },
    sv: { segment: "multiplayerspel", nav: "Multiplayerspel", h1: "Multiplayerspel", title: "Multiplayerspel: spela gratis online med vänner eller vem som helst", description: "Gratis multiplayerspel i webbläsaren: dueller, brädspel, partyspel och fulla rum. Tryck på Spela eller skicka länken till en kompis." },
    ja: { segment: "multiplayer-game", nav: "マルチプレイゲーム", h1: "マルチプレイゲーム", title: "マルチプレイゲーム｜友だちとも誰とでも無料でオンライン対戦", description: "ブラウザで遊べる無料のマルチプレイゲーム。1対1の対戦、ボードゲーム、パーティーゲーム、大人数の部屋まで。「遊ぶ」を押すか、友だちにリンクを送ろう。" },
    ko: { segment: "multiplayer-games", nav: "멀티플레이 게임", h1: "멀티플레이 게임", title: "멀티플레이 게임: 친구와 또는 누구와든 무료 온라인 대결", description: "브라우저에서 하는 무료 멀티플레이 게임. 1대1 대결, 보드게임, 파티 게임, 북적이는 방까지. 하기를 누르거나 친구에게 링크를 보내세요." },
  },
  solitaire: {
    en: { segment: "solitaire-games", nav: "Solitaire games", h1: "Solitaire games", title: "Solitaire Games: Klondike, Spider, FreeCell and More, Free", description: "Free solitaire games in your browser: Klondike, Spider, FreeCell, Pyramid, TriPeaks and Golf, with a new deal every day. No download." },
    es: { segment: "juegos-de-solitario", nav: "Juegos de solitario", h1: "Juegos de solitario", title: "Juegos de solitario gratis: Klondike, Spider, FreeCell y más", description: "Solitarios gratis en el navegador: Klondike, Spider, FreeCell, Pirámide, TriPeaks y Golf, con un reparto nuevo cada día. Sin descargas." },
    pt: { segment: "jogos-de-paciencia", nav: "Jogos de paciência", h1: "Jogos de paciência", title: "Jogos de paciência grátis: Klondike, Spider, FreeCell e mais", description: "Paciência grátis no navegador: Klondike, Spider, FreeCell, Pirâmide, TriPeaks e Golfe, com uma rodada nova todo dia. Sem baixar nada." },
    tr: { segment: "solitaire-oyunlari", nav: "Solitaire oyunları", h1: "Solitaire oyunları", title: "Solitaire Oyunları: Klondike, Spider, FreeCell ve Daha Fazlası", description: "Tarayıcıda ücretsiz solitaire oyunları: Klondike, Spider, FreeCell, Piramit, TriPeaks ve Golf; her gün yeni bir dağıtım. İndirme yok." },
    fr: { segment: "jeux-de-solitaire", nav: "Jeux de solitaire", h1: "Jeux de solitaire", title: "Jeux de solitaire gratuits : Klondike, Spider, FreeCell et plus", description: "Réussites gratuites dans le navigateur : Klondike, Spider, FreeCell, Pyramide, TriPeaks et Golf, avec une nouvelle donne chaque jour. Sans téléchargement." },
    de: { segment: "solitaer-spiele", nav: "Solitär-Spiele", h1: "Solitär-Spiele", title: "Solitär-Spiele kostenlos: Klondike, Spider, FreeCell und mehr", description: "Kostenlose Solitär-Spiele im Browser: Klondike, Spider, FreeCell, Pyramide, TriPeaks und Golf, jeden Tag mit neuem Blatt. Ohne Download." },
    it: { segment: "giochi-di-solitario", nav: "Giochi di solitario", h1: "Giochi di solitario", title: "Giochi di solitario gratis: Klondike, Spider, FreeCell e altri", description: "Solitari gratis nel browser: Klondike, Spider, FreeCell, Piramide, TriPeaks e Golf, con una mano nuova ogni giorno. Senza scaricare niente." },
    pl: { segment: "pasjanse", nav: "Pasjanse", h1: "Pasjanse", title: "Pasjanse za darmo: Klondike, Pająk, FreeCell i inne", description: "Darmowe pasjanse w przeglądarce: Klondike, Pająk, FreeCell, Piramida, TriPeaks i Golf, z nowym rozdaniem każdego dnia. Bez pobierania." },
    nl: { segment: "patience-spellen", nav: "Patience spellen", h1: "Patience spellen", title: "Patience spellen gratis: Klondike, Spider, FreeCell en meer", description: "Gratis patience in je browser: Klondike, Spider, FreeCell, Piramide, TriPeaks en Golf, met elke dag een nieuw spel. Zonder download." },
    sv: { segment: "patiensspel", nav: "Patiensspel", h1: "Patiensspel", title: "Patiensspel gratis: Klondike, Harpan, FreeCell och fler", description: "Gratis patienser i webbläsaren: Klondike, Harpan, FreeCell, Pyramid, TriPeaks och Golf, med en ny giv varje dag. Inget att ladda ner." },
    ja: { segment: "solitaire-games", nav: "ソリティアゲーム", h1: "ソリティアゲーム", title: "ソリティアゲーム無料｜クロンダイク・スパイダー・フリーセル", description: "ブラウザで遊べる無料のソリティア。クロンダイク、スパイダー、フリーセル、ピラミッド、トライピークス、ゴルフ。毎日新しい配りが届きます。" },
    ko: { segment: "solitaire-games", nav: "솔리테어 게임", h1: "솔리테어 게임", title: "솔리테어 게임 무료: 클론다이크, 스파이더, 프리셀까지", description: "브라우저에서 하는 무료 솔리테어. 클론다이크, 스파이더, 프리셀, 피라미드, 트라이픽스, 골프를 매일 새 배분으로 즐기세요." },
  },
  sports: {
    en: { segment: "sports-games", nav: "Sports games", h1: "Sports games", title: "Sports Games: Pool, Table Tennis, Mini Golf and Football, Free", description: "Free sports games in your browser: pool, table tennis, air hockey, mini golf and plenty of football. Play alone or send a friend the link." },
    es: { segment: "juegos-de-deportes", nav: "Juegos de deportes", h1: "Juegos de deportes", title: "Juegos de deportes gratis: billar, ping pong, minigolf y fútbol", description: "Juegos de deportes gratis en el navegador: billar, ping pong, hockey de mesa, minigolf y mucho fútbol. Juega solo o manda el enlace a un amigo." },
    pt: { segment: "jogos-de-esporte", nav: "Jogos de esporte", h1: "Jogos de esporte", title: "Jogos de esporte grátis: sinuca, pingue-pongue, minigolfe e futebol", description: "Jogos de esporte grátis no navegador: sinuca, pingue-pongue, air hockey, minigolfe e muito futebol. Jogue sozinho ou mande o link para um amigo." },
    tr: { segment: "spor-oyunlari", nav: "Spor oyunları", h1: "Spor oyunları", title: "Spor Oyunları: Bilardo, Masa Tenisi, Mini Golf ve Futbol", description: "Tarayıcıda ücretsiz spor oyunları: bilardo, masa tenisi, hava hokeyi, mini golf ve bol bol futbol. Tek başına oyna ya da arkadaşına bağlantı gönder." },
    fr: { segment: "jeux-de-sport", nav: "Jeux de sport", h1: "Jeux de sport", title: "Jeux de sport gratuits : billard, ping-pong, minigolf et foot", description: "Jeux de sport gratuits dans le navigateur : billard, ping-pong, air hockey, minigolf et plein de foot. Joue seul ou envoie le lien à un ami." },
    de: { segment: "sportspiele", nav: "Sportspiele", h1: "Sportspiele", title: "Sportspiele kostenlos: Billard, Tischtennis, Minigolf und Fußball", description: "Kostenlose Sportspiele im Browser: Billard, Tischtennis, Airhockey, Minigolf und jede Menge Fußball. Spiel allein oder schick einem Freund den Link." },
    it: { segment: "giochi-sportivi", nav: "Giochi sportivi", h1: "Giochi sportivi", title: "Giochi sportivi gratis: biliardo, ping pong, minigolf e calcio", description: "Giochi sportivi gratis nel browser: biliardo, ping pong, air hockey, minigolf e tanto calcio. Gioca da solo o manda il link a un amico." },
    pl: { segment: "gry-sportowe", nav: "Gry sportowe", h1: "Gry sportowe", title: "Gry sportowe za darmo: bilard, ping-pong, minigolf i piłka nożna", description: "Darmowe gry sportowe w przeglądarce: bilard, ping-pong, air hockey, minigolf i mnóstwo piłki nożnej. Graj sam albo wyślij link znajomemu." },
    nl: { segment: "sportspellen", nav: "Sportspellen", h1: "Sportspellen", title: "Sportspellen gratis: poolbiljart, tafeltennis, minigolf en voetbal", description: "Gratis sportspellen in je browser: poolbiljart, tafeltennis, airhockey, minigolf en een hoop voetbal. Speel alleen of stuur een vriend de link." },
    sv: { segment: "sportspel", nav: "Sportspel", h1: "Sportspel", title: "Sportspel gratis: biljard, pingis, minigolf och fotboll", description: "Gratis sportspel i webbläsaren: biljard, pingis, airhockey, minigolf och massor av fotboll. Spela själv eller skicka länken till en kompis." },
    ja: { segment: "sports-game", nav: "スポーツゲーム", h1: "スポーツゲーム", title: "スポーツゲーム無料｜ビリヤード・卓球・ミニゴルフ・サッカー", description: "ブラウザで遊べる無料のスポーツゲーム。ビリヤード、卓球、エアホッケー、ミニゴルフ、そしてたくさんのサッカー。1人でも、友だちとでも。" },
    ko: { segment: "sports-games", nav: "스포츠 게임", h1: "스포츠 게임", title: "스포츠 게임 무료: 당구, 탁구, 미니골프, 축구", description: "브라우저에서 하는 무료 스포츠 게임. 당구, 탁구, 에어하키, 미니골프, 그리고 축구까지. 혼자 하거나 친구에게 링크를 보내세요." },
  },
};

export const NEW_HUB_IDS = Object.keys(NEW_HUBS) as NewHubId[];
export const newHubPath = (id: NewHubId, l: Locale) => localePath(l, `${NEW_HUBS[id][l].segment}/`);
export const newHubAlternates = (id: NewHubId) => Object.fromEntries(locales.map((l) => [l, newHubPath(id, l)])) as Record<Locale, string>;
/** which new hub this language's segment belongs to */
export const newHubFromSegment = (l: Locale, segment: string): NewHubId | null => NEW_HUB_IDS.find((id) => NEW_HUBS[id][l].segment === segment) ?? null;
