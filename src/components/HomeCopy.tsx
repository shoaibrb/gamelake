import { Fragment, type ReactNode } from "react";
import { IntentLink } from "./IntentLink";
import { KEYWORD_MAP } from "@/data/keywordMap";
import s from "./homeCopy.module.css";

/** Pages the copy may link to that aren't built yet (and the home page itself): their words show as plain text. */
const NOT_LIVE = new Set(["/", ...KEYWORD_MAP.filter((o) => o.status !== "live").map((o) => o.path)]);

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let at = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const [, words, href] = m;
    out.push(
      NOT_LIVE.has(href) ? (
        <Fragment key={`${key}-${i++}`}>{words}</Fragment>
      ) : (
        <IntentLink key={`${key}-${i++}`} href={href}>
          {words}
        </IntentLink>
      ),
    );
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** The home page's long copy, under the games (server-rendered: crawlers and answer engines read it as HTML). */
export function HomeCopy({ md }: { md: string }) {
  const blocks = md.trim().split(/\n\n+/);
  return (
    <section className={s.copy} aria-labelledby="home-about">
      {blocks.map((b, n) => {
        const k = `b${n}`;
        if (b.startsWith("# ")) return <h2 key={k} id="home-about" className={s.title}>{b.slice(2)}</h2>;
        if (b.startsWith("## ")) return <h3 key={k}>{b.slice(3)}</h3>;
        if (b.startsWith("- "))
          return (
            <ul key={k}>
              {b.split("\n").map((l, j) => (
                <li key={j}>{inline(l.slice(2), `${k}-${j}`)}</li>
              ))}
            </ul>
          );
        return <p key={k}>{inline(b, k)}</p>;
      })}
    </section>
  );
}
