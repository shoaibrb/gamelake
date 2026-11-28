"use client";

import { useEffect, useRef, useState } from "react";
import { locales, type Locale } from "@/lib/i18n";
import { LANG_SUGGEST } from "@/lib/langSuggestStrings";
import s from "./langSuggest.module.css";

/** Set once the visitor picks "Stay in …": the card never comes back in this browser. */
const STAY_KEY = "gl-lang-stay";

/** The first language in the browser's list that the site has (pt-BR → pt), or null. */
function browserLocale(): Locale | null {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of list) {
    const base = (tag || "").toLowerCase().split("-")[0];
    if ((locales as readonly string[]).includes(base)) return base as Locale;
  }
  return null;
}

/** The same page in `loc`, from the page's own hreflang links (so it works for every game and variant page). */
function pageIn(loc: Locale): string | null {
  for (const l of document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')) {
    const h = (l.getAttribute("hreflang") || "").toLowerCase().split("-")[0];
    if (h !== loc) continue;
    try {
      const u = new URL(l.href, location.href);
      return u.pathname;
    } catch {
      return null;
    }
  }
  return null;
}

/** Something else wants the person's attention first: the cookie banner, the How to play card, a sheet or an end card. */
const busy = () => !!document.querySelector('[role="dialog"], [data-coach]') || document.documentElement.classList.contains("gl-full");

/**
 * A Dutch phone on the English page of a game (often from a link in a chat or an AI answer) is offered the Dutch page once:
 * only when the page opens (never after they've started playing), never on top of another card, and "Stay in …" is remembered.
 * Nothing is sent anywhere; the address keeps its ?table= so a friend's invite still lands at the table.
 */
export function LangSuggest({ locale }: { locale: Locale }) {
  const [offer, setOffer] = useState<{ loc: Locale; href: string } | null>(null);
  const started = useRef(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-app") || root.hasAttribute("data-embed")) return;
    try {
      if (localStorage.getItem(STAY_KEY)) return;
    } catch {
      /* storage blocked: still offer, just can't remember the answer */
    }
    const loc = browserLocale();
    if (!loc || loc === locale) return;
    const path = pageIn(loc);
    if (!path) return;
    const href = path + location.search + location.hash;

    // a tap or key in the game (or Play on its How to play card) means they're playing: no card from then on; the card
    // waits for the next visit rather than land on a game in progress
    const play = (e: Event) => {
      if (!(e.target as Element | null)?.closest?.("[data-player], [data-coach]")) return;
      started.current = true;
      setOffer(null);
    };
    document.addEventListener("pointerdown", play, { capture: true });
    document.addEventListener("keydown", play, { capture: true });

    let tries = 0;
    const timer = window.setInterval(() => {
      if (started.current || ++tries > 20) return window.clearInterval(timer);
      if (busy()) return;
      window.clearInterval(timer);
      setOffer({ loc, href });
    }, 1000);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("pointerdown", play, { capture: true });
      document.removeEventListener("keydown", play, { capture: true });
    };
  }, [locale]);

  // never over the game's own buttons (29 Nov 2026: on phones it sat on Escape Room's Play buttons): when it would cover
  // one, it moves to the top of the screen; it looks again as the page scrolls
  useEffect(() => {
    if (!offer) return;
    let raf = 0;
    const place = () => {
      raf = 0;
      const card = ref.current;
      if (!card) return;
      const hits = (top: boolean) => {
        const h = card.offsetHeight;
        const y0 = top ? 8 : card.getBoundingClientRect().bottom - h;
        const y1 = y0 + h;
        let n = 0;
        for (const b of document.querySelectorAll("[data-player] button, [data-player] a, [data-gl-play]")) {
          const r = b.getBoundingClientRect();
          if (r.width && r.bottom > y0 && r.top < y1) n++;
        }
        return n;
      };
      card.removeAttribute("data-at");
      const below = hits(false);
      if (below && hits(true) < below) card.setAttribute("data-at", "top");
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [offer]);

  if (!offer) return null;
  const t = LANG_SUGGEST[offer.loc];
  const stay = () => {
    try {
      localStorage.setItem(STAY_KEY, "1");
    } catch {
      /* storage blocked */
    }
    setOffer(null);
  };
  return (
    <aside ref={ref} className={s.card} lang={offer.loc} aria-label={t.title} data-app-hide="">
      <div className={s.top}>
        <svg className={s.globe} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <div>
          <b className={s.title}>{t.title}</b>
          <span className={s.body}>{t.body}</span>
        </div>
      </div>
      <div className={s.buttons}>
        <a className={s.go} href={offer.href} hrefLang={offer.loc}>
          {t.go}
        </a>
        <button type="button" className={s.stay} lang={locale} onClick={stay}>
          {LANG_SUGGEST[locale].stay}
        </button>
      </div>
    </aside>
  );
}
