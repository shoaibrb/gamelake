/**
 * The public "Advertise on GameLake" page (/advertise/). Off until the owner switches it on in Admin › Sponsors (settings key
 * `advertise`, {"on": true}); while off the page and its API answer "not found" to everyone but staff (functions/advertise).
 * Every number is GameLake's own count of real people over the last 30 days (server/insights.ts: no bots, data centres or
 * staff). Nothing is typed in by hand. A number is only published once there are at least FLOOR players behind it, and
 * big ones are rounded DOWN ("12K+"), never up.
 */
const REAL = "v.human = 1 AND v.dc = 0 AND v.staff = 0";
const WHO = "COALESCE('u:' || v.uid, 'v:' || v.vid, 's:' || v.sid)";
/** Players a month before the page shows any audience numbers (a few hundred people make a page look small, not real). */
export const FLOOR = 1000;
const DAYS = 30;

export type AdvertiseStats = {
  updated: string;
  players: number;
  rounds: number;
  minutes: number;
  countries: number;
  back: number;
  together: number;
  games: { game: string; share: number }[];
  places: { cc: string; share: number }[];
  devices: { device: string; share: number }[];
};

export async function advertiseOn(db: D1Database): Promise<boolean> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'advertise'").first<{ value: string }>().catch(() => null);
  try {
    return !!(row && (JSON.parse(row.value) as { on?: boolean }).on);
  } catch {
    return false;
  }
}

export async function setAdvertise(db: D1Database, on: boolean) {
  await db
    .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('advertise', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
    .bind(JSON.stringify({ on }), Math.floor(Date.now() / 1000))
    .run();
}

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

/** The last 30 days, unrounded (the admin preview shows these; the public page gets `publicStats`). */
export async function advertiseStats(db: D1Database): Promise<AdvertiseStats> {
  const today = new Date().toISOString().slice(0, 10);
  const since = new Date(Date.now() - (DAYS - 1) * 864e5).toISOString().slice(0, 10);
  const all = async <T>(sql: string, ...args: unknown[]) => ((await db.prepare(sql).bind(...args).all<T>()).results ?? []) as T[];
  const RV = `FROM rounds r JOIN visits v ON v.sid = r.sid WHERE ${REAL} AND r.day >= ? AND r.started = 1`;
  const [k, games, places, devices, back, together, mid] = await Promise.all([
    all<{ players: number; rounds: number; countries: number }>(
      `SELECT COUNT(DISTINCT ${WHO}) AS players, COUNT(*) AS rounds, COUNT(DISTINCT CASE WHEN v.country NOT IN ('XX', 'T1', 'IL') THEN v.country END) AS countries ${RV}`,
      since,
    ),
    all<{ game: string; n: number }>(`SELECT r.game, COUNT(*) AS n ${RV} GROUP BY r.game ORDER BY n DESC LIMIT 5`, since),
    all<{ cc: string; n: number }>(
      `SELECT v.country AS cc, COUNT(DISTINCT ${WHO}) AS n ${RV} AND v.country NOT IN ('XX', 'T1', 'IL') GROUP BY v.country ORDER BY n DESC LIMIT 5`,
      since,
    ),
    all<{ device: string; n: number }>(`SELECT v.device, COUNT(DISTINCT ${WHO}) AS n ${RV} GROUP BY v.device ORDER BY n DESC`, since),
    // players who played on two or more days
    all<{ n: number }>(`SELECT COUNT(*) AS n FROM (SELECT ${WHO} AS who ${RV} GROUP BY who HAVING COUNT(DISTINCT r.day) >= 2)`, since),
    // players who invited or joined a friend
    all<{ n: number }>(
      `SELECT COUNT(DISTINCT ${WHO}) AS n FROM visit_acts a JOIN visits v ON v.sid = a.sid WHERE ${REAL} AND a.day >= ? AND a.kind IN ('invite', 'join')`,
      since,
    ),
    // the middle player's active time over the month
    all<{ s: number }>(
      `WITH p AS (SELECT ${WHO} AS who, SUM(r.active_s) AS s ${RV} GROUP BY who)
       SELECT s FROM (SELECT s, ROW_NUMBER() OVER (ORDER BY s) AS i, COUNT(*) OVER () AS c FROM p) WHERE i = (c + 1) / 2`,
      since,
    ),
  ]);
  const players = k[0]?.players ?? 0;
  const rounds = k[0]?.rounds ?? 0;
  const devAll = devices.reduce((a, d) => a + d.n, 0);
  return {
    updated: today,
    players,
    rounds,
    minutes: Math.round((mid[0]?.s ?? 0) / 60),
    countries: k[0]?.countries ?? 0,
    back: pct(back[0]?.n ?? 0, players),
    together: pct(together[0]?.n ?? 0, players),
    games: games.map((g) => ({ game: g.game, share: pct(g.n, rounds) })),
    places: places.map((p) => ({ cc: p.cc, share: pct(p.n, players) })),
    devices: devices.filter((d) => d.device).map((d) => ({ device: d.device, share: pct(d.n, devAll) })),
  };
}

/** Rounded DOWN to two figures: 12,840 → 12000 (shown "12K+"). */
export const floorTo2 = (n: number) => {
  if (n < 100) return n;
  const p = 10 ** (Math.floor(Math.log10(n)) - 1);
  return Math.floor(n / p) * p;
};

/** What the public page may show: nothing about the audience below the floor, big counts rounded down. */
export function publicStats(s: AdvertiseStats): { ready: boolean; updated: string } & Partial<AdvertiseStats> {
  if (s.players < FLOOR) return { ready: false, updated: s.updated };
  return { ...s, ready: true, players: floorTo2(s.players), rounds: floorTo2(s.rounds), countries: s.countries >= 10 ? Math.floor(s.countries / 5) * 5 : s.countries };
}
