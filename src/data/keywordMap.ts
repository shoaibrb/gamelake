/**
 * The keyword map: which page owns which search term (Shoaib, 4 Dec 2026).
 *
 * One term, one page. A new keyword is a new row: if a page here already owns its topic, that page gets
 * stronger (title, copy, links); only a term no page covers can ask for a new page. English volumes are
 * Ahrefs monthly searches in all four English markets (CLAUDE.md "English keywords = US + UK + Canada +
 * Australia"); KD is the US figure. Volumes checked 4 Dec 2026 (Wojciech workspace).
 *
 * Copy links come from here: when a page's text says one of these terms, it links to its owner with that
 * term as the words of the link. Every page links up to its `parent` (home when none) and down to the
 * pages whose parent it is.
 *
 * Other languages get their own rows per market later (each market's own words, the 900 rule).
 */

export type Term = {
  t: string;
  us: number;
  gb: number;
  ca: number;
  au: number;
  /** US keyword difficulty. */
  kd: number;
};

export type Owner = {
  id: string;
  /** English address. */
  path: string;
  kind: "home" | "category" | "hub" | "game";
  /** live = the page exists; planned = approved, to build; wait = not enough games yet (the hub rule: 4+). */
  status: "live" | "planned" | "wait";
  /** The page this one links up to. None = home. */
  parent?: string;
  /** First term = the main one (title and h1); the rest are carried by the copy. */
  terms: Term[];
  note?: string;
};

const k = (t: string, us: number, gb: number, ca: number, au: number, kd: number): Term => ({ t, us, gb, ca, au, kd });

export const KEYWORD_MAP: Owner[] = [
  {
    id: "home", path: "/", kind: "home", status: "live",
    terms: [
      k("free online games", 176000, 32000, 19000, 11000, 89),
      k("free games", 829000, 98000, 55000, 42000, 88),
      k("online games", 316000, 59000, 37000, 29000, 91),
      k("browser games", 36000, 5700, 4000, 2200, 81),
    ],
  },
  {
    id: "two", path: "/2-player-games/", kind: "hub", status: "live",
    terms: [
      k("2 player games", 258000, 45000, 26000, 30000, 76),
      k("two player games", 120000, 16000, 11000, 15000, 70),
      k("co op games", 6300, 1100, 600, 600, 64),
    ],
  },
  {
    id: "friends", path: "/games-to-play-with-friends-online/", kind: "hub", status: "live", parent: "multiplayer",
    terms: [
      k("games to play with friends", 27000, 6500, 2600, 1900, 42),
      k("online games to play with friends", 16000, 1900, 1700, 1800, 74),
      k("games to play with friends online", 12000, 600, 1600, 250, 73),
    ],
    note: "Groups of friends (3+). Strangers and matchmaking belong to multiplayer.",
  },
  {
    id: "multiplayer", path: "/multiplayer-games/", kind: "hub", status: "planned",
    terms: [
      k("multiplayer games", 35000, 4300, 3700, 2900, 58),
      k("online multiplayer games", 13000, 1900, 900, 1100, 60),
      k("multiplayer games online", 5900, 700, 900, 300, 67),
      k("free multiplayer games", 5500, 700, 600, 250, 58),
    ],
    note: "Every game with online play (TABLE_GAMES). Parent of the friends and io pages.",
  },
  {
    id: "io", path: "/io-games/", kind: "category", status: "live", parent: "multiplayer",
    terms: [k("io games", 167000, 21000, 16000, 9100, 78)],
  },
  {
    id: "cards", path: "/card-games/", kind: "category", status: "live",
    terms: [k("card games", 224000, 32000, 14000, 15000, 71)],
  },
  {
    id: "solitaire", path: "/solitaire-games/", kind: "hub", status: "planned", parent: "cards",
    terms: [
      k("solitaire games", 142000, 3500, 5500, 2700, 83),
      k("free solitaire games", 44000, 4300, 2300, 3100, 82),
      k("solitaire games free", 18000, 2900, 1800, 1900, 80),
    ],
    note: "The solitaire genre (6 games). The Solitaire game page keeps \"solitaire\" (Klondike) and must not say \"solitaire games\" in its title.",
  },
  {
    id: "board", path: "/board-games/", kind: "category", status: "live",
    terms: [
      k("classic board games", 6600, 2200, 1200, 1300, 33),
      k("board games", 214000, 24000, 16000, 16000, 64),
      k("online board games", 3900, 600, 450, 250, 78),
      k("board games online", 3400, 500, 400, 200, 78),
      k("2 player board games", 4100, 1200, 600, 600, 55),
    ],
    note: "\"Board games\" alone is mostly people shopping for boxed games: kept in the address, won through \"classic board games\". The 2 player page links here for 2 player board games.",
  },
  {
    id: "puzzle", path: "/puzzle-games/", kind: "category", status: "live",
    terms: [
      k("puzzle games", 65000, 7200, 4100, 2900, 68),
      k("brain games", 16000, 1900, 1300, 800, 67),
      k("logic games", 4800, 500, 350, 150, 64),
    ],
  },
  {
    id: "word", path: "/word-games/", kind: "category", status: "live",
    terms: [k("word games", 50000, 12000, 7900, 4100, 66)],
  },
  {
    id: "quiz", path: "/quiz-games/", kind: "hub", status: "live",
    terms: [
      k("quiz", 127000, 170000, 17000, 17000, 77),
      k("quiz games", 4500, 2800, 700, 1000, 68),
    ],
  },
  {
    id: "gkquiz", path: "/games/general-knowledge-quiz/", kind: "game", status: "live", parent: "quiz",
    terms: [k("general knowledge quiz", 4000, 48000, 2300, 6700, 7)],
  },
  {
    id: "sports", path: "/sports-games/", kind: "hub", status: "planned",
    terms: [
      k("sports games", 8600, 600, 600, 250, 63),
      k("sports games online", 900, 80, 100, 10, 64),
      k("free sports games", 600, 10, 20, 10, 61),
    ],
    note: "The sports genre (12 games). Parent of the football page.",
  },
  {
    id: "football", path: "/football-games/", kind: "hub", status: "live", parent: "sports",
    terms: [
      k("football games", 233000, 56000, 4700, 700, 79),
      k("soccer games", 91000, 800, 15000, 4400, 70),
    ],
  },
  {
    id: "arcade", path: "/arcade-games/", kind: "category", status: "live",
    terms: [k("arcade games", 28000, 5500, 2900, 2900, 55)],
  },
  {
    id: "parkour", path: "/parkour-games/", kind: "hub", status: "live", parent: "arcade",
    terms: [k("parkour games", 11000, 1000, 700, 600, 28)],
  },
  {
    id: "idle", path: "/idle-games/", kind: "category", status: "live",
    terms: [
      k("idle games", 30000, 3600, 2900, 2500, 46),
      k("clicker games", 68000, 8900, 5100, 4600, 70),
    ],
    note: "Clicker moves into the title once the page ranks for idle games (CLAUDE.md idle note).",
  },
  {
    id: "daily", path: "/daily/", kind: "hub", status: "live",
    terms: [k("daily games", 12000, 700, 500, 900, 65)],
  },
  {
    id: "couples", path: "/couples-games/", kind: "hub", status: "live",
    terms: [
      k("games for couples", 7100, 1500, 500, 350, 10),
      k("couples games", 5800, 1200, 500, 400, 8),
    ],
  },
  {
    id: "christmas", path: "/christmas-games/", kind: "hub", status: "live",
    terms: [k("christmas games", 45000, 7700, 3500, 2900, 16)],
  },
  {
    id: "newyear", path: "/new-years-eve-games/", kind: "hub", status: "live", parent: "christmas",
    terms: [k("new years eve games", 1300, 300, 150, 70, 1)],
  },
  {
    id: "valentine", path: "/valentines-day-games/", kind: "hub", status: "live", parent: "couples",
    terms: [k("valentines day games", 1100, 100, 80, 30, 1)],
  },
  {
    id: "cars", path: "/car-games/", kind: "hub", status: "wait",
    terms: [
      k("car games", 222000, 21000, 14000, 14000, 70),
      k("racing games", 34000, 3500, 2300, 1400, 63),
    ],
    note: "Drift Racing and Dirt Flip so far: needs 4 games.",
  },
  {
    id: "shooting", path: "/shooting-games/", kind: "hub", status: "wait",
    terms: [k("shooting games", 40000, 5200, 2300, 2800, 57)],
    note: "Armory Range and Rift Patrol so far: needs 4 games.",
  },
  {
    id: "mahjong", path: "/mahjong-games/", kind: "hub", status: "wait",
    terms: [k("mahjong games", 24000, 1100, 1000, 700, 76)],
    note: "Mahjong Solitaire and Koi-Koi only. Until then the Mahjong game page carries the term in its copy.",
  },
];

/** English total of a term: US + UK + Canada + Australia. */
export const total = (t: Term) => t.us + t.gb + t.ca + t.au;

/** Which page owns a term (lower case, as written in the map). */
export const ownerOf = (term: string): Owner | undefined =>
  KEYWORD_MAP.find((o) => o.terms.some((t) => t.t === term.toLowerCase()));
