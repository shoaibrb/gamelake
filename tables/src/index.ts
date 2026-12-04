/**
 * GameLake table server: one Durable Object per online table, plus a small lobby per game for quick match.
 *
 * The Pages site reaches these through Durable Object bindings (TABLE, LOBBY) set on the Pages project;
 * see functions/rt/[[path]].ts. Players talk to their table over a WebSocket. The table runs the game
 * through its plug-in (./plugins), checks every move, keeps the clocks, plays Hops' seats and decides
 * who won, so nobody can fake a result from the browser.
 */
import { DurableObject } from "cloudflare:workers";
import {
  AWAY_S,
  checkOptions,
  soloTable,
  COUNTDOWN_S,
  defaultOptions,
  EMOTES,
  EMOTE_LEVELS,
  QUICK_LINES,
  isTableGame,
  metaOf,
  TURN_S,
  WAIT_FOR_PLAYER_S,
  CHAT_MAX,
  type ChatGate,
  type ChatItem,
  type ChatNote,
  LONG_WAIT_S,
  type ClientMsg,
  type SeatInfo,
  type ServerMsg,
  type TableGame,
  type TableOptions,
  type TableView,
  wonBy,
  isPartyRoom,
} from "../../src/games/shared/tableProtocol";
import type { Locale } from "../../src/lib/i18n";
import { indexNow } from "../../server/indexnow";
import { indexWatch, kickRebuild } from "../../server/indexWatch";
import { cleanPages } from "../../server/pagesClean";
import { markAgents } from "../../server/insights";
import { ageMention } from "../../server/ageMention";
import { addAction, AUTO_FILTER, AUTO_NETWORK, AUTO_REPORTS, bannedNetwork, CHAT_MIN_GAMES, cleanChat, ensureChat, FOREVER_S, muteOf, noteNetwork, REPORT_REASONS } from "../../server/chat";
import { checkChat } from "../../server/chatFilter";
import { sendDueReminders } from "../../server/push";
import { cleanSocial, crownNotes, notify, sendStreakNotes } from "../../server/social";
import { cleanLeague, earn, leagueRollover } from "../../server/league";
import { LEAGUE_NAMES, PLACE } from "../../src/lib/leagueNames";
import { cleanMail, receiveMail, sendWithBinding, type OutMail } from "../../server/mail";
import { parseMail } from "../../server/mailParse";
import { PLUGINS } from "./plugins";
import { botBoard, FILL_EMOTES, fillable, persona } from "./persona";
import { bandOfLevel, levelForPick, MEDIUM_BAND, moveLevel, type Band } from "../../src/games/shared/persona";
import { bandFor, type FillPick } from "./skill";
import type { LivePlugin, RacePlugin, TableCtx, TurnPlugin } from "./plugins/types";

export interface Env {
  TABLE: DurableObjectNamespace<Table>;
  LOBBY: DurableObjectNamespace<Lobby>;
  /** The site's D1 database, for online results on the leaderboards. Optional so the table still runs without it. */
  DB?: D1Database;
  /** Cloudflare Email Service send binding: Admin › Inbox sends hello@gamelake.com mail through the "mailer" Lobby (server/mail.ts). */
  EMAIL?: { send(m: unknown): Promise<{ messageId: string }> };
  /** Secret: Cloudflare API token (Pages › Edit) for deleting old Pages deployments (server/pagesClean.ts); optional. */
  PAGES_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
}

/** How long Hops "thinks" before a move, so his turns are visible. */
const BOT_DELAY_MS = 900;

type Player = {
  uid: string;
  name: string;
  hat: string;
  level: number;
  awaySince: number | null;
  /** Left the table for good. */
  gone?: boolean;
  /** Hops plays this seat. */
  bot?: boolean;
  /** Turns in a row this player let run out (2-player games: Hops covers the first, the second loses). */
  missed?: number;
  /** The page (one per tab and load) holding this seat, so the same account opening its own invite on another device is told
   *  the code is for a friend instead of taking the seat over. */
  dev?: string;
  /** A signed-up account (guests can't type). */
  acct?: boolean;
  /** The page's language (the chat filter also checks its local words). */
  loc?: Locale;
  /** May this person type here (private tables), worked out when they sit down and on every message. */
  chat?: ChatGate;
  /** Keyed hash of the network they joined from (accounts only, from functions/rt), for the ban-evasion check. */
  ih?: string;
  /** Country from their connection (two letters; never shown for IL), for the flag beside their name. */
  cc?: string;
  /** A filler player (tables/src/persona.ts): played by Hops' brain like `bot`, shown to people as a person. */
  fill?: boolean;
  /** Party rooms, before the start: pressed Ready. */
  ready?: boolean;
};

/** Countries whose flag a seat never shows (content rule). */
const NO_FLAG = new Set(["IL"]);
/**
 * A race filler's pace by its band (Medium is the pace fillers always had). "first" races: its time as a share of the
 * person's (over 1 = slower); score races: its score as a share of the person's.
 */
function racePace(band: Band, score: boolean, r: () => number): number {
  const span = (lo: number, hi: number) => lo + r() * (hi - lo);
  if (score) return [span(0.45, 0.8), span(0.6, 0.95), span(0.6, 1.2), span(0.85, 1.25), span(1, 1.4)][band];
  if (band === 2) return r() < 0.2 ? span(0.8, 1) : span(1.02, 1.42);
  return [span(1.35, 1.8), span(1.12, 1.45), 1, span(0.88, 1.15), span(0.72, 0.95)][band];
}

/** A filler that hasn't found the table's person here keeps trying this long (a host who parked to play Hops comes back). */
/** An alarm can fire a moment before its time: a filler this close to due sits down. */
const FILL_SLACK_MS = 250;
const FILL_TRY_MS = 10 * 60_000;

/** A public io room in a room list: people in it, its size, when it last reported, and seats handed out since then. */
type RoomEntry = { people: number; size: number; at: number; held?: number };
/** A room that hasn't reported for this long is taken off its list (a live room reports at least every 30 s). */
const ROOM_STALE_MS = 90_000;

/** Chat lines a table keeps (sent to whoever sits down, and copied into a report). */
const CHAT_KEEP = 30;

/** A waiting private table whose people have all dropped off (phones asleep while sharing the link) closes after this long. */
const WAIT_AWAY_MS = 15 * 60 * 1000;
/** How long a closed private table remembers its game and host for old invite links. */
const TOMB_MS = 24 * 60 * 60 * 1000;
/** A table for one (Escape Room solo) keeps its case this long after its person's connection drops. */
const SOLO_AWAY_MS = 30 * 60 * 1000;
/** What a closed private table leaves behind (storage key "tomb"). */
type Tomb = { game: TableGame; locale: Locale; until: number };

type Race = {
  pub: unknown;
  secret: unknown;
  mine: unknown[];
  progress: number[];
  scores: (number | null)[];
  times: (number | null)[];
  done: boolean[];
  /** Out of a "first" race without finishing. */
  out: boolean[];
  startsAt: number;
  endsAt: number | null;
  /** Fillers' pace (raceFillers): a "first" race's time as a share of the person's, a score race's share of their
   *  score; `aim` = the filler's finishing time so far (ms after the start). Null for people's seats. */
  pace?: (number | null)[];
  aim?: (number | null)[];
};

type State = {
  code: string;
  game: TableGame;
  locale: Locale;
  size: number;
  createdAt: number;
  seats: (Player | null)[];
  status: "waiting" | "playing" | "over" | "closed";
  round: number;
  score: number[];
  winner: number | "draw" | null;
  reason: TableView["reason"];
  rematch: boolean[];
  g: unknown;
  turnEnds: number | null;
  botAt: number | null;
  race: Race | null;
  /** The host's seat (-1 while nobody can be host). See TableView.host. */
  host: number;
  options: TableOptions;
  /** Made with "Play a friend" (the host may change the options), not by quick match. */
  invite: boolean;
  /** A public drop-in room (GameMeta.dropIn, opened by /rt/room): the room list it reports to, and the people count it
   *  last reported there. */
  room?: { dir: string; told: number };
  /** Private tables: the last chat lines, and the next line's number. */
  chat?: ChatItem[];
  chatN?: number;
  /** Fillers (persona.ts): when they sit down if nobody else has, the quick-match queue to take the table off, whether the
   *  table is a posted challenge, and when to stop trying. */
  fillAt?: number | null;
  fillQueue?: string;
  fillCh?: boolean;
  /** Which fillers this table seats (tables/src/skill.ts): looked up from the person's record just before they sit. */
  fillPick?: FillPick;
  fillUntil?: number;
  /** A party room started with "Fill seats" off: seats without a person stay empty in the game (no bots). */
  noFill?: boolean;
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
const rand = () => Math.random();


/** Typed chat: private tables, and the quick tables of games whose approved design has it (Ludo: Play is a 4-seat quick table). */
/** The chat lines this seat may read: every room line, and its own squad's lines in squad games. */
function seesLines(s: State, seat: number): ChatItem[] {
  const sq = metaOf(s.game).squads;
  return (s.chat ?? []).filter((c) => c.team === undefined || (!!sq && Math.floor(seat / sq) === c.team));
}

function talks(s: Pick<State, "invite" | "game">) {
  if (metaOf(s.game).noChat) return false;
  return !!s.invite || !!metaOf(s.game).quickChat;
}
export class Table extends DurableObject<Env> {
  private s: State | null = null;
  private lastEmote = new Map<string, number>();
  /** Per account: when its last chat lines were sent (rate limit) and the last text (no repeats). */
  private chatTimes = new Map<string, number[]>();
  private chatLast = new Map<string, string>();
  /** Live games: the game clock, running while a round is on. */
  private liveTimer: ReturnType<typeof setInterval> | null = null;
  private lastLiveStep = 0;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // keep-alive pings are answered without waking the table up
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  private async load(): Promise<State | null> {
    if (!this.s) {
      this.s = (await this.ctx.storage.get<State>("s")) ?? null;
      // a table saved before hosts and options existed
      if (this.s) {
        this.s.host ??= -1;
        this.s.options ??= defaultOptions(this.s.game);
        this.s.invite ??= false;
      }
      // woken up mid-round (a restart): the live game carries on from its last saved point
      if (this.s?.status === "playing" && metaOf(this.s.game).kind === "live") this.startLive();
    }
    return this.s;
  }
  private async save() {
    if (this.s) {
      this.fixHost(this.s);
      if (this.s.room) this.tellRoom(this.s);
      await this.ctx.storage.put("s", this.s);
    }
    await this.schedule();
  }

  /** A public drop-in room tells its room list how many people it has (on every change, and again with the live game's
   *  regular saves, so the list can drop rooms that stopped talking); a closed room takes itself off. */
  private tellRoom(s: State) {
    const r = s.room!;
    const people = s.status === "closed" ? 0 : s.seats.filter((p) => p && !p.bot && !p.gone).length;
    const now = Date.now();
    if (people === r.told && now - (this.roomToldAt ?? 0) < 25_000) return;
    r.told = people;
    this.roomToldAt = now;
    const body = JSON.stringify({ code: s.code, people, size: s.size, open: s.status !== "closed" });
    this.ctx.waitUntil(
      this.env.LOBBY.get(this.env.LOBBY.idFromName(r.dir))
        .fetch("https://lobby/room-set", { method: "POST", body })
        .catch(() => undefined),
    );
  }
  private roomToldAt = 0;

  /** A private table that closes takes its open challenge (if it had one) off the Friends list at once. */
  private dropChallenge(s: State) {
    if (!s.invite) return;
    this.ctx.waitUntil(
      this.env.LOBBY.get(this.env.LOBBY.idFromName("challenges"))
        .fetch("https://lobby/ch-drop", { method: "POST", body: JSON.stringify({ code: s.code }) })
        .catch(() => undefined),
    );
  }

  /**
   * Keeps the host role with someone still at the table: when the host leaves (or Hops takes over their
   * seat), it moves to the next person round the table, so the table never has to be made again.
   */
  private fixHost(s: State) {
    const ok = (i: number) => {
      const p = s.seats[i];
      return !!p && !p.bot && !p.gone;
    };
    if (s.host >= 0 && ok(s.host)) return;
    const from = s.host >= 0 ? s.host : s.size - 1;
    for (let k = 1; k <= s.size; k++) {
      const i = (from + k) % s.size;
      if (ok(i)) {
        s.host = i;
        return;
      }
    }
    s.host = -1;
  }

  /** What a turn game is told about the table. */
  private ctxOf(s: State): TableCtx {
    return {
      bots: s.seats.map((p) => !!p?.bot),
      ...(s.noFill ? { absent: s.seats.map((p) => !p || !!p.bot) } : {}),
      rand,
      host: s.host,
      options: s.options,
      invite: !!s.invite,
      locale: s.locale,
      names: s.seats.map((p) => p?.name ?? "Hops"),
      band: s.seats.map((p) => this.bandOfSeat(p)),
    };
  }

  private turnPlugin(s: State) {
    return PLUGINS[s.game] as TurnPlugin<unknown, unknown>;
  }
  private racePlugin(s: State) {
    return PLUGINS[s.game] as RacePlugin<unknown, unknown>;
  }
  private livePlugin(s: State) {
    return PLUGINS[s.game] as LivePlugin<unknown>;
  }

  /** Live games: tick the game and send every seat its snapshot, until the round ends. Games with
   *  `hz: 0` have no clock: they step only when a message arrives (see `liveStep`), so an idle table sleeps. */
  private startLive() {
    if (this.liveTimer) clearInterval(this.liveTimer);
    this.liveTimer = null;
    const s0 = this.s;
    if (!s0) return;
    const plug = this.livePlugin(s0);
    if (!plug.hz) return;
    this.liveTimer = setInterval(() => {
      const s = this.s;
      if (!s || s.status !== "playing" || metaOf(s.game).kind !== "live" || s.g === null) {
        if (this.liveTimer) clearInterval(this.liveTimer);
        this.liveTimer = null;
        return;
      }
      this.liveStep(s);
    }, 1000 / plug.hz);
  }

  /** Send what a live game wants out straight away (its `drain`), each message to its seat's sockets. */
  private liveDrain(s: State, plug: LivePlugin<unknown>) {
    const msgs = plug.drain?.(s.g) ?? [];
    if (!msgs.length) return;
    const bySeat = new Map<number, string[]>();
    for (const { seat, d } of msgs) {
      const list = bySeat.get(seat) ?? [];
      list.push(JSON.stringify({ t: "live", d } satisfies ServerMsg));
      bySeat.set(seat, list);
    }
    for (const ws of this.ctx.getWebSockets()) {
      const seat = s.seats.findIndex((p) => p?.uid === this.ctx.getTags(ws)[0]);
      const list = bySeat.get(seat);
      if (!list) continue;
      try {
        for (const m of list) ws.send(m);
      } catch {
        /* socket went away */
      }
    }
  }

  /** One step of a live game: tick, send every seat its snapshot (if it has one), save when it changed. */
  private liveStep(s: State) {
    const plug = this.livePlugin(s);
    const now = Date.now();
    this.lastLiveStep = now;
    const changed = plug.tick(s.g, now, rand, this.ctxOf(s));
    if (plug.drain) this.liveDrain(s, plug);
    for (const ws of this.ctx.getWebSockets()) {
      const seat = s.seats.findIndex((p) => p?.uid === this.ctx.getTags(ws)[0]);
      if (seat < 0) continue;
      try {
        if (plug.hz) ws.send(JSON.stringify({ t: "live", d: plug.snap(s.g, seat, now) } satisfies ServerMsg));
        else
          // no clock to send the rest later: everything waiting goes now, a few messages if it's long
          for (let k = 0; k < 400; k++) {
            const d = plug.snap(s.g, seat, now);
            if (d === null) break;
            ws.send(JSON.stringify({ t: "live", d } satisfies ServerMsg));
          }
      } catch {
        /* socket went away */
      }
    }
    if (changed) {
      const b = plug.board?.(s.g);
      if (b) this.writeBoard(s, plug, b);
      const res = plug.result(s.g);
      if (res) this.finish(s, res.winner, res.winner === "draw" ? "draw" : "win");
      void this.save();
      this.broadcast();
    } else if (!plug.hz && plug.flushAt?.(s.g) != null) void this.schedule();
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    // where this table runs (the placement probe, /rt/probe): the data centre's code, from Cloudflare's trace
    if (url.pathname === "/where") {
      const t = await fetch("https://www.cloudflare.com/cdn-cgi/trace").then((r) => r.text()).catch(() => "");
      return json({ colo: /colo=(\w+)/.exec(t)?.[1] ?? "?" });
    }
    if (url.pathname === "/init" && req.method === "POST") {
      const b = (await req.json()) as { code: string; game: string; locale: Locale; size?: number; options?: unknown; invite?: boolean; room?: string };
      if (!isTableGame(b.game)) return json({ error: "bad_game" }, 400);
      // a private table takes the host's choices (checked here); quick match always plays the defaults
      // a quick table may carry the options its players picked (Dots and Boxes' grid: Play matches people who picked the same)
      const options = b.invite || b.options !== undefined ? checkOptions(b.game, b.options ?? {}, defaultOptions(b.game, !!b.invite, b.locale)) : defaultOptions(b.game, false, b.locale);
      if (!options) return json({ error: "bad_options" }, 400);
      if ((await this.load()) && this.s!.status !== "closed") return json({ ok: true, existed: true });
      await this.ctx.storage.delete("tomb");
      const meta = metaOf(b.game);
      // a public drop-in room is always full size: Hops holds every seat nobody sits in
      const room = !b.invite && meta.dropIn && typeof b.room === "string" && /^rooms:[a-z0-9:]{1,60}$/.test(b.room) ? b.room : null;
      // a public drop-in room, and a party room (no seat count up front: anyone with the link may come), are as big as the game allows
      let size = soloTable(b.game, !!b.invite, options) ? 1 : room || (b.invite && isPartyRoom(b.game)) ? meta.seats.max : Math.max(meta.seats.min, Math.min(meta.seats.max, Math.floor(b.size ?? meta.seats.min)));
      // games that only work at some sizes (Chinese Checkers: 2, 3, 4 or 6): the largest allowed size that fits
      if (size > 1 && meta.sizes && !meta.sizes.includes(size)) size = Math.max(meta.seats.min, ...meta.sizes.filter((n) => n <= size));
      this.s = {
        code: b.code,
        game: b.game,
        locale: b.locale,
        size,
        createdAt: Date.now(),
        seats: new Array(size).fill(null),
        status: "waiting",
        round: 0,
        score: new Array(size).fill(0),
        winner: null,
        reason: null,
        rematch: new Array(size).fill(false),
        g: null,
        turnEnds: null,
        botAt: null,
        race: null,
        host: -1,
        options,
        invite: !!b.invite,
        ...(room ? { room: { dir: room, told: 0 } } : {}),
      };
      await this.save();
      return json({ ok: true });
    }
    if (url.pathname === "/info") {
      const s = await this.load();
      if (!s) {
        const tomb = await this.ctx.storage.get<Tomb>("tomb");
        return json(tomb ? { ok: false, closed: true, game: tomb.game, locale: tomb.locale } : { ok: false }, 404);
      }
      if (s.status === "closed") return json({ ok: false, closed: true, game: s.game, locale: s.locale, host: s.host >= 0 ? (s.seats[s.host]?.name ?? null) : null }, 404);
      const host = s.host >= 0 ? s.seats[s.host] : (s.seats.find((p) => p?.fill) ?? null);
      return json({
        ok: true,
        game: s.game,
        locale: s.locale,
        size: s.size,
        open: s.status === "waiting" && s.seats.some((x) => !x),
        /** someone seated has stepped away (a challenge's host who left the page): a taker would wait for them */
        away: s.status === "waiting" && this.someoneAway(s),
        status: s.status,
        host: host?.name ?? null,
        /** for the code box's "Lina is waiting": the host's look and the seats still free */
        hat: host?.hat ?? "",
        left: s.seats.filter((x) => !x).length,
        options: s.options,
      });
    }
    // Fillers: functions/rt asks a quick-match table or a public challenge to seat one if nobody has come by `at`
    if (url.pathname === "/fill" && req.method === "POST") {
      const s = await this.load();
      const b = (await req.json().catch(() => ({}))) as { ms?: number; queue?: string; challenge?: boolean };
      if (!s || s.status !== "waiting" || !this.canFill(s)) return json({ ok: false });
      s.fillAt = Date.now() + Math.max(1500, Math.min(20_000, Number(b.ms) || 3000));
      s.fillUntil = Date.now() + FILL_TRY_MS;
      if (typeof b.queue === "string" && b.queue.length < 80) s.fillQueue = b.queue;
      if (b.challenge) s.fillCh = true;
      await this.save();
      return json({ ok: true });
    }
    // A filler's own open challenge was taken (Lobby /ch-take): the filler waits here for the one who took it
    if (url.pathname === "/host-filler" && req.method === "POST") {
      const s = await this.load();
      const b = (await req.json().catch(() => ({}))) as { near?: string; uid?: string | null };
      if (!s || s.status !== "waiting" || !this.canFill(s) || s.seats.some((p) => p)) return json({ ok: false });
      await this.pickFillers(s, typeof b.uid === "string" && b.uid.length < 80 ? b.uid : null);
      this.seatFillers(s, typeof b.near === "string" ? b.near : null, s.size - 1);
      s.host = 0;
      await this.save();
      return json({ ok: true });
    }
    if (url.pathname === "/ws") return this.join(req);
    return new Response("not found", { status: 404 });
  }

  private async join(req: Request): Promise<Response> {
    if (req.headers.get("upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
    const s = await this.load();
    const uid = req.headers.get("x-uid") ?? "";
    const pair = new WebSocketPair();
    const [client, server] = [pair[0], pair[1]];
    const ok = () => new Response(null, { status: 101, webSocket: client, headers: { "sec-websocket-protocol": "gl" } });
    const reject = (error: "full" | "started" | "gone" | "self") => {
      this.ctx.acceptWebSocket(server, ["reject"]);
      server.send(JSON.stringify({ t: "error", error } satisfies ServerMsg));
      server.close(4000 + (error === "full" || error === "started" ? 1 : error === "gone" ? 2 : 4), error);
      return ok();
    };
    const dev = /^[a-z0-9]{8,24}$/.test(req.headers.get("x-dev") ?? "") ? req.headers.get("x-dev")! : undefined;
    if (!s || s.status === "closed" || !uid) return reject("gone");
    let seat = s.seats.findIndex((p) => p?.uid === uid);
    const mine = seat >= 0 ? s.seats[seat]! : null;
    // the same account opening its own invite on another device (or tab) while still at the table there: the code is for
    // a friend. Taking the seat over would cut off the first device and leave the friend nothing to join.
    if (
      mine &&
      s.status === "waiting" &&
      dev &&
      mine.dev &&
      mine.dev !== dev &&
      this.ctx.getWebSockets(uid).some((w) => w.readyState === WebSocket.OPEN)
    )
      return reject("self");
    // someone who left (or refreshed the page, which leaves too) comes back with the code and takes their seat back from Hops,
    // the same way a dropped connection does
    const comeback = !!mine?.gone && (s.status === "over" || s.status === "playing");
    // a dropped player Hops stood in for, back mid-round
    const returned = !!mine && !mine.gone && !!mine.bot && s.status === "playing";
    const meta = metaOf(s.game);
    let dropped = false;
    if (seat === -1 && s.status === "playing" && meta.dropIn) {
      // an io room: take one of Hops' seats in the running round, next to a person if there's a squad with one (strangers
      // team up), else any of his; seats of people who left come after his own
      const hops = (i: number) => !!s.seats[i]?.bot;
      const person = (i: number) => !!s.seats[i] && !s.seats[i]!.bot && !s.seats[i]!.gone;
      const order = s.seats.map((_, i) => i).filter(hops);
      order.sort((a, b) => Number(person(b ^ 1)) - Number(person(a ^ 1)) || Number(!!s.seats[a]!.gone) - Number(!!s.seats[b]!.gone));
      seat = order[0] ?? -1;
      if (seat === -1) return reject("full");
      dropped = true;
      s.seats[seat] = null;
    }
    if (seat === -1 || dropped) {
      // a friend opening the invite after the table started without them: say so, not "full" (the chairs may not be)
      if (s.status !== "waiting" && !dropped) return reject("started");
      if (!dropped) seat = s.seats.findIndex((p) => !p);
      if (seat === -1) return reject("full");
      s.seats[seat] = {
        uid,
        name: (req.headers.get("x-name") ?? "Player").slice(0, 24),
        hat: (req.headers.get("x-hat") ?? "none").slice(0, 64),
        level: Number(req.headers.get("x-level")) || 1,
        awaySince: null,
        dev,
      };
    }
    {
      const p = s.seats[seat]!;
      // the same account again (a new tab, or back after signing up to chat): its current name and frame
      p.name = (req.headers.get("x-name") ?? p.name).slice(0, 24);
      p.hat = (req.headers.get("x-hat") ?? p.hat).slice(0, 64);
      p.level = Number(req.headers.get("x-level")) || p.level;
      p.acct = req.headers.get("x-acct") === "1";
      const loc = req.headers.get("x-loc");
      if (loc) p.loc = loc as Locale;
      const ih = req.headers.get("x-ih");
      p.ih = ih && /^[A-Za-z0-9_-]{24}$/.test(ih) ? ih : undefined;
      const cc = (req.headers.get("x-cc") ?? "").toUpperCase();
      p.cc = /^[A-Z]{2}$/.test(cc) && !NO_FLAG.has(cc) && cc !== "XX" && cc !== "T1" ? cc : undefined;
      if (talks(s)) await this.gate(p).catch(() => undefined);
    }
    // one live connection per player: a new tab replaces the old one
    for (const old of this.ctx.getWebSockets(uid)) {
      try {
        old.close(4003, "replaced");
      } catch {
        /* already closed */
      }
    }
    this.ctx.acceptWebSocket(server, [uid]);
    const p = s.seats[seat]!;
    p.awaySince = null;
    if (dev) p.dev = dev;
    if (comeback) {
      p.gone = false;
      p.missed = 0;
      if (s.status === "over") s.rematch = new Array(s.size).fill(false);
    }
    if ((comeback || returned) && !s.room) this.notice({ t: "back", name: p.name }, uid);
    if (!p.gone) p.bot = false;
    if ((comeback || returned) && s.status === "playing") this.seatBack(s, seat);
    // a drop-in game: the seat's blob (Hops' until now) is this person's from here on
    if ((comeback || returned || dropped) && s.status === "playing" && meta.kind === "live" && s.g !== null) this.livePlugin(s).seated?.(s.g, seat);
    if (s.status === "waiting" && s.seats.every((x) => x) && !this.someoneAway(s)) this.start(s);
    // a public room starts the moment its first person sits down: Hops takes every other seat
    else if (s.status === "waiting" && s.room) this.start(s);
    await this.save();
    this.broadcast();
    if (talks(s) && s.chat?.length) server.send(JSON.stringify({ t: "chatlog", items: seesLines(s, seat) } satisfies ServerMsg));
    return ok();
  }

  // ---- fillers (persona.ts) -----------------------------------------------------------------------

  /** May fillers sit at this table? Never couples, friends-only or io games; turn games need a Hops move. */
  private canFill(s: State): boolean {
    if (s.room || !fillable(s.game)) return false;
    if (metaOf(s.game).kind === "turn") return typeof this.turnPlugin(s).bot === "function";
    return true;
  }

  /** How a seat's bot plays: a filler by the level on its badge, Hops himself (empty seats, timeouts) at Medium. */
  private bandOfSeat(p: Player | null | undefined): Band {
    return p?.fill ? bandOfLevel(p.level) : MEDIUM_BAND;
  }

  /** The level of a new filler: from the person's record in this game (`fillPick`), Lv 1–8 when they're new to it. */
  private fillerLevel(s: State): number {
    return levelForPick(rand, s.fillPick ?? "new");
  }

  /** Looks up the record of the first person seated (one query), once per table. */
  private async pickFillers(s: State, uid?: string | null) {
    if (s.fillPick !== undefined) return;
    const p = uid !== undefined ? null : s.seats.find((x): x is Player => !!x && !x.bot && !x.gone);
    const who = uid !== undefined ? uid : p?.acct ? p.uid : null;
    s.fillPick = await bandFor(this.env.DB, who, s.game);
  }

  /** Puts `n` fillers in the empty seats (at most), dressed near the country of the table's first person. */
  private seatFillers(s: State, near: string | null, n = s.size) {
    const taken = s.seats.map((p) => p?.name ?? "");
    for (let i = 0; i < s.size && n > 0; i++) {
      if (s.seats[i]) continue;
      const f = persona(rand, near, taken, this.fillerLevel(s));
      taken.push(f.name);
      s.seats[i] = { uid: `hop-${i}`, name: f.name, hat: f.hat, level: f.level, cc: f.cc, awaySince: null, bot: true, fill: true };
      n--;
    }
  }

  /** The filler time came: a person is here and nobody else came, so fillers take the empty seats and the game starts. */
  private fillNow(s: State) {
    const now = Date.now();
    s.fillAt = null;
    const people = s.seats.filter((p): p is Player => !!p && !p.bot && !p.gone);
    if (!people.length || !this.canFill(s)) return;
    this.seatFillers(s, people[0].cc ?? null);
    // the host parked their seat (Play Hops while you wait / Go back): the filler waits at the table and the host hears
    // "{name} took your challenge" on any open tab (or as a notification); the game starts when they're back
    const filler = s.seats.find((p) => p?.fill);
    for (const p of people.filter((x) => x.awaySince && x.acct)) this.tellTaken(s, p.uid, filler!, p.awaySince! + WAIT_AWAY_MS);
    // the quick-match queue and the challenge list let go of this table, so nobody else is sent to a full one
    if (s.fillQueue)
      this.ctx.waitUntil(
        this.env.LOBBY.get(this.env.LOBBY.idFromName(s.fillQueue))
          .fetch("https://lobby/cancel", { method: "POST", body: JSON.stringify({ code: s.code }) })
          .catch(() => undefined),
      );
    if (s.fillCh) this.dropChallenge(s);
    // someone stepped away: the filler waits with them seated, and the game starts when they're back (join)
    if (!this.someoneAway(s)) this.start(s);
  }

  /** "{name} took your challenge": a pop-up on the person's open tabs, else a notification (like functions/rt's take). */
  private tellTaken(s: State, uid: string, by: Player, until: number) {
    // until: when the parked seat stops being held (the pop-up counts it down); lv and cc: the taker's badge
    const d = { t: "taken", code: s.code, game: s.game, from: { name: by.name, hat: by.hat, lv: by.level, cc: by.cc ?? null }, at: Date.now(), until };
    const work = this.env.LOBBY.get(this.env.LOBBY.idFromName(`inbox:${uid}`))
      .fetch("https://lobby/push", { method: "POST", body: JSON.stringify({ d, from: by.uid, key: `taken:${s.code}`, ttl: 5 * 60_000 }) })
      .then((r) => r.json() as Promise<{ live?: boolean }>)
      .then(async (r) => {
        if (!r.live && this.env.DB) await notify(this.env.DB, uid, "taken", by.name, s.game, s.code);
      })
      .catch(() => undefined);
    this.ctx.waitUntil(work);
  }

  /** People who've sent emotes at this table: fillers answer more when spoken to. */
  private emotesIn = 0;
  private fillerSaid = 0;
  /** `base` chance, or `talk` once a person here has used emotes. */
  private chance(_s: State, base: number, talk: number) {
    return rand() < (this.emotesIn > 0 ? talk : base);
  }
  /** A filler's emote, a moment later (never more than one every 6 s from all fillers together). */
  private fillerEmote(seat: number, id: number, ms: number) {
    setTimeout(() => {
      const s = this.s;
      if (!s || !s.seats[seat]?.fill || (s.seats[seat]!.level < (EMOTE_LEVELS[id] ?? 0))) return;
      if (Date.now() - this.fillerSaid < 6000) return;
      this.fillerSaid = Date.now();
      for (const w of this.ctx.getWebSockets()) {
        try {
          w.send(JSON.stringify({ t: "emote", seat, id } satisfies ServerMsg));
        } catch {
          /* gone */
        }
      }
    }, ms);
  }
  /** A new round: a filler sometimes says hi first; in a long game, once in a while something about the play. */
  private fillerHello(s: State) {
    const fills = s.seats.map((p, i) => (p?.fill ? i : -1)).filter((i) => i >= 0);
    if (!fills.length) return;
    const who = fills[Math.floor(rand() * fills.length)];
    if (s.round === 1 && rand() < 0.4) this.fillerEmote(who, FILL_EMOTES.hi, 1500 + rand() * 2500);
    if (rand() < 0.3) {
      const round = s.round;
      const at = 40_000 + rand() * 80_000;
      setTimeout(() => {
        if (this.s?.round !== round || this.s.status !== "playing") return;
        this.fillerEmote(who, [FILL_EMOTES.nice, FILL_EMOTES.wow, FILL_EMOTES.oops, FILL_EMOTES.haha][Math.floor(rand() * 4)], 0);
      }, at);
    }
  }
  /** A person sent an emote: a filler answers most of the time (in kind), now and then not at all. */
  private fillerReply(s: State, id: number) {
    const fills = s.seats.map((p, i) => (p?.fill ? i : -1)).filter((i) => i >= 0);
    if (!fills.length) return;
    this.emotesIn++;
    if (rand() > 0.7) return;
    const back: Record<number, number[]> = {
      0: [FILL_EMOTES.hi],
      1: [FILL_EMOTES.haha, FILL_EMOTES.nice],
      2: [FILL_EMOTES.haha, FILL_EMOTES.oops],
      3: [FILL_EMOTES.haha],
      4: [FILL_EMOTES.gg],
      5: [FILL_EMOTES.oops, FILL_EMOTES.hi],
      6: [FILL_EMOTES.haha],
    };
    const list = back[id] ?? [FILL_EMOTES.haha, FILL_EMOTES.wow, FILL_EMOTES.nice];
    this.fillerEmote(fills[Math.floor(rand() * fills.length)], list[Math.floor(rand() * list.length)], 1200 + rand() * 2300);
  }

  // ---- game flow ---------------------------------------------------------------------------------

  private start(s: State) {
    const meta = metaOf(s.game);
    // empty seats (a host starting a bigger table early) go to Hops, and so do seats whose player has left
    s.seats = s.seats.map((p, i) => (p ? (p.gone ? { ...p, bot: true } : p) : { uid: `hop-${i}`, name: "Hops", hat: "none", level: 1, awaySince: null, bot: true }));
    this.fixHost(s);
    s.status = "playing";
    s.round++;
    s.fillAt = null;
    if (s.round === 1) this.notePlayedWith(s);
    this.fillerHello(s);
    s.winner = null;
    s.reason = null;
    s.rematch = new Array(s.size).fill(false);
    s.turnEnds = null;
    s.botAt = null;
    if (meta.kind === "turn") {
      s.g = this.turnPlugin(s).init(s.size, rand, s.round, { ...this.ctxOf(s), prev: s.g ?? null });
      s.race = null;
      this.afterTurn(s);
    } else if (meta.kind === "live") {
      s.g = this.livePlugin(s).init(s.size, rand, s.round, Date.now(), this.ctxOf(s));
      s.race = null;
      this.startLive();
    } else {
      const plug = this.racePlugin(s);
      const { pub, secret } = plug.setup(s.locale, rand);
      const startsAt = Date.now() + COUNTDOWN_S * 1000;
      s.g = null;
      s.race = {
        pub,
        secret,
        mine: s.seats.map(() => plug.seat?.(secret) ?? null),
        progress: new Array(s.size).fill(0),
        scores: new Array(s.size).fill(meta.race === "score" ? 0 : null),
        times: new Array(s.size).fill(null),
        done: new Array(s.size).fill(false),
        out: new Array(s.size).fill(false),
        startsAt,
        endsAt: meta.race === "score" ? startsAt + (meta.duration ?? 180) * 1000 : null,
        // mostly a little slower than the person, now and then quicker (easy-medium with a few hard)
        pace: s.seats.map((p) => (p?.fill ? racePace(bandOfLevel(p.level), meta.race === "score", rand) : null)),
        aim: s.seats.map(() => null),
      };
    }
  }

  /** After any change to a turn game: settle the result, or set the clock for whoever acts next. */
  private afterTurn(s: State) {
    const plug = this.turnPlugin(s);
    const res = plug.result(s.g);
    if (res) {
      this.finish(s, res.winner, res.winner === "draw" ? "draw" : "win");
      return;
    }
    const turnS = metaOf(s.game).turnS ?? TURN_S;
    const turn = plug.turn(s.g);
    const acting = turn === null ? (plug.pending?.(s.g) ?? []) : [turn];
    // a game with its own clocks says when the seat to move runs out of time
    s.turnEnds = plug.deadline?.(s.g) ?? Date.now() + (plug.waitS?.(s.g) ?? turnS * (turn === null ? 2 : 1)) * 1000;
    s.botAt = acting.some((i) => s.seats[i]?.bot) ? Date.now() + BOT_DELAY_MS : null;
  }

  private finish(s: State, winner: number | "draw", reason: TableView["reason"]) {
    s.status = "over";
    s.winner = winner;
    s.reason = reason;
    s.turnEnds = null;
    s.botAt = null;
    // games that score points add the round's points; the others count rounds won
    const plug = metaOf(s.game).kind === "turn" ? this.turnPlugin(s) : null;
    const pts = plug?.points && s.g !== null ? plug.points(s.g) : null;
    if (pts) s.score = s.score.map((n, i) => n + Math.max(0, Math.floor(Number(pts[i]) || 0)));
    else if (winner !== "draw") s.score.forEach((_, i) => wonBy(s.game, winner, i, s.options) && s.score[i]++);
    this.record(s, winner);
    // fillers are always up for another game, and say so at the end now and then
    s.seats.forEach((p, i) => {
      if (!p?.fill) return;
      s.rematch[i] = true;
      const won = winner !== "draw" && wonBy(s.game, winner, i, s.options);
      if (this.chance(s, 0.35, 0.8)) this.fillerEmote(i, rand() < 0.6 ? FILL_EMOTES.gg : won ? FILL_EMOTES.haha : rand() < 0.5 ? FILL_EMOTES.nice : FILL_EMOTES.wow, 1200 + rand() * 2200);
    });
  }

  /**
   * Online results go straight into the site's scores table (mode "online"), written here rather than
   * by the browser, so they can't be faked. Only games between at least two people (fillers count as people here) count;
   * Hops' seats and players who'd left before the end are skipped.
   */
  private record(s: State, winner: number | "draw") {
    const db = this.env.DB;
    if (!db) return;
    const people = s.seats.map((p, i) => ({ p, i })).filter(({ p }) => p && !p.bot && !p.uid.startsWith("hop-"));
    // a game against fillers counts like one against people (Shoaib, 29 Nov 2026); Hops himself never does
    if (people.length < 2 && !(people.length === 1 && s.seats.some((p) => p?.fill))) return;
    const at = Math.floor(Date.now() / 1000);
    const day = new Date().toISOString().slice(0, 10);
    const rows = people.map(({ p, i }) => {
      const won = wonBy(s.game, winner, i, s.options) ? 1 : 0;
      const score = won ? 300 : winner === "draw" ? 80 : 0;
      return db
        .prepare(
          "INSERT INTO scores (user_id, game, mode, score, won, day, created_at) SELECT ?, ?, 'online', ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = ? AND banned = 1)",
        )
        .bind(p!.uid, s.game, score, won, day, at, p!.uid);
    });
    // Head to head (Friends: "you're 2–1 against her"): only a round between exactly two accounts with a winner
    const accts = people.filter(({ p }) => p!.acct && !p!.fill);
    if (accts.length === 2 && people.length === 2 && winner !== "draw") {
      const [x, y] = accts;
      const xw = wonBy(s.game, winner, x.i, s.options);
      const yw = wonBy(s.game, winner, y.i, s.options);
      if (xw !== yw) {
        const up = "INSERT INTO h2h (a, b, game, w, l, at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(a, b, game) DO UPDATE SET w = w + excluded.w, l = l + excluded.l, at = excluded.at";
        rows.push(db.prepare(up).bind(x.p!.uid, y.p!.uid, s.game, xw ? 1 : 0, xw ? 0 : 1, at));
        rows.push(db.prepare(up).bind(y.p!.uid, x.p!.uid, s.game, yw ? 1 : 0, yw ? 0 : 1, at));
      }
    }
    // league points (server/league.ts): 60 a win, 30 a draw, 15 a loss, for accounts (never fillers or Hops)
    const leagueAdds = people
      .filter(({ p }) => p!.acct && !p!.fill)
      .map(({ p, i }) => () => earn(db, p!.uid, { kind: "online", game: s.game, result: winner === "draw" ? "draw" : wonBy(s.game, winner, i, s.options) ? "win" : "loss" }));
    this.ctx.waitUntil(
      db.batch(rows).then(
        async () => {
          for (const add of leagueAdds) await add();
        },
        () => undefined,
      ),
    );
  }

  /**
   * A board the table keeps itself (Escape Room): the round's score goes on it for every signed-in person at the table, but
   * only when it's a first try for all of them. Anyone who already has a row there knows the answers, so a run with them in
   * it counts for nobody. The browser can't post these scores at all (functions/api refuses them).
   */
  private boardBusy = false;
  private writeBoard(s: State, plug: LivePlugin, b: { mode: string; score: number; key: number }) {
    const db = this.env.DB;
    if (!db || this.boardBusy) return;
    const done = (how: "on" | "again" | "guest") => {
      // the players may have started the next round meanwhile: the answer belongs to the round it was for
      if (plug.board?.(s.g)?.key !== b.key) return;
      plug.boarded?.(s.g, how);
      void this.save();
      this.broadcast();
    };
    const people = s.seats.filter((p): p is NonNullable<typeof p> => !!p && !p.bot && !p.uid.startsWith("hop-") && !!p.acct);
    if (!people.length) return done("guest");
    this.boardBusy = true;
    const at = Math.floor(Date.now() / 1000);
    const day = new Date().toISOString().slice(0, 10);
    const work = (async () => {
      // one indexed look per person (scores_user starts with user_id), then the rows in one batch
      const seen = await db.batch(
        people.map((p) => db.prepare("SELECT 1 AS x FROM scores WHERE user_id = ? AND game = ? AND mode = ? LIMIT 1").bind(p.uid, s.game, b.mode)),
      );
      if (seen.some((r) => (r.results ?? []).length)) return "again" as const;
      await db.batch(
        people.map((p) =>
          db
            .prepare(
              "INSERT INTO scores (user_id, game, mode, score, won, day, created_at) SELECT ?, ?, ?, ?, 1, ?, ? WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = ? AND banned = 1)",
            )
            .bind(p.uid, s.game, b.mode, b.score, day, at, p.uid),
        ),
      );
      return "on" as const;
    })();
    this.ctx.waitUntil(
      work.then(
        (how) => {
          this.boardBusy = false;
          done(how);
        },
        () => {
          // D1 trouble: try again on the next change rather than telling the players it didn't count
          this.boardBusy = false;
        },
      ),
    );
  }

  /** Hops plays `seat`'s turn. Returns false if the plug-in has no move for him. */
  private botPlays(s: State, seat: number): boolean {
    const plug = this.turnPlugin(s);
    const m = plug.bot?.(s.g, seat, rand, moveLevel(this.bandOfSeat(s.seats[seat]), rand));
    if (m === undefined || m === null) return false;
    const next = plug.move(s.g, seat, m, rand, this.ctxOf(s));
    if (!next) return false;
    s.g = next;
    return true;
  }

  /** Host chose "real players only": drop the empty seats so nobody is played by Hops. False when the
   *  people sitting down aren't a size this game can be played at. */
  private shrinkToPeople(s: State): boolean {
    const meta = metaOf(s.game);
    const people = s.seats.map((p, i) => ({ p, i })).filter((x): x is { p: NonNullable<typeof x.p>; i: number } => !!x.p && !x.p.gone);
    const n = people.length;
    if (n < meta.seats.min || (meta.sizes && !meta.sizes.includes(n))) return false;
    if (n === s.size) return true;
    s.host = Math.max(0, people.findIndex((x) => x.i === s.host));
    s.score = people.map((x) => s.score[x.i] ?? 0);
    s.seats = people.map((x) => x.p);
    s.size = n;
    s.rematch = new Array(n).fill(false);
    return true;
  }

  /** A human seat dropped out of a game in progress: 2-player games end; bigger tables hand it to Hops. */
  private seatLost(s: State, seat: number, reason: "left" | "timeout") {
    // score race: a player whose game is already over keeps their score; the others play on
    const r = s.race;
    if (r && metaOf(s.game).race === "score" && r.done[seat]) {
      if (r.done.every((d, i) => d || s.seats[i]?.bot || s.seats[i]?.gone)) this.settleScore(s);
      return;
    }
    const humans = s.seats.filter((p, i) => i !== seat && p && !p.bot && !p.gone);
    if (metaOf(s.game).dropIn) {
      // an io room carries on with Hops in the seat; the last person out closes it
      s.seats[seat]!.bot = true;
      if (!humans.length) s.status = "closed";
      return;
    }
    if (s.size === 2 || humans.length === 0) {
      const others = s.seats.map((_, i) => i).filter((i) => i !== seat);
      this.finish(s, others.length === 1 ? others[0] : "draw", reason);
      return;
    }
    s.seats[seat]!.bot = true;
    if (metaOf(s.game).kind === "turn") this.afterTurn(s);
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    const s = await this.load();
    if (!s || typeof raw !== "string" || raw.length > 20000) return;
    const seat = this.seatOf(ws);
    if (seat === -1) return;
    let m: ClientMsg;
    try {
      m = JSON.parse(raw) as ClientMsg;
    } catch {
      return;
    }
    const send = (msg: ServerMsg) => ws.send(JSON.stringify(msg));
    const meta = metaOf(s.game);

    switch (m.t) {
      case "live": {
        // many times a second: answered straight away, never saved or broadcast on its own
        if (meta.kind !== "live" || s.status !== "playing" || s.g === null) return;
        const plug = this.livePlugin(s);
        const reply = plug.input(s.g, seat, m.d, Date.now());
        if (reply) send({ t: "live", d: reply });
        if (plug.drain) this.liveDrain(s, plug);
        // a game without a clock answers everyone at once; a clocked one may answer a press straight away
        if (!plug.hz) this.liveStep(s);
        else if (plug.instant && Date.now() - this.lastLiveStep >= plug.instant) this.liveStep(s);
        return;
      }
      case "move": {
        if (meta.kind !== "turn" || s.status !== "playing") return;
        const plug = this.turnPlugin(s);
        const turn = plug.turn(s.g);
        const mayAct = turn === null ? (plug.pending?.(s.g) ?? []).includes(seat) : turn === seat;
        if (!mayAct) return;
        const next = plug.move(s.g, seat, m.m, rand, this.ctxOf(s));
        if (!next) return;
        s.g = next;
        s.seats[seat]!.missed = 0;
        this.afterTurn(s);
        break;
      }
      case "act": {
        // resign, offer a draw…: any seat, any time; the turn clock carries on as it was
        if (meta.kind !== "turn" || s.status !== "playing") return;
        const plug = this.turnPlugin(s);
        const next = plug.act?.(s.g, seat, m.d, this.ctxOf(s));
        if (!next) return;
        s.g = next;
        const res = plug.result(s.g);
        if (res) this.finish(s, res.winner, res.winner === "draw" ? "draw" : "win");
        break;
      }
      case "race": {
        const r = s.race;
        if (meta.kind !== "race" || s.status !== "playing" || !r || Date.now() < r.startsAt || r.done[seat] || r.out?.[seat]) return;
        // the clock has run out but the alarm hasn't fired yet: nothing counts any more
        if (r.endsAt && Date.now() >= r.endsAt) {
          this.settleScore(s);
          break;
        }
        const out = this.racePlugin(s).act(r.secret, r.mine[seat] ?? undefined, m.d, s.locale, Date.now() - r.startsAt);
        if (!out) return;
        this.raceFillers(s);
        if ((s.status as State["status"]) !== "playing") break;
        if (out.mine !== undefined) r.mine[seat] = out.mine;
        if (out.pct !== undefined) r.progress[seat] = Math.max(0, Math.min(100, Math.round(out.pct)));
        if (out.score !== undefined && meta.race === "score") r.scores[seat] = Math.max(0, Math.round(out.score));
        if (out.reply !== undefined) send({ t: "reply", d: out.reply });
        if (out.out && !out.done) {
          // this seat can't finish; the others race on, and if nobody can, it's a draw
          (r.out ??= new Array(s.size).fill(false))[seat] = true;
          r.done[seat] = true;
          if (meta.race === "first") {
            if (s.seats.every((p, i) => r.out[i] || !p || p.gone)) this.finish(s, "draw", "draw");
          } else if (r.done.every((d, i) => d || s.seats[i]?.bot || s.seats[i]?.gone)) this.settleScore(s);
        } else if (out.done) {
          r.done[seat] = true;
          r.times[seat] = Date.now() - r.startsAt;
          if (meta.race === "first") {
            r.progress[seat] = 100;
            this.finish(s, seat, "solved");
          } else if (r.done.every((d, i) => d || s.seats[i]?.bot || s.seats[i]?.gone)) this.settleScore(s);
        }
        break;
      }
      case "start": {
        if (seat !== s.host) return;
        if (s.status === "waiting") {
          const seated = s.seats.filter(Boolean).length;
          // a quick match that found nobody, in a game with no offline game against Hops (Bingo, Christmas Quiz):
          // the one waiting starts here with Hops in the empty seats (results between fewer than two people aren't recorded)
          const alone = !s.invite && !meta.friendsOnly && !meta.noHops && seated === 1 && m.fill !== false;
          if (s.invite && isPartyRoom(s.game)) {
            // a party room starts whenever the host likes: with "Fill seats" on bots make it busy (even for one), off it needs
            // two people, and the seats nobody holds stay empty (late arrivals still drop in)
            if (m.fill === false && seated < 2) return;
            s.noFill = m.fill === false;
          } else if (!alone) {
            // the host can start a bigger table early; Hops fills the empty seats…
            // …once at least one friend has sat down
            if (seated < Math.max(2, meta.seats.min - 1)) return;
            // …or, with "Hops fills empty seats" switched off (or a game Hops never sits in), the table shrinks to the people at it
            if ((m.fill === false || meta.noHops) && !this.shrinkToPeople(s)) return;
          }
        } else if (s.status !== "over" || s.size <= 2) return;
        // between rounds at a bigger table the host may start the next one without waiting for everyone
        this.start(s);
        break;
      }
      case "host": {
        // the host hands the role to another person at the table
        const to = Math.floor(Number(m.seat));
        const p = s.seats[to];
        if (seat !== s.host || to === seat || !p || p.bot || p.gone) return;
        s.host = to;
        break;
      }
      case "options": {
        // between games at a private table the host may change the options; everyone confirms again
        if (seat !== s.host || !s.invite || (s.status !== "over" && s.status !== "waiting")) return;
        const next = checkOptions(s.game, m.o, s.options);
        if (!next) return;
        s.options = next;
        s.rematch = new Array(s.size).fill(false);
        break;
      }
      case "emote": {
        const id = Math.floor(Number(m.id));
        if (!(id >= 0 && id < EMOTES)) return;
        // the last emotes unlock with levels (rewards)
        if ((s.seats[seat]?.level ?? 1) < (EMOTE_LEVELS[id] ?? 0)) return;
        const uid = this.ctx.getTags(ws)[0];
        if (Date.now() - (this.lastEmote.get(uid) ?? 0) < 1500) return;
        this.lastEmote.set(uid, Date.now());
        for (const w of this.ctx.getWebSockets()) w.send(JSON.stringify({ t: "emote", seat, id } satisfies ServerMsg));
        this.fillerReply(s, id);
        return;
      }
      case "quick": {
        // io games: a fixed phrase, every room (public ones too: nothing typed, like emotes); one rate limit with emotes
        const q = Math.floor(Number(m.q));
        if (!isPartyRoom(s.game) || !(q >= 0 && q < QUICK_LINES)) return;
        const uid = this.ctx.getTags(ws)[0];
        if (Date.now() - (this.lastEmote.get(uid) ?? 0) < 1500) return;
        this.lastEmote.set(uid, Date.now());
        this.notice({ t: "quick", seat, q });
        return;
      }
      case "chat": {
        await this.chat(s, seat, ws, String(m.text ?? ""), !!m.team);
        return;
      }
      case "report": {
        await this.report(s, seat, ws, Math.floor(Number(m.seat)), String(m.reason ?? ""));
        return;
      }
      case "rematch": {
        if (s.status !== "over") return;
        s.rematch[seat] = true;
        const humans = s.seats.map((p, i) => (p && !p.bot && !p.gone ? i : -1)).filter((i) => i >= 0);
        // fillers accept every rematch
        const fills = s.seats.filter((p) => p?.fill).length;
        s.seats.forEach((p, i) => p?.fill && (s.rematch[i] = true));
        if (humans.length && humans.every((i) => s.rematch[i]) && (s.size > 2 || humans.length + fills === 2)) this.start(s);
        break;
      }
      case "ready": {
        // party rooms, before the start: Ready (the host starts whenever they like; this only tells them)
        if (!isPartyRoom(s.game) || s.status !== "waiting") return;
        s.seats[seat]!.ready = !!m.on;
        break;
      }
      case "seat": {
        // party tables, before a round: sit somewhere else (an empty seat, or Hops' seat from the last round)
        if (!meta.pickSeats || (s.status !== "waiting" && s.status !== "over")) return;
        const to = Math.floor(Number(m.seat));
        if (!(to >= 0 && to < s.size) || to === seat) return;
        const there = s.seats[to];
        if (there && !there.bot && !there.uid.startsWith("hop-")) return;
        this.moveSeats(s, (i) => (i === seat ? to : i === to ? seat : i));
        break;
      }
      case "shuffle": {
        // the host mixes everyone up (and with them the teams)
        if (!meta.pickSeats || seat !== s.host || (s.status !== "waiting" && s.status !== "over")) return;
        const order = s.seats.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        this.moveSeats(s, (i) => order[i]);
        break;
      }
      case "leave": {
        this.leave(s, seat);
        ws.close(1000, "left");
        break;
      }
      default:
        return;
    }
    await this.save();
    this.broadcast();
  }

  /** Everyone at seat i moves to seat to(i) (a permutation), with the host role, scores and rematch votes. */
  private moveSeats(s: State, to: (i: number) => number) {
    const seats = new Array(s.size).fill(null) as State["seats"];
    const score = new Array(s.size).fill(0), rematch = new Array(s.size).fill(false);
    for (let i = 0; i < s.size; i++) {
      seats[to(i)] = s.seats[i];
      score[to(i)] = s.score[i];
      rematch[to(i)] = s.rematch[i];
    }
    if (s.host >= 0) s.host = to(s.host);
    s.seats = seats;
    s.score = score;
    s.rematch = rematch;
  }

  /** Fillers in a race follow the person's pace (they never see the puzzle): in a "first" race a filler finishes at its
   *  share of the time the person is on course for; in a score race it holds its share of the person's score. */
  private raceFillers(s: State) {
    const r = s.race;
    if (!r?.pace || s.status !== "playing") return;
    const now = Date.now();
    const t = now - r.startsAt;
    if (t <= 0) return;
    const people = s.seats.map((p, i) => (p && !p.bot ? i : -1)).filter((i) => i >= 0);
    if (!people.length) return;
    const first = metaOf(s.game).race !== "score";
    for (let i = 0; i < s.size; i++) {
      const k = r.pace[i];
      if (k == null || r.done[i]) continue;
      if (first) {
        // where the quickest person is heading: their time so far over their share done (4 minutes until they show any)
        const pct = Math.max(...people.map((j) => r.progress[j] ?? 0));
        const guess = pct >= 5 ? (t * 100) / pct : 240_000;
        const aim = Math.max(20_000, guess * k);
        const was = r.aim?.[i];
        const now2 = was == null ? aim : was * 0.8 + aim * 0.2;
        (r.aim ??= s.seats.map(() => null))[i] = now2;
        r.progress[i] = Math.min(99, Math.max(r.progress[i] ?? 0, Math.round((t / now2) * 100)));
        if (t >= now2) {
          r.done[i] = true;
          r.times[i] = t;
          r.progress[i] = 100;
          this.finish(s, i, "solved");
          return;
        }
      } else {
        const best = Math.max(...people.map((j) => r.scores[j] ?? 0));
        r.scores[i] = Math.max(r.scores[i] ?? 0, Math.round(best * k));
        r.progress[i] = Math.min(100, Math.round(Math.max(...people.map((j) => r.progress[j] ?? 0)) * Math.min(1, k + 0.1)));
      }
    }
  }

  /** Score race over: best score wins. */
  private settleScore(s: State) {
    const r = s.race!;
    this.raceFillers(s);
    const best = Math.max(...r.scores.map((x) => x ?? 0));
    const top = r.scores.map((x, i) => ((x ?? 0) === best ? i : -1)).filter((i) => i >= 0);
    this.finish(s, top.length === 1 ? top[0] : "draw", "score");
  }

  private leave(s: State, seat: number) {
    const p = s.seats[seat]!;
    if (s.status === "waiting") {
      s.seats[seat] = null;
      if (s.seats.every((x) => !x || x.bot)) {
        s.status = "closed";
        this.dropChallenge(s);
      }
      else this.noticeLeft(s, p, "code");
      return;
    }
    p.gone = true;
    p.awaySince = null;
    if (s.status === "playing") this.seatLost(s, seat, "left");
    s.rematch = new Array(s.size).fill(false);
    if (s.status === "over" && s.seats.every((x) => !x || x.gone || x.bot)) s.status = "closed";
    else this.noticeLeft(s, p, "code");
  }

  /** "Uh oh, Sam has left the table": to everyone still there. `back`: the host may send the code to bring them back
   *  (private tables only: at a quick-match table the one who left is a stranger). */
  private noticeLeft(s: State, p: Player, back: "code" | null) {
    // a public io room: strangers come and go all the time, Hops just takes the blob
    if (s.status === "closed" || s.room) return;
    this.notice({ t: "left", name: p.name, back: s.invite ? back : null }, p.uid);
  }

  /** A one-off message to everyone at the table except `but`. */
  private notice(m: ServerMsg, but?: string) {
    for (const ws of this.ctx.getWebSockets()) {
      const tag = this.ctx.getTags(ws)[0];
      if (tag === "reject" || tag === but) continue;
      try {
        ws.send(JSON.stringify(m));
      } catch {
        /* socket went away */
      }
    }
  }

  /** A player took their seat back mid-round from Hops: if it's their move, Hops stops and their clock runs. */
  private seatBack(s: State, seat: number) {
    if (metaOf(s.game).kind !== "turn" || s.g === null) return;
    const plug = this.turnPlugin(s);
    const turn = plug.turn(s.g);
    const acting = turn === null ? (plug.pending?.(s.g) ?? []) : [turn];
    if (!acting.includes(seat)) return;
    if (!acting.some((i) => s.seats[i]?.bot)) s.botAt = null;
    const turnS = metaOf(s.game).turnS ?? TURN_S;
    s.turnEnds = plug.deadline?.(s.g) ?? Date.now() + (plug.waitS?.(s.g) ?? turnS * (turn === null ? 2 : 1)) * 1000;
  }

  /** A waiting table where every person has dropped off: when it gives up on them (Infinity while anyone is here). */
  /**
   * A private table waits while someone in a seat is away: the host sends the link, their phone drops the socket, and
   * a friend opening it used to start the game against an empty chair and get "has left the table" 30 s later. The game
   * starts the moment they reconnect (join() runs this check again). Quick-match seats are freed when they drop.
   */
  private someoneAway(s: State): boolean {
    return s.invite && s.seats.some((p) => p && !p.bot && !p.gone && !!p.awaySince);
  }

  private allAwayUntil(s: State): number {
    const people = s.seats.filter((p): p is Player => !!p && !p.bot);
    if (!people.length || people.some((p) => !p.awaySince)) return Infinity;
    return Math.max(...people.map((p) => p.awaySince!)) + WAIT_AWAY_MS;
  }

  // ---- chat (private tables) ----------------------------------------------------------------------

  /** "People I've played with" (Friends: who may send you a request): every pair of accounts at a table that starts. */
  private notePlayedWith(s: State) {
    const db = this.env.DB;
    const ids = s.seats.filter((p): p is Player => !!p && !p.bot && !!p.acct && !p.uid.startsWith("hop-")).map((p) => p.uid);
    if (!db || ids.length < 2) return;
    const at = Math.floor(Date.now() / 1000);
    const rows = ids.flatMap((a) => ids.filter((b) => b !== a).map((b) => db.prepare("INSERT INTO played_with (a, b, game, at) VALUES (?, ?, ?, ?) ON CONFLICT(a, b) DO UPDATE SET game = excluded.game, at = excluded.at").bind(a, b, s.game, at)));
    this.ctx.waitUntil(db.batch(rows.slice(0, 56)).then(() => undefined).catch(() => undefined));
  }

  /** Works out whether `p` may type: an account, 3 online games finished, and no mute. Stored with the seat. */
  private async gate(p: Player): Promise<ChatGate> {
    const db = this.env.DB;
    if (!p.acct || p.bot || p.uid.startsWith("hop-")) return (p.chat = { can: "guest" });
    if (!db) return (p.chat = { can: "new", games: 0 });
    await ensureChat(db);
    const mute = await muteOf(db, p.uid);
    if (mute) return (p.chat = { can: "muted", until: mute.until, reason: mute.reason, action: mute.action });
    // a new account typing from the network of a banned one: held until a moderator looks (they can appeal)
    if (p.ih && (await bannedNetwork(db, p.uid, p.ih))) {
      const until = Math.floor(Date.now() / 1000) + FOREVER_S;
      const action = await addAction(db, { uid: p.uid, name: p.name, kind: "held", until, reason: AUTO_NETWORK, by: "auto" });
      return (p.chat = { can: "muted", until, reason: AUTO_NETWORK, action });
    }
    // the age check (server/social.ts): chat only once the account confirmed 13 or older; under 13 never types
    const who = await db.prepare("SELECT age FROM users WHERE id = ?").bind(p.uid).first<{ age: number }>().catch(() => null);
    if (who?.age === 2) return (p.chat = { can: "young" });
    // 0 = never answered, 3 = the team asked to answer again (server/account.ts)
    if (who?.age !== 1) return (p.chat = { can: "age" });
    if (p.chat?.can !== "ok") {
      const r = await db.prepare("SELECT COUNT(*) AS n FROM scores WHERE user_id = ? AND mode = 'online'").bind(p.uid).first<{ n: number }>();
      const games = r?.n ?? 0;
      if (games < CHAT_MIN_GAMES) return (p.chat = { can: "new", games });
    }
    return (p.chat = { can: "ok" });
  }

  /** A typed line: rate limit, the strict filter, then everyone at the table. Every line (stopped ones too) is logged 30 days. */
  private async chat(s: State, seat: number, ws: WebSocket, raw: string, team = false) {
    const note = (n: ChatNote) => ws.send(JSON.stringify({ t: "chatnote", n } satisfies ServerMsg));
    const p = s.seats[seat];
    const db = this.env.DB;
    if (!talks(s) || !p || p.bot || !db) return;
    const text = raw.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return;
    if (text.length > CHAT_MAX) return note({ k: "long" });
    const before = p.chat?.can;
    const g = await this.gate(p);
    if (g.can !== "ok") {
      if (g.can !== before) {
        await this.save();
        this.broadcast();
      }
      if (g.can === "muted") note({ k: "muted", until: g.until!, reason: g.reason ?? "", action: g.action ?? 0 });
      return;
    }
    const now = Date.now();
    const times = (this.chatTimes.get(p.uid) ?? []).filter((t) => now - t < 20_000);
    if ((times.length && now - times[times.length - 1] < 1200) || times.length >= 6) return note({ k: "slow" });
    if (this.chatLast.get(p.uid) === text.toLowerCase()) return note({ k: "again" });
    times.push(now);
    this.chatTimes.set(p.uid, times);
    this.chatLast.set(p.uid, text.toLowerCase());
    // the filter checks the writer's language and the table's (and, inside, English and every long word everywhere)
    const a = checkChat(text, p.loc ?? s.locale);
    const verdict = a.ok && p.loc && p.loc !== s.locale ? checkChat(text, s.locale) : a;
    const at = Math.floor(now / 1000);
    const log = (flag: string, shown: number) =>
      db.prepare("INSERT INTO chat_log (at, tbl, game, uid, name, text, flag, shown) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(at, s.code, s.game, p.uid, p.name, text, flag, shown);
    if (!verdict.ok) {
      const why = verdict.why === "words" || verdict.why === "insult" || verdict.why === "rule" ? "rude" : "safety";
      note({ k: "blocked", why });
      await (p.ih ? db.batch([log(verdict.why, 0), noteNetwork(db, p.uid, p.ih, at)]) : log(verdict.why, 0).run());
      // strict auto-mutes: 2 stopped lines in 10 minutes = an hour; a 3rd in a day = a day
      const r = await db
        .prepare("SELECT SUM(at >= ?) AS m10, COUNT(*) AS d FROM chat_log WHERE uid = ? AND shown = 0 AND at >= ?")
        .bind(at - 600, p.uid, at - 86400)
        .first<{ m10: number; d: number }>();
      const hours = (r?.d ?? 0) >= 3 ? 24 : (r?.m10 ?? 0) >= 2 ? 1 : 0;
      if (hours) {
        const until = at + hours * 3600;
        const action = await addAction(db, { uid: p.uid, name: p.name, kind: "auto", until, reason: AUTO_FILTER, by: "auto" });
        p.chat = { can: "muted", until, reason: AUTO_FILTER, action };
        note({ k: "muted", until, reason: AUTO_FILTER, action });
        await this.save();
        this.broadcast();
      }
      return;
    }
    // squad games: a line for your squad only goes to the seats of that squad
    const sq = metaOf(s.game).squads;
    const item: ChatItem = { id: (s.chatN = (s.chatN ?? 0) + 1), seat, name: p.name, text, at: now, ...(team && sq ? { team: Math.floor(seat / sq) } : {}) };
    s.chat = [...(s.chat ?? []), item].slice(-CHAT_KEEP);
    if (item.team === undefined) this.notice({ t: "chat", m: item });
    else
      for (const w of this.ctx.getWebSockets()) {
        const at = s.seats.findIndex((x) => x?.uid === this.ctx.getTags(w)[0]);
        if (at < 0 || Math.floor(at / sq!) !== item.team) continue;
        try {
          w.send(JSON.stringify({ t: "chat", m: item } satisfies ServerMsg));
        } catch {
          /* socket went away */
        }
      }
    // shown lines are logged after they go out (no wait for the table); a failed write is retried once and then reported
    // a line where someone says they're under 13 is marked for the team (Admin › Players › Age signs); nothing else changes
    const flag = ageMention(text) !== null ? "age" : "";
    const write = async (): Promise<void> => {
      if (p.ih) await db.batch([log(flag, 1), noteNetwork(db, p.uid, p.ih, at)]);
      else await log(flag, 1).run();
    };
    this.ctx.waitUntil(write().catch(() => write()).then(() => undefined, (e) => console.error("chat_log write failed", s.code, e)));
    await this.ctx.storage.put("s", s);
  }

  /** A report: a copy of the table's chat goes to Admin › Moderation. Two people reporting the same account within
   *  a week mute it until a moderator has looked (`held`). */
  private async report(s: State, seat: number, ws: WebSocket, to: number, reason: string) {
    const note = (n: ChatNote) => ws.send(JSON.stringify({ t: "chatnote", n } satisfies ServerMsg));
    const db = this.env.DB;
    const by = s.seats[seat];
    const them = s.seats[to];
    // only accounts report (guest accounts cost nothing to make, and two reports hold someone's chat)
    if (!talks(s) || !db || !by?.acct || !them || to === seat || them.bot || them.uid.startsWith("hop-")) return;
    if (!(REPORT_REASONS as readonly string[]).includes(reason)) return;
    await ensureChat(db);
    const at = Math.floor(Date.now() / 1000);
    const r = await db
      .prepare("SELECT SUM(uid = ? AND tbl = ?) AS same, COUNT(*) AS hour FROM chat_reports WHERE by_uid = ? AND at >= ?")
      .bind(them.uid, s.code, by.uid, at - 3600)
      .first<{ same: number; hour: number }>();
    if ((r?.same ?? 0) > 0) return note({ k: "dupe" });
    if ((r?.hour ?? 0) >= 5) return note({ k: "limit" });
    const snapshot = JSON.stringify({
      seats: s.seats.map((p) => (p ? { name: p.name, ...(p.bot ? { bot: true } : { id: p.uid }) } : null)),
      // only the lines the reporter could see (a squad's own lines stay with that squad)
      lines: seesLines(s, seat).map((c) => ({ ...c, uid: s.seats[c.seat]?.uid ?? "" })),
    });
    await db
      .prepare("INSERT INTO chat_reports (at, tbl, game, by_uid, by_name, uid, name, reason, snapshot) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(at, s.code, s.game, by.uid, by.name, them.uid, them.name, reason, snapshot)
      .run();
    note({ k: "reported" });
    const n = await db
      .prepare("SELECT COUNT(DISTINCT by_uid) AS n FROM chat_reports WHERE uid = ? AND status = 'open' AND at >= ?")
      .bind(them.uid, at - 7 * 86400)
      .first<{ n: number }>();
    if ((n?.n ?? 0) >= 2 && !(await muteOf(db, them.uid))) {
      const until = at + FOREVER_S;
      const action = await addAction(db, { uid: them.uid, name: them.name, kind: "held", until, reason: AUTO_REPORTS, by: "auto" });
      them.chat = { can: "muted", until, reason: AUTO_REPORTS, action };
      await this.save();
      this.broadcast();
    }
  }

  private seatOf(ws: WebSocket): number {
    const uid = this.ctx.getTags(ws)[0];
    return this.s?.seats.findIndex((p) => p?.uid === uid) ?? -1;
  }

  async webSocketClose(ws: WebSocket) {
    const s = await this.load();
    if (!s || this.ctx.getTags(ws)[0] === "reject") return;
    const uid = this.ctx.getTags(ws)[0];
    // a replaced tab closes too; only mark away if no other socket of theirs is open
    if (this.ctx.getWebSockets(uid).some((w) => w !== ws && w.readyState === WebSocket.OPEN)) return;
    const seat = this.seatOf(ws);
    if (seat === -1) return;
    const p = s.seats[seat]!;
    if (p.gone) return;
    if (s.status === "waiting" && !s.invite) {
      // quick match: a stranger who drops off frees the seat at once, so nobody is matched with an empty chair
      s.seats[seat] = null;
      if (s.seats.every((x) => !x || x.bot)) s.status = "closed";
    } else {
      // a private table keeps the seat: phones drop the connection while the host goes off to send the link, and closing
      // the table then made the code stop working. It closes when everyone has been gone for WAIT_AWAY_MS (or after an hour).
      p.awaySince = Date.now();
    }
    await this.save();
    this.broadcast();
  }

  async webSocketError(ws: WebSocket) {
    await this.webSocketClose(ws);
  }

  /** One alarm covers the turn clock, Hops' moves, players who dropped out, race clocks and tidying up. */
  private async schedule() {
    const s = this.s;
    if (!s) return;
    const t: number[] = [];
    if (s.status === "playing") {
      if (s.turnEnds) t.push(s.turnEnds);
      if (s.botAt) t.push(s.botAt);
      for (const p of s.seats) if (p?.awaySince && !p.bot) t.push(p.awaySince + (s.size === 1 ? SOLO_AWAY_MS : AWAY_S * 1000));
      if (s.race?.endsAt) t.push(s.race.endsAt);
      if (s.race && !s.race.endsAt) t.push(s.race.startsAt + 60 * 60 * 1000);
      // fillers in a race move on their own
      if (s.race?.pace?.some((k) => k != null)) t.push(Math.max(Date.now() + 1500, s.race.startsAt + 500));
      // a live game without a clock: save what's waiting a little later
      if (s.g !== null && metaOf(s.game).kind === "live") {
        const at = this.livePlugin(s).flushAt?.(s.g);
        if (at != null) t.push(Math.max(Date.now() + 200, at));
      }
    }
    if (s.status === "waiting") t.push(Math.min(s.createdAt + 60 * 60 * 1000, this.allAwayUntil(s), s.fillAt ?? Infinity));
    if (s.status === "over" || s.status === "closed") t.push(Date.now() + 30 * 60 * 1000);
    if (t.length) await this.ctx.storage.setAlarm(Math.min(...t));
  }

  async alarm() {
    const s = await this.load();
    if (!s) {
      // a closed table's note has had its day
      const tomb = await this.ctx.storage.get<Tomb>("tomb");
      if (tomb && Date.now() >= tomb.until) await this.ctx.storage.deleteAll();
      else if (tomb) await this.ctx.storage.setAlarm(tomb.until);
      return;
    }
    const now = Date.now();
    if (s.status === "playing") {
      const meta = metaOf(s.game);
      // a table for one waits for its person (a phone sleeping mid-case) for SOLO_AWAY_MS, then closes
      const away = s.size === 1 ? -1 : s.seats.findIndex((p) => p && !p.bot && !p.gone && p.awaySince && now >= p.awaySince + AWAY_S * 1000);
      const p0 = s.seats[0];
      if (s.size === 1 && p0?.awaySince && now >= p0.awaySince + SOLO_AWAY_MS) {
        s.status = "closed";
      } else if (away >= 0) {
        const p = s.seats[away]!;
        p.awaySince = null;
        this.seatLost(s, away, "left");
        this.noticeLeft(s, p, "code");
      } else if (meta.kind === "turn") {
        const plug = this.turnPlugin(s);
        const turn = plug.turn(s.g);
        const acting = turn === null ? (plug.pending?.(s.g) ?? []) : [turn];
        if (s.botAt && now >= s.botAt) {
          for (const i of acting) if (s.seats[i]?.bot && !this.botPlays(s, i)) this.finish(s, "draw", "draw");
          if (s.status === "playing") this.afterTurn(s);
        } else if (s.turnEnds && now >= s.turnEnds) {
          // out of time: a 2-player game is lost; at a bigger table, or while placing, Hops moves for them
          for (const i of acting) {
            if (s.status !== "playing") break;
            // the game's own rule first (Hangman: the word passes on, or the guess does)
            const after = plug.onTimeout?.(s.g, i, this.ctxOf(s));
            if (after) {
              s.g = after;
              continue;
            }
            // a 2-player game without its own clocks (chess has those) isn't lost over one slow turn: Hops plays
            // that turn and the game goes on; a second turn in a row run out loses it
            const p = s.seats[i];
            const firstMiss = s.size === 2 && turn !== null && !plug.deadline && !!p && !p.bot && !p.missed;
            if (firstMiss) p.missed = 1;
            else if (p) p.missed = (p.missed ?? 0) + 1;
            if ((s.size > 2 || turn === null || firstMiss) && this.botPlays(s, i)) {
              // a turn of several moves (roll, then pick): Hops finishes it
              for (let k = 0; k < 4 && plug.midTurn?.(s.g) && plug.turn(s.g) === i && this.botPlays(s, i); k++);
              continue;
            }
            this.seatLost(s, i, "timeout");
          }
          if (s.status === "playing") this.afterTurn(s);
        }
      } else if (meta.kind === "live" && s.g !== null) {
        const plug = this.livePlugin(s);
        const at = plug.flushAt?.(s.g);
        // a clockless game's timer (or a save) is due: step it like a message would, and tell everyone
        if (at != null && now >= at) this.liveStep(s);
      } else if (s.race) {
        this.raceFillers(s);
        if ((s.status as State["status"]) !== "playing") {
          /* a filler finished first */
        } else if (s.race.endsAt && now >= s.race.endsAt) this.settleScore(s);
        else if (!s.race.endsAt && now >= s.race.startsAt + 60 * 60 * 1000) this.finish(s, "draw", "timeout");
      }
      await this.save();
      this.broadcast();
      return;
    }
    // an alarm may wake a few ms early: a filler due now sits down now (the strict check left tables waiting for good)
    if (s.status === "waiting" && s.fillAt && now >= s.fillAt - FILL_SLACK_MS) {
      await this.pickFillers(s);
      // the lookup lets other requests in: someone may have sat down or left meanwhile
      if ((s.status as State["status"]) === "waiting" && s.fillAt) this.fillNow(s);
    }
    if ((s.status as State["status"]) === "playing") {
      await this.save();
      this.broadcast();
      return;
    }
    if (s.status === "waiting" && (now >= s.createdAt + 60 * 60 * 1000 || this.allAwayUntil(s) <= now)) {
      s.status = "closed";
      this.dropChallenge(s);
    }
    if ((s.status === "over" || s.status === "closed") && this.ctx.getWebSockets().length === 0) {
      // nobody's here any more: forget the table entirely, but a private table leaves a note for a day so its
      // invite link still lands on the right game ("This table has closed") instead of the home page
      // (no names: only which game, so nothing about the players outlives the table)
      const tomb: Tomb | null = s.invite ? { game: s.game, locale: s.locale, until: now + TOMB_MS } : null;
      await this.ctx.storage.deleteAll();
      this.s = null;
      if (tomb) {
        await this.ctx.storage.put("tomb", tomb);
        await this.ctx.storage.setAlarm(tomb.until);
      }
      return;
    }
    await this.save();
  }

  private view(s: State, you: number): TableView {
    const seat = (p: Player | null): SeatInfo | null =>
      p
        ? p.fill
          ? { name: p.name, hat: p.hat, level: p.level, here: true, ...(p.cc ? { cc: p.cc } : {}) }
          : { ...(p.bot || p.uid.startsWith("hop-") ? {} : { id: p.uid }), name: p.name, hat: p.hat, level: p.level, here: !p.awaySince && !p.gone, ...(p.bot ? { bot: true } : {}), ...(p.cc && !p.bot ? { cc: p.cc } : {}), ...(p.missed && !p.bot ? { missed: p.missed } : {}), ...(p.ready && s.status === "waiting" ? { ready: true } : {}) }
        : null;
    const meta = metaOf(s.game);
    const v: TableView = {
      code: s.code,
      game: s.game,
      you,
      size: s.size,
      seats: s.seats.map(seat),
      status: s.status === "closed" ? "over" : s.status,
      round: s.round,
      score: s.score,
      winner: s.winner,
      reason: s.reason,
      rematch: s.rematch,
      host: s.host,
      options: s.options,
      invite: s.invite,
      now: Date.now(),
    };
    if (talks(s)) v.chat = s.seats[you]?.chat ?? { can: "guest" };
    if (s.noFill) v.fill = false;
    if (meta.kind === "turn" && s.round > 0 && s.g !== null) {
      const plug = this.turnPlugin(s);
      v.turn = plug.turn(s.g);
      v.turnEnds = s.turnEnds;
      v.g = plug.view(s.g, you);
    }
    if (meta.kind === "live" && s.round > 0 && s.g !== null) v.g = this.livePlugin(s).view(s.g, you);
    if (meta.kind === "race" && s.race) {
      const r = s.race;
      const plug = this.racePlugin(s);
      const mine = r.mine[you];
      v.race = {
        mode: meta.race ?? "first",
        pub: r.pub,
        ...(mine !== null && mine !== undefined ? { mine: plug.view ? plug.view(r.secret, mine) : mine } : {}),
        progress: r.progress,
        scores: r.scores,
        times: r.times,
        ...(r.out ? { out: r.out } : {}),
        ...(s.status !== "playing" && plug.reveal ? { reveal: plug.reveal(r.secret) } : {}),
        startsAt: r.startsAt,
        endsAt: r.endsAt,
      };
    }
    return v;
  }

  private broadcast() {
    const s = this.s;
    if (!s) return;
    for (const ws of this.ctx.getWebSockets()) {
      const tag = this.ctx.getTags(ws)[0];
      const seat = s.seats.findIndex((p) => p?.uid === tag);
      if (seat < 0) continue;
      try {
        ws.send(JSON.stringify({ t: "state", view: this.view(s, seat) } satisfies ServerMsg));
      } catch {
        /* socket went away */
      }
    }
  }
}

/** Quick match: hands the next player the table someone is already waiting at, or a fresh one. */
/** An open challenge: a private table its host made, listed for anyone (scope 0) or their friends (1). */
type Challenge = { code: string; game: string; uid: string; name: string; hat: string; level: number; scope: 0 | 1; at: number; locale: string };
const CH_TTL_MS = 10 * 60_000;

/** A message for someone's inbox (a rematch request, or "can't play now" back to the sender). */
type InboxNote = { d: Record<string, unknown>; until: number };

export class Lobby extends DurableObject<Env> {
  /** "limit:<uid>" objects: press times per kind of request, newest window only. */
  private hits = new Map<string, number[]>();

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    // The same class also runs each person's inbox ("inbox:<uid>"): their open GameLake tabs keep a socket here
    // (hibernated, so idle ones cost nothing) and rematch requests are pushed to it, or kept a while if no tab is open.
    if (url.pathname === "/inbox") return this.openInbox(url.searchParams.get("g"));
    // Friends' dots: an inbox with an open tab means that person has GameLake open now
    if (url.pathname === "/online") {
      const socks = this.ctx.getWebSockets("inbox");
      // the game page an open tab is on (its tag "g:<id>"), for "Playing Chess" on Friends
      const g = socks.flatMap((w) => this.ctx.getTags(w)).find((t) => t.startsWith("g:"))?.slice(2) ?? null;
      return json({ on: socks.length > 0, game: g });
    }
    // Open challenges (one object, "challenges"): see the challenge* methods below
    if (url.pathname.startsWith("/ch-")) return this.challenges(url.pathname, (await req.json().catch(() => ({}))) as Record<string, unknown>);
    if (url.pathname === "/push") return this.push(req);
    // Admin › Inbox: the admin API (already checked the "mail" permission) hands over a rendered email to send
    if (url.pathname === "/mail" && req.method === "POST") {
      const m = (await req.json().catch(() => null)) as OutMail | null;
      if (!m || !Array.isArray(m.to)) return json({ error: "bad" }, 400);
      return json(await sendWithBinding(this.env.EMAIL, m));
    }
    // Per-player limits on making tables, quick match, rematch pings and io rooms ("limit:<uid>"; functions/rt asks first).
    // Kept in memory: a script hammering the limit keeps this object awake, and a person who comes back after it slept
    // starts again from zero, which only ever errs towards letting real players in. Was a write to the main database on
    // every press; this way the database never sees it (26 Nov 2026, scaling to ~200k players).
    if (url.pathname === "/limit" && req.method === "POST") {
      const q = (await req.json().catch(() => ({}))) as { key?: string; max?: number; win?: number };
      const max = Math.max(1, Math.min(1000, Number(q.max) | 0));
      const win = Math.max(1, Math.min(86400, Number(q.win) | 0)) * 1000;
      if (typeof q.key !== "string" || q.key.length > 40) return json({ error: "bad" }, 400);
      const now = Date.now();
      const kept = (this.hits.get(q.key) ?? []).filter((t) => now - t < win);
      const ok = kept.length < max;
      if (ok) kept.push(now);
      this.hits.set(q.key, kept);
      return json({ ok });
    }
    const b = (await req.json().catch(() => ({}))) as { uid?: string; code?: string; fresh?: string; wait?: number };
    const waiting = await this.ctx.storage.get<{ code: string; uid: string; at: number; wait?: number }>("w");
    // someone who switched Hops off waits longer before giving up
    const fresh = waiting && Date.now() - waiting.at < ((waiting.wait ?? WAIT_FOR_PLAYER_S) + 2) * 1000;
    if (url.pathname === "/match") {
      if (waiting && fresh && waiting.uid !== b.uid) {
        await this.ctx.storage.delete("w");
        return json({ code: waiting.code, host: false });
      }
      if (!b.fresh || !b.uid) return json({ error: "bad" }, 400);
      const wait = Math.max(WAIT_FOR_PLAYER_S, Math.min(LONG_WAIT_S, Math.floor(Number(b.wait) || WAIT_FOR_PLAYER_S)));
      await this.ctx.storage.put("w", { code: b.fresh, uid: b.uid, at: Date.now(), wait });
      return json({ code: b.fresh, host: true });
    }
    if (url.pathname === "/cancel") {
      if (waiting && waiting.code === b.code) await this.ctx.storage.delete("w");
      return json({ ok: true });
    }
    // Together › People looking now
    if (url.pathname === "/peek") return json({ waiting: !!(waiting && fresh) });
    // io games' public rooms near one region ("rooms:<game>:<region>"): each room reports its people count; Play asks for
    // the fullest room that still has one of Hops' seats free, so people end up together instead of alone in many rooms
    if (url.pathname === "/room-set" || url.pathname === "/room-find") return this.rooms(url.pathname, b as Record<string, unknown>);
    return json({ error: "not_found" }, 404);
  }

  private async rooms(path: string, b: Record<string, unknown>): Promise<Response> {
    const now = Date.now();
    const list = (await this.ctx.storage.get<Record<string, RoomEntry>>("rooms")) ?? {};
    for (const [c, r] of Object.entries(list)) if (now - r.at > ROOM_STALE_MS) delete list[c];
    if (path === "/room-set") {
      const code = String(b.code ?? "");
      const people = Math.max(0, Math.floor(Number(b.people) || 0));
      const size = Math.max(1, Math.floor(Number(b.size) || 1));
      if (!/^[A-Z0-9]{6}$/.test(code)) return json({ error: "bad" }, 400);
      if (!b.open || people === 0) delete list[code];
      else list[code] = { people, size, at: now };
      await this.ctx.storage.put("rooms", list);
      return json({ ok: true });
    }
    // the fullest room with a free seat; a room that was just handed out counts one more person until it reports back
    const free = Object.entries(list)
      .filter(([, r]) => r.people + (r.held ?? 0) < r.size)
      .sort((x, y) => y[1].people + (y[1].held ?? 0) - (x[1].people + (x[1].held ?? 0)));
    const pick = free[0];
    if (!pick) return json({ code: null });
    pick[1].held = (pick[1].held ?? 0) + 1;
    await this.ctx.storage.put("rooms", list);
    return json({ code: pick[0], people: pick[1].people });
  }

  /**
   * Open challenges (Friends tab). One entry per person: a private table they made and are waiting at (or playing Hops
   * beside), listed for anyone or for their friends only, for CH_TTL_MS. Take = the longest-waiting entry of a game the
   * taker may take (never their own, never across a block), or a friend's own entry by its code. `last` keeps when each
   * game's last challenge was taken, so a quiet game shows a real "played 6 min ago" instead of looking dead.
   */
  private async challenges(path: string, b: Record<string, unknown>): Promise<Response> {
    const now = Date.now();
    const list = (await this.ctx.storage.get<Record<string, Challenge>>("ch")) ?? {};
    const last = (await this.ctx.storage.get<Record<string, number>>("last")) ?? {};
    let dirty = false;
    for (const [c, e] of Object.entries(list))
      if (now - e.at > CH_TTL_MS) {
        delete list[c];
        dirty = true;
      }
    const uid = typeof b.uid === "string" ? b.uid : "";
    const friends = new Set(Array.isArray(b.friends) ? (b.friends as unknown[]).filter((x): x is string => typeof x === "string").slice(0, 500) : []);
    const blocked = new Set(Array.isArray(b.blocked) ? (b.blocked as unknown[]).filter((x): x is string => typeof x === "string").slice(0, 500) : []);
    const mayTake = (e: Challenge) => e.uid !== uid && !blocked.has(e.uid) && (e.scope === 0 || friends.has(e.uid));
    // fillers' own challenges (persona.ts): games with one open now, popular first, then games people quit a lot
    const bots = await this.botGames(now);
    const save = async () => {
      await this.ctx.storage.put("ch", list);
      await this.ctx.storage.put("last", last);
    };
    if (path === "/ch-post") {
      const e = b.entry as Challenge | undefined;
      if (!e || typeof e.code !== "string" || typeof e.game !== "string" || typeof e.uid !== "string") return json({ error: "bad" }, 400);
      for (const [c, x] of Object.entries(list)) if (x.uid === e.uid) delete list[c];
      list[e.code] = { ...e, scope: e.scope === 1 ? 1 : 0, at: now };
      if (Object.keys(list).length > 20_000) return json({ error: "full" }, 503);
      await save();
      return json({ ok: true, until: now + CH_TTL_MS });
    }
    if (path === "/ch-drop") {
      // the table closed (its host left, or nobody came back): its challenge goes with it
      const code = typeof b.code === "string" ? b.code : "";
      if (list[code]) {
        delete list[code];
        await save();
      } else if (dirty) await save();
      return json({ ok: true });
    }
    if (path === "/ch-cancel") {
      for (const [c, x] of Object.entries(list)) if (x.uid === uid) delete list[c];
      await save();
      return json({ ok: true });
    }
    if (path === "/ch-take") {
      const code = typeof b.code === "string" ? b.code : "";
      const game = typeof b.game === "string" ? b.game : "";
      const pick = code
        ? list[code] && mayTake(list[code])
          ? list[code]
          : null
        : Object.values(list)
            .filter((e) => e.game === game && mayTake(e))
            .sort((x, y) => x.at - y.at)[0] ?? null;
      if (!pick) {
        if (dirty) await save();
        // nobody real is waiting: a filler's challenge of this game, if one is up (functions/rt opens its table)
        if (!code && bots[game]) {
          last[game] = now;
          await save();
          return json({ entry: null, bot: true });
        }
        return json({ entry: null });
      }
      delete list[pick.code];
      last[pick.game] = now;
      await save();
      return json({ entry: pick });
    }
    if (path === "/ch-list") {
      if (dirty) await save();
      const games: Record<string, number> = {};
      for (const e of Object.values(list)) if (mayTake(e)) games[e.game] = (games[e.game] ?? 0) + 1;
      for (const [g, n] of Object.entries(bots)) games[g] = (games[g] ?? 0) + n;
      const mine = Object.values(list).find((e) => e.uid === uid) ?? null;
      const fromFriends = Object.values(list)
        .filter((e) => friends.has(e.uid) && mayTake(e))
        .sort((x, y) => y.at - x.at)
        .slice(0, 6);
      return json({ games, mine: mine && { ...mine, until: mine.at + CH_TTL_MS }, friends: fromFriends, last, now });
    }
    return json({ error: "not_found" }, 404);
  }

  /** Last week's most played games and their finish rates (D1 settings `home_auto`), read at most once an hour. */
  private auto: { at: number; games: { id: string; n: number; fin: number }[] | null } = { at: 0, games: null };
  private async botGames(now: number): Promise<Record<string, number>> {
    if (now - this.auto.at > 3_600_000) {
      this.auto.at = now;
      const row = await this.env.DB?.prepare("SELECT value FROM settings WHERE key = 'home_auto'").first<{ value: string }>().catch(() => null);
      try {
        this.auto.games = (JSON.parse(row?.value ?? "null") as { games?: { id: string; n: number; fin: number }[] } | null)?.games ?? null;
      } catch {
        this.auto.games = null;
      }
    }
    return botBoard(this.auto.games, now, (g) => fillable(g) && (metaOf(g as TableGame).kind !== "turn" || typeof (PLUGINS[g as TableGame] as { bot?: unknown }).bot === "function"));
  }

  private async openInbox(game: string | null): Promise<Response> {
    const pair = new WebSocketPair();
    const [client, server] = [pair[0], pair[1]];
    this.ctx.acceptWebSocket(server, game && /^[a-z0-9]{2,24}$/.test(game) ? ["inbox", `g:${game}`] : ["inbox"]);
    // the page pings now and then so networks don't drop an idle socket; answered without waking this object
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    const now = Date.now();
    const kept = ((await this.ctx.storage.get<InboxNote[]>("p")) ?? []).filter((n) => n.until > now);
    for (const n of kept) server.send(JSON.stringify(n.d));
    if (kept.length) await this.ctx.storage.delete("p");
    return new Response(null, { status: 101, webSocket: client, headers: { "sec-websocket-protocol": "gl" } });
  }

  private async push(req: Request): Promise<Response> {
    const b = (await req.json().catch(() => ({}))) as { d?: Record<string, unknown>; ttl?: number; from?: string; key?: string };
    if (!b.d || !b.from) return json({ error: "bad" }, 400);
    const now = Date.now();
    // one note per sender and table: tapping Rematch twice doesn't pop up twice
    const seen = (await this.ctx.storage.get<Record<string, number>>("r")) ?? {};
    const key = `${b.from}|${b.key ?? ""}`;
    if (seen[key] && now - seen[key] < 15_000) return json({ ok: true, again: true });
    for (const k of Object.keys(seen)) if (now - seen[k] > 60_000) delete seen[k];
    seen[key] = now;
    await this.ctx.storage.put("r", seen);
    const socks = this.ctx.getWebSockets("inbox");
    const text = JSON.stringify(b.d);
    let sent = 0;
    for (const ws of socks) {
      try {
        ws.send(text);
        sent++;
      } catch {
        /* that tab is gone */
      }
    }
    if (!sent) {
      const kept = ((await this.ctx.storage.get<InboxNote[]>("p")) ?? []).filter((n) => n.until > now);
      kept.push({ d: b.d, until: now + Math.min(15 * 60_000, Math.max(30_000, Number(b.ttl) || 10 * 60_000)) });
      await this.ctx.storage.put("p", kept.slice(-5));
    }
    return json({ ok: true, live: sent > 0 });
  }

  async webSocketClose(ws: WebSocket, code: number) {
    try {
      ws.close(code === 1005 ? 1000 : code, "bye");
    } catch {
      /* already closed */
    }
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response("GameLake tables. Nothing to see here.", { status: 404 });
  },
  /** Mail to hello@gamelake.com (Cloudflare Email Routing → this Worker): kept for Admin › Inbox (server/mail.ts). */
  async email(message, env): Promise<void> {
    if (!env.DB) {
      message.setReject("Mailbox unavailable, please try again later");
      return;
    }
    const raw = await new Response(message.raw).arrayBuffer();
    await receiveMail(env.DB, await parseMail(raw, message.from, message.headers));
  },
  /** Every 15 minutes: send the daily-puzzle reminders that are due (see server/push.ts). */
  async scheduled(_event, env, ctx): Promise<void> {
    if (!env.DB) return;
    const db = env.DB;
    ctx.waitUntil(
      (async () => {
        // each job runs on its own: one failing never stops the ones after it (a reminder failure kept IndexNow
        // from running, 17–23 Nov 2026), and every failure is kept in `cron_errors` for Admin › Health
        const job = async (name: string, f: () => Promise<unknown>) => {
          try {
            await f();
            // a job that works again leaves the week's failure list
            await db
              .prepare("UPDATE settings SET value = json_remove(value, '$.' || ?) WHERE key = 'cron_errors'")
              .bind(name)
              .run()
              .catch(() => {});
          } catch (e) {
            console.error(name, e);
            const at = Math.floor(Date.now() / 1000);
            await db
              .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('cron_errors', json_object(?, json_object('at', ?, 'error', ?)), ?) ON CONFLICT(key) DO UPDATE SET value = json_set(value, '$.' || ?, json_object('at', ?, 'error', ?)), updated_at = excluded.updated_at")
              .bind(name, at, String((e as Error)?.message ?? e).slice(0, 300), at, name, at, String((e as Error)?.message ?? e).slice(0, 300))
              .run()
              .catch(() => {});
          }
        };
        await job("push", async () => {
          // a few rounds per run; each round stays under the outgoing-request cap
          let sent = 0, gone = 0, failed = 0, subscribers = 0;
          for (let i = 0; i < 3; i++) {
            const r = await sendDueReminders(db, 15);
            sent += r.sent; gone += r.gone; failed += r.failed; subscribers = r.subscribers;
            if (r.remaining === 0) break;
          }
          // the last run, so "are reminders running?" can be answered from the database
          const at = Math.floor(Date.now() / 1000);
          await db
            .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('push_last', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
            .bind(JSON.stringify({ at, sent, gone, failed, subscribers }), at)
            .run();
        });
        // AI agents that reopen a page in a loop leave the stats (server/insights.ts)
        await job("agents", () => markAgents(db));
        // new pages after a release → IndexNow (server/indexnow.ts); records `indexnow_last` itself
        await job("indexnow", () => indexNow(db));
        // chat: lines after 30 days, reports and moderation steps after a year (server/chat.ts)
        await job("chat", () => cleanChat(db));
        await job("social", () => cleanSocial(db));
        // Me's notifications (3 Dec 2026): a streak about to end at 8 pm, and last week's crowns on the week's first run
        await job("streak", () => sendStreakNotes(db));
        // Monday: last week's league groups settle (moves, Hall of fame, prizes), then the crowns (server/league.ts)
        await job("league", () =>
          leagueRollover(db, async (uid, kind, league, place) => {
            if (kind === "up") await notify(db, uid, "league", String(league), String(league), "/leaderboard/", (l) => LEAGUE_NAMES[l][league]);
            else if (place <= 3) await notify(db, uid, "prize", String(place), String(league), "/leaderboard/", (l) => `${PLACE[l][place - 1]} · ${LEAGUE_NAMES[l][league]}`);
          }),
        );
        await job("leagueclean", () => cleanLeague(db));
        await job("crowns", () => {
          const wk = (t: number) => {
            const d = new Date(t);
            d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
            return d.toISOString().slice(0, 10);
          };
          const names = ["", "Gold crown", "Silver crown", "Bronze crown"];
          return crownNotes(db, wk(Date.now()), wk(Date.now() - 7 * 86_400_000), (p) => names[p]);
        });
        // Admin › Inbox: trash and spam older than 30 days
        await job("mail", () => cleanMail(db));
        // old Pages deployments (each keeps a live address with its old code): keep the newest 20, delete the rest
        await job("pages", () => cleanPages(db, env.PAGES_TOKEN, env.CF_ACCOUNT_ID));
        // the index plan (server/indexWatch.ts): once a day, is the next held step due? email the owner if so
        await job("indexwatch", () => indexWatch(db, env.EMAIL));
        // a released step or an author change asked for a build: start it (Pages API, same token as the clean-up)
        await job("rebuild", () => kickRebuild(db, env.PAGES_TOKEN, env.CF_ACCOUNT_ID));
      })(),
    );
  },
} satisfies ExportedHandler<Env>;
