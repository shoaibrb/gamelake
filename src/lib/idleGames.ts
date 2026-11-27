import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { categorySlug } from "@/lib/categories";
import { localePath, locales, type Locale } from "./i18n";

/**
 * The idle games page: the idle category since 27 Nov 2026 (it was the idle hub; same addresses, except SE and FR, which moved to
 * the English term people there search). Ahrefs 27 Nov 2026 (US idle games 30K KD 19 + idle clicker games 1.8K + idle games online
 * 1.3K + idle games unblocked 1.0K KD 0 + idle browser games 700; JP 放置ゲーム 7.5K KD 0 + おすすめ 1.7K + pc 1.2K + ブラウザ 1.1K;
 * DE idle games 4.7K + online 300 + browser 200; SE idle games 1.0K (+ clicker games 2.1K; idle spel 0–10); FR idle game 1.7K (jeux
 * idle 80); BR idle games 1.5K + jogos idle 350; PL idle games 1.1K (gry idle 100); ES idle games 900 (juegos idle 100)), questions
 * are tiny everywhere (US what are idle games 250, JP 放置ゲームとは 80). Indexed in those 8 markets only; tr/it/nl/ko pages are for
 * players (noindex, under 900: TR 800, IT 700, NL 800, KR 방치형 게임 700). When GameLake ranks for "idle games", "clicker games"
 * comes next (US 68K KD 55).
 */
export const idleSegment: Record<Locale, string> = categorySlug.idle;
export const idleLocales = locales;
/** the markets whose term passes 900 */
export const IDLE_INDEXED: Locale[] = ["en", "ja", "de", "sv", "fr", "pt", "pl", "es"];
export const idlePath = (l: Locale) => localePath(l, `${idleSegment[l]}/`);
/** every language version (the page exists in all 12) */
export const idleAll = Object.fromEntries(locales.map((l) => [l, idlePath(l)])) as Record<Locale, string>;
/** the indexed versions only: hreflang and the sitemap */
export const idleAlternates = Object.fromEntries(IDLE_INDEXED.map((l) => [l, idlePath(l)])) as Partial<Record<Locale, string>>;
export const idleSwitcher = () => idleAll;

/** GameLake's idle games, newest last */
export const IDLE_IDS = ["puddle", "starseed", "candycounter", "lanternnight"] as const;
export type IdleId = (typeof IDLE_IDS)[number];
export const idleGames = (): Game[] => IDLE_IDS.flatMap((id) => games.filter((g) => g.id === id));
export const idleHref = (l: Locale, g: Game) => localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`);

type Words = {
  nav: string;
  title: string;
  description: string;
  h1: string;
  /** "{name}" */
  play: string;
  breadcrumb: string;
};

export const idleWords: Record<Locale, Words> = {
  en: { nav: "Idle games", title: "Idle Games: Play Free Idle Clicker Games Online", description: "Play free idle clicker games online in your browser: light a lantern festival, grow a puddle into a sea, a red dwarf into a blue giant, a candy stall into an emporium. They keep going while you're away.", h1: "Idle Games", play: "Play {name}", breadcrumb: "Breadcrumb" },
  ja: { nav: "放置ゲーム", title: "放置ゲーム：ブラウザ・PCで無料の放置・クリッカーゲーム", description: "ブラウザで遊べる無料の放置ゲーム・クリッカーゲーム 4 本。祭りのちょうちん、水たまりから海へ、赤い星から青色巨星へ、お菓子の屋台から大きなお店へ。PC でもスマホでも、遊んでいないあいだも進みます。ダウンロード不要。", h1: "放置ゲーム", play: "{name}で遊ぶ", breadcrumb: "パンくずリスト" },
  de: { nav: "Idle Games", title: "Idle Games: Kostenlose Idle- und Clicker-Spiele online", description: "Kostenlose Idle Games und Clicker-Spiele online im Browser: Zünde ein Laternenfest an, lass eine Pfütze zum Meer wachsen, einen Roten Zwerg zum Blauen Riesen und einen Süßigkeitenstand zum Kaufhaus.", h1: "Idle Games", play: "{name} spielen", breadcrumb: "Brotkrumen" },
  sv: { nav: "Idle games", title: "Idle games och clicker games: spela gratis online", description: "Spela gratis idle games och clicker games online i webbläsaren: tänd en lyktfest, låt en pöl växa till ett hav, en röd dvärg till en blå jätte och ett godisstånd till ett palats.", h1: "Idle games", play: "Spela {name}", breadcrumb: "Brödsmulor" },
  fr: { nav: "Jeux idle", title: "Idle game : jeux idle et clicker gratuits en ligne", description: "Joue gratuitement à nos idle games en ligne, dans le navigateur : allume une fête des lanternes, fais d'une flaque une mer, d'une naine rouge une géante bleue et d'une échoppe de bonbons un palais.", h1: "Idle games", play: "Jouer à {name}", breadcrumb: "Fil d'Ariane" },
  pt: { nav: "Jogos idle", title: "Jogos Idle: idle games e clicker grátis online", description: "Jogue grátis jogos idle (idle games) e clicker online no navegador: acenda uma festa de lanternas, faça uma poça virar mar, uma anã vermelha virar gigante azul e uma banquinha de doces virar empório.", h1: "Jogos idle", play: "Jogar {name}", breadcrumb: "Navegação" },
  pl: { nav: "Gry idle", title: "Idle games: darmowe gry idle i clicker online", description: "Graj za darmo w gry idle (idle games) i clicker online w przeglądarce: zapal święto lampionów, zmień kałużę w morze, czerwonego karła w niebieskiego olbrzyma, a budkę ze słodyczami w dom słodyczy.", h1: "Gry idle", play: "Graj w {name}", breadcrumb: "Ścieżka nawigacji" },
  es: { nav: "Juegos idle", title: "Idle games: juegos idle y clicker gratis online", description: "Juega gratis a juegos idle (idle games) y clicker online en el navegador: enciende una fiesta de farolillos, convierte un charco en mar, una enana roja en gigante azul y un puesto de dulces en un emporio.", h1: "Juegos idle", play: "Jugar a {name}", breadcrumb: "Ruta de navegación" },
  tr: { nav: "Idle oyunlar", title: "Idle oyunlar: ücretsiz idle ve tıklama oyunları", description: "Tarayıcıda ücretsiz idle ve tıklama oyunları: bir fener bayramı yak, bir su birikintisini denize, kırmızı bir cüceyi mavi bir deve, bir şekerci tezgâhını büyük bir mağazaya dönüştür.", h1: "Idle oyunlar", play: "{name} oyna", breadcrumb: "Gezinti yolu" },
  it: { nav: "Giochi idle", title: "Giochi idle: giochi idle e clicker gratis online", description: "Giochi idle e clicker gratis nel browser: accendi una festa delle lanterne, trasforma una pozzanghera in mare, una nana rossa in una gigante blu e un banchetto di dolci in un emporio.", h1: "Giochi idle", play: "Gioca a {name}", breadcrumb: "Percorso" },
  nl: { nav: "Idle games", title: "Idle games: gratis idle- en clickergames online", description: "Gratis idle games en clickergames in je browser: steek een lantaarnfeest aan, laat een plas tot zee groeien, een rode dwerg tot blauwe reus en een snoepkraampje tot snoeppaleis.", h1: "Idle games", play: "Speel {name}", breadcrumb: "Kruimelpad" },
  ko: { nav: "방치형 게임", title: "방치형 게임: 무료 방치형·클리커 게임", description: "브라우저에서 무료로 즐기는 방치형·클리커 게임: 등불 축제를 밝히고, 웅덩이를 바다로, 적색 왜성을 청색 거성으로, 사탕 가판대를 대형 가게로 키우세요.", h1: "방치형 게임", play: "{name} 플레이", breadcrumb: "탐색 경로" },
};
