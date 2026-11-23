import { games } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { categorySlug } from "./categories";
import type { XEntry } from "./christmas";

/**
 * The io games page (/io-games/, /tr/io-oyunlari/ …), built to the canvas Shoaib approved on 23 Nov 2026
 * (canvas "io games page"): a hero with the five covers, "Pick a room", a comparison table, how each
 * game plays, what io games are, tips, guides, more big rooms and an FAQ, in every language (the words in ioPage.ts). Each market's term (Ahrefs, 23 Nov 2026):
 * US "io games" 167K KD 82 (+ ".io games" 33K, "io game" 5.9K), TR "io oyunları" 10K KD 0, BR "jogos io" 8.6K KD 5
 * (+ "jogo io" 1.9K), JP "ioゲーム" 5.1K KD 0, PL "gry io" 4.4K KD 1, ES "juegos io" 3.0K KD 6, DE "io spiele" 2.7K KD 18,
 * KR "io게임" 2.5K KD 12 (+ "땅따먹기" 2.1K), FR "jeux io" 2.1K KD 0 (+ "jeu io" 900). Under 900 but built anyway (Shoaib,
 * 23 Nov 2026: the 900 rule picks the games we make; once a game exists, its pages go in every language): IT "giochi io" 800,
 * NL and SE search the English "io games" (4.6K / 2.9K, KD 76+), so their titles carry it.
 * A new io game goes in IO_IDS, the `io` genre in categories.ts and `category: "io"` in games.ts. Since 23 Nov 2026 (five io games,
 * Shoaib approved) this page IS the io category's page: menus, footer, filters and breadcrumbs link here.
 */
/** The io category's address in every language (the same as `categorySlug.io`). */
export const ioSegment: Partial<Record<Locale, string>> = categorySlug.io;
export const ioLocales = locales.filter((l) => ioSegment[l]);
export const ioPath = (l: Locale) => (ioSegment[l] ? localePath(l, `${ioSegment[l]}/`) : undefined);
export const ioAlternates = Object.fromEntries(ioLocales.map((l) => [l, ioPath(l)!])) as Partial<Record<Locale, string>>;
/** The language switcher: this page where it exists, else that language's home. */
export const ioSwitcher = () => Object.fromEntries(locales.map((l) => [l, ioPath(l) ?? localePath(l)])) as Record<Locale, string>;

/** The io games, in order. */
export const IO_IDS = ["goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush"];
/** More big online rooms under them (up to 8 people in one game, Hops in the empty seats). */
export const IO_MORE = ["rooftop", "drift", "minigolf", "huddleup", "hopsketch"];

function entry(id: string): XEntry | null {
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export const ioEntries = () => IO_IDS.map(entry).filter((e): e is XEntry => !!e);
export const ioMore = () => IO_MORE.map(entry).filter((e): e is XEntry => !!e);
export const ioHref = (l: Locale, e: XEntry) => localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);

type Words = {
  nav: string;
  title: string;
  description: string;
  h1: string;
  /** "Play {name}": the hero's button, on the io category's featured game */
  play: string;
  moreH2: string;
  moreText: string;
  guidesH2: string;
  tipsH2: string;
  faqH2: string;
  breadcrumb: string;
};

export const ioWords: Partial<Record<Locale, Words>> = {
  en: {
    nav: "io games",
    title: "io Games: Play Free .io Games Online",
    description: "Free io games in your browser: drop into a live room, claim territory with your squad and outlast everyone on the map. No download, no sign-up, on phone or computer.",
    h1: "io Games",
    play: "Play {name}",
    moreH2: "More big online games",
    moreText: "If you like io games, try these rooms for up to 8: a rooftop race, a drift race, a mini golf party, a co-op party game and a drawing game.",
    guidesH2: "io game guides",
    tipsH2: "How to get better at io games",
    faqH2: "io games: questions",
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos io",
    title: "Juegos io gratis online",
    description: "Juegos io gratis en el navegador: entra en una sala en directo, conquista terreno con tu escuadrón y aguanta más que nadie. Sin descargas ni registro, en el móvil o el ordenador.",
    h1: "Juegos io",
    play: "Jugar a {name}",
    moreH2: "Más juegos online con mucha gente",
    moreText: "Si te gustan los juegos io, prueba estas salas de hasta 8: una carrera por los tejados, una carrera de derrapes, una fiesta de minigolf, un juego cooperativo y un juego de dibujar.",
    guidesH2: "Guías de juegos io",
    tipsH2: "Cómo mejorar en los juegos io",
    faqH2: "Juegos io: preguntas",
    breadcrumb: "Ruta de navegación",
  },
  pt: {
    nav: "Jogos io",
    title: "Jogos io grátis online",
    description: "Jogos io grátis no navegador: entre numa sala ao vivo, conquiste território com seu esquadrão e dure mais que todo mundo. Sem download nem cadastro, no celular ou no computador.",
    h1: "Jogos io",
    play: "Jogar {name}",
    moreH2: "Mais jogos online com muita gente",
    moreText: "Se você gosta de jogos io, experimente estas salas para até 8: uma corrida pelos telhados, uma corrida de drift, uma festa de minigolfe, um jogo cooperativo e um jogo de desenhar.",
    guidesH2: "Guias de jogos io",
    tipsH2: "Como melhorar nos jogos io",
    faqH2: "Jogos io: perguntas",
    breadcrumb: "Navegação estrutural",
  },
  tr: {
    nav: "io oyunları",
    title: "io oyunları: Ücretsiz online io oyunları oyna",
    description: "Tarayıcıda ücretsiz io oyunları: canlı bir odaya gir, takımınla alan kap ve haritada herkesten uzun dayan. İndirme ve üyelik yok, telefonda ve bilgisayarda.",
    h1: "io oyunları",
    play: "{name} oyna",
    moreH2: "Daha fazla kalabalık online oyun",
    moreText: "io oyunlarını seviyorsan 8 kişiye kadar şu odaları dene: çatılarda yarış, drift yarışı, mini golf partisi, ortak parti oyunu ve çizim oyunu.",
    guidesH2: "io oyunu rehberleri",
    tipsH2: "io oyunlarında nasıl daha iyi olunur",
    faqH2: "io oyunları: sorular",
    breadcrumb: "İçerik haritası",
  },
  fr: {
    nav: "Jeux io",
    title: "Jeux io gratuits en ligne",
    description: "Jeux io gratuits dans le navigateur : rejoins une salle en direct, conquiers du terrain avec ton équipe et tiens plus longtemps que tout le monde. Sans téléchargement ni inscription.",
    h1: "Jeux io",
    play: "Jouer à {name}",
    moreH2: "D'autres jeux en ligne à plusieurs",
    moreText: "Si tu aimes les jeux io, essaie ces salles jusqu'à 8 : une course sur les toits, une course de drift, une fête de minigolf, un jeu de fête en coop et un jeu de dessin.",
    guidesH2: "Guides des jeux io",
    tipsH2: "Comment progresser aux jeux io",
    faqH2: "Jeux io : questions",
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "io-Spiele",
    title: "io-Spiele: Kostenlose io Spiele online spielen",
    description: "Kostenlose io Spiele im Browser: Spring in einen Live-Raum, erobere mit deinem Team Gebiet und halte länger durch als alle anderen. Ohne Download und Anmeldung.",
    h1: "io-Spiele",
    play: "{name} spielen",
    moreH2: "Mehr Online-Spiele mit vielen Leuten",
    moreText: "Wenn du io-Spiele magst, probier diese Räume für bis zu 8: ein Rennen über die Dächer, ein Driftrennen, eine Minigolf-Party, ein Koop-Partyspiel und ein Zeichenspiel.",
    guidesH2: "Ratgeber zu io-Spielen",
    tipsH2: "So wirst du besser in io-Spielen",
    faqH2: "io-Spiele: Fragen",
    breadcrumb: "Brotkrümelnavigation",
  },
  it: {
    nav: "Giochi io",
    title: "Giochi io gratis online",
    description: "Giochi io gratis nel browser: entra in una stanza dal vivo, conquista territorio con la tua squadra e resisti più di tutti. Senza download né registrazione, su telefono e computer.",
    h1: "Giochi io",
    play: "Gioca a {name}",
    moreH2: "Altri giochi online in tanti",
    moreText: "Se ti piacciono i giochi io, prova queste stanze fino a 8: una corsa sui tetti, una gara di drift, una festa di minigolf, un gioco di squadra cooperativo e un gioco di disegno.",
    guidesH2: "Guide ai giochi io",
    tipsH2: "Come migliorare nei giochi io",
    faqH2: "Giochi io: domande",
    breadcrumb: "Percorso di navigazione",
  },
  pl: {
    nav: "Gry io",
    title: "Gry io za darmo online",
    description: "Darmowe gry io w przeglądarce: wejdź do pokoju na żywo, zajmuj teren ze swoją drużyną i przetrwaj dłużej niż wszyscy. Bez pobierania i rejestracji, na telefonie i komputerze.",
    h1: "Gry io",
    play: "Graj w {name}",
    moreH2: "Więcej gier online dla wielu osób",
    moreText: "Jeśli lubisz gry io, spróbuj tych pokoi do 8 osób: wyścig po dachach, wyścig driftu, impreza minigolfowa, gra imprezowa w kooperacji i gra w rysowanie.",
    guidesH2: "Poradniki do gier io",
    tipsH2: "Jak grać lepiej w gry io",
    faqH2: "Gry io: pytania",
    breadcrumb: "Ścieżka nawigacji",
  },
  nl: {
    nav: "io games",
    title: "io games: gratis online io spelletjes spelen",
    description: "Gratis io games in je browser: stap in een live kamer, verover gebied met je team en houd het langer vol dan iedereen. Zonder downloaden en zonder account, op telefoon en computer.",
    h1: "io games",
    play: "Speel {name}",
    moreH2: "Meer online spellen met veel spelers",
    moreText: "Hou je van io games, probeer dan deze kamers tot 8 spelers: een race over de daken, een driftrace, een minigolffeest, een coöp-partyspel en een tekenspel.",
    guidesH2: "Uitleg over io games",
    tipsH2: "Zo word je beter in io games",
    faqH2: "io games: vragen",
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "io-spel",
    title: "io-spel: spela gratis io games online",
    description: "Gratis io-spel i webbläsaren: hoppa in i ett liverum, ta mark med ditt lag och håll ut längre än alla andra. Utan nedladdning och konto, på mobil och dator.",
    h1: "io-spel",
    play: "Spela {name}",
    moreH2: "Fler onlinespel för många",
    moreText: "Gillar du io-spel, prova de här rummen för upp till 8: ett lopp över taken, ett driftrace, en minigolffest, ett sällskapsspel i samarbete och ett ritspel.",
    guidesH2: "Guider till io-spel",
    tipsH2: "Så blir du bättre på io-spel",
    faqH2: "io-spel: frågor",
    breadcrumb: "Brödsmulor",
  },
  ja: {
    nav: "ioゲーム",
    title: "ioゲーム｜無料で遊べるオンラインioゲーム",
    description: "ブラウザで遊べる無料のioゲーム。ライブのルームに入り、チームで陣地を広げて最後まで生き残りましょう。ダウンロードも登録も不要、スマホでもパソコンでも。",
    h1: "ioゲーム",
    play: "{name}で遊ぶ",
    moreH2: "大人数で遊べるオンラインゲーム",
    moreText: "ioゲームが好きなら、最大8人で遊べるこちらもどうぞ。屋上レース、ドリフトレース、ミニゴルフパーティー、協力パーティーゲーム、お絵かきゲームです。",
    guidesH2: "ioゲームの攻略ガイド",
    tipsH2: "ioゲームが上手くなるコツ",
    faqH2: "ioゲームのよくある質問",
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "io게임",
    title: "io게임: 무료 온라인 io 게임 하기",
    description: "브라우저에서 바로 하는 무료 io게임: 실시간 방에 들어가 팀과 함께 땅따먹기를 하고 끝까지 살아남으세요. 다운로드도 가입도 필요 없어요. 휴대폰과 컴퓨터에서.",
    h1: "io게임",
    play: "{name} 하기",
    moreH2: "여럿이 하는 온라인 게임 더 보기",
    moreText: "io게임을 좋아한다면 최대 8명이 함께하는 이 방들도 해 보세요: 옥상 레이스, 드리프트 레이스, 미니 골프 파티, 협동 파티 게임, 그림 맞히기 게임이에요.",
    guidesH2: "io게임 가이드",
    tipsH2: "io게임 잘하는 법",
    faqH2: "io게임: 자주 묻는 질문",
    breadcrumb: "탐색 경로",
  },
};
