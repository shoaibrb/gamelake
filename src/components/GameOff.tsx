"use client";

import { useEffect, type ReactNode } from "react";
import { useGameOff } from "@/lib/siteConfig";
import { setErrorGame } from "@/lib/errorLog";
import type { Locale } from "@/lib/i18n";
import s from "./gameOff.module.css";

/** A game to try instead (worked out on the server by GameBody). */
export type OffPick = { id: string; name: string; href: string; cover: string | null; alt: string };

const T: Record<Locale, [string, string]> = {
  en: ["Back soon", "We're fixing this game right now. Try one of these in the meantime."],
  es: ["Vuelve pronto", "Estamos arreglando este juego ahora mismo. Mientras tanto, prueba uno de estos."],
  pt: ["Já volta", "Estamos consertando este jogo agora. Enquanto isso, experimente um destes."],
  tr: ["Yakında geri dönüyor", "Bu oyunu şu anda düzeltiyoruz. Bu arada bunlardan birini dene."],
  fr: ["Bientôt de retour", "On répare ce jeu en ce moment. En attendant, essaie l'un de ceux-ci."],
  de: ["Gleich wieder da", "Wir reparieren dieses Spiel gerade. Probier so lange eins von diesen."],
  pl: ["Zaraz wracamy", "Właśnie naprawiamy tę grę. W międzyczasie spróbuj jednej z tych."],
  it: ["Torna presto", "Stiamo sistemando questo gioco proprio ora. Nel frattempo prova uno di questi."],
  nl: ["Zo terug", "We repareren dit spel nu. Probeer in de tussentijd een van deze."],
  sv: ["Snart tillbaka", "Vi lagar det här spelet just nu. Testa något av de här så länge."],
  ja: ["まもなく復旧します", "ただいまこのゲームを修正しています。しばらくのあいだ、こちらのゲームをどうぞ。"],
  ko: ["곧 돌아올게요", "지금 이 게임을 고치는 중이에요. 그동안 이 게임들을 해 보세요."],
};

/**
 * The game, unless it is switched off for repairs in admin › Health: then a "Back soon" card with three
 * other games. Embeds on other sites always show the game (they are left alone). Also tells the error
 * log which game this page is.
 */
export function GameOff({ id, locale, picks, children }: { id: string; locale: Locale; picks: OffPick[]; children: ReactNode }) {
  const off = useGameOff(id);
  useEffect(() => setErrorGame(id), [id]);
  const embed = typeof document !== "undefined" && document.documentElement.hasAttribute("data-embed");
  if (!off || embed) return <>{children}</>;
  const [title, body] = T[locale] ?? T.en;
  return (
    <div className={s.wrap} role="status">
      <div className={s.icon} aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
        </svg>
      </div>
      <h2 className={s.title}>{title}</h2>
      <p className={s.body}>{body}</p>
      <div className={s.picks}>
        {picks.map((p) => (
          <a key={p.id} href={p.href} className={s.pick}>
            {p.cover ? <img src={p.cover} alt={p.alt} width={96} height={96} loading="lazy" /> : <span className={s.blank} />}
            <span>{p.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
