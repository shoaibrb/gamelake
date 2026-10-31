/**
 * GameLake table server: one Durable Object per online table, plus a small lobby per game for quick match.
 *
 * The Pages site reaches these through Durable Object bindings (TABLE, LOBBY) set on the Pages project;
 * see functions/rt/[[path]].ts. Players talk to their table over a WebSocket, and the table checks every
 * move, keeps the clock and decides who won, so nobody can fake a result from the browser.
 */
import { DurableObject } from "cloudflare:workers";
import { at, COLS, dropRow, full, winLine, type Grid } from "../../src/games/connect4/engine";
import { generate, type Puzzle } from "../../src/games/crossword/engine";
import { mulberry32 } from "../../src/games/minesweeper/engine";
import {
  AWAY_S,
  COUNTDOWN_S,
  EMOTES,
  TABLE_GAMES,
  TURN_S,
  WAIT_FOR_PLAYER_S,
  type ClientMsg,
  type RacePuzzle,
  type SeatInfo,
  type ServerMsg,
  type TableGame,
  type TableView,
} from "../../src/games/shared/tableProtocol";
import type { Locale } from "../../src/lib/i18n";

export interface Env {
  TABLE: DurableObjectNamespace<Table>;
  LOBBY: DurableObjectNamespace<Lobby>;
}

const LOCALES = new Set(["en", "es", "pt", "tr", "fr", "de"]);

type Player = { uid: string; name: string; hat: string; level: number; awaySince: number | null };

type State = {
  code: string;
  game: TableGame;
  locale: Locale;
  createdAt: number;
  seats: [Player | null, Player | null];
  status: "waiting" | "playing" | "over" | "closed";
  round: number;
  score: [number, number];
  winner: 0 | 1 | "draw" | null;
  reason: TableView["reason"];
  rematch: [boolean, boolean];
  // 4 in a Row
  grid: number[];
  turn: 0 | 1;
  last: number | null;
  line: number[] | null;
  turnEnds: number | null;
  // race
  seed: number;
  /** The race crossword, generated once per round; the answers never leave the server. */
  solution: (string | null)[];
  rp: RacePuzzle | null;
  startsAt: number;
  progress: [number, number];
  times: [number | null, number | null];
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

function racePuzzle(p: Puzzle): RacePuzzle {
  return {
    rows: p.rows,
    cols: p.cols,
    open: p.solution.map((x) => x !== null),
    entries: p.entries.map(({ num, dir, row, col, clue, cells }) => ({ num, dir, row, col, clue, cells })),
    numbers: p.numbers,
  };
}

export class Table extends DurableObject<Env> {
  private s: State | null = null;
  private lastEmote = new Map<string, number>();

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // keep-alive pings are answered without waking the table up
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  private async load(): Promise<State | null> {
    if (!this.s) this.s = (await this.ctx.storage.get<State>("s")) ?? null;
    return this.s;
  }
  private async save() {
    if (this.s) await this.ctx.storage.put("s", this.s);
    await this.schedule();
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/init" && req.method === "POST") {
      const b = (await req.json()) as { code: string; game: TableGame; locale: Locale };
      if ((await this.load()) && this.s!.status !== "closed") return json({ ok: true, existed: true });
      this.s = {
        code: b.code,
        game: b.game,
        locale: b.locale,
        createdAt: Date.now(),
        seats: [null, null],
        status: "waiting",
        round: 0,
        score: [0, 0],
        winner: null,
        reason: null,
        rematch: [false, false],
        grid: [],
        turn: 0,
        last: null,
        line: null,
        turnEnds: null,
        seed: 0,
        solution: [],
        rp: null,
        startsAt: 0,
        progress: [0, 0],
        times: [null, null],
      };
      await this.save();
      return json({ ok: true });
    }
    if (url.pathname === "/info") {
      const s = await this.load();
      if (!s || s.status === "closed") return json({ ok: false }, 404);
      return json({ ok: true, game: s.game, locale: s.locale, open: s.seats.some((x) => !x), status: s.status });
    }
    if (url.pathname === "/ws") {
      if (req.headers.get("upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
      const s = await this.load();
      const uid = req.headers.get("x-uid") ?? "";
      const pair = new WebSocketPair();
      const [client, server] = [pair[0], pair[1]];
      const reject = (error: "full" | "gone") => {
        this.ctx.acceptWebSocket(server, ["reject"]);
        server.send(JSON.stringify({ t: "error", error } satisfies ServerMsg));
        server.close(4000 + (error === "full" ? 1 : 2), error);
        return new Response(null, { status: 101, webSocket: client, headers: { "sec-websocket-protocol": "gl" } });
      };
      if (!s || s.status === "closed" || !uid) return reject("gone");
      const found = s.seats.findIndex((p) => p?.uid === uid);
      let seat: 0 | 1 = found === 1 ? 1 : 0;
      if (found === -1) {
        if (s.status !== "waiting") return reject("full");
        seat = s.seats[0] ? 1 : 0;
        if (s.seats[seat]) return reject("full");
        s.seats[seat] = {
          uid,
          name: (req.headers.get("x-name") ?? "Player").slice(0, 24),
          hat: (req.headers.get("x-hat") ?? "none").slice(0, 24),
          level: Number(req.headers.get("x-level")) || 1,
          awaySince: null,
        };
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
      s.seats[seat]!.awaySince = null;
      if (s.status === "waiting" && s.seats[0] && s.seats[1]) this.start(s);
      await this.save();
      this.broadcast();
      return new Response(null, { status: 101, webSocket: client, headers: { "sec-websocket-protocol": "gl" } });
    }
    return new Response("not found", { status: 404 });
  }

  private start(s: State) {
    s.status = "playing";
    s.round++;
    s.winner = null;
    s.reason = null;
    s.rematch = [false, false];
    if (s.game === "connect4") {
      s.grid = new Array(42).fill(0);
      // seats take turns going first, round by round
      s.turn = (s.round % 2 === 1 ? 0 : 1) as 0 | 1;
      s.last = null;
      s.line = null;
      s.turnEnds = Date.now() + TURN_S * 1000;
    } else {
      s.seed = crypto.getRandomValues(new Uint32Array(1))[0];
      const p: Puzzle = generate(s.locale, "medium", mulberry32(s.seed));
      s.solution = p.solution;
      s.rp = racePuzzle(p);
      s.startsAt = Date.now() + COUNTDOWN_S * 1000;
      s.progress = [0, 0];
      s.times = [null, null];
    }
  }

  private finish(s: State, winner: 0 | 1 | "draw", reason: TableView["reason"]) {
    s.status = "over";
    s.winner = winner;
    s.reason = reason;
    s.turnEnds = null;
    if (winner !== "draw") s.score[winner]++;
  }

  private seatOf(ws: WebSocket): 0 | 1 | -1 {
    const uid = this.ctx.getTags(ws)[0];
    return (this.s?.seats.findIndex((p) => p?.uid === uid) ?? -1) as 0 | 1 | -1;
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    const s = await this.load();
    if (!s || typeof raw !== "string" || raw.length > 4000) return;
    const seat = this.seatOf(ws);
    if (seat === -1) return;
    let m: ClientMsg;
    try {
      m = JSON.parse(raw) as ClientMsg;
    } catch {
      return;
    }
    const send = (msg: ServerMsg) => ws.send(JSON.stringify(msg));

    switch (m.t) {
      case "move": {
        if (s.game !== "connect4" || s.status !== "playing" || s.turn !== seat) return;
        const col = Math.floor(Number(m.col));
        if (!(col >= 0 && col < COLS)) return;
        const g = s.grid as Grid;
        const r = dropRow(g, col);
        if (r < 0) return;
        g[at(r, col)] = seat === 0 ? 1 : 2;
        s.last = at(r, col);
        const line = winLine(g);
        if (line) {
          s.line = line;
          this.finish(s, seat, "line");
        } else if (full(g)) this.finish(s, "draw", "full");
        else {
          s.turn = seat === 0 ? 1 : 0;
          s.turnEnds = Date.now() + TURN_S * 1000;
        }
        break;
      }
      case "progress": {
        if (s.game !== "crossword" || s.status !== "playing") return;
        const pct = Math.max(0, Math.min(100, Math.round(Number(m.pct) || 0)));
        if (pct === s.progress[seat]) return;
        s.progress[seat] = pct;
        break;
      }
      case "solve": {
        if (s.game !== "crossword" || s.status !== "playing" || Date.now() < s.startsAt) return;
        const sol = s.solution;
        if (!Array.isArray(m.letters) || m.letters.length !== sol.length) return;
        const up = (x: unknown) => String(x ?? "").trim().toLocaleUpperCase(s.locale);
        let wrong = 0;
        sol.forEach((ch, i) => {
          if (ch !== null && up(m.letters[i]) !== up(ch)) wrong++;
        });
        if (wrong) {
          send({ t: "wrong", cells: wrong });
          return;
        }
        s.times[seat] = Date.now() - s.startsAt;
        s.progress[seat] = 100;
        this.finish(s, seat, "solved");
        break;
      }
      case "emote": {
        const id = Math.floor(Number(m.id));
        if (!(id >= 0 && id < EMOTES)) return;
        const uid = this.ctx.getTags(ws)[0];
        if (Date.now() - (this.lastEmote.get(uid) ?? 0) < 1500) return;
        this.lastEmote.set(uid, Date.now());
        for (const w of this.ctx.getWebSockets()) w.send(JSON.stringify({ t: "emote", seat, id } satisfies ServerMsg));
        return;
      }
      case "rematch": {
        if (s.status !== "over" || !s.seats[0] || !s.seats[1]) return;
        s.rematch[seat] = true;
        if (s.rematch[0] && s.rematch[1]) this.start(s);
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

  private leave(s: State, seat: 0 | 1) {
    if (s.status === "playing") this.finish(s, seat === 0 ? 1 : 0, "left");
    if (s.status === "waiting") {
      s.seats[seat] = null;
      if (!s.seats[0] && !s.seats[1]) s.status = "closed";
    } else {
      // a finished table stays readable for the one still there, but nobody can rejoin this seat
      s.rematch = [false, false];
      s.seats[seat] = { ...s.seats[seat]!, awaySince: 0 };
    }
    if (s.status === "over" && s.seats.every((p) => !p || p.awaySince === 0)) s.status = "closed";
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
    if (p.awaySince === 0) return;
    if (s.status === "waiting") {
      s.seats[seat] = null;
      if (!s.seats[0] && !s.seats[1]) s.status = "closed";
    } else p.awaySince = Date.now();
    await this.save();
    this.broadcast();
  }

  async webSocketError(ws: WebSocket) {
    await this.webSocketClose(ws);
  }

  /** One alarm covers the turn clock, players who dropped out, and tidying up old tables. */
  private async schedule() {
    const s = this.s;
    if (!s) return;
    const times: number[] = [];
    if (s.status === "playing" && s.turnEnds) times.push(s.turnEnds);
    if (s.status === "playing")
      for (const p of s.seats) if (p?.awaySince) times.push(p.awaySince + AWAY_S * 1000);
    if (s.status === "waiting") times.push(s.createdAt + 60 * 60 * 1000);
    if (s.status === "over" || s.status === "closed") times.push(Date.now() + 30 * 60 * 1000);
    if (s.status === "playing" && s.game === "crossword") times.push(s.startsAt + 60 * 60 * 1000);
    if (times.length) await this.ctx.storage.setAlarm(Math.min(...times));
  }

  async alarm() {
    const s = await this.load();
    if (!s) return;
    const t = Date.now();
    if (s.status === "playing") {
      const away = s.seats.findIndex((p) => p?.awaySince && t >= p.awaySince + AWAY_S * 1000);
      if (away >= 0) this.finish(s, away === 0 ? 1 : 0, "left");
      else if (s.turnEnds && t >= s.turnEnds) this.finish(s, s.turn === 0 ? 1 : 0, "timeout");
      else if (s.game === "crossword" && t >= s.startsAt + 60 * 60 * 1000) this.finish(s, "draw", "timeout");
      await this.save();
      this.broadcast();
      return;
    }
    if (s.status === "waiting" && t >= s.createdAt + 60 * 60 * 1000) s.status = "closed";
    if ((s.status === "over" || s.status === "closed") && this.ctx.getWebSockets().length === 0) {
      // nobody's here any more: forget the table entirely
      await this.ctx.storage.deleteAll();
      this.s = null;
      return;
    }
    await this.save();
  }

  private view(s: State, you: 0 | 1): TableView {
    const seat = (p: Player | null): SeatInfo | null =>
      p ? { name: p.name, hat: p.hat, level: p.level, here: !p.awaySince } : null;
    const v: TableView = {
      code: s.code,
      game: s.game,
      you,
      seats: [seat(s.seats[0]), seat(s.seats[1])],
      status: s.status === "closed" ? "over" : s.status,
      round: s.round,
      score: s.score,
      winner: s.winner,
      reason: s.reason,
      rematch: s.rematch,
      now: Date.now(),
    };
    if (s.game === "connect4") Object.assign(v, { grid: s.grid, turn: s.turn, last: s.last, line: s.line, turnEnds: s.turnEnds });
    else if (s.round > 0)
      Object.assign(v, { puzzle: s.rp, startsAt: s.startsAt, progress: s.progress, times: s.times });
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
        ws.send(JSON.stringify({ t: "state", view: this.view(s, seat as 0 | 1) } satisfies ServerMsg));
      } catch {
        /* socket went away */
      }
    }
  }
}

/** Quick match: hands the next player the table someone is already waiting at, or a fresh one. */
export class Lobby extends DurableObject<Env> {
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const b = (await req.json().catch(() => ({}))) as { uid?: string; code?: string; fresh?: string };
    const waiting = await this.ctx.storage.get<{ code: string; uid: string; at: number }>("w");
    const fresh = waiting && Date.now() - waiting.at < (WAIT_FOR_PLAYER_S + 2) * 1000;
    if (url.pathname === "/match") {
      if (waiting && fresh && waiting.uid !== b.uid) {
        await this.ctx.storage.delete("w");
        return json({ code: waiting.code, host: false });
      }
      if (!b.fresh || !b.uid) return json({ error: "bad" }, 400);
      await this.ctx.storage.put("w", { code: b.fresh, uid: b.uid, at: Date.now() });
      return json({ code: b.fresh, host: true });
    }
    if (url.pathname === "/cancel") {
      if (waiting && waiting.code === b.code) await this.ctx.storage.delete("w");
      return json({ ok: true });
    }
    return json({ error: "not_found" }, 404);
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response("GameLake tables. Nothing to see here.", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

export const isTableGame = (g: string): g is TableGame => (TABLE_GAMES as readonly string[]).includes(g);
export const isLocale = (l: string): l is Locale => LOCALES.has(l);
