"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import type { EndCard } from "./GameShell";
import type { Mood } from "./Mascot";
import { vsStrings } from "./gameStrings";
import { fmtTime, onlineWords } from "./onlineStrings";
import { wonBy, type TableView } from "./tableProtocol";
import type { Profile } from "./profile";
import { haptic, sfx } from "./sfx";
import type { TableApi } from "./useTable";
import { finishVs } from "./vs";
import { browserOnline } from "@/lib/boardGames";

/** Games whose browser posts its own Online board for its rival matches: the table writes its real ones, so the page keeps
 *  those off its own queue (no double count). */
const BROWSER_ONLINE = new Set<string>(browserOnline);

type Opts = {
  table: TableApi;
  locale: Locale;
  /** Game id, for the profile and the tally ("connect4" → connect4-online). */
  game: string;
  /** Online or race mode is on. */
  active: boolean;
  profile: Profile | null;
  setProfile: (p: Profile) => void;
  setEnd: (e: EndCard | null) => void;
  say: (m: Mood, text: string) => void;
  /** Fireworks for a win (the game's own particles). */
  fireworks?: () => void;
  /** The game's own quiet win and loss sounds, in place of the shared ones (cozy games: no sharp boom). */
  sounds?: { won: () => void; lost: () => void };
  /** Hops narrates whose turn it is (turn games). Default true. */
  narrate?: boolean;
  /** Couples games: played together, so nobody wins or loses (also when the partner leaves). */
  together?: boolean;
  /** Score races whose table score packs a tie-break (Goalkeeper: saves × 100000 + points): the number people should see. */
  scoreOf?: (n: number) => number;
};

/**
 * Everything every online game does the same way: Hops says whose turn it is, a finished round is
 * recorded once and gets an end card with Rematch / Leave, a rematch request is announced, and a new
 * round clears the card. Returns who's who at the table.
 */
/** What the end card is built from, kept so it can be shown again when someone comes back. */
type EndData = {
  result: "won" | "lost" | "draw";
  why: string;
  wname: string;
  race: boolean;
  cells: EndCard["cells"];
  xp: EndCard["xp"];
  hats: EndCard["hats"];
  leveled: EndCard["leveled"];
};

/** Every other seat at the table has its person back (not left, not played by Hops). */
const othersHere = (v: TableView) => v.seats.every((p, i) => i === v.you || (!!p && p.here && !p.bot));

export function useOnlineRound({ table, locale, game, active, profile, setProfile, setEnd, say, fireworks, sounds, narrate = true, together = false, scoreOf = (n) => n }: Opts) {
  const o = onlineWords(locale, game);
  const v = active ? table.view : null;
  /** "CODE|round" of the last round recorded: a new table starts at round 1 again (New opponent, Play again). */
  const recorded = useRef("");
  const ended = useRef<{ round: number; card: EndData } | null>(null);
  const nameOf = (i: number | null | undefined) => {
    if (i === null || i === undefined || !v) return "";
    const p = v.seats[i];
    return p?.bot ? o.hop : (p?.name ?? "");
  };
  const others = v ? v.seats.map((_, i) => i).filter((i) => i !== v.you) : [];
  const them = v && others.length === 1 ? v.seats[others[0]] : null;

  // Hops narrates
  useEffect(() => {
    if (!v || table.phase !== "live") return;
    if (v.status === "playing" && narrate && !v.race) {
      if (v.turn === v.you) say("idle", o.yourTurn);
      else if (v.turn !== null && v.turn !== undefined) say("think", o.theirTurn(nameOf(v.turn)));
    } else if (v.status === "over") {
      const asked = others.find((i) => v.rematch[i]);
      if (asked !== undefined && !v.rematch[v.you]) say("happy", o.wantsRematch(nameOf(asked)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, v?.status, v?.turn, v?.rematch?.join(), table.phase]);

  // a round finished: record it once and show the end card
  useEffect(() => {
    if (!v || v.status !== "over" || v.round === 0 || recorded.current === `${v.code}|${v.round}`) return;
    recorded.current = `${v.code}|${v.round}`;
    const w = v.winner;
    const result: "won" | "lost" | "draw" = together || w === "draw" || w === null ? "draw" : wonBy(v.game, w, v.you, v.options) ? "won" : "lost";
    const r = finishVs(game, "online", result, profile, BROWSER_ONLINE.has(game));
    setProfile(r.profile);
    const wname = typeof w === "number" ? nameOf(w) : "";
    const race = v.race;
    const solveTime = typeof w === "number" ? race?.times?.[w] : null;
    const myRaw = race?.scores?.[v.you];
    const winRaw = typeof w === "number" ? race?.scores?.[w] : undefined;
    const myScore = myRaw == null ? null : scoreOf(myRaw);
    const winScore = winRaw == null ? null : scoreOf(winRaw);
    const leaver = v.seats.findIndex((p, i) => i !== v.you && p && !p.here && !p.bot);
    let why = "";
    // nobody missing any more (this page is the one who came back with the link): no "left" line
    const missing = !othersHere(v);
    if (together) why = v.reason === "left" && missing ? o.left(nameOf(leaver >= 0 ? leaver : others[0])) : "";
    else if (v.reason === "left") why = result === "won" && missing ? o.left(nameOf(leaver >= 0 ? leaver : others[0])) : "";
    else if (v.reason === "timeout") why = result === "won" ? o.timedOut(nameOf(others[0])) : result === "lost" ? o.youTimedOut : "";
    else if (v.reason === "solved" && solveTime != null) why = result === "won" ? o.youSolved(fmtTime(solveTime)) : o.theySolved(wname, fmtTime(solveTime));
    else if (v.reason === "score" && winScore != null) why = result === "won" ? o.youWinScore(winScore) : result === "lost" ? o.theyWinScore(wname, winScore) : "";

    if (together) {
      if (why) say("think", why);
    } else if (result === "won") {
      setTimeout(() => {
        if (sounds) sounds.won();
        else sfx.win();
        haptic([20, 40, 20, 40, 60]);
        fireworks?.();
      }, 380);
      say("lost", why || o.youWin);
    } else if (result === "lost") {
      if (sounds) sounds.lost();
      else sfx.boom();
      haptic([60, 40, 120]);
      say("win", why || o.theyWin(wname));
    } else say("think", why || vsStrings[locale].draw);

    const cells: EndCard["cells"] = together ? [] : [
      {
        label: o.tableScore,
        value: v.size === 2 ? `${v.score[v.you]}–${v.score[others[0]]}` : v.score.join("–"),
      },
    ];
    if (race?.mode === "score" && myScore !== null) cells.push({ label: o.yourScore, value: myScore.toLocaleString(locale) });
    if (race?.mode === "first" && solveTime != null) cells.push({ label: "⏱", value: fmtTime(solveTime) });
    const card = { result, why, wname, race: !!race, cells, xp: r.xp, hats: r.hats, leveled: r.leveled };
    ended.current = { round: v.round, card };
    setTimeout(() => showEnd(card, v.reason === "left" && v.size === 2 && !othersHere(v)), v.reason === "win" ? 1500 : 900);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, v?.code, v?.status, v?.round]);

  // someone who left came back with the table's link (or a dropped player reconnected): the card offers Rematch again
  const here = v ? v.seats.map((p) => (p && p.here && !p.bot ? 1 : 0)).join("") : "";
  useEffect(() => {
    const e = ended.current;
    if (!v || v.status !== "over" || v.reason !== "left" || v.size !== 2 || !e || e.round !== v.round || !othersHere(v)) return;
    showEnd(e.card, false);
    if (e.card.why) say("happy", o.backNote(nameOf(others[0])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [here]);

  function showEnd(c: EndData, gone: boolean) {
    const { result, wname, race, cells } = c;
    // the one who left is back at the table: say so instead of "left"
    const why = !gone && c.why && v?.reason === "left" ? o.backNote(nameOf(others[0])) : c.why;
    setEnd({
      result,
      title: together ? why : result === "won" ? o.youWin : result === "lost" ? o.theyWin(wname) : why || vsStrings[locale].draw,
      body: together ? (gone && why ? o.leftBack : "") : why || (race ? o.raceBody : o.playBody),
      cells,
      xp: c.xp,
      hats: c.hats,
      leveled: c.leveled,
      primary: gone && together
        ? {
            label: o.playFriend,
            onClick: () => {
              setEnd(null);
              table.leave();
              say("happy", o.pickTitle);
            },
          }
        : gone
        ? {
            label: o.quickMatch,
            onClick: () => {
              setEnd(null);
              table.leave();
              void table.quickMatch();
            },
          }
        : {
            label: o.rematch,
            onClick: () => {
              setEnd(null);
              table.send({ t: "rematch" });
              say("think", o.rematchWaiting(nameOf(others[0])));
            },
          },
      secondary: {
        label: o.leave,
        onClick: () => {
          setEnd(null);
          table.leave();
          say("idle", race ? o.raceIntro : o.pickTitle);
        },
      },
    });
  }

  // a new round started (rematch): clear the end card
  useEffect(() => {
    if (v?.status === "playing") setEnd(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, v?.status, v?.round]);

  // leaving online mode resets what's been recorded, so a later table starts fresh
  useEffect(() => {
    if (!active) recorded.current = "";
  }, [active]);

  return {
    view: v,
    /** The single opponent at a two-seat table. */
    them,
    nameOf,
    myTurn: !!v && v.status === "playing" && v.turn === v.you && table.connected,
    /** Can act now (turn games: your turn, or everyone acts at once and you're still due). */
    live: !!v && table.phase === "live" && v.status === "playing" && table.connected,
  };
}

/** Pick the mode list entry for online play, if the table server is on and this isn't an embed. */
export function onlineMode(table: TableApi, embedded: boolean, id: string, label: string) {
  return table.available && !embedded ? [{ id, label }] : [];
}
