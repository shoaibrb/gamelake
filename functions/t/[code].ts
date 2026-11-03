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
import { isLocale, localePath, type Locale } from "../../src/lib/i18n";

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
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const onRequestGet: PagesFunction<Env, "code"> = async ({ request, env, params }) => {
  const url = new URL(request.url);
  const code = cleanCode(String(params.code ?? ""));
  const home = new URL("/", url).toString();
  if (!validCode(code) || !env.TABLE) return Response.redirect(home, 302);

  let info: { ok: boolean; game?: string; locale?: string; host?: string | null } = { ok: false };
  try {
    const r = await env.TABLE.get(env.TABLE.idFromName(code)).fetch("https://table/info");
    info = await r.json();
  } catch {
    /* table server unreachable */
  }
  const game = games.find((g) => g.id === info.game);
  if (!info.ok || !game) return Response.redirect(home, 302);

  const locale: Locale = info.locale && isLocale(info.locale) ? info.locale : "en";
  const t = T[locale];
  const name = game.name[locale];
  const who = info.host || t.someone;
  const race = metaOf(info.game as TableGame).kind === "race";
  const title = race ? t.race(who, name) : t.play(who, name);
  const target = new URL(localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`), url);
  target.searchParams.set("table", code);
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
