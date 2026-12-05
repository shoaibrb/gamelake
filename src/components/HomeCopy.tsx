import { Fragment, type ReactNode } from "react";
import { IntentLink } from "./IntentLink";
import { KEYWORD_MAP } from "@/data/keywordMap";
import { games } from "@/lib/games";
import { gameName } from "@/lib/gameNames";
import { gameHref } from "@/lib/gameRoute";
import { variants, variantHref } from "@/lib/variants";
import { localizedArticlePath, translationOf } from "@/lib/guides";
import { categoryPath } from "@/lib/categories";
import { twoPath } from "@/lib/twoPlayerGames";
import { friendsPath } from "@/lib/friendsGames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { quizPath } from "@/lib/quizHub";
import { footballPath } from "@/lib/footballHub";
import { couplesPath } from "@/lib/couples";
import { christmasPath } from "@/lib/christmas";
import { newYearPath } from "@/lib/newyear";
import { valentinePath } from "@/lib/valentine";
import { parkourPath } from "@/lib/parkour";
import { newHubPath } from "@/lib/hubs/newHubs";
import { localePath, type Locale } from "@/lib/i18n";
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
  christmas: christmasPath,
  newyear: newYearPath,
  valentine: valentinePath,
  parkour: parkourPath,
  cards: (l) => categoryPath(l, "cards"),
  board: (l) => categoryPath(l, "board"),
  puzzle: (l) => categoryPath(l, "puzzle"),
  word: (l) => categoryPath(l, "word"),
  arcade: (l) => categoryPath(l, "arcade"),
  io: (l) => categoryPath(l, "io"),
  idle: (l) => categoryPath(l, "idle"),
  multiplayer: (l) => newHubPath("multi", l),
  multi: (l) => newHubPath("multi", l),
  solitaire: (l) => newHubPath("solitaire", l),
  sports: (l) => newHubPath("sports", l),
};
const liveOwner = (id: string) => KEYWORD_MAP.find((o) => o.id === (id === "multi" ? "multiplayer" : id))?.status === "live";

const byId = new Map(games.map((g) => [g.id, g]));
const vById = new Map(variants.map((v) => [v.id as string, v]));
/** a game's or a variation page's name in this language ([[x]] takes both) */
const nameOf = (id: string, locale: Locale) => vById.get(id)?.name[locale] ?? gameName(id, locale);

/**
 * Tiny markdown: "# " title, "## " headings, "- " lists, [words](/path/) or [words](@owner) links, [words](#game) = that
 * game's page, [words](guide:slug) = that guide in this language, [[game]] = the game's name in this language linked to its
 * page, {{game}} = the name alone, **bold**.
 */
function inline(text: string, key: string, locale: Locale): ReactNode[] {
  // **bold** first (the FAQ's questions); links inside it still work
  if (text.includes("**")) {
    const parts = text.split("**");
    return parts.flatMap((part, n): ReactNode[] => (n % 2 ? [<strong key={`${key}-s${n}`}>{inline(part, `${key}-s${n}`, locale)}</strong>] : inline(part, `${key}-t${n}`, locale)));
  }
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
      const v = g ? undefined : vById.get(m[1]);
      out.push(link(g ? gameHref(locale, g) : v ? variantHref(locale, v) : undefined, nameOf(m[1], locale)));
    } else if (m[2]) {
      out.push(<Fragment key={`${key}-${i++}`}>{nameOf(m[2], locale)}</Fragment>);
    } else {
      const [, , , words, href] = m;
      if (href.startsWith("@")) {
        const id = href.slice(1);
        out.push(link(liveOwner(id) ? OWNERS[id]?.(locale) : undefined, words));
      } else if (href.startsWith("#")) {
        // [words](#game): the game's page with other words than its name
        // [words](#variant-id): a variation page (Solitaire turn 3, Spider 4 suits …)
        const g = byId.get(href.slice(1));
        const v = g ? undefined : variants.find((x) => x.id === href.slice(1));
        out.push(link(g ? gameHref(locale, g) : v ? variantHref(locale, v) : undefined, words));
      } else if (href.startsWith("guide:")) {
        // [words](guide:english-slug): that guide in this language, plain words where it isn't translated
        const a = translationOf(href.slice(6), locale);
        out.push(link(a ? localizedArticlePath(a) : undefined, words));
      } else if (href === "/") out.push(link(localePath(locale), words));
      else out.push(link(NOT_LIVE.has(href) ? undefined : href, words));
    }
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** Tiny markdown to blocks (no wrapper): "# " = h2 (with `titleId`), "## " = h3, "- " lists, paragraphs. */
export function copyBlocks(md: string, locale: Locale, titleId?: string): ReactNode[] {
  return md
    .trim()
    .split(/\n\n+/)
    .map((b, n) => {
      const k = `b${n}`;
      if (b.startsWith("# ")) return <h2 key={k} id={titleId}>{inline(b.slice(2), k, locale)}</h2>;
      if (b.startsWith("## ")) return <h3 key={k}>{inline(b.slice(3), k, locale)}</h3>;
      if (b.startsWith("- "))
        return (
          <ul key={k}>
            {b.split("\n").map((l, j) => (
              <li key={j}>{inline(l.replace(/^- /, ""), `${k}-${j}`, locale)}</li>
            ))}
          </ul>
        );
      // a question with its answer on the next line: the line break stays
      const lines = b.split("\n");
      return <p key={k}>{lines.flatMap((l, j) => (j ? [<br key={`${k}-br${j}`} />, ...inline(l, `${k}-${j}`, locale)] : inline(l, `${k}-${j}`, locale)))}</p>;
    });
}

/** Questions in the copy written as "**Question?** Answer." (for FAQPage data). */
export function copyFaq(md: string, locale: Locale): [string, string][] {
  const plain = (t: string) => t.replace(/\[\[([a-z0-9-]+)\]\]|\{\{([a-z0-9-]+)\}\}/g, (_m, a, b) => nameOf(a ?? b, locale)).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return md
    .split(/\n\n+/)
    .map((b) => /^\*\*(.+?\?)\*\*\s+([\s\S]+)$/.exec(b.trim()))
    .filter((m): m is RegExpExecArray => !!m)
    .map((m) => [plain(m[1]), plain(m[2])]);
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
