"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { type Locale } from "@/lib/i18n";
import { games, type Game } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { togetherStrings } from "@/lib/togetherStrings";
import { socialStrings } from "@/lib/socialStrings";
import { ensureSession, getAccount, ACCOUNT_EVENT } from "@/lib/account";
import { parseFlair } from "@/lib/rewards";
import {
  acceptFriend,
  cancelChallenge,
  declineFriend,
  listChallenges,
  loadSocial,
  myAge,
  onlineNow,
  requestFriend,
  requestByName,
  SOCIAL_EVENT,
  takeChallenge,
  wantChallenge,
  wantPost,
  type Age,
  type ChallengeList,
  type Social,
} from "@/lib/social";
import { isTableGame, metaOf, TABLE_GAMES } from "@/games/shared/tableProtocol";
import {
  askRematch,
  recentTables,
  type RecentTable,
} from "@/games/shared/recentTables";
import { FramedAvatar, nameClass } from "./Flair";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { DoorCode } from "./DoorCode";
import { PageTracker } from "./PageTracker";
import { Sheet } from "./Sheet";
import { AgeCheck } from "./AgeCheck";
import { PlayerCard } from "./PlayerCard";
import { SignUpForm, SignUpSheet } from "./SignUpSheet";
import { markRequestsSeen } from "@/lib/friendCount";
import t2 from "./together.module.css";
import x from "./social.module.css";
import f from "./friendsPage.module.css";
import { friendsPageStrings } from "@/lib/friendsPageStrings";

/** The server's username rule (functions/api `cleanUsername`). */
const NAME_OK = /^[A-Za-z0-9_]{3,20}$/;

/**
 * Friends (was "Play together"; Shoaib approved the canvas, 26 Nov 2026): your friends with who's online and a
 * Challenge button, requests, open challenges anyone can take (they replaced Quick match, which left people waiting
 * for nobody) and Play again. The address stays /together/.
 */

/** Games anyone can post a challenge for: online tables that strangers may join. */
const challengeable = (): Game[] =>
  Object.keys(TABLE_GAMES)
    .filter((id) => isTableGame(id) && !metaOf(id).friendsOnly)
    .map((id) => games.find((g) => g.id === id))
    .filter((g): g is Game => !!g);

const TILES = 4;

/** The faces behind the sign-up card (a picture of the idea, not real people). */
const TEASER: [string, string][] = [
  ["Lina", "aurora~none~octo"],
  ["Kaan", "sky~none~buzz"],
  ["Ana", "none~none~hoot"],
  ["Jonas", "none~none~bao"],
  ["Lucas", "none~none~blaze"],
];

function favourites(list: Game[]): Game[] {
  const score = new Map<string, number>();
  for (const r of recentTables())
    score.set(r.game, (score.get(r.game) ?? 0) + 3);
  try {
    (JSON.parse(localStorage.getItem("gl-recent") ?? "[]") as string[]).forEach(
      (id, i) => score.set(id, (score.get(id) ?? 0) + (8 - i) / 4),
    );
  } catch {
    /* no history */
  }
  return [...score.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => list.find((g) => g.id === id))
    .filter((g): g is Game => !!g);
}

const agoDay = (locale: Locale, at: number) => {
  const days = Math.round(
    (new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) /
      86_400_000,
  );
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  return days < 7
    ? rtf.format(-days, "day")
    : new Date(at).toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
      });
};

export function Together({ locale }: { locale: Locale }) {
  const tg = togetherStrings[locale];
  const t = socialStrings[locale];
  const fp = friendsPageStrings[locale];
  const list = useMemo(challengeable, []);
  const [signed, setSigned] = useState(false);
  const [ready, setReady] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [allFriends, setAllFriends] = useState(false);
  const [age, setAge] = useState<Age>(0);
  const [social, setSocial] = useState<Social | null>(null);
  const [online, setOnline] = useState<Set<string>>(() => new Set());
  const [playing, setPlaying] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Set<string>>(() => new Set());
  const [ch, setCh] = useState<ChallengeList | null>(null);
  const [recent, setRecent] = useState<RecentTable[]>([]);
  const [away, setAway] = useState<{ code: string; text: string } | null>(null);
  const [favs, setFavs] = useState<Game[]>([]);
  const [allOpen, setAllOpen] = useState(false);
  const [showOff, setShowOff] = useState(false);
  const [card, setCard] = useState<string | null>(null);
  const [asking, setAsking] = useState<null | (() => void)>(null);
  const [signing, setSigning] = useState(false);
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [sentNote, setSentNote] = useState(false);
  // the Add friend sheet's "Request sent" screen (who it went to) and its Copy of your own username
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  // the game picker: posting an open challenge, or challenging one friend
  const [pick, setPick] = useState<null | {
    to?: { id: string; name: string };
  }>(null);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [scope, setScope] = useState<0 | 1>(0);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const href = (g: Game, play: string) => `${gameHref(locale, g)}?play=${play}`;

  const refresh = useCallback(() => {
    const acc = getAccount();
    const s = !!acc?.user.username;
    setSigned(s);
    setReady(true);
    setAge(myAge());
    if (!s) return setSocial(null);
    loadSocial()
      .then((r) => {
        setSocial(r);
        if (r.age) setAge(r.age);
        // the requests are on screen now: the count on Friends and Me goes back to zero
        markRequestsSeen(Math.max(0, ...r.incoming.map((p) => p.at ?? 0)));
        if (r.friends.length)
          void onlineNow(r.friends.map((p) => p.id))
            .then((o) => (setOnline(o.on), setPlaying(o.playing)))
            .catch(() => null);
      })
      .catch(() => null);
  }, []);
  const loadCh = useCallback(() => {
    // guests take challenges too: they get a guest session first
    void ensureSession()
      .then(() => listChallenges())
      .then(setCh)
      .catch(() => null);
  }, []);

  useEffect(() => {
    refresh();
    loadCh();
    setFavs(favourites(list));
    const seen = new Set<string>();
    setRecent(
      recentTables()
        .filter(
          (r) => isTableGame(r.game) && games.some((g) => g.id === r.game),
        )
        .filter((r) => {
          const k = `${r.game}|${r.others
            .map((o) => o.name)
            .sort()
            .join(",")}`;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .slice(0, 4),
    );
    // a link from a player card: "Challenge" opens the game picker for that friend
    const q = new URLSearchParams(location.search);
    const to = q.get("challenge");
    if (to) {
      setPick({ to: { id: to, name: q.get("name") ?? "" } });
      history.replaceState(null, "", location.pathname);
    }
    const tick = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setNowMs(Date.now());
    }, 1000);
    const poll = setInterval(
      () => document.visibilityState === "visible" && loadCh(),
      10_000,
    );
    const again = () => (refresh(), loadCh());
    window.addEventListener(SOCIAL_EVENT, refresh);
    window.addEventListener(ACCOUNT_EVENT, again);
    return () => {
      clearInterval(tick);
      clearInterval(poll);
      window.removeEventListener(SOCIAL_EVENT, refresh);
      window.removeEventListener(ACCOUNT_EVENT, again);
    };
  }, [list, refresh, loadCh]);

  /** Friends need "13 or older": ask first, then do it. */
  const needAge = (fn: () => void) =>
    age === 1 ? fn() : age === 2 ? undefined : setAsking(() => fn);
  const needAccount = (fn: () => void) => (signed ? fn() : setSigning(true));

  const addByName = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim().replace(/^@/, "");
    if (!NAME_OK.test(n)) return;
    needAge(
      () =>
        void requestByName(n)
          .catch(() => null)
          .then(() => (setName(""), setSentNote(true), setSentTo(n))),
    );
  };

  const take = async (q: { game?: string; code?: string }) => {
    setMsg("");
    const r = await takeChallenge({ ...q, locale }).catch(() => ({
      code: null,
    }));
    if (r.code) location.href = `/t/${r.code}`;
    else {
      setMsg(t.gone);
      loadCh();
    }
  };

  // tiles: games with people waiting, your games, everything
  const waiting = ch?.games ?? {};
  const totalWaiting = Object.values(waiting).reduce((a, b) => a + b, 0);
  const byWaiting = (a: Game, b: Game) =>
    (waiting[b.id] ?? 0) - (waiting[a.id] ?? 0) ||
    (ch?.last[b.id] ?? 0) - (ch?.last[a.id] ?? 0);
  // most waiting first, then your usual games, then the rest
  const tiles = useMemo(() => {
    const fav = (g: Game) => favs.indexOf(g) + 1 || 999;
    return [...list].sort((a, b) => byWaiting(a, b) || fav(a) - fav(b));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, ch, favs]);
  const shownTiles = allOpen ? tiles : tiles.slice(0, TILES);

  const tileNote = (g: Game) => {
    const n = waiting[g.id] ?? 0;
    if (n) return null;
    const last = ch?.last[g.id];
    return last
      ? t.playedAgo(t.ago(((ch?.now ?? nowMs) - last) / 1000))
      : t.noOneYet;
  };

  const friends = social?.friends ?? [];
  const on = friends.filter((f) => online.has(f.id));
  const off = friends.filter((f) => !online.has(f.id));
  const mine = ch?.mine && (ch.mine.until ?? 0) > nowMs ? ch.mine : null;
  const fromFriends = (ch?.friends ?? []).filter(
    (e) => !mine || e.code !== mine.code,
  );
  const left = (until: number) => {
    const s = Math.max(0, Math.round((until - nowMs) / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  const pickList = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale);
    const pool = pick?.to ? [...list] : list;
    return pool
      .filter(
        (g) =>
          !q ||
          g.name[locale].toLocaleLowerCase(locale).includes(q) ||
          g.name.en.toLowerCase().includes(q),
      )
      .sort(
        (a, b) => (favs.indexOf(a) + 1 || 999) - (favs.indexOf(b) + 1 || 999),
      );
  }, [list, query, locale, favs, pick]);
  const pickedGame = list.find((g) => g.id === picked);

  const go = () => {
    if (!pickedGame) return;
    if (pick?.to) wantChallenge(pickedGame.id, pick.to.id, pick.to.name);
    else wantPost(pickedGame.id, scope);
    location.href = href(pickedGame, "invite");
  };

  const icon = (d: React.ReactNode, size = 18) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d}
    </svg>
  );
  const addIcon = icon(
    <>
      <circle cx="10" cy="8" r="4" />
      <path d="M3 20c1-4 4-6 7-6s6 2 7 6M19 8v6M16 11h6" />
    </>,
  );
  const chevron = icon(<path d="M9 6l6 6-6 6" />, 14);

  const swords = icon(
    <path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 6.5L13 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2" />,
    16,
  );
  const replay = icon(<path d="M4 12a8 8 0 1 0 3-6.3M4 4v4h4" />, 16);
  const gameOf = (id: string) => games.find((g) => g.id === id);
  const cover = (g: Game | undefined, cls: string) =>
    g ? (
      <span className={cls}>
        <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
      </span>
    ) : null;
  const avatar = (
    p: { name: string; hat: string },
    size: "sm" | "md" | "lg" | "xl" = "md",
  ) => {
    const fl = parseFlair(p.hat);
    return (
      <FramedAvatar
        name={p.name}
        frame={fl.frame}
        avatar={fl.avatar}
        size={size}
      />
    );
  };

  // not signed in: what Friends looks like, the sign-up card, and the door (joining a friend's table needs no account)
  if (ready && !signed)
    return (
      <div className={f.page}>
        <PageTracker page="together" locale={locale} />
        <div className={f.outCol}>
          <h1 className={f.h1}>{t.title}</h1>
          <div className={f.teaser} aria-hidden="true">
            {TEASER.map(([n, hat]) => (
              <span key={n} className={f.teaserFace}>
                {avatar({ name: n, hat }, "lg")}
                <small>{n}</small>
              </span>
            ))}
          </div>
          <section className={`${f.card} ${f.gate}`} aria-labelledby="fr-gate">
            <h2 id="fr-gate" className={f.gateTitle}>
              {t.gateTitle}
            </h2>
            <p className={f.muted}>{t.gateSub}</p>
            <ul className={f.perks}>
              {t.gatePerks.map((p) => (
                <li key={p}>
                  <span aria-hidden="true">✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <SignUpForm locale={locale} onDone={() => (refresh(), loadCh())} />
            <p className={f.small}>{t.noEmail}</p>
          </section>
          <DoorCode locale={locale} guest />
        </div>
      </div>
    );

  const noFriends = ready && friends.length === 0;
  const faces = [...on, ...off];
  const shownFaces = allFriends ? faces : faces.slice(0, 7);
  const statusOf = (id: string, seen: number) =>
    online.has(id)
      ? playing[id] && gameOf(playing[id])
        ? fp.playing(gameOf(playing[id])!.name[locale])
        : t.online
      : seen
        ? t.lastSeen(t.ago(Date.now() / 1000 - seen))
        : "";
  const challengeIn = (id: string, name: string, game?: string) => {
    if (game && list.some((g) => g.id === game)) {
      wantChallenge(game, id, name);
      location.href = href(gameOf(game)!, "invite");
    } else setPick({ to: { id, name } });
  };
  const met = (social?.met ?? []).filter(
    (p) => !social?.outgoing.includes(p.id),
  );
  const usual = (favs.length ? favs : list).slice(0, 4);
  // only the format is checked while typing (the server's own rule); empty or too short just keeps Send off
  const typed = name.trim().replace(/^@/, "");
  const nameBad = typed !== "" && /[^A-Za-z0-9_]/.test(typed);
  const myName = signed ? (getAccount()?.user.username ?? "") : "";

  const friendRow = (fr: Social["friends"][number]) => {
    const isOn = online.has(fr.id);
    const game = isOn ? playing[fr.id] : undefined;
    return (
      <li key={fr.id} className={f.friend}>
        <button type="button" className={f.who} onClick={() => setCard(fr.id)}>
          <span className={f.av} data-on={isOn ? "" : undefined}>
            {avatar(fr)}
          </span>
          <span className={f.whoText}>
            <b className={nameClass(parseFlair(fr.hat).frame)}>{fr.name}</b>
            <small className={isOn ? f.on : undefined}>
              {statusOf(fr.id, fr.seen)}
            </small>
          </span>
        </button>
        <button
          type="button"
          className={f.btnSm}
          onClick={() => challengeIn(fr.id, fr.name, game)}
        >
          {swords}
          {game ? fp.join : t.challenge}
        </button>
      </li>
    );
  };

  const requests = !!social?.incoming.length && (
    <section className={`${f.card} ${f.req}`} aria-labelledby="fr-req">
      <div className={f.cardHead}>
        <h2 id="fr-req" className={f.kickerGold}>
          {fp.friendRequest}
        </h2>
        <span className={f.pillGold}>{fp.newOnes(social.incoming.length)}</span>
      </div>
      {social.incoming.map((p) => (
        <div key={p.id} className={f.reqRow}>
          <button type="button" className={f.who} onClick={() => setCard(p.id)}>
            {avatar(p)}
            <span className={f.whoText}>
              <b>
                {p.name} <span className={f.lv}>· {t.level(p.level)}</span>
              </b>
              <small>
                {p.game
                  ? t.playedTogether(gameOf(p.game)?.name[locale] ?? p.game)
                  : ""}
              </small>
            </span>
          </button>
          <div className={f.reqActs}>
            <button
              type="button"
              className={f.btnGo}
              onClick={() =>
                needAge(() => void acceptFriend(p.id).catch(() => null))
              }
            >
              {t.accept}
            </button>
            <button
              type="button"
              className={f.btn}
              onClick={() => void declineFriend(p.id).catch(() => null)}
            >
              {fp.notNow}
            </button>
          </div>
        </div>
      ))}
    </section>
  );

  const metCard = met.length > 0 && (
    <section className={`${f.card} ${f.met}`} aria-labelledby="fr-met">
      <h2 id="fr-met" className={f.kicker}>
        {fp.played}
      </h2>
      <ul className={f.metList}>
        {met.slice(0, noFriends ? 6 : 3).map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className={f.metWho}
              onClick={() => setCard(p.id)}
            >
              {avatar(p, "lg")}
              <b>{p.name}</b>
              <small>{gameOf(p.game)?.name[locale] ?? ""}</small>
            </button>
            <button
              type="button"
              className={f.btnSm}
              disabled={sent.has(p.id)}
              onClick={() =>
                needAge(
                  () => (
                    setSent((x) => new Set(x).add(p.id)),
                    void requestFriend(p.id).catch(() => null)
                  ),
                )
              }
            >
              {sent.has(p.id) ? (
                fp.added
              ) : (
                <>
                  {addIcon}
                  {fp.add}
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );

  const bring = (
    <section className={`${f.card} ${f.bring}`} aria-labelledby="fr-bring">
      <div className={f.bringFaces} aria-hidden="true">
        {avatar({ name: "A", hat: "none~none~ghost" }, "lg")}
        {avatar({ name: "B", hat: "violet~none~comet" }, "xl")}
        {avatar({ name: "C", hat: "none~none~bao" }, "lg")}
      </div>
      <h2 id="fr-bring" className={f.bringTitle}>
        {fp.bring}
      </h2>
      <p className={f.muted}>{fp.bringSub}</p>
      <form className={f.nameForm} onSubmit={addByName}>
        <input
          className={f.nameInput}
          value={name}
          maxLength={20}
          autoComplete="off"
          autoCapitalize="none"
          placeholder={fp.username}
          aria-label={fp.username}
          onChange={(e) => (setName(e.target.value), setSentNote(false))}
        />
        <button type="submit" className={f.btnGo} disabled={!name.trim()}>
          {fp.sendRequest}
        </button>
      </form>
      {sentNote && (
        <p className={f.small} role="status">
          {t.sentNote}
        </p>
      )}
    </section>
  );

  const how = (
    <section className={f.card} aria-labelledby="fr-how">
      <h2 id="fr-how" className={f.kicker}>
        {fp.howItWorks}
      </h2>
      <ol className={f.steps}>
        {fp.steps.map(([a, b], i) => (
          <li key={a}>
            <span className={f.stepN}>{i + 1}</span>
            <span className={f.whoText}>
              <b>{a}</b>
              <small>{b}</small>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );

  const forYou = (fromFriends.length > 0 || mine) && (
    <section aria-labelledby="fr-foryou">
      <h2 id="fr-foryou" className={f.h2}>
        {fp.forYou}
      </h2>
      <div className={f.stack}>
        {fromFriends.map((e) => {
          const g = gameOf(e.game);
          const until = e.until ?? e.at + 600_000;
          const share = Math.max(0, Math.min(1, (until - nowMs) / 600_000));
          const rec = social?.h2h?.[e.uid]?.[e.game];
          return (
            <div key={e.code} className={f.forYou}>
              {cover(g, f.fyArt)}
              <span className={f.fyText}>
                <span className={f.fyWho}>
                  {avatar(e, "sm")}
                  <b>{fp.challenged(e.name)}</b>
                </span>
                <span className={f.fyGame}>{g?.name[locale] ?? e.game}</span>
                <small className={f.muted}>
                  {rec && rec[0] + rec[1] > 0
                    ? fp.record(rec[0], rec[1])
                    : t.level(e.level)}
                </small>
              </span>
              <span
                className={f.timer}
                style={{ ["--left" as string]: `${share * 360}deg` }}
                aria-label={t.timeLeft(left(until))}
              >
                <span>{left(until)}</span>
              </span>
              <button
                type="button"
                className={f.btnBig}
                onClick={() => void take({ code: e.code })}
              >
                {t.playNow}
              </button>
            </div>
          );
        })}
        {mine && (
          <div className={`${f.forYou} ${f.mine}`}>
            {cover(gameOf(mine.game), f.fyArt)}
            <span className={f.fyText}>
              <span className={f.fyGame}>
                {t.yourChallenge(gameOf(mine.game)?.name[locale] ?? mine.game)}
              </span>
              <small className={f.muted}>
                {t.timeLeft(left(mine.until ?? 0))}
              </small>
            </span>
            <span className={f.reqActs}>
              <button
                type="button"
                className={f.btn}
                onClick={() =>
                  void cancelChallenge()
                    .catch(() => null)
                    .then(loadCh)
                }
              >
                {t.cancelIt}
              </button>
              <a className={f.btnGo} href={`/t/${mine.code}`}>
                {t.backToMine}
              </a>
            </span>
          </div>
        )}
      </div>
    </section>
  );

  const jump = (
    <section className={`${f.card} ${f.jump}`} aria-labelledby="fr-jump">
      <div className={f.secHead}>
        <h2 id="fr-jump" className={f.h2}>
          {fp.jumpIn}
        </h2>
        {totalWaiting > 0 && (
          <span className={f.pill}>
            <i aria-hidden="true" />
            {fp.peopleWaiting(totalWaiting)}
          </span>
        )}
        {tiles.length > TILES && (
          <button
            type="button"
            className={f.link}
            onClick={() => setAllOpen((v) => !v)}
            aria-expanded={allOpen}
          >
            {allOpen ? tg.close : `${t.allChip} · ${tiles.length}`}
            {chevron}
          </button>
        )}
      </div>
      {ch && totalWaiting === 0 && !fromFriends.length && !mine && (
        <p className={f.quiet}>
          <b>{t.quiet}</b> {t.quietBody}
        </p>
      )}
      <div className={f.tiles}>
        {shownTiles.map((g) => {
          const n = waiting[g.id] ?? 0;
          const note = tileNote(g);
          return (
            <button
              key={g.id}
              type="button"
              className={f.tile}
              onClick={() =>
                n > 0
                  ? void take({ game: g.id })
                  : needAccount(
                      () => (setPicked(g.id), setScope(0), setPick({})),
                    )
              }
            >
              <span className={f.tileArt}>
                <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                <b className={f.tileName}>{g.name[locale]}</b>
                {n > 0 && (
                  <span className={f.count}>
                    <i aria-hidden="true" />
                    {t.waiting(n)}
                  </span>
                )}
              </span>
              <span className={f.tileRow}>
                <small data-on={n > 0 || undefined}>{n > 0 ? fp.startsNow : (note ?? "")}</small>
                <span className={n > 0 ? f.tileGo : f.tileAct}>{n > 0 ? fp.play : t.postOne}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className={f.post}>
        <span className={f.whoText}>
          <b>{fp.nobody}</b>
          <small>{fp.nobodySub}</small>
        </span>
        <span className={f.chips}>
          {usual.map((g) => (
            <button
              key={g.id}
              type="button"
              className={f.gameChip}
              onClick={() =>
                needAccount(() => (setPicked(g.id), setScope(0), setPick({})))
              }
            >
              {cover(g, f.chipArt)}
              {g.name[locale]}
            </button>
          ))}
          <button
            type="button"
            className={f.btnSm}
            onClick={() => needAccount(() => (setPicked(null), setPick({})))}
          >
            {fp.more}
          </button>
        </span>
      </div>
      {msg && (
        <p className={f.err} role="status">
          {msg}
        </p>
      )}
    </section>
  );

  const again = recent.length > 0 && (
    <section aria-labelledby="tg-again">
      <h2 id="tg-again" className={f.h2}>
        {fp.playAgain}
      </h2>
      <ul className={`${f.card} ${f.again}`}>
        {recent.map((r) => {
          const g = gameOf(r.game)!;
          const first = r.others[0];
          const names =
            r.others.length > 2
              ? `${r.others
                  .slice(0, 2)
                  .map((o) => o.name)
                  .join(", ")} ${tg.more(r.others.length - 2)}`
              : r.others.map((o) => o.name).join(", ");
          const won = r.you > r.them;
          const result = won
            ? tg.won(r.you, r.them)
            : r.you < r.them
              ? tg.lost(r.you, r.them)
              : r.you + r.them > 0
                ? tg.tied(r.you, r.them)
                : "";
          const one = r.others.length === 1;
          // Rematch only after losing a one-on-one game; every other table (co-op, couples, groups, wins) is Play again
          const rematch = one && r.you < r.them;
          const stranger =
            one &&
            first.id &&
            !friends.some((x) => x.id === first.id) &&
            !social?.outgoing.includes(first.id) &&
            !sent.has(first.id);
          return (
            <li key={r.code} className={f.againRow}>
              {cover(g, f.againArt)}
              <span className={f.whoText}>
                <b>
                  {g.name[locale]} <span className={f.with}>·</span> {names}
                </b>
                <small>
                  {result && (
                    <span
                      className={
                        won ? f.won : r.you < r.them ? f.lost : undefined
                      }
                    >
                      {result}
                    </span>
                  )}
                  {result ? " · " : ""}
                  {agoDay(locale, r.at)}
                </small>
              </span>
              <span className={f.againAv}>{avatar(first, "sm")}</span>
              {stranger && (
                <button
                  type="button"
                  className={`${f.btnSm} ${f.addOut}`}
                  aria-label={`${t.addFriend} · ${first.name}`}
                  onClick={() =>
                    needAge(
                      () => (
                        setSent((x) => new Set(x).add(first.id!)),
                        void requestFriend(first.id!).catch(() => null)
                      ),
                    )
                  }
                >
                  {addIcon}
                  <span className={f.hideNarrow}>{t.addFriend}</span>
                </button>
              )}
              <a
                className={f.btnSm}
                href={`${href(g, "invite")}${r.size > 2 ? `&seats=${r.size}` : ""}`}
                rel="nofollow"
                onClick={(e) => {
                  const people = r.others.filter((o) => o.id);
                  if (people.length)
                    askRematch({
                      game: r.game,
                      to: people.map((o) => o.id!),
                      names: people.map((o) => o.name),
                      hats: people.map((o) => o.hat),
                    });
                  else if (one) {
                    // nobody at that table can be asked (they had no account): they're busy or gone, like anyone who left
                    e.preventDefault();
                    setAway({
                      code: r.code,
                      text: (Math.random() < 0.5 ? tg.busyNow : tg.offlineNow)(
                        first.name,
                      ),
                    });
                  }
                }}
              >
                {replay}
                {rematch ? tg.rematch : fp.playAgain}
              </a>
              {away?.code === r.code && (
                <small className={f.awayNote} role="status">
                  {away.text}
                </small>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );

  return (
    <div className={f.page}>
      <PageTracker page="together" locale={locale} />
      <div className={f.titleRow}>
        <h1 className={f.h1}>{t.title}</h1>
        {on.length > 0 && (
          <span className={f.pill}>
            <i aria-hidden="true" />
            {fp.online(on.length)}
          </span>
        )}
        {age !== 2 && !noFriends && (
          <button
            type="button"
            className={`${f.btn} ${f.addBtn}`}
            onClick={() =>
              needAge(() => (setSentNote(false), setSentTo(null), setAddOpen(true)))
            }
            aria-label={t.addFriend}
          >
            {addIcon}
            <span className={f.hideNarrow}>{t.addFriend}</span>
          </button>
        )}
      </div>
      {noFriends && age !== 2 && <p className={f.intro}>{fp.intro}</p>}

      {/* phones: friends as a row of faces with what they're doing */}
      {age !== 2 && !noFriends && (
        <section className={f.faces} aria-label={t.title}>
          <ul data-all={allFriends ? "" : undefined}>
            <li>
              <button
                type="button"
                className={f.face}
                onClick={() =>
                  needAge(() => (setSentNote(false), setSentTo(null), setAddOpen(true)))
                }
              >
                <span className={f.faceAdd}>{addIcon}</span>
                <b>{t.addShort}</b>
              </button>
            </li>
            {shownFaces.map((fr) => {
              const isOn = online.has(fr.id);
              const game =
                isOn && playing[fr.id] ? gameOf(playing[fr.id]) : undefined;
              return (
                <li key={fr.id}>
                  <button
                    type="button"
                    className={f.face}
                    onClick={() => setCard(fr.id)}
                  >
                    <span className={f.av} data-on={isOn ? "" : undefined}>
                      {avatar(fr, "lg")}
                    </span>
                    <b>{fr.name}</b>
                    <small className={isOn ? f.on : undefined}>
                      {isOn
                        ? game
                          ? game.name[locale]
                          : t.online
                        : fr.seen
                          ? t.ago(Date.now() / 1000 - fr.seen)
                          : ""}
                    </small>
                  </button>
                </li>
              );
            })}
          </ul>
          {faces.length > 7 && (
            <button
              type="button"
              className={f.link}
              onClick={() => setAllFriends((v) => !v)}
              aria-expanded={allFriends}
            >
              {allFriends ? tg.close : t.seeAll(faces.length)}
            </button>
          )}
        </section>
      )}

      <DoorCode locale={locale} />

      <div className={f.cols}>
        <div className={f.left}>
          {age === 2 ? (
            <p className={`${f.card} ${f.muted}`}>{t.youngBody}</p>
          ) : noFriends ? (
            <>
              {requests}
              {bring}
              {metCard}
              {how}
            </>
          ) : (
            <>
              {requests}
              <section
                className={`${f.card} ${f.list}`}
                aria-labelledby="fr-friends"
              >
                <h2 id="fr-friends" className={f.srOnly}>
                  {t.title}
                </h2>
                {on.length > 0 && (
                  <>
                    <div className={f.cardHead}>
                      <p className={f.kickerOn}>{t.onlineNow(on.length)}</p>
                      <button
                        type="button"
                        className={f.iconBtn}
                        aria-label={t.addFriend}
                        onClick={() =>
                          needAge(() => (setSentNote(false), setSentTo(null), setAddOpen(true)))
                        }
                      >
                        {addIcon}
                      </button>
                    </div>
                    <ul className={f.people}>{on.map(friendRow)}</ul>
                  </>
                )}
                {off.length > 0 && (
                  <>
                    <button
                      type="button"
                      className={f.fold}
                      aria-expanded={showOff || on.length === 0}
                      onClick={() => setShowOff((v) => !v)}
                    >
                      {t.offline(off.length)}
                      <span aria-hidden="true">
                        {showOff || on.length === 0 ? "▾" : "▸"}
                      </span>
                    </button>
                    {(showOff || on.length === 0) && (
                      <ul className={f.people}>{off.map(friendRow)}</ul>
                    )}
                  </>
                )}
              </section>
              {metCard}
            </>
          )}
        </div>
        <div className={f.right}>
          {forYou}
          {jump}
          {again}
        </div>
      </div>

      {/* add a friend by username (approved mockup "Add friend pop-up", 3 Dec 2026): one capsule field with @ and
          Send inside, quick add for people you played with, your own username to give out, a "Request sent" screen.
          Only the format is checked here: whether a username exists is never shown. */}
      <Sheet
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title={t.addFriend}
        closeLabel={tg.close}
        look="abyss"
        small
        hideTitle
      >
        {sentTo ? (
          <div className={f.addDone} role="status">
            <span className={f.addTick} aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 7.5l3 3 6-7" />
              </svg>
            </span>
            <h2 className={f.addTitle}>{fp.sentTitle}</h2>
            <p>{fp.sentBody(sentTo)}</p>
            <div className={f.addDoneActs}>
              <button type="button" className={f.btn} onClick={() => setSentTo(null)}>
                {fp.addAnother}
              </button>
              <button type="button" className={f.btnGo} onClick={() => setAddOpen(false)}>
                {fp.done}
              </button>
            </div>
          </div>
        ) : (
          <div className={f.addBox}>
            <div className={f.addHead}>
              <span className={f.addIc} aria-hidden="true">{addIcon}</span>
              <div>
                <h2 className={f.addTitle}>{t.addFriend}</h2>
                <p>{fp.addSub}</p>
              </div>
            </div>
            <form className={f.addField} data-bad={nameBad ? "" : undefined} onSubmit={addByName}>
              <span aria-hidden="true">@</span>
              <input
                value={name}
                maxLength={21}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="send"
                placeholder={t.addByName}
                aria-label={t.addFriend}
                aria-invalid={nameBad || undefined}
                aria-describedby={nameBad ? "fr-addbad" : undefined}
                onChange={(e) => setName(e.target.value)}
              />
              <button type="submit" className={f.btnGo} disabled={!NAME_OK.test(name.trim().replace(/^@/, ""))}>
                {t.send}
              </button>
            </form>
            {nameBad && (
              <p id="fr-addbad" className={f.addBad}>
                {fp.badName}
              </p>
            )}
            {met.length > 0 && (
              <>
                <h3 className={f.addSec}>{fp.played}</h3>
                <ul className={f.addList}>
                  {met.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      {avatar(p)}
                      <span className={f.whoText}>
                        <b>{p.name}</b>
                        <small>{gameOf(p.game)?.name[locale] ?? ""}</small>
                      </span>
                      {sent.has(p.id) ? (
                        <span className={f.addSent}>{fp.added}</span>
                      ) : (
                        <button
                          type="button"
                          className={f.btnSm}
                          onClick={() =>
                            needAge(
                              () => (
                                setSent((x) => new Set(x).add(p.id)),
                                void requestFriend(p.id).catch(() => null)
                              ),
                            )
                          }
                        >
                          {fp.add}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {myName && (
              <div className={f.addMe}>
                <span>{fp.yours}</span>
                <b>@{myName}</b>
                <button
                  type="button"
                  className={f.btnSm}
                  onClick={() =>
                    void navigator.clipboard
                      ?.writeText(myName)
                      .then(() => (setCopied(true), setTimeout(() => setCopied(false), 1800)))
                      .catch(() => null)
                  }
                >
                  {copied ? fp.copied : fp.copy}
                </button>
              </div>
            )}
          </div>
        )}
      </Sheet>

      {/* post a challenge / challenge a friend */}
      <Sheet
        open={!!pick}
        onClose={() => setPick(null)}
        title={pick?.to ? `${t.challenge} · ${pick.to.name}` : t.postTitle}
        closeLabel={tg.close}
        footer={
          <div className={x.foot}>
            <button
              type="button"
              className={x.go}
              disabled={!pickedGame}
              onClick={go}
            >
              {pickedGame
                ? pick?.to
                  ? `${t.challenge} · ${pickedGame.name[locale]}`
                  : t.postGame(pickedGame.name[locale])
                : pick?.to
                  ? t.challenge
                  : t.post}
            </button>
            {!pick?.to && <small>{t.staysUp}</small>}
          </div>
        }
      >
        {!pick?.to && (
          <>
            <span className={x.label}>{t.whoCan}</span>
            <div className={x.scope} role="radiogroup" aria-label={t.whoCan}>
              <button
                type="button"
                role="radio"
                aria-checked={scope === 0}
                className={x.chip}
                onClick={() => setScope(0)}
              >
                {t.anyone}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={scope === 1}
                className={x.chip}
                onClick={() => setScope(1)}
              >
                {t.friendsOnly}
              </button>
            </div>
          </>
        )}
        <div className={t2.pickTop}>
          <input
            className={`${t2.search} ${x.input}`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.findGame}
            aria-label={t.findGame}
          />
        </div>
        <ul className={x.pickList} role="radiogroup" aria-label={t.findGame}>
          {pickList.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                role="radio"
                aria-checked={picked === g.id}
                className={x.pickRow}
                onClick={() => setPicked(g.id)}
              >
                <span className={x.pickThumb}>
                  <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                </span>
                <span className={x.whoText} style={{ flex: 1 }}>
                  <b>{g.name[locale]}</b>
                  {(waiting[g.id] ?? 0) > 0 && (
                    <small className={x.on}>{t.waiting(waiting[g.id])}</small>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Sheet>

      {card && (
        <PlayerCard
          locale={locale}
          id={card}
          onClose={() => (setCard(null), refresh())}
        />
      )}
      {asking && (
        <AgeCheck
          locale={locale}
          open
          onClose={() => setAsking(null)}
          onDone={(a) => {
            setAge(a);
            const fn = asking;
            setAsking(null);
            if (a === 1) fn();
          }}
        />
      )}
      {signing && (
        <SignUpSheet
          locale={locale}
          open={signing}
          onClose={() => setSigning(false)}
          onDone={() => (setSigning(false), refresh(), loadCh())}
        />
      )}
    </div>
  );
}
