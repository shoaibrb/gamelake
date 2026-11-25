/**
 * Invite links: gamelake.com/t/<CODE>.
 *
 * Chat apps build link previews from a page's meta tags, and every game page has the same fixed tags,
 * so an invite gets its own tiny page: "Lily557 invited you to play 4 in a Row", in the table's language,
 * with the game's cover. People who open it are sent straight on to the game page with ?table=<CODE>.
 */
import type { Lobby, Table } from "../../tables/src/index";
import { cleanCode, metaOf, validCode, type TableGame } from "../../src/games/shared/tableProtocol";
import { coverUrl, games, gamesSegment } from "../../src/lib/games";
import { isLocale, localePath, locales, type Locale } from "../../src/lib/i18n";

interface Env {
  TABLE?: DurableObjectNamespace<Table>;
  LOBBY?: DurableObjectNamespace<Lobby>;
}

const T: Record<Locale, { play: (who: string, game: string) => string; race: (who: string, game: string) => string; someone: string; body: string; join: string }> = {
  en: {
    play: (w, g) => `${w} invited you to play ${g}`,
    race: (w, g) => `${w} challenged you to a ${g} race`,
    someone: "A friend",
    body: "Tap to take your seat at their table on GameLake. Free, in your browser, no download.",
    join: "Join the game",
  },
  es: {
    play: (w, g) => `${w} te invitó a jugar a ${g}`,
    race: (w, g) => `${w} te reta a una carrera de ${g}`,
    someone: "Un amigo",
    body: "Toca para sentarte en su mesa de GameLake. Gratis, en tu navegador, sin descargas.",
    join: "Unirme a la partida",
  },
  pt: {
    play: (w, g) => `${w} convidou você para jogar ${g}`,
    race: (w, g) => `${w} desafiou você para uma corrida de ${g}`,
    someone: "Um amigo",
    body: "Toque para sentar na mesa dele no GameLake. Grátis, no navegador, sem download.",
    join: "Entrar na partida",
  },
  tr: {
    play: (w, g) => `${w} seni ${g} oynamaya davet etti`,
    race: (w, g) => `${w} sana ${g} yarışı teklif etti`,
    someone: "Bir arkadaşın",
    body: "GameLake'teki masasına oturmak için dokun. Ücretsiz, tarayıcında, indirme yok.",
    join: "Oyuna katıl",
  },
  fr: {
    play: (w, g) => `${w} vous invite à jouer à ${g}`,
    race: (w, g) => `${w} vous défie à une course de ${g}`,
    someone: "Un ami",
    body: "Touchez pour rejoindre sa table sur GameLake. Gratuit, dans le navigateur, sans téléchargement.",
    join: "Rejoindre la partie",
  },
  de: {
    play: (w, g) => `${w} lädt dich zu ${g} ein`,
    race: (w, g) => `${w} fordert dich zu einem ${g}-Wettlauf heraus`,
    someone: "Ein Freund",
    body: "Tippe, um dich an den Tisch auf GameLake zu setzen. Kostenlos, im Browser, ohne Download.",
    join: "Mitspielen",
  },
  it: {
    play: (w, g) => `${w} ti ha invitato a giocare a ${g}`,
    race: (w, g) => `${w} ti ha sfidato a una gara di ${g}`,
    someone: "Un amico",
    body: "Tocca per prendere posto al suo tavolo su GameLake. Gratis, nel browser, senza scaricare nulla.",
    join: "Entra nella partita",
  },
  pl: {
    play: (w, g) => `${w} zaprasza cię do gry: ${g}`,
    race: (w, g) => `${w} rzuca ci wyzwanie: wyścig w ${g}`,
    someone: "Znajomy",
    body: "Dotknij, żeby zająć miejsce przy stole w GameLake. Za darmo, w przeglądarce, bez pobierania.",
    join: "Dołącz do gry",
  },
  nl: {
    play: (w, g) => `${w} heeft je uitgenodigd om ${g} te spelen`,
    race: (w, g) => `${w} daagt je uit voor een race in ${g}`,
    someone: "Een vriend",
    body: "Tik om plaats te nemen aan hun tafel op GameLake. Gratis, in je browser, zonder download.",
    join: "Doe mee",
  },
  sv: {
    play: (w, g) => `${w} bjöd in dig att spela ${g}`,
    race: (w, g) => `${w} utmanade dig på ett race i ${g}`,
    someone: "En vän",
    body: "Tryck för att ta plats vid deras bord på GameLake. Gratis, i webbläsaren, ingen nedladdning.",
    join: "Gå med i spelet",
  },
  ja: {
    play: (w, g) => `${w}があなたを${g}に招待しました`,
    race: (w, g) => `${w}が${g}レースであなたに挑戦しました`,
    someone: "友だち",
    body: "タップしてGameLakeのテーブルの席に着きましょう。無料、ブラウザで遊べて、ダウンロード不要です。",
    join: "ゲームに参加",
  },
  ko: {
    play: (w, g) => `${w}님이 ${g} 게임에 초대했어요`,
    race: (w, g) => `${w}님이 ${g} 대결을 신청했어요`,
    someone: "친구",
    body: "눌러서 GameLake에서 친구의 테이블에 앉으세요. 무료, 브라우저에서, 설치 없이.",
    join: "게임 참가",
  },
};

/**
 * French and Spanish put an article after "jouer à" / "jugar a" ("jouer aux échecs", "jugar al ajedrez"), and the
 * challenge reads best the same way ("vous défie au sudoku", "te reta al sudoku"). Game id → that phrase.
 * Games missing here fall back to the plain templates above.
 */
const WITH_ARTICLE: Partial<Record<Locale, Record<string, string>>> = {
  fr: {
    chess: "aux échecs",
    checkers: "aux dames",
    dominoes: "aux dominos",
    tictactoe: "au morpion",
    battleship: "à la bataille navale",
    ludo: "aux petits chevaux",
    connect4: "au 4 en ligne",
    gomoku: "au gomoku",
    reversi: "au Reversi",
    isolation: "à l'Isolation",
    goose: "au jeu de l'oie",
    mancala: "au mancala",
    pingpong: "au ping-pong",
    tabletennis: "au tennis de table",
    airhockey: "au air hockey",
    crossword: "aux mots croisés",
    wordguess: "au Mot mystère",
    lingle: "à Endless Lingle",
    wordsearch: "aux mots mêlés",
    sudoku: "au sudoku",
    minesweeper: "au démineur",
    nonograms: "au logimage",
    watersort: "au Water Sort",
    jigsaw: "au puzzle",
    "2048": "au 2048",
    spacerocks: "aux Rochers de l'espace",
    minigolf: "au mini-golf",
    brickbreaker: "au casse-briques",
    pinball: "au flipper",
    whackamole: "au Tape-taupe",
    applegame: "au Jeu des Pommes",
    reaction: "au Test de réaction",
    typing: "au Test de dactylographie",
    maze: "au Labyrinthe",
    wordchain: "à la Chaîne de mots",
    wordtiles: "au Jeu de lettres",
    stop: "au Petit Bac",
    colorbynumber: "au Coloriage magique",
    colorlines: "aux Lignes de couleurs",
    arrowwords: "aux Mots fléchés",
    yutnori: "au Yut Nori",
    janggi: "au Janggi",
    dinorun: "au jeu du dinosaure",
    scramble: "aux mots mélangés",
    groups: "aux Groupes de mots",
    belote: "à la belote",
    klaverjassen: "au klaverjas",
    chinesecheckers: "aux dames chinoises",
    batak: "au Batak",
    farkle: "au Farkle",
    yatzy: "au Yams",
    okey: "à l'okey",
    okey101: "au 101 Okey",
    wordladder: "à l'Échelle de mots",
    hangman: "au pendu",
    memory: "au jeu de mémoire",
    shutthebox: "à Ferme la Boîte",
    backgammon: "au backgammon",
    dotsandboxes: "à la pipopipette",
    morris: "au jeu du moulin",
    truco: "au truco",
    cribbage: "au cribbage",
    pinochle: "au pinochle",
    burraco: "au burraco",
    scala40: "à la scala 40",
    crazyeights: "au 8 américain",
    machiavelli: "à Machiavelli",
    briscola: "à la briscola",
    scopa: "à la scopa",
    tressette: "au tressette",
  },
  es: {
    chess: "al ajedrez",
    checkers: "a las damas",
    dominoes: "al dominó",
    tictactoe: "al tres en raya",
    battleship: "a Hundir la flota",
    ludo: "al Ludo",
    connect4: "al 4 en raya",
    gomoku: "al gomoku",
    reversi: "al Reversi",
    isolation: "al Aislamiento",
    goose: "a la Oca",
    mancala: "al Mancala",
    pingpong: "al ping pong",
    tabletennis: "al tenis de mesa",
    airhockey: "ad air hockey",
    crossword: "al crucigrama",
    wordguess: "a Adivina la palabra",
    lingle: "a Endless Lingle",
    wordsearch: "a la sopa de letras",
    sudoku: "al sudoku",
    minesweeper: "al buscaminas",
    nonograms: "a los nonogramas",
    watersort: "a Ordenar colores",
    jigsaw: "al rompecabezas",
    "2048": "al 2048",
    spacerocks: "a Rocas espaciales",
    minigolf: "al minigolf",
    brickbreaker: "al Brick Breaker",
    pinball: "al pinball",
    whackamole: "a Golpea al topo",
    applegame: "al Juego de las Manzanas",
    reaction: "al Test de reflejos",
    typing: "a la Práctica de mecanografía",
    maze: "al Laberinto",
    wordchain: "a la Cadena de palabras",
    wordtiles: "a Fichas de letras",
    stop: "al Stop",
    colorbynumber: "a Colorear por números",
    colorlines: "a Líneas de colores",
    arrowwords: "a los Autodefinidos",
    yutnori: "al Yut Nori",
    janggi: "al Janggi",
    dinorun: "al juego del dinosaurio",
    scramble: "a Palabras desordenadas",
    groups: "a Agrupar palabras",
    belote: "a la belote",
    klaverjassen: "al klaverjas",
    chinesecheckers: "a las damas chinas",
    batak: "al Batak",
    farkle: "al Farkle",
    yatzy: "al Yatzy",
    okey: "al okey",
    okey101: "al 101 Okey",
    wordladder: "a la Escalera de palabras",
    hangman: "al ahorcado",
    memory: "al juego de memoria",
    shutthebox: "a Cierra la Caja",
    backgammon: "al backgammon",
    dotsandboxes: "al timbiriche",
    morris: "al juego del molino",
    truco: "al truco",
    cribbage: "al cribbage",
    pinochle: "al pinochle",
    burraco: "al burraco",
    scala40: "a la Scala 40",
    crazyeights: "a Ocho locos",
    machiavelli: "a Machiavelli",
    briscola: "a la briscola",
    scopa: "a la scopa",
    tressette: "al tresillo italiano",
  },
};
const ARTICLE_TITLE: Partial<Record<Locale, { play: (who: string, g: string) => string; race: (who: string, g: string) => string }>> = {
  fr: { play: (w, g) => `${w} vous invite à jouer ${g}`, race: (w, g) => `${w} vous défie ${g}` },
  es: { play: (w, g) => `${w} te invitó a jugar ${g}`, race: (w, g) => `${w} te reta ${g}` },
};

/**
 * The friend's own language from their browser (Accept-Language), if the site has it. A table plays the same in every
 * language (each seat's page shows its own words), so a Dutch friend invited from the English page lands on the Dutch one.
 * Games whose content follows the table's language (word races: `byLocale`) keep the table's.
 */
function visitorLocale(header: string | null): Locale | null {
  const prefs = (header ?? "")
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = Number(params.find((x) => x.trim().startsWith("q="))?.trim().slice(2) ?? "1");
      return { lang: tag.split("-")[0], q: Number.isFinite(q) ? q : 0, i };
    })
    .filter((x) => x.lang && x.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const x of prefs) if ((locales as readonly string[]).includes(x.lang)) return x.lang as Locale;
  return null;
}

/** Table games that only live on a hidden playtest page for now; move them to games.ts when they launch. */
const PLAYTEST: Record<string, string> = {};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const onRequestGet: PagesFunction<Env, "code"> = async ({ request, env, params }) => {
  const url = new URL(request.url);
  const code = cleanCode(String(params.code ?? ""));
  // opened in the Android app (?app=android): every address we send it to stays in app mode
  const inApp = url.searchParams.get("app") === "android";
  const app = (u: URL) => {
    if (inApp) u.searchParams.set("app", "android");
    return u;
  };
  const home = app(new URL("/", url)).toString();
  if (!validCode(code) || !env.TABLE) return Response.redirect(home, 302);

  let info: { ok: boolean; closed?: boolean; game?: string; locale?: string; host?: string | null; options?: Record<string, string> } = { ok: false };
  try {
    const r = await env.TABLE.get(env.TABLE.idFromName(code)).fetch("https://table/info");
    info = await r.json();
  } catch {
    /* table server unreachable */
  }
  // games still on a hidden playtest page (not in games.ts): the link goes there, with the table
  const playtest = info.game ? PLAYTEST[info.game] : undefined;
  if (playtest) return Response.redirect(app(new URL(`${playtest}?table=${code}`, url)).toString(), 302);
  const game = games.find((g) => g.id === info.game);
  if (!game) return Response.redirect(home, 302);

  const tableLocale: Locale = info.locale && isLocale(info.locale) ? info.locale : "en";
  const locale: Locale = metaOf(info.game as TableGame).byLocale ? tableLocale : (visitorLocale(request.headers.get("accept-language")) ?? tableLocale);
  // a table that has closed since the link was sent: its game page says so ("{host}'s table has closed") and offers
  // a new table, Hops or a quick match, instead of dropping the friend on the home page
  if (!info.ok) {
    const back = new URL(localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`), url);
    back.searchParams.set("table", code);
    return Response.redirect(app(back).toString(), 302);
  }
  const t = T[locale];
  const name = game.name[locale];
  const who = info.host || t.someone;
  const race = metaOf(info.game as TableGame).kind === "race";
  const withArticle = WITH_ARTICLE[locale]?.[game.id];
  const at = withArticle ? ARTICLE_TITLE[locale] : undefined;
  // settings shown as they are (Chess "5+0") go after the title, so the friend sees the time control first
  const specs = metaOf(info.game as TableGame).options ?? {};
  const tags = Object.entries(info.options ?? {})
    .filter(([k, v]) => specs[k]?.tag && typeof v === "string" && specs[k].values.includes(v))
    .map(([, v]) => v);
  const base = at && withArticle ? (race ? at.race(who, withArticle) : at.play(who, withArticle)) : race ? t.race(who, name) : t.play(who, name);
  const title = tags.length ? `${base} (${tags.join(", ")})` : base;
  const target = new URL(localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`), url);
  target.searchParams.set("table", code);
  app(target);
  const cover = coverUrl(game.art);
  const image = cover ? new URL(cover, url).toString() : null;

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | GameLake</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(t.body)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GameLake">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.body)}">
<meta property="og:url" content="${esc(url.toString())}">
${image ? `<meta property="og:image" content="${esc(image)}">\n<meta name="twitter:card" content="summary_large_image">` : `<meta name="twitter:card" content="summary">`}
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(t.body)}">
<meta http-equiv="refresh" content="0;url=${esc(target.toString())}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a1f2b;color:#eef6ee;font:600 16px system-ui,sans-serif;text-align:center;padding:24px}a{color:#c8f53b}</style>
</head>
<body>
<p>${esc(title)}<br><a href="${esc(target.toString())}">${esc(t.join)}</a></p>
<script>location.replace(${JSON.stringify(target.toString())})</script>
</body>
</html>`;
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
};
