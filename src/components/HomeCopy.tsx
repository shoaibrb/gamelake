import { Fragment, type ReactNode } from "react";
import { IntentLink } from "./IntentLink";
import { KEYWORD_MAP } from "@/data/keywordMap";
import { games } from "@/lib/games";
import { gameName } from "@/lib/gameNames";
import { gameHref } from "@/lib/gameRoute";
import { categoryPath } from "@/lib/categories";
import { twoPath } from "@/lib/twoPlayerGames";
import { friendsPath } from "@/lib/friendsGames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { quizPath } from "@/lib/quizHub";
import { footballPath } from "@/lib/footballHub";
import { couplesPath } from "@/lib/couples";
import { parkourPath } from "@/lib/parkour";
import type { Locale } from "@/lib/i18n";
import s from "./homeCopy.module.css";

/** Pages the copy may link to that aren't built yet (and the home page itself): their words show as plain text. */
const NOT_LIVE = new Set(["/", ...KEYWORD_MAP.filter((o) => o.status !== "live").map((o) => o.path)]);

/**
 * `@owner` links: the page that owns the term in each language (keyword map ids). An id missing here, or one whose
 * page isn't live yet (multiplayer, solitaire, sports), shows its words as plain text until the page exists.
 */
const OWNERS: Record<string, (l: Locale) => string | undefined> = {
  two: twoPath,
  friends: friendsPath,
  daily: dailyHubPath,
  quiz: quizPath,
  football: footballPath,
  couples: couplesPath,
  parkour: parkourPath,
  cards: (l) => categoryPath(l, "cards"),
  board: (l) => categoryPath(l, "board"),
  puzzle: (l) => categoryPath(l, "puzzle"),
  word: (l) => categoryPath(l, "word"),
  arcade: (l) => categoryPath(l, "arcade"),
  io: (l) => categoryPath(l, "io"),
  idle: (l) => categoryPath(l, "idle"),
};
const liveOwner = (id: string) => KEYWORD_MAP.find((o) => o.id === id)?.status === "live";

const byId = new Map(games.map((g) => [g.id, g]));

/**
 * Tiny markdown: "# " title, "## " headings, "- " lists, [words](/path/) or [words](@owner) links, [[game]] = the game's
 * name in this language linked to its page, {{game}} = the name alone.
 */
function inline(text: string, key: string, locale: Locale): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[\[([a-z0-9-]+)\]\]|\{\{([a-z0-9-]+)\}\}|\[([^\]]+)\]\(([^)]+)\)/g;
  let at = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  const link = (href: string | undefined, words: string) =>
    href ? (
      <IntentLink key={`${key}-${i++}`} href={href}>
        {words}
      </IntentLink>
    ) : (
      <Fragment key={`${key}-${i++}`}>{words}</Fragment>
    );
  while ((m = re.exec(text))) {
    if (m.index > at) out.push(text.slice(at, m.index));
    if (m[1]) {
      const g = byId.get(m[1]);
      out.push(link(g ? gameHref(locale, g) : undefined, gameName(m[1], locale)));
    } else if (m[2]) {
      out.push(<Fragment key={`${key}-${i++}`}>{gameName(m[2], locale)}</Fragment>);
    } else {
      const [, , , words, href] = m;
      if (href.startsWith("@")) {
        const id = href.slice(1);
        out.push(link(liveOwner(id) ? OWNERS[id]?.(locale) : undefined, words));
      } else out.push(link(NOT_LIVE.has(href) ? undefined : href, words));
    }
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** The home page's long copy, under the games (server-rendered: crawlers and answer engines read it as HTML). */
export function HomeCopy({ md, locale }: { md: string; locale: Locale }) {
  const blocks = md.trim().split(/\n\n+/);
  return (
    <section className={s.copy} aria-labelledby="home-about" lang={locale}>
      {blocks.map((b, n) => {
        const k = `b${n}`;
        if (b.startsWith("# ")) return <h2 key={k} id="home-about" className={s.title}>{b.slice(2)}</h2>;
        if (b.startsWith("## ")) return <h3 key={k}>{b.slice(3)}</h3>;
        if (b.startsWith("- "))
          return (
            <ul key={k}>
              {b.split("\n").map((l, j) => (
                <li key={j}>{inline(l.slice(2), `${k}-${j}`, locale)}</li>
              ))}
            </ul>
          );
        return <p key={k}>{inline(b, k, locale)}</p>;
      })}
    </section>
  );
}
