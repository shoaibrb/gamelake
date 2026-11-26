"use client";

import { useCallback, useEffect, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { socialStrings } from "@/lib/socialStrings";
import { gameName } from "@/lib/gameNames";
import { getAccount } from "@/lib/account";
import { parseFlair } from "@/lib/rewards";
import { acceptFriend, block, myAge, playerCard, requestFriend, unblock, unfriend, type Age, type PlayerCard as Card } from "@/lib/social";
import { FramedAvatar, nameClass } from "./Flair";
import { AgeCheck } from "./AgeCheck";
import { Sheet } from "./Sheet";
import x from "./social.module.css";

/**
 * Someone's card (a name tapped at a table, a friend row): level, the game you last played together, and Add friend /
 * Accept / Challenge / Block. Friends need the age check first; nothing here tells a player why a request didn't go.
 */
export function PlayerCard({ locale, id, onClose, onReport }: { locale: Locale; id: string | null; onClose: () => void; onReport?: () => void }) {
  const t = socialStrings[locale];
  const [card, setCard] = useState<Card | null>(null);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState<null | (() => void)>(null);
  const [age, setAge] = useState<Age>(0);
  const me = getAccount()?.user;
  const signed = !!me?.username;

  const load = useCallback(() => {
    if (!id) return;
    playerCard(id)
      .then(setCard)
      .catch(() => setCard(null));
  }, [id]);
  useEffect(() => {
    setCard(null);
    setAge(myAge());
    if (id && signed) load();
  }, [id, signed, load]);

  const act = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    await fn().catch(() => null);
    setBusy(false);
    load();
  };
  // friends need "13 or older" on the account: ask first, then do it
  const needAge = (fn: () => void) => (age === 1 ? fn() : age === 2 ? undefined : setAsking(() => fn));

  if (!id) return null;
  const p = card?.player;
  const fl = parseFlair(p?.hat);
  const played = card?.played ? t.playedTogether(gameName(card.played.game, locale)) : "";

  return (
    <>
      <Sheet open={!!id} onClose={onClose} title={p?.name ?? "…"} closeLabel={t.notNow} hideTitle>
        <div className={x.pc}>
          <FramedAvatar name={p?.name ?? "?"} frame={fl.frame} avatar={fl.avatar} size="xl" />
          <h2 className={`${x.pcName} ${fl.frame !== "none" ? nameClass(fl.frame) : ""}`}>{p?.name ?? "…"}</h2>
          {p && <p className={x.pcMeta}>{[t.level(p.level), played].filter(Boolean).join(" · ")}</p>}
          {card && signed && me?.id !== p?.id && (
            <>
              <div className={x.pcActs}>
                {card.blocked ? (
                  <button type="button" className={x.out} disabled={busy} onClick={() => void act(() => unblock(id))}>
                    {t.unblock}
                  </button>
                ) : card.friend ? (
                  <>
                    <span className={x.out} aria-disabled="true">
                      ✓ {t.isFriend}
                    </span>
                    <a className={x.go} href={`${localePath(locale, "together/")}?challenge=${encodeURIComponent(id)}&name=${encodeURIComponent(p?.name ?? "")}`}>
                      {t.challenge}
                    </a>
                  </>
                ) : card.got ? (
                  <button type="button" className={x.go} disabled={busy || age === 2} onClick={() => needAge(() => void act(() => acceptFriend(id)))}>
                    {t.accept}
                  </button>
                ) : card.sent ? (
                  <span className={x.out} aria-disabled="true">
                    {t.requested}
                  </span>
                ) : card.canAdd && age !== 2 ? (
                  <button type="button" className={x.go} disabled={busy} onClick={() => needAge(() => void act(() => requestFriend(id)))}>
                    {t.addFriend}
                  </button>
                ) : null}
              </div>
              <div className={x.pcMore}>
                {card.friend && !card.blocked && (
                  <button type="button" className={x.quiet} disabled={busy} onClick={() => void act(() => unfriend(id))}>
                    {t.unfriend}
                  </button>
                )}
                {!card.blocked && (
                  <button type="button" className={x.quiet} disabled={busy} onClick={() => void act(() => block(id))}>
                    {t.block}
                  </button>
                )}
                {onReport && (
                  <button type="button" className={x.quiet} onClick={() => (onClose(), onReport())}>
                    {t.report}
                  </button>
                )}
              </div>
              {!card.blocked && <p className={x.note}>{t.blockNote}</p>}
            </>
          )}
        </div>
      </Sheet>
      {asking && (
        <AgeCheck
          locale={locale}
          open
          onClose={() => setAsking(null)}
          onDone={(a) => {
            setAge(a);
            const go = asking;
            setAsking(null);
            if (a === 1) go();
          }}
        />
      )}
    </>
  );
}
